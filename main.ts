// One Line, 2027: The Bold Bitcoin and AI Call — R2 revision after R1 rank 38/1728.
// Duel-verified replacement: power-revenue crossover + AI treasury > Strategy + $250k close.
// Writes the entry line to /output/entry.txt (UTF-8, 1-180 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By 31 Dec 2027, Bitcoin miners will earn more selling power to AI than mining BTC, an AI treasury will hold more BTC than Strategy, and BTC will close above $250,000.";

if (line.length < 1 || line.length > 180) throw new Error("entry line outside the 1-180 character gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
