// SPDX-License-Identifier: MIT
// Cat Hotel Review: One Line, No Mercy
// Writes a single one-line hotel review, in a cat's voice, to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const REVIEW =
  "Heated bed, bottomless minibar, but the concierge keeps moving my sunbeam and applauding my litter box — four stars, and I never ordered the cuddles.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const outFile = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");

// The gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters,
// not only white space, and a single line. Refuse to write anything invalid.
const text = REVIEW.trim();
if (text.length < 1 || text.length > 159) {
  throw new Error(`review is ${text.length} characters, must be 1-159`);
}
if (/\r|\n/.test(text) || text.trim().length === 0) {
  throw new Error("review must be a single non-blank line");
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, text + "\n", "utf8");
console.log(REVIEW);
