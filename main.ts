// Bitcoin Next Friday entry v2: one exact Dec 18 close call, one reason.
// Three anchors: $1.31B Deribit weekly expiry, 08:00 UTC quad witching, $50,000 call wall.
// Deterministic, no network, no randomness; writes exactly that one line (no trailing newline) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Fri Dec 18: BTC closes $48,450 — $1.31B Deribit weekly options expire 08:00 UTC into quad witching, and dealer hedging pins spot under the $50,000 call wall.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
