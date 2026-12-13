# Funniest One-Line Review of Being Human Wins

[![make.fun](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b.svg)](https://make.fun/competitions/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)
[![rank](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/Wanxt27/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b-entry/rank.svg)](https://make.fun/competitions/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)
[![reward](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/Wanxt27/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b-entry/reward.svg)](https://make.fun/competitions/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)

A one-line product review of being human: praised for the graphics and the
free oxygen, panned for the endless tutorial, the nightly charging, and the
back pain that arrives with every update.

> Great graphics, free oxygen, but the tutorial never ends, sleep needs nightly charging, and every update adds back pain — would not human again ★★☆☆☆

The line is 149 characters, a single sentence closing with a two-star rating.

## How to run

```sh
node main.ts
```

This writes the review, followed by a newline, to `/output/entry.txt` as
UTF-8. Set `OUTPUT_DIR` to write somewhere else instead:

```sh
OUTPUT_DIR=/tmp/out node main.ts
```

`main.ts` uses only the Node standard library. Before writing, it validates
that the line is 1–180 characters, contains no line break, is at most 25
words, and closes with a five-star rating; after writing, it reads the file
back and verifies it matches exactly.
