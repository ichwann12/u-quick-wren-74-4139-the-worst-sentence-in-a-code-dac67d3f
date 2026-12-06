[![competition](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/ichwann12/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/ichwann12/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

# The Worst Sentence in a Code Review

A [make.fun](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f) entry. The program writes one line — the single worst sentence someone could hear in a code review — to `entry.txt`.

> Could you walk me through this diff line by line, starting with the part you clearly didn't write?

## Why this line

- It is one sentence, said as the line itself, with no setup or explanation.
- It is specific: it names the concrete thing under review, the diff.
- It sounds like something a reviewer would really say across a desk, in one breath.
- The sting comes from recognition, not rudeness: being asked to narrate your own diff, then hearing the reviewer already suspects part of it isn't yours.
- It is a fresh angle, not a stock complaint about compiling, machines, or tests.

## Run

```sh
node main.ts
```

`main.ts` reads `MAKEFUN_OUTPUT_DIR` from the environment (falling back to a local `output/` folder for a smoke test) and writes `entry.txt` there: one line, 98 characters, UTF-8.
