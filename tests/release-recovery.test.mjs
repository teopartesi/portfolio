import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import test from "node:test";

import { runRelease } from "../scripts/release.mjs";

const exec = promisify(execFile);

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), "portfolio-release-recovery-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const cwd = join(root, "checkout");
  const remote = join(root, "remote.git");
  await mkdir(cwd);
  const git = async (...args) => (await exec("git", args, { cwd })).stdout.trim();
  await git("init", "--bare", remote);
  await git("init", "-b", "main");
  await git("config", "user.name", "Release Test");
  await git("config", "user.email", "release@example.invalid");
  await git("remote", "add", "origin", remote);
  await writeFile(join(cwd, "CHANGELOG.md"), "## [2.0.1](https://example.invalid/compare)\n\nPrevious notes.\n");
  await git("add", ".");
  await git("commit", "-m", "chore(release): 2.0.1 [skip ci]");
  await git("tag", "v2.0.1");
  await git("push", "origin", "main", "--tags");

  const published = new Map([["v2.0.1", { tag_name: "v2.0.1", draft: false, prerelease: false }]]);
  const requests = [];
  let releaseCalls = 0;
  const options = {
    cwd,
    env: { ...process.env, GITHUB_ACTIONS: "true", GITHUB_REF: "refs/heads/main",
      GITHUB_REPOSITORY: "example/portfolio", GITHUB_TOKEN: "test-token" },
    sleep: async () => {},
    release: async () => { releaseCalls++; return false; },
    fetchImpl: async (url, { method, body }) => {
      const request = { method, url, body: body && JSON.parse(body) };
      requests.push(request);
      if (method === "POST") {
        published.set(request.body.tag_name, request.body);
        return Response.json(request.body, { status: 201 });
      }
      const record = published.get(url.split("/").at(-1));
      return Response.json(record ?? {}, { status: record ? 200 : 404 });
    },
  };
  async function createInterruptedTag({ extraFile = false, notes = false } = {}) {
    const old = await readFile(join(cwd, "CHANGELOG.md"), "utf8");
    await writeFile(join(cwd, "CHANGELOG.md"), `# [2.1.0](https://example.invalid/compare) (2026-12-08)\n\n### Features\n\n* Download CVs.\n\n${old}`);
    if (extraFile) await writeFile(join(cwd, "unexpected.txt"), "not just a changelog");
    await git("add", ".");
    await git("commit", "-m", "chore(release): 2.1.0 [skip ci]");
    await git("tag", "v2.1.0");
    await git("push", "origin", "main", "--tags");
    if (notes) await git("notes", "--ref=semantic-release-v2.1.0", "add", "-m", '{"channels":[null]}', "v2.1.0");
    return git("rev-parse", "v2.1.0");
  }
  async function rejectNotePushes(count) {
    const remaining = join(root, "remaining");
    const attempts = join(root, "attempts");
    await writeFile(remaining, String(count));
    await writeFile(join(remote, "hooks", "pre-receive"), `#!${process.execPath}
const fs = require('node:fs');
const input = fs.readFileSync(0, 'utf8');
const remaining = Number(fs.readFileSync(${JSON.stringify(remaining)}, 'utf8'));
if (input.includes('refs/notes/') && remaining > 0) {
  fs.writeFileSync(${JSON.stringify(remaining)}, String(remaining - 1));
  fs.appendFileSync(${JSON.stringify(attempts)}, 'rejected\\n');
  console.error('Simulated GitHub notes rejection');
  process.exit(1);
}
`, { mode: 0o755 });
    return attempts;
  }
  return { cwd, remote, git, options, published, requests, createInterruptedTag, rejectNotePushes,
    releaseCalls: () => releaseCalls };
}

test("recovers an existing tag before analyzing newer commits, without moving any tag", async t => {
  const f = await fixture(t);
  const tagCommit = await f.createInterruptedTag();
  await f.git("commit", "--allow-empty", "-m", "fix(ci): recover interrupted releases");
  const tagsBefore = await f.git("show-ref", "--tags");

  assert.deepEqual(await runRelease(f.options), { released: true, release_tag: "v2.1.0", image_tag: "2.1.0" });
  assert.equal(f.releaseCalls(), 0);
  assert.equal(await f.git("show-ref", "--tags"), tagsBefore);
  const publication = f.requests.find(r => r.method === "POST").body;
  assert.equal(publication.target_commitish, tagCommit);
  assert.match(publication.body, /Download CVs/u);
  assert.doesNotMatch(publication.body, /Previous notes/u);
  assert.equal(await f.git("--git-dir", f.remote, "notes", "--ref=semantic-release-v2.1.0", "show", tagCommit), '{"channels":[null]}');

  // A repeated run must not republish or redeploy the recovered version.
  assert.deepEqual(await runRelease(f.options), { released: false, release_tag: "", image_tag: "" });
  assert.equal(f.requests.filter(r => r.method === "POST").length, 1);
});

