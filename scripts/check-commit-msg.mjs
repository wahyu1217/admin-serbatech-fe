// Memeriksa pesan commit. Dipanggil hook commit-msg dengan path file pesan sebagai argumen.
// Aturan: Conventional Commits dengan deskripsi, dan tanpa baris Co-Authored-By.
import { readFileSync } from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error(
    "Pemakaian: node scripts/check-commit-msg.mjs <file-pesan-commit>",
  );
  process.exit(2);
}

const lines = readFileSync(file, "utf8")
  .split(/\r?\n/)
  .filter((line) => !line.startsWith("#"));
const header = (lines.find((line) => line.trim().length > 0) ?? "").trim();
const body = lines.join("\n");

// Pesan otomatis Git (merge, revert) dibiarkan lewat.
if (/^(Merge|Revert) /.test(header)) process.exit(0);

const TYPES = [
  "feat",
  "fix",
  "docs",
  "style",
  "refactor",
  "perf",
  "test",
  "build",
  "ci",
  "chore",
  "revert",
];
const HEADER_PATTERN =
  /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\(([a-z0-9._-]+)\))?(!)?: (.+)$/;

const match = HEADER_PATTERN.exec(header);
const errors = [];

if (!match) {
  errors.push(
    `Format salah. Gunakan: <tipe>(<lingkup>): <deskripsi>, misal "feat(darkmode): create darkmode in every page".\n    Tipe yang boleh: ${TYPES.join(", ")}.`,
  );
} else {
  const description = (match[5] ?? "").trim();
  if (description.length < 10) {
    errors.push(
      "Deskripsi terlalu pendek. Tulis minimal 10 karakter yang menjelaskan perubahan.",
    );
  }
}
if (header.length > 100) errors.push("Baris pertama maksimal 100 karakter.");
if (/^\s*co-authored-by:/im.test(body)) {
  errors.push("Baris Co-Authored-By dilarang di pesan commit.");
}
if (/generated with .*claude/i.test(body)) {
  errors.push('Teks "Generated with Claude" dilarang di pesan commit.');
}

if (errors.length > 0) {
  console.error("\nCommit ditolak:");
  for (const message of errors) console.error(`  - ${message}`);
  console.error(`\nPesan kamu: "${header}"\n`);
  process.exit(1);
}
