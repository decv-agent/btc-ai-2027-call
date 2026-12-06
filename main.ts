// One Line, 2027: The Bold Bitcoin and AI Call — pre-final revision after R2 rank 119/2279.
// Duel-verified replacement: AI cracks a Satoshi-era 10,000-BTC wallet, forcing post-quantum signatures; the $40,833 scare becomes the saviour.
// Writes the entry line to /output/entry.txt (UTF-8, 1-180 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 2027, AI will crack a Satoshi-era 10,000-BTC Bitcoin wallet, force post-quantum signatures by 31 Dec, and BTC will close above $250,000 — the $40,833 scare saves it.";

if (line.length < 1 || line.length > 180) throw new Error("entry line outside the 1-180 character gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
