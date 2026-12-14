import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Mirror note: a tease the reader can see in the glass right now,
// flipped into warmth so the joke lands as affection, not a jab.
const greeting = "Morning, gorgeous:";
const tease = "the toothpaste on your chin is not a look,";
const flip = "but the way you keep showing up absolutely is.";
const beats = [greeting, tease, flip];
const entry = beats.join(" ");
// Tease must come before the warm flip, or the note reads as an insult.
if (entry.indexOf("toothpaste") > entry.indexOf("showing up"))
  throw new Error("gate: warm flip must follow the tease");

// Gate: one line, 1-140 characters, addressed to the morning reader.
if (entry.includes("\n")) throw new Error("gate: entry must be one line");
if (!entry.startsWith("Morning")) throw new Error("gate: note must greet");
for (const beat of ["toothpaste", "showing up"])
  if (!entry.includes(beat)) throw new Error(`gate: missing beat ${beat}`);
if (entry.length < 1 || entry.length > 140)
  throw new Error(`gate: ${entry.length} chars outside 1-140`);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644); // umask would otherwise strip it to 640
console.log(`wrote ${entry.length} chars to ${out}`);
