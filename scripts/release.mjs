import { execFile } from "node:child_process";
import { appendFile } from "node:fs/promises";
import { setTimeout } from "node:timers/promises";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import semanticRelease from "semantic-release";

import releaseConfig from "../release.config.mjs";

const exec = promisify(execFile);
const stableTag = /^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/u;
const noRelease = { released: false, release_tag: "", image_tag: "" };

// Reconcile an interrupted stable release before asking semantic-release for a new version.
export async function runRelease({
  cwd = process.cwd(),
  env = process.env,
  release = semanticRelease,
  fetchImpl = fetch,
  sleep = setTimeout,
} = {}) {
  if (env.GITHUB_ACTIONS !== "true" || env.GITHUB_REF !== "refs/heads/main") {
    throw new Error("Release publication is only allowed in GitHub Actions on main.");
  }
  if (!/^[\w.-]+\/[\w.-]+$/u.test(env.GITHUB_REPOSITORY ?? "") || !env.GITHUB_TOKEN) {
    throw new Error("GITHUB_REPOSITORY and GITHUB_TOKEN are required.");
  }

  const git = async (...args) => (await exec("git", args, {
    cwd, env, timeout: 60_000, maxBuffer: 8 * 1024 * 1024,
  })).stdout.trim();
  const github = async (method, tag, body) => {
    const resource = body ? "releases" : `releases/tags/${tag}`;
    const response = await fetchImpl(`https://api.github.com/repos/${env.GITHUB_REPOSITORY}/${resource}`, {
      method,
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${env.GITHUB_TOKEN}`,
        "X-GitHub-Api-Version": "2026-03-10",
        ...(body && { "Content-Type": "application/json" }),
      },
      ...(body && { body: JSON.stringify(body) }),
      signal: AbortSignal.timeout(30_000),
    });
    if (method === "GET" && response.status === 404) return null;
    if (!response.ok) throw new Error(`GitHub ${method} ${resource}: HTTP ${response.status}`);
    const result = await response.json();
    if (result.tag_name !== tag || result.draft || result.prerelease) {
      throw new Error(`Expected a published stable GitHub release for ${tag}.`);
    }
    return result;
  };
  const latestTag = async () => (await git("tag", "--merged", "HEAD", "--sort=-version:refname", "--list", "v*"))
    .split("\n").find(tag => stableTag.test(tag));
  const outputs = tag => ({ released: true, release_tag: tag, image_tag: tag.slice(1) });

  async function recover(tag, requireHead = false) {
    if (!stableTag.test(tag) || tag !== await latestTag()) {
      throw new Error("Recovery requires the latest stable tag reachable from main.");
    }
    const commit = await git("rev-parse", "--verify", `refs/tags/${tag}^{commit}`);
    if (requireHead && commit !== await git("rev-parse", "HEAD")) {
      throw new Error(`The failed release tag ${tag} does not point to HEAD.`);
    }
    const remoteTags = (await git("ls-remote", "--exit-code", "origin", `refs/tags/${tag}`, `refs/tags/${tag}^{}`))
      .split("\n").map(line => line.split(/\s+/u));
    const remoteCommit = remoteTags.find(([, ref]) => ref.endsWith("^{}"))?.[0] ?? remoteTags[0]?.[0];
    if (remoteCommit !== commit) throw new Error(`Remote tag ${tag} differs from the local tag.`);
    const version = tag.slice(1);
    const subject = await git("show", "-s", "--format=%s", commit);
    const files = await git("diff-tree", "--no-commit-id", "--name-only", "-r", commit);
    if (subject !== `chore(release): ${version} [skip ci]` || files !== "CHANGELOG.md") {
      throw new Error(`${tag} is not a changelog-only Semantic Release commit.`);
    }
    const changelog = await git("show", `${commit}:CHANGELOG.md`);
    const notes = changelog.split(/\n(?=#{1,2} \[)/u, 1)[0].trim();
    if (notes.match(/^#{1,2} \[([^\]]+)\]/u)?.[1] !== version) {
      throw new Error(`The changelog at ${tag} does not start with version ${version}.`);
    }

    const noteRef = `refs/notes/semantic-release-${tag}`;
    try {
      await git("ls-remote", "--exit-code", "origin", noteRef);
      await git("fetch", "--no-tags", "origin", `${noteRef}:${noteRef}`);
    } catch (error) {
      if (error.code !== 2) throw error; // ls-remote: this note does not exist yet.
    }
    let note;
    try {
      note = await git("notes", `--ref=${noteRef}`, "show", tag);
    } catch (error) {
      if (error.code !== 1 || !error.stderr.includes("no note found")) throw error;
      await git("-c", "user.name=semantic-release-bot", "-c", "user.email=semantic-release-bot@martynus.net",
        "notes", `--ref=${noteRef}`, "add", "-m", '{"channels":[null]}', tag);
      note = '{"channels":[null]}';
    }
    if (JSON.stringify(JSON.parse(note).channels) !== "[null]") {
      throw new Error(`Unexpected release channel in ${noteRef}; refusing to overwrite it.`);
    }
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        await git("push", "origin", `${noteRef}:${noteRef}`);
        break;
      } catch (error) {
        if (attempt === 3) throw error;
        console.warn(`Push of ${noteRef} failed (${attempt}/3); retrying.`);
        await sleep(attempt * 2000);
      }
    }
    if (!await github("GET", tag)) {
      await github("POST", tag, {
        tag_name: tag, target_commitish: commit, name: tag, body: notes,
        draft: false, prerelease: false, make_latest: "true",
      });
    }
    console.log(`Recovered ${tag} without changing its tag or release commit.`);
    return outputs(tag);
  }

  const previousTag = await latestTag();
  if (previousTag && !await github("GET", previousTag)) return recover(previousTag);

  let result;
  try {
    result = await release(releaseConfig, { cwd, env });
  } catch (error) {
    // Recover only the core pushNotes failure; other plugin/authentication errors still fail the job.
    const tag = error.command?.match(/^git push -- .+ refs\/notes\/semantic-release-(v\d+\.\d+\.\d+)$/u)?.[1];
    if (!tag) throw error;
    return recover(tag, true);
  }
  const tag = result?.nextRelease?.gitTag;
  if (!tag) return noRelease;
  if (!stableTag.test(tag) || !await github("GET", tag)) {
    throw new Error("Semantic Release did not publish the expected stable GitHub release.");
  }
  return outputs(tag);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!process.env.GITHUB_OUTPUT) throw new Error("GITHUB_OUTPUT is required.");
  const result = await runRelease();
  await appendFile(process.env.GITHUB_OUTPUT,
    Object.entries(result).map(([key, value]) => `${key}=${value}\n`).join(""));
}
