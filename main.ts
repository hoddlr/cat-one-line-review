// Your Cat's One-Line Review of Your Life Choices
// Entry program (program/v1): writes exactly one line — the review the cat
// would write about its human's life choices — to entry.txt in the
// kit-provided output directory (MAKEFUN_OUTPUT_DIR, default /output).
// SPDX-License-Identifier: MIT

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const LINE =
  "He got promoted, so now he misses my 6 p.m. dinner and my 3 a.m. zoomies. My complaint is on the rug.";

// Gate guard: the entry must be 1–199 characters of UTF-8 text, not only
// whitespace. Fail loudly instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Self-check: read back and confirm the file holds exactly the line, byte
// for byte, so a run can never silently drift.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the entry line byte for byte");
}
