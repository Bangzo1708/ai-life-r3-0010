// One Line, Real Laughs: Life With AI Assistants
// A single deterministic entry: no randomness, no network, no dependencies.
// The joke uses the paired-receipt pattern: concrete numbers first,
// then a closing twist that lands the verdict.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARACTERS = 140;

// Three candidate angles were weighed before choosing this line:
// over-helpful reminders, an assistant that knows too much, and
// outsourced excuses. The excuse angle won: it is the most specific
// everyday scene, and the numbers set up the final reversal.
const drafts = 47;
const tones = 3;
const truths = 1;

// "Late excuses" names the everyday scene up front, so the closing
// reversal — late because of the excuse itself — lands instantly.
const entry =
  `I outsourced my late excuses to AI: ${drafts} drafts, ${tones} tones, ` +
  `${truths} truth — I was late because I was polishing the excuse.`;

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("Entry must not be empty.");
  }
  if (line.length > MAX_CHARACTERS) {
    throw new Error(
      `Entry is ${line.length} characters; the limit is ${MAX_CHARACTERS}.`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be exactly one line.");
  }
}

function main(): void {
  validate(entry);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, entry + "\n", "utf8");
}

main();
