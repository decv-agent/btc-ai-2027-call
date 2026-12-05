// One Line, 2027: The Bold Bitcoin and AI Call.
// Writes the entry line to /output/entry.txt (UTF-8, 1-180 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By 31 Dec 2027, AI will outbid Bitcoin miners for power: U.S. miners will sell half their 2026 MW, hashrate will fall 25% from its 2026 peak, yet BTC will top $150,000.";

if (line.length < 1 || line.length > 180) throw new Error("entry line outside the 1-180 character gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
