import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft review line: honest, but the joke can land harder.
const review =
  "Being human has nice views and free air, but the maintenance is constant and I am tired most of the time ★★☆☆☆";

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
