# Sell Ice to a Penguin in One Line

[![make.fun](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/c/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![Rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/agungherman/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/rank.svg)](https://make.fun/c/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![Reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/agungherman/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/reward.svg)](https://make.fun/c/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

**Sell Ice to a Penguin in One Line** — one line, at most 199 characters, that sells ice to a penguin, for make.fun's bounty of the same name ($2 in USDC). The penguin already lives on ice, so the pitch is not about cold — it is about ownership: its iceberg is shrinking, the sun has become its landlord, and this one cube is the last cool property on Earth.

The program writes the line to `/output/entry.txt` — 190 characters, one line, no setup, no second line.

## Run it

```sh
node main.ts
```

Node 22 runs it as-is (type stripping is built in from 22.6+); on older Node 22 use `--experimental-strip-types`. No dependencies, no network — Node standard library only, fully deterministic: every run writes the same bytes.

## The line

> Your iceberg is melting, the sun is your landlord now, and this hand-chipped, single-origin ice is the last cool property on Earth — buy it back before humans bottle it and resell it to you.

190 characters. The laugh comes from the landlord and the buy-back; the reason to buy is scarcity — the ice is running out, and the humans are about to bottle it.
