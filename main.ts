// SPDX-License-Identifier: MIT
// The Worst Sentence in a Code Review — make.fun entry.
// Writes the single worst sentence you could hear in a code review
// to entry.txt in the harness-provided output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Could you walk me through this diff line by line, starting with the part you clearly didn't write?";

function main(): void {
  // The harness mounts its directories as environment variables; never
  // assume a fixed path, so the program works in any sandbox.
  // Empty-string env values fall back too, so a harness that exports the
  // variable but leaves it blank still gets a working directory.
  const outputDir =
    process.env.MAKEFUN_OUTPUT_DIR ||
    process.env.OUTPUT_DIR ||
    "output";

  const text = LINE.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
  console.log(`wrote entry.txt (${text.length} chars) to ${outputDir}`);
}

main();
