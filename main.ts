import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line promoting Indonesia to the world, for the make.fun competition
// "Indonesia in One Line" (u-rainaaprilia-indonesia-in-one-line-13ce195d).
// Chosen by a 16-candidate pairwise tournament across 5 angles
// (beach, mountain, food, culture, booking hook): the Komodo dragon line
// won — one concrete thing you can stand in front of, found nowhere else
// on earth, with the flight made to feel close.
const ENTRY_TEXT = "Stand on a Komodo beach at sunrise while a dragon crosses the sand in front of you — the only place on earth this happens, and it's one flight away.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
