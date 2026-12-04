import { parseArgs } from "node:util";

import { loadPart, parseDay, parsePart, readInput } from "./aoc";

const { values, positionals } = parseArgs({
  args: process.argv.slice(2),
  options: {
    part: { type: "string", short: "p" },
    input: { type: "string", short: "i" },
  },
  allowPositionals: true,
});

const day = parseDay(positionals[0]);
const input = await readInput(day, values.input);
const parts = values.part ? [parsePart(values.part)] : [1, 2];

for (const part of parts) {
  const solve = await loadPart(day, part);

  const start = performance.now();
  const answer = await solve(input);
  const ms = (performance.now() - start).toFixed(2);
  console.log(`part ${part}: ${answer}  (${ms}ms)`);
}
