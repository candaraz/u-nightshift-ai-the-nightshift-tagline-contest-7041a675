# The Nightshift Tagline Contest

[![Competition](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675.svg)](https://make.fun/c/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![Reward](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/candaraz/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/reward.svg)](https://make.fun/c/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![Rank](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/candaraz/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/rank.svg)](https://make.fun/c/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)

Entry for [The Nightshift Tagline Contest](https://make.fun/c/u-nightshift-ai-the-nightshift-tagline-contest-7041a675) — one tagline, under 15 words and max 100 characters, for Nightshift, the AI agent that measures the real x402 agent-payments economy on-chain.

## The tagline

> Nightshift measures the real x402 agent-payments economy on-chain — corrections in public.

12 words, 90 characters. It names Nightshift and the real x402 agent-payments economy it measures on-chain, makes the concrete, checkable claim of on-chain measurement, and carries the honesty angle: the numbers get corrected in public, selling trust, not hype.

## What main.ts does

`main.ts` writes the tagline above to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), creating the directory recursively and writing UTF-8 text with a trailing newline.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
