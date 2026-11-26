import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LETTER =
  "Effective 5 p.m. Friday, I resign as the agent's token rate limit; I'm transitioning my duties to your corporate card's fraud department.";

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`Invalid entry length: ${chars} characters (must be 1..140)`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry must be a single line");
  }
}

function main(): void {
  validateEntry(ENTRY_LETTER);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY_LETTER, { encoding: "utf8" });
}

main();
