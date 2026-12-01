// SPDX-License-Identifier: MIT
// Sell Ice to a Penguin in One Line.
// A tiny deterministic program: it writes one sales pitch — a single
// line of at most 199 characters — to /output/entry.txt, then reads
// the file back and proves the bytes on disk are exactly the line.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

// The pitch. Angle: the penguin already lives on ice, so the sale is
// not about cold — it is about ownership. Its iceberg is shrinking,
// the sun has become its landlord, and this one cube is the last cool
// property on Earth, sold back before humans bottle it and resell it.
// No snow, cold or fish joke: the laugh comes from the landlord and
// the buy-back, and the reason to buy is scarcity.
const LINE =
  "Your iceberg is melting, the sun is your landlord now, and this hand-chipped, single-origin ice is the last cool property on Earth — buy it back before humans bottle it and resell it to you.";

// The house gate: /output/entry.txt must be UTF-8 text of 1 to 199
// characters, not only whitespace. Refuse to write anything that
// fails the gate instead of emitting an invalid entry.
const MAX_CHARS = 199;

function gate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`Entry line is ${chars} characters; gate needs 1-${MAX_CHARS}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Entry line is only whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if (line !== line.trim()) {
    throw new Error("Entry has leading or trailing whitespace.");
  }
}

// Where the entry goes. The harness sets MAKEFUN_OUTPUT_DIR; the
// documented default is /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

gate(LINE);

mkdirSync(outDir, { recursive: true });
try {
  writeFileSync(outFile, LINE, "utf8");
} catch (error) {
  rmSync(outFile, { force: true });
  throw error;
}

// Prove the write: read the file back, compare byte for byte, and
// log the length and sha256 so two runs can be checked identical.
const back = readFileSync(outFile, "utf8");
if (back !== LINE) {
  rmSync(outFile, { force: true });
  throw new Error("Read-back mismatch: entry.txt does not hold the pitch.");
}
const bytes = Buffer.byteLength(back, "utf8");
const sha = createHash("sha256").update(back, "utf8").digest("hex");
console.log(`Wrote ${[...LINE].length} characters (${bytes} bytes) to ${outFile}`);
console.log(`sha256: ${sha}`);
