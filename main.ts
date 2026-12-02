// The Houseplant's Complaint, One Line — a make.fun entry.
//
// A thirsty houseplant texts its owner after a week without water.
// The whole entry is that one text message: no set-up, no stage
// directions, just what appears on the owner's phone. This program
// writes exactly that line to the output file the grader reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Day seven, and the plant has stopped waiting politely: it ate its
// own dead leaves for moisture, and the last word is the accusation.
const ENTRY =
  "Day seven. I have eaten my own dead leaves for moisture. They tasted like your promises.";

// The competition's own rules, checked here before anything is written:
// one line, 1 to 140 characters, at most 20 words.
const wordCount = ENTRY.trim().split(/\s+/).length;
if (ENTRY.includes("\n") || ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be a single line of 1-140 characters, got ${ENTRY.length}`);
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (wordCount > 20) {
  throw new Error(`entry must be at most 20 words, got ${wordCount}`);
}

function resolveOutputDir(): string {
  const fromEnvironment = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnvironment !== undefined && fromEnvironment.length > 0) {
    return fromEnvironment;
  }
  // Local fallback only: resolve next to this file, never a bare relative path.
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

const outputDir = resolveOutputDir();
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters (${wordCount} words) to ${entryPath}`);
