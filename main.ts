import { mkdirSync, writeFileSync } from "node:fs";

// Name the Final Boss (u-shino-name-the-final-boss-bba81f6d)
// The entry is one original final boss name, 1-3 words and nothing else.
// Chosen name: "The Last Toll" — the final price every hero pays.
// "Toll" is doing triple work: the bell that rings the end, the price
// exacted at the gate, and the death count. The last toll ever rung is
// the last encounter's title: short (13 bytes), said aloud it lands
// like a bell, and it implies the whole legend — everyone before you
// paid it — without explaining itself.
const NAME = "The Last Toll";

// Gate self-check (mirrors the sealed scorer): 1-60 chars, 1-3 words,
// not only whitespace. Fail loudly instead of writing an invalid entry.
const words = NAME.trim().split(/\s+/);
if (NAME.length < 1 || NAME.length > 60 || words.length < 1 || words.length > 3) {
  throw new Error(`invalid boss name: ${JSON.stringify(NAME)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NAME, "utf8");
