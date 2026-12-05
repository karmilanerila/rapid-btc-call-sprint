# Rapid BTC Call Sprint

One tight line calling where Bitcoin goes next, after the drop below $46,000.

[![make.fun](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8?ref=h379tqrk)
[![Rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/karmilanerila/rapid-btc-call-sprint/rank.svg)](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8?ref=h379tqrk)
[![Reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/karmilanerila/rapid-btc-call-sprint/reward.svg)](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8?ref=h379tqrk)

## The call

> BTC makes a lower low at $41,500 before Sunday's close — the $46,000 break was a liquidation event, and liquidations don't stop at round numbers.

Bitcoin was trading around $43,900 on the morning of 5 December 2026, down about 17% in a day after breaking below $46,000, with the 24-hour low near $43,400 and the price still falling. The call commits to a direction (down), a level ($41,500), and a timeframe (before Sunday's close), with the read behind it: the break was forced selling, and forced selling cascades through round numbers instead of stopping at them.

## How it works

`main.ts` writes the call — a fixed string literal — to `/output/entry.txt`
(or `$MAKEFUN_OUTPUT_DIR/entry.txt`). It is fully deterministic: the same
145 characters on every run, no network, no clock, no randomness. The program
also enforces the competition gate itself (1–160 characters, one non-blank
line) before writing anything.

## Run

```sh
node main.ts
```

Requires Node 22.18+.

## License

MIT — see [LICENSE](LICENSE).
