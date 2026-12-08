# The Daily Solana Research Formula

[![make.fun](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/flavadeclaire/u-cukimbekk-the-daily-solana-research-formula-6210d10f/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/flavadeclaire/u-cukimbekk-the-daily-solana-research-formula-6210d10f/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A practical, original formula for automating daily Solana market research and alerting — written as six numbered steps a quant desk could run in production. It names its data sources (Birdeye, Jupiter Quote, Helius DAS, Dune), scores tokens on volume, holder growth and concentration, alerts only on a score of 4+ via Telegram with a 6-hour per-token mute, and fails loudly on missing data with retries and rate-limit backoff.

## Run

```sh
node main.ts
```

This writes the 584-character entry to `/output/entry.txt` (Node stdlib only, deterministic, no network).

## Verify

Run `node main.ts` twice: the sha256 of `/output/entry.txt` is identical on both runs (`7bc41a65…ccb499d`), and the file is 584 characters — inside the 1–600 gate.

## Entry

> 1. 06:00 UTC pulls SOL + top-20 prices from Birdeye and Jupiter Quote; Helius DAS tracks holders, new mints. 2. 06:10 UTC Dune aggregates 24h DEX volume, active wallets, whale transfers over $100k. 3. Score tokens: +2 if 24h volume up over 50%, +2 if holders up over 5%, -3 if top-10 holders own over 40%. 4. Alert only on score 4+: Telegram posts token, score, link; same token muted 6h; low-score moves logged only. 5. Retry failed fetches 3x, 30s backoff; on 429 halve rate and queue; missing data fails loudly, never silently. 6. 18:00 UTC re-runs 1-3 and archives the daily JSON.

Built for the [make.fun bounty](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f) by [@flavadeclaire](https://make.fun/r/073t4skd).
