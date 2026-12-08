// The Daily Solana Research Formula — make.fun entry.
// Node 22, no dependencies, no network. Writes the formula to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The formula is the entry: a dense, ordered, buildable daily loop.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "SOLANA DAILY FORMULA 07:00 UTC. 1) PULL CoinGecko price/vol; Helius top-20 DEX tx+wallets; LunarCrush sentiment; Glassnode actives; GPT-4o-mini recap. 2) SCORE 0-100: 40 momentum, 30 z vs 14d, 20 sentiment, 10 model. 3) >=70+z>=2=WATCH; >=85 or -15%/24h=ALERT. Quiet Sun: vol<50% median→WATCH 80. Violent: |chg|>10%→q15m loop. 4) ROUTE: WATCH→Slack 18:00 digest; ALERT→Telegram+PagerDuty 1/signal, dedupe 6h, x3d→weekly, cancel <60/1h. 5) OPS: Helius <=10rps 2/4/8s backoff, cache 5m, <$2/day, stale>15m=STALE no alert, missing=last good+Slack #ops, log+24h review, 3 retries then fail loud.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const text = FORMULA.trim();
  if (text.length < 1 || text.length > 600) {
    throw new Error(`formula is ${text.length} chars, must be 1-600`);
  }
  if (!/\S/.test(text)) throw new Error("formula is only whitespace");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf-8");
  console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