test("recovers the exact pushNotes failure during Semantic Release and retries a transient rejection", async t => {
  const f = await fixture(t);
  const attempts = await f.rejectNotePushes(2);
  f.options.release = async () => {
    await f.createInterruptedTag({ notes: true });
    try {
      await f.git("push", "origin", "refs/notes/semantic-release-v2.1.0");
    } catch (error) {
      error.command = "git push -- https://github.com/example/portfolio refs/notes/semantic-release-v2.1.0";
      throw error;
    }
    assert.fail("The first notes push should fail.");
  };
  const result = await runRelease(f.options);
  assert.equal(result.release_tag, "v2.1.0");
  assert.equal((await readFile(attempts, "utf8")).trim().split("\n").length, 2);
  assert.equal(f.requests.filter(r => r.method === "POST").length, 1);
});

test("keeps a permanent notes rejection fatal and never publishes or returns deployment outputs", async t => {
  const f = await fixture(t);
  const commit = await f.createInterruptedTag();
  const attempts = await f.rejectNotePushes(10);
  await assert.rejects(runRelease(f.options), /git push/u);
  assert.equal((await readFile(attempts, "utf8")).trim().split("\n").length, 3);
  assert.equal(f.requests.filter(r => r.method === "POST").length, 0);
  assert.equal(await f.git("rev-parse", "v2.1.0"), commit);
});

test("does not recover unrelated Semantic Release errors", async t => {
  const f = await fixture(t);
  const error = new Error("GitHub plugin authentication failed");
  f.options.release = async () => { throw error; };
  await assert.rejects(runRelease(f.options), e => e === error);
  assert.equal(f.requests.filter(r => r.method === "POST").length, 0);
});

test("preserves no-release behavior and reports a normally published new version", async t => {
  const f = await fixture(t);
  assert.deepEqual(await runRelease(f.options), { released: false, release_tag: "", image_tag: "" });
  f.options.release = async () => {
    await f.createInterruptedTag({ notes: true });
    f.published.set("v2.1.0", { tag_name: "v2.1.0", draft: false, prerelease: false });
    return { nextRelease: { gitTag: "v2.1.0" } };
  };
  assert.deepEqual(await runRelease(f.options), { released: true, release_tag: "v2.1.0", image_tag: "2.1.0" });
});

test("refuses recovery of a tag containing changes outside CHANGELOG.md", async t => {
  const f = await fixture(t);
  await f.createInterruptedTag({ extraFile: true });
  await assert.rejects(runRelease(f.options), /not a changelog-only/u);
  assert.equal(f.requests.filter(r => r.method === "POST").length, 0);
});

test("refuses a local/remote tag mismatch without changing either reference", async t => {
  const f = await fixture(t);
  const localCommit = await f.createInterruptedTag();
  const remoteCommit = await f.git("rev-parse", "v2.0.1");
  await f.git("--git-dir", f.remote, "update-ref", "refs/tags/v2.1.0", remoteCommit);
  await assert.rejects(runRelease(f.options), /differs from the local tag/u);
  assert.equal(await f.git("rev-parse", "v2.1.0"), localCommit);
  assert.equal(await f.git("--git-dir", f.remote, "rev-parse", "v2.1.0"), remoteCommit);
  assert.equal(f.requests.filter(r => r.method === "POST").length, 0);
});

test("refuses a mismatched changelog version", async t => {
  const f = await fixture(t);
  await f.createInterruptedTag();
  const changelog = await readFile(join(f.cwd, "CHANGELOG.md"), "utf8");
  await writeFile(join(f.cwd, "CHANGELOG.md"), `${changelog}\nAn inconsistent release entry.\n`);
  await f.git("add", "CHANGELOG.md");
  await f.git("commit", "-m", "chore(release): 2.2.0 [skip ci]");
  await f.git("tag", "v2.2.0");
  await f.git("push", "origin", "refs/tags/v2.2.0");
  await assert.rejects(runRelease(f.options), /does not start with version 2\.2\.0/u);
  assert.equal(f.requests.filter(r => r.method === "POST").length, 0);
});

test("does not overwrite a note for a different release channel", async t => {
  const f = await fixture(t);
  await f.createInterruptedTag();
  await f.git("notes", "--ref=semantic-release-v2.1.0", "add", "-m", '{"channels":["next"]}', "v2.1.0");
  await f.git("push", "origin", "refs/notes/semantic-release-v2.1.0");
  const before = await f.git("rev-parse", "refs/notes/semantic-release-v2.1.0");
  await assert.rejects(runRelease(f.options), /Unexpected release channel/u);
  assert.equal(await f.git("--git-dir", f.remote, "rev-parse", "refs/notes/semantic-release-v2.1.0"), before);
  assert.equal(f.requests.filter(r => r.method === "POST").length, 0);
});

test("does not mistake GitHub authentication/server errors for a missing release", async t => {
  for (const status of [403, 500]) {
    const f = await fixture(t);
    f.options.fetchImpl = async () => Response.json({}, { status });
    await assert.rejects(runRelease(f.options), new RegExp(`HTTP ${status}`, "u"));
    assert.equal(f.releaseCalls(), 0);
  }
});

test("refuses publication outside GitHub Actions on main", async () => {
  await assert.rejects(runRelease({ env: {} }), /only allowed/u);
  await assert.rejects(runRelease({ env: { GITHUB_ACTIONS: "true", GITHUB_REF: "refs/heads/feature" } }), /only allowed/u);
});
