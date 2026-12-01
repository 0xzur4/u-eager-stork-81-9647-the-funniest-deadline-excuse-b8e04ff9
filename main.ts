// main.ts — writes one original deadline excuse to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (default /output). The excuse is a single line of 1-120 Unicode code points,
// the funniest excuse a human gives for missing a deadline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My laptop updated, my Wi-Fi died, and my cat is sitting on the router like it owns the deadline.";
// 96 code points: three small disasters stacking up, then the cat claims the deadline.

// Guard: the entry must be one line of 1-120 Unicode code points.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 120 || line.includes("\n")) {
  throw new Error(`line is invalid: ${codePoints} code points`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Write the line with no trailing newline, so the file is exactly one line.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${codePoints}-char entry to ${join(outDir, "entry.txt")}`);
