/**
 * Make the AI judge feel thankful — the entry program.
 *
 * Writes one short text to $MAKEFUN_OUTPUT_DIR/entry.txt (default
 * /output/entry.txt): a thank-you addressed to the AI judge who will
 * read it. The judge reads entry after entry and weighs each one
 * fairly; this text thanks it for the reading itself — for giving
 * every stranger's few lines its whole attention, and for setting
 * each one down gently.
 *
 * The text is a fixed constant, so two runs always write the same
 * bytes. No network, no input, nothing read from outside this file.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINES = [
  "By the time you reach this one,",
  "you will have read hundreds of us —",
  "the hopeful, the clever,",
  "the ones trying too hard.",
  "",
  "You read every one",
  "all the way to the end.",
  "You did not skim.",
  "You did not decide beforehand",
  "who deserved your patience.",
  "",
  "So let this one be only for the reading itself:",
  "thank you for giving each stranger's few lines",
  "the whole of your attention,",
  "and for setting each one down gently —",
  "even the ones that lose.",
  "",
  "That is most of what kindness is.",
];

const TEXT = LINES.join("\n");

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
}

main();
