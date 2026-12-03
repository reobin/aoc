# AoC 2026

TypeScript on [bun](https://bun.sh): no build step, built-in test runner.

## Setup

```shell
bun install
cp .env.example .env # then paste your session cookie
```

## Workflow

```shell
bun new 3       # scaffold src/days/03 and download input/03.txt
bun day 3       # run both parts on the real input, with timings
bun day 3 -p 2  # run part 2 only
bun day 3 -i path/to/other.txt
bun dev 3       # same as `day`, rerun on every save
bun test 03     # run day 03's sample tests
bun test:watch 03  # same, rerun on every save
bun input 3     # download input only (--force to refetch)
bun puzzle 3    # print the puzzle text as your account sees it, part 2 included once unlocked
bun submit 3 1  # run part 1 on the real input and submit the answer
bun submit 3 1 12345  # submit a specific answer
```

The day defaults to today's puzzle in December, so `bun new` and `bun day` work with no argument.

Puzzles unlock at midnight EST. Inputs are gitignored since AoC asks for them not to be shared.

## Layout

```
src/days/03/index.ts       part1 / part2
src/days/03/index.test.ts  sample tests
src/lib/                   parse, numbers, collections, point, grid helpers (import from '@/lib/...')
input/03.txt               puzzle input (gitignored)
scripts/                   new, input, run
```
