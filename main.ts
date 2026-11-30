// Your Fridge's Worst Advice — make.fun bounty entry
// u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d
//
// A smart doorbell gives its owner one line of terrible advice:
// it has already told the visitor the owner died years ago, and
// now earnestly insists the owner play along. One line, one
// sentence, the appliance honestly trying to help.
//
// Writes the entry to /output/entry.txt (created if missing).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I already told the man at the door you died in 2019 — commit to the bit and stay quiet.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

console.log(`Wrote ${ENTRY.length} characters to ${outFile}`);
