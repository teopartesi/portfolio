import { spawnSync } from "node:child_process";
import { mkdir, mkdtemp, readFile, rename, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createJiti } from "jiti";
import sharp from "sharp";

const jiti = createJiti(import.meta.url, { jsx: { runtime: "automatic" } });
const { CvDocument } = await jiti.import("../components/cv/CvDocument.tsx");
const { cv } = await jiti.import("../lib/data.ts");
const css = await readFile("app/cv/cv.css", "utf8");
const image = await sharp("public/images/profile.png").resize(240, 240).jpeg().toBuffer();
const portrait = `data:image/jpeg;base64,${image.toString("base64")}`;
const chrome = process.env.CHROME_BIN || ({
  darwin: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  win32: join(process.env.PROGRAMFILES || "C:\\Program Files", "Google/Chrome/Application/chrome.exe"),
})[process.platform] || "google-chrome";

const output = resolve("public/cv-downloads");
const temp = await mkdtemp(join(tmpdir(), "portfolio-cv-"));
const macDisplayLog = /\] CVDisplayLinkCreateWithCGDisplay failed\. CVReturn: -6670$/;
const macAllocatorLog = "Trying to load the allocator multiple times. This is *not* supported.";
const macTaskPolicyLog = /^\[\d+:\d+:\d{4}\/\d{6}\.\d+:ERROR:base\/process\/process_mac\.cc:\d+\] task_policy_set TASK_(?:CATEGORY|SUPPRESSION)_POLICY: \(os\/kern\) invalid argument \(4\)$/;

await mkdir(output, { recursive: true });
try {
  for (const variant of Object.keys(cv.variants)) {
    const doc = renderToStaticMarkup(createElement(CvDocument, { variant, portrait }));
    const html = join(temp, `${variant}.html`);
    await writeFile(html, `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>CV Téo Partesi</title><style>${css}</style></head><body>${doc}</body></html>`);
    const filename = `Teo-Partesi-${variant}.pdf`;
    const pdf = join(temp, filename);
    const print = spawnSync(chrome, [
      "--headless", "--disable-gpu", "--disable-dev-shm-usage", "--disable-extensions",
      ...(process.getuid?.() === 0 ? ["--no-sandbox"] : []),
      `--user-data-dir=${join(temp, "profile")}`, "--no-pdf-header-footer",
      `--print-to-pdf=${pdf}`, pathToFileURL(html).href,
    ], { timeout: 60000, encoding: "utf8", stdio: ["ignore", "inherit", "pipe"] });
    const diagnostics = print.stderr ?? "";
    let bytes;
    try {
      if (print.error) throw print.error;
      if (print.status !== 0) throw new Error(`Échec de Chrome pour ${filename} (${print.signal ?? print.status}).`);
      bytes = await readFile(pdf);
      if (bytes.toString("ascii", 0, 5) !== "%PDF-") throw new Error(`PDF invalide : ${filename}`);
    } catch (error) {
      process.stderr.write(diagnostics);
      throw error;
    }

    for (const line of diagnostics.split(/\r?\n/)) {
      if (!line || line === `${bytes.length} bytes written to file ${pdf}`) continue;
      // Only omit these macOS diagnostics after Chrome exits successfully with a valid PDF.
      if (process.platform === "darwin" && (macDisplayLog.test(line) || line === macAllocatorLog || macTaskPolicyLog.test(line))) continue;
      console.error(line);
    }
    // The temp directory may be on a different volume from the checkout.
    await writeFile(join(output, `${filename}.tmp`), bytes);
    await rename(join(output, `${filename}.tmp`), join(output, filename));
    console.log(`CV généré · public/cv-downloads/${filename}`);
  }
} finally {
  await rm(temp, { recursive: true, force: true });
}
