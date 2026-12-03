import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

import { YEAR, dayDir, downloadInput, parseDay, rel } from './aoc';

const day = parseDay(process.argv[2]);
const dir = dayDir(day);

const solution = `// https://adventofcode.com/${YEAR}/day/${day}

export function part1(input: string) {
  return 0;
}

export function part2(input: string) {
  return 0;
}
`;

const test = `import { describe, expect, test } from 'bun:test';

import { part1, part2 } from '.';

const sample = \`\`;

describe('part 1', () => {
  test('sample', () => {
    expect(part1(sample)).toBe(0);
  });
});

describe('part 2', () => {
  test('sample', () => {
    expect(part2(sample)).toBe(0);
  });
});
`;

if (existsSync(dir)) {
  console.log(`${rel(dir)} already exists`);
} else {
  mkdirSync(dir, { recursive: true });
  await Bun.write(join(dir, 'index.ts'), solution);
  await Bun.write(join(dir, 'index.test.ts'), test);
  console.log(`created ${rel(dir)}`);
}

await downloadInput(day);
