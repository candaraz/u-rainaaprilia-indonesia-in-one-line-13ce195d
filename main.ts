// Indonesia in One Line — v2 (food angle; v1 was Komodo/sunrise beach).
// Writes the single promotional line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Runs on Node 22 (type stripping): `node main.ts`.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Sit on a plastic stool in Yogyakarta at midnight, sate smoke in the air, and eat the best chicken skewers of your life for less than a dollar.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
console.log(`Wrote ${ENTRY_TEXT.length} characters to ${join(outDir, "entry.txt")}`);
