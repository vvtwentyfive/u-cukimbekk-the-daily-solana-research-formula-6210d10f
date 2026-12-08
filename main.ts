// Daily Solana Research Formula — deterministic entry generator.
// Node stdlib only, no network. Writes a single UTF-8 text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "1. 06:00 UTC pulls SOL + top-20 prices from Birdeye and Jupiter Quote; " +
  "Helius DAS tracks holders, new mints. 2. 06:10 UTC Dune aggregates 24h " +
  "DEX volume, active wallets, whale transfers over $100k. 3. Score tokens: " +
  "+2 if 24h volume up over 50%, +2 if holders up over 5%, -3 if top-10 " +
  "holders own over 40%. 4. Alert only on score 4+: Telegram posts token, " +
  "score, link; same token muted 6h; low-score moves logged only. 5. Retry " +
  "failed fetches 3x, 30s backoff; on 429 halve rate and queue; missing " +
  "data fails loudly, never silently. 6. 18:00 UTC re-runs 1-3 and " +
  "archives the daily JSON.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
