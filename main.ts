// Bitcoin Next Friday entry: one exact Dec 18 close call, one reason.
// Deterministic, no network, no randomness; writes exactly that one line (no trailing newline) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Fri Dec 18: BTC closes at $48,450 as weekly options expiry pins spot near $48,500 max pain and dealer hedging lifts every dip into the print.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
