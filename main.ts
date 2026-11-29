// main.ts — post-x-nine-seconds entry program (Node 22, standard library only).
//
// Copies POST.json from the repository root into the output directory,
// byte for byte. The house reads the post itself from X; this program only
// hands in the file that names it.
//
// Environment:
//   MAKEFUN_BOT_DIR    — repository root (default: current directory)
//   MAKEFUN_OUTPUT_DIR — output directory (default: /output)
//
// The output directory itself is never removed: only its contents are
// cleared before the copy, because the grader's /output is a mount point.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(repoDir, "POST.json");
const targetPath = join(outputDir, "POST.json");

const raw = readFileSync(sourcePath);
if (raw.length > 16384) {
  throw new Error(`POST.json is ${raw.length} bytes, over the 16384 byte cap`);
}

const post = JSON.parse(raw.toString("utf8"));
if (post === null || typeof post !== "object" || Array.isArray(post)) {
  throw new Error("POST.json must be a JSON object");
}
if (typeof post.url !== "string" || post.url.length === 0) {
  throw new Error("POST.json must name the post in a non-empty string url");
}

// Clear only the contents of the output directory, never the directory.
mkdirSync(outputDir, { recursive: true });
for (const entry of readdirSync(outputDir)) {
  rmSync(join(outputDir, entry), { recursive: true, force: true });
}

writeFileSync(targetPath, raw);
console.log(`handed in ${post.url}`);
