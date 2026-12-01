// Release Notes From Real Life — make.fun entry
// Writes one brutally honest changelog line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "v31.0: 'Early night' moved to 22:30 for the 31st time. Actual shutdown 01:12, after 47 minutes of vertical scrolling in the dark.";

// Gate: entry.txt must be UTF-8 text of 1 to 160 characters, not only white space.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`gate: entry is ${chars} characters, need 1-160`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry is only white space");
  }
}

function writeEntry(): void {
  checkGate(entry);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
}

writeEntry();
