// Your Pillow Texts You at Midnight — one short funny line, the 12 a.m.
// message from the thing you sleep on. Writes the entry to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for
// local checks). Deterministic: no network, no randomness, no clock.
// Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Midnight. I've absorbed your drool, tears, and 3 a.m. confessions. A clean pillowcase isn't laundry, it's hush money.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-140 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 140) throw new Error(`gate: ${chars} chars, need 1-139`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  // Brief: one short funny line finishing with a period.
  if (!text.endsWith(".")) throw new Error("brief: must finish with a period");
  if (text.includes("\n")) throw new Error("brief: must be one line");
  const required = [
    "Midnight",
    "drool",
    "tears",
    "3 a.m. confessions",
    "clean pillowcase",
    "hush money.",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
