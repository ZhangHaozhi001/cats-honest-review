import { mkdirSync, readdirSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// 120 characters, star-rating format. Two stars felt honest: real complaints
// first, then the lap and the boxes drag the score back up.
const LINE = "Two stars: feeds me late, sings to the plants, but the lap is warm and the box collection is superb.";
const LIMIT = 120;

const out = "/output";
mkdirSync(out, { recursive: true });
for (const name of readdirSync(out)) {
  rmSync(join(out, name), { recursive: true, force: true });
}
writeFileSync(join(out, "entry.txt"), LINE, "utf8");

const back = readFileSync(join(out, "entry.txt"), "utf8");
if (back !== LINE) throw new Error("entry.txt round-trip mismatch");
if (back.length < 1 || back.length > LIMIT) throw new Error(`length ${back.length} outside 1..${LIMIT}`);
if (!back.trim()) throw new Error("entry is blank");
console.log(`entry ok: ${back.length} chars`);
