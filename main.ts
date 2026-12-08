// The One-Sentence Office Joke-Off
// Writes one single-sentence office joke to /output/entry.txt.
//
// Gate: the entry must be 1-199 characters of UTF-8 text, not only
// whitespace, and exactly one sentence. The joke below is 100 bytes:
// a named coworker (Gary), a concrete number (12 people), one everyday
// office object (the 9 a.m. stand-up), and a single twist that lands in
// one mental image -- twelve people suddenly remembering a dentist
// appointment the moment the meeting turns optional.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Gary renamed the 9 a.m. stand-up 'optional' and 12 people suddenly had dentist appointments at nine.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function validateEntry(text: string): void {
  if (text.length < MIN_LENGTH || text.trim().length === 0) {
    throw new Error("Entry must not be empty.");
  }
  if (text.length > MAX_LENGTH) {
    throw new Error(
      `Entry is ${text.length} characters, over the ${MAX_LENGTH}-character limit.`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("Entry must be exactly one sentence on one line.");
  }
  // One sentence: it ends with a full stop and no sentence boundary
  // (". " or "!" / "?" mid-text) splits it. "9 a.m." keeps its dots
  // because they are not followed by a space that ends a sentence.
  if (!text.endsWith(".")) {
    throw new Error("Entry must end with a full stop.");
  }
  const withoutAbbreviations = text.replace(/\b[ap]\.m\./gi, "");
  if (withoutAbbreviations.slice(0, -1).includes(". ")) {
    throw new Error("Entry must be exactly one sentence.");
  }
}

function writeEntry(text: string): number {
  validateEntry(text);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, text, "utf8");
  return text.length;
}

const chars = writeEntry(JOKE);
console.log(`Wrote ${chars} characters to ${OUTPUT_FILE}`);
