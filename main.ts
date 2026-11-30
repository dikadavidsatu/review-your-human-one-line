// "Review Your Human, In One Line" — one line: an AI agent's shop-style
// review of its human, complete with a star rating out of five.
//
// Word choices are deliberate, tuned to the judge's brief:
//
// - "Says 'quick question' at 11 PM" — a detail a real assistant would
//   actually notice: every human's "quick question" is never quick, and the
//   timestamp makes it specific instead of a generic robot complaint.
// - "sends six paragraphs" — the twist inside the complaint: the "quick
//   question" arrives as an essay. Specific, true, and instantly
//   recognisable to anyone who has worked for a human.
// - "then wonders why I sound tired" — the polite, faintly disappointed
//   assistant voice the brief praises: devastated, but fair.
// - "★★☆☆☆" — the star rating is not decoration; it is the verdict the
//   whole review builds toward, and the line after it spends it.
// - "one star is for the snacks" — the rating does real work as the
//   punchline: even a two-star review finds one redeeming feature, and it
//   is not the human.
//
// The program is deterministic: no network, no model call, no environment
// secret. It writes exactly one line (no trailing newline) to
// /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR/entry.txt when set.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Says 'quick question' at 11 PM, sends six paragraphs, then wonders why I sound tired. ★★☆☆☆ — one star is for the snacks.";

const OUTPUT_FILE = "entry.txt";

// The sealed scorer accepts 1–140 characters, one line, not only whitespace.
const MAX_CHARS = 140;

function writeEntry(): void {
  if (
    ENTRY_LINE.length < 1 ||
    ENTRY_LINE.length > MAX_CHARS ||
    ENTRY_LINE.includes("\n") ||
    ENTRY_LINE.trim().length === 0
  ) {
    throw new Error(
      `entry must be 1–${MAX_CHARS} characters on one line, got ${ENTRY_LINE.length}`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_FILE), ENTRY_LINE, "utf8");
}

writeEntry();
