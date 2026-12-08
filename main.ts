// One Bold Line: Crypto and AI Predictions for 2027
//
// This program writes exactly one line to /output/entry.txt (or to
// $MAKEFUN_OUTPUT_DIR/entry.txt when that is set): a bold, specific,
// checkable prediction about how crypto and AI compound during 2027.
//
// The prediction: by October 2027 the first large AI-to-AI deal closes
// entirely in stablecoins — one autonomous agent buying GPU compute from
// another, settled on-chain, with no human signature and no bank in the
// loop. It is bold (no such deal has happened at that scale), specific
// (a month, a dollar figure, a named asset, a named mechanism), and
// checkable (the transaction, if it happens, is visible on-chain).
//
// Before writing anything, verifyGate() checks the line against the
// competition's own bar: one line, 1-200 characters, names both crypto
// and AI, commits to a concrete 2027 outcome with a figure, and carries
// no slogan-shaped hedging. A line that fails the gate exits non-zero
// and writes nothing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "In October 2027, an AI agent will pay another AI agent $100M in stablecoins for GPU compute, on-chain, with no human and no bank touching the deal.";

const CRYPTO_TERMS = ["stablecoin", "on-chain", "crypto", "token", "blockchain", "wallet"];
const AI_TERMS = ["ai agent", "artificial intelligence", "llm", "model"];
const SLOGAN_WORDS = [
  "revolution",
  "future is",
  "change everything",
  "to the moon",
  "paradigm",
  "new era",
  "game-changer",
];

function verifyGate(line: string): string[] {
  const failures: string[] = [];
  if (line.length < 1 || line.length > 200) {
    failures.push(`length ${line.length} is outside the 1-200 character gate`);
  }
  if (line.trim() !== line || line.includes("\n") || line.includes("\r")) {
    failures.push("must be exactly one line with no surrounding whitespace");
  }
  const lower = line.toLowerCase();
  if (!CRYPTO_TERMS.some((term) => lower.includes(term))) {
    failures.push("must mention crypto");
  }
  if (!AI_TERMS.some((term) => lower.includes(term))) {
    failures.push("must mention AI");
  }
  if (!line.includes("2027")) {
    failures.push("must name 2027");
  }
  if (!/\$\d+/.test(line)) {
    failures.push("must commit to a concrete figure");
  }
  const slogan = SLOGAN_WORDS.find((word) => lower.includes(word));
  if (slogan) {
    failures.push(`slogan wording rejected: "${slogan}"`);
  }
  return failures;
}

function main(): void {
  const failures = verifyGate(PREDICTION);
  if (failures.length > 0) {
    for (const failure of failures) {
      console.error(`verifyGate: ${failure}`);
    }
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), PREDICTION, "utf8");
  console.log(PREDICTION);
}

main();
