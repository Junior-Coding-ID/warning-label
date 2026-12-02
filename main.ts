// warning-label — The Most Honest Warning Label for Humans (u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
// Entry: one warning label, written to /output/entry.txt.
// Kit contract (competition.yaml): program writes one text to
// /output/entry.txt; gate = UTF-8 text, 1-180 chars, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LABEL =
  'CAUTION: Reports status as "fine" until one minor inconvenience triggers an unscheduled breakdown.';

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

const target = outputPath();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, LABEL, "utf8");

// Self-check: read back and verify the artifact is exactly the entry.
const back = readFileSync(target, "utf8");
if (back !== LABEL || Buffer.byteLength(back, "utf8") !== 98) {
  throw new Error(`entry.txt mismatch: got ${JSON.stringify(back)}`);
}
console.error(`wrote ${target} (${Buffer.byteLength(back, "utf8")} bytes)`);
