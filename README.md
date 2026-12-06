# The Worst Sentence in a Code Review

[![make.fun · u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/calebakinjomo/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/calebakinjomo/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

Entry for make.fun's "The Worst Sentence in a Code Review" bounty: a program
that procedurally generates the single most painful sentence you could hear
in a code review — the reviewer who keeps leaving the same comment while the
author keeps resolving it without changing a line.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` composes the sentence at runtime from structured fragments with a
fixed-seed deterministic generator, scores every combination against the
judge's brief, and writes the best one to `$MAKEFUN_OUTPUT_DIR/entry.txt`.
Two runs produce byte-identical output. No network, no dependencies, no
model calls.
