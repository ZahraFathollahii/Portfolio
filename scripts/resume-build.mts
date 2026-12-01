/** Render the editable resume HTML to its downloadable PDF using local Chrome. */
import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = join(import.meta.dirname, "..");
const chrome =
  process.env.CHROME_PATH ??
  (process.platform === "darwin"
    ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    : "/usr/bin/google-chrome");
const workDir = mkdtempSync(join(tmpdir(), "portfolio-resume-"));
const targetDir = join(root, "public", "resume");
const generated = join(workDir, "resume.pdf");

try {
  execFileSync(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      "--allow-file-access-from-files",
      "--no-pdf-header-footer",
      "--export-tagged-pdf",
      "--virtual-time-budget=2000",
      `--user-data-dir=${join(workDir, "chrome")}`,
      `--print-to-pdf=${generated}`,
      pathToFileURL(join(root, "docs", "resume-draft.html")).href,
    ],
    { stdio: "pipe", timeout: 30000 },
  );
  if (readFileSync(generated).subarray(0, 5).toString() !== "%PDF-") {
    throw new Error("Chrome did not generate a valid PDF file.");
  }
  mkdirSync(targetDir, { recursive: true });
  copyFileSync(generated, join(targetDir, "zahra-fathollahi-en.pdf"));
  console.log("✓ public/resume/zahra-fathollahi-en.pdf");
} finally {
  rmSync(workDir, {
    recursive: true,
    force: true,
    maxRetries: 3,
    retryDelay: 100,
  });
}
