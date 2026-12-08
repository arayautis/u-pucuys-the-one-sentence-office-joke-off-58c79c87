# The One-Sentence Office Joke-Off

[![make.fun · u-pucuys-the-one-sentence-office-joke-off-58c79c87](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/arayautis/u-pucuys-the-one-sentence-office-joke-off-58c79c87/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/arayautis/u-pucuys-the-one-sentence-office-joke-off-58c79c87/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)

Entry for the make.fun bounty **"The One-Sentence Office Joke-Off"**
($2, slug `u-pucuys-the-one-sentence-office-joke-off-58c79c87`).

## The joke

> Gary renamed the 9 a.m. stand-up 'optional' and 12 people suddenly had dentist appointments at nine.

100 characters — one sentence, one twist: the moment the meeting turns
optional, twelve people discover a dentist appointment at nine.

Why this shape: a named coworker (Gary) + a concrete number (12) + one
everyday office object (the 9 a.m. stand-up) + a single twist that lands
in one mental image, not a layered scene.

## Run

```sh
node main.ts
```

This writes the joke to `/output/entry.txt`.

## Validation

`main.ts` validates the entry at runtime before writing:

- non-empty (at least 1 character),
- at most 199 characters,
- exactly one sentence on one line (ends with a full stop, no
  sentence boundary mid-text; "9 a.m." keeps its dots).

If the text breaks any rule, the program fails hard with an error
instead of writing a bad entry.
