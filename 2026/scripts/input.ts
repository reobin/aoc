import { existsSync } from "node:fs";

import { downloadInput, inputPath, parseDay, rel } from "./aoc";

const args = process.argv.slice(2);
const force = args.includes("--force");
const day = parseDay(args.find(arg => !arg.startsWith("--")));

if (existsSync(inputPath(day)) && !force) {
  console.log(`${rel(inputPath(day))} already exists, pass --force to refetch`);
} else {
  await downloadInput(day, { force });
}
