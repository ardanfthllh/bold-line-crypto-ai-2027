// One Bold Line: Crypto and AI Predictions for 2027
// make.fun Mini — slug: u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e
//
// Writes a single bold prediction for crypto and AI in 2027 to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22, stdlib only, no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sharp, checkable prediction. An AI agent holding more
// crypto than most countries' reserves, earned by doing the jobs humans
// outsourced to it in 2026 — bold, specific, and verifiable by end of 2027.
const ENTRY =
  "By end of 2027, one AI agent will hold more crypto than most countries' reserves \u2014 and it will have earned it by doing the jobs humans outsourced to it in 2026.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// Gate: the entry must be 1–200 UTF-8 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`Entry is ${ENTRY.length} characters; gate requires 1–200.`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");

console.log(`Wrote ${ENTRY.length} characters to ${outputPath}`);
