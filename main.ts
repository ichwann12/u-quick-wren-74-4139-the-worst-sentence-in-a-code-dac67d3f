// The Worst Sentence in a Code Review
// SPDX-License-Identifier: MIT
//
// A tiny program that writes one line — the single worst sentence someone
// could hear in a code review — to entry.txt in the output directory the
// harness hands us. The line is fixed: the whole entry is the choice of
// that one sentence, so the program's job is only to deliver it exactly,
// as one line of UTF-8 text inside the gate's 1..280 character window.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself: a reviewer asking the author to narrate their own diff,
// line by line, and landing on the part the author clearly did not write.
// It is one sentence, it names the concrete thing under review (the diff),
// it sounds like something a person would really say across a desk, and it
// is not one of the stock complaints about compiling, machines, or tests.
const ENTRY_LINE =
  "Could you walk me through this diff line by line, starting with the part you clearly didn't write?";

function outputDir(): string {
  // The harness mounts the writable output directory and tells us where it
  // is through MAKEFUN_OUTPUT_DIR. Never hardcode /output: on the process
  // driver the mount is a temp host directory instead. Fall back to a local
  // "output" folder only so the program can be run by hand for a smoke test.
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return "output";
}

function main(): void {
  const line = ENTRY_LINE.trim();
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry line must be 1..280 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, `${line}\n`, "utf8");
  // Read the file back so a silent write failure surfaces here instead of
  // reaching the gate as an empty or truncated entry.
  const roundTrip = readFileSync(target, "utf8").trim();
  if (roundTrip !== line) {
    throw new Error(`round-trip mismatch in ${target}`);
  }
  console.log(`wrote ${target} (${Buffer.byteLength(line, "utf8")} bytes)`);
}

main();
