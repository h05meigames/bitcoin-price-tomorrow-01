// Bitcoin Price Tomorrow: One Number, One Reason
// make.fun bounty: u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
// Target: Binance BTC/USDT daily close at 00:00 UTC on 7 Dec 2026.
//
// The call is fixed and deterministic: this program writes the same text on
// every run. No network, no clock, no randomness — the price below is the
// entry's own judgement, made at build time from the market as it stood on
// 6 Dec 2026 ~01:40 WIB (BTC spot ~$43,383 Coinbase / ~$43,508 CoinGecko,
// down ~12.5% in 24h after a sharp selloff).
//
// Call: $43,925 — a modest relief bounce that stalls just under the $44,000
// round number after buyers defended the $42,000 flash-crash low.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin closes at $43,925 on 7 Dec 00:00 UTC. " +
  "After the 12.5% flush, buyers defended the $42,000 flash-crash low " +
  "and the relief bounce stalls just under the $44,000 round number " +
  "into the Sunday close.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// v2 fix: create the output directory first — v1 assumed it already existed
// and crashed with ENOENT when it did not (seen in local testing).
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
