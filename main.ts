import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final review: product-review framing, three escalating complaints,
// and a verdict that doubles as the punchline before the rating.
const review =
  "Great graphics, free oxygen, but the tutorial never ends, sleep needs nightly charging, and every update adds back pain — would not human again ★★☆☆☆";

function checkLine(line) {
  const characters = [...line].length;
  if (characters < 1 || characters > 180) {
    throw new Error(`entry must be 1-180 characters, got ${characters}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  const words = line.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`entry must be 25 words or fewer, got ${words}`);
  }
  if (!/[★☆]{5}$/.test(line)) {
    throw new Error("entry must close with a five-star rating");
  }
  return characters;
}

const characterCount = checkLine(review);
const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
const payload = `${review}\n`;
writeFileSync(entryPath, payload, "utf8");

const readBack = readFileSync(entryPath, "utf8");
if (readBack !== payload) {
  throw new Error("read-back verification failed for entry.txt");
}

console.log(`Wrote ${characterCount}-character review to ${entryPath}`);
console.log(review);
