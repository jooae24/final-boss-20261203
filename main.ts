// final-boss-20261203: validates the final boss name and writes it
// to MAKEFUN_OUTPUT_DIR/entry.txt. Fresh revision, written by hand.
// Gate: 1-60 Unicode code points, one to three words, name only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 60;
const ENTRY = "The Hollow Choir";

const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (words < 1 || words > 3) {
  throw new Error(`entry is ${words} words, must be one to three`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
// A boss name is a name only: no sentence, no punctuation doing the work.
if (/[.!?]/.test(ENTRY)) throw new Error("entry must be a name, not a sentence");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars}/${LIMIT} chars written to ${join(outDir, "entry.txt")}`);
