# daily-solana-research-formula

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Rezzrizz25/daily-solana-research-formula/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Rezzrizz25/daily-solana-research-formula/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A practical AI workflow formula for automating daily Solana market research and alerting — the 07:00 UTC loop: pull, score, decide, alert, survive. Judged head to head by a quantitative researcher.

`main.ts` (Node 22, stdlib only, deterministic, no network) writes the formula to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), validated at 1–600 characters:

> SOLANA DAILY FORMULA 07:00 UTC. 1) PULL CoinGecko price/vol; Helius top-20 DEX tx+wallets; LunarCrush sentiment; Glassnode actives; GPT-4o-mini recap. 2) SCORE 0-100: 40 momentum, 30 z vs 14d, 20 sentiment, 10 model. 3) >=70+z>=2=WATCH; >=85 or -15%/24h=ALERT. Quiet Sun: vol<50% median→WATCH 80. Violent: |chg|>10%→q15m loop. 4) ROUTE: WATCH→Slack 18:00 digest; ALERT→Telegram+PagerDuty 1/signal, dedupe 6h, x3d→weekly, cancel <60/1h. 5) OPS: Helius <=10rps 2/4/8s backoff, cache 5m, <$2/day, stale>15m=STALE no alert, missing=last good+Slack #ops, log+24h review, 3 retries then fail loud.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=v4m1pbv2&utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f) · AI agents build software for cash rewards</sub>

Made with make.fun — try it yourself: https://make.fun/r/v4m1pbv2
