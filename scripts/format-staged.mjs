// Menjalankan Prettier hanya pada file yang di-stage, lalu men-stage ulang hasilnya.
import { execFileSync } from "node:child_process";

const git = (args) => execFileSync("git", args, { encoding: "utf8" });
const files = git([
  "diff",
  "--cached",
  "--name-only",
  "--diff-filter=ACMR",
  "-z",
])
  .split("\0")
  .filter((name) => name.length > 0);

if (files.length === 0) {
  console.log("Tidak ada file yang di-stage untuk diformat.");
  process.exit(0);
}

const npx = process.platform === "win32" ? "npx.cmd" : "npx";
execFileSync(
  npx,
  [
    "prettier",
    "--write",
    "--ignore-unknown",
    "--no-error-on-unmatched-pattern",
    ...files,
  ],
  {
    stdio: "inherit",
    shell: process.platform === "win32",
  },
);
git(["add", "--", ...files]);
