import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dir, '..');
const README = join(ROOT, 'README.md');
const START = '<!-- progress:start, rewritten by `bun scripts/progress.ts` -->';
const END = '<!-- progress:end -->';
const FIRST_YEAR = 2015;
const BAR_WIDTH = 10;

function lastYear(): number {
  const now = new Date();
  return now.getMonth() === 11 ? now.getFullYear() : now.getFullYear() - 1;
}

// aoc went from 25 puzzles to 12 starting in 2025
function totalDays(year: number): number {
  return year >= 2025 ? 12 : 25;
}

function language(dir: string): string {
  if (existsSync(join(dir, 'mix.exs'))) return 'elixir';
  if (existsSync(join(dir, 'go.mod'))) return 'golang';
  if (existsSync(join(dir, 'package.json'))) return 'typescript';
  return '';
}

function list(dir: string): string[] {
  return existsSync(dir) ? readdirSync(dir) : [];
}

function solvedDays(dir: string): Set<number> {
  const days = new Set<number>();
  const add = (name: string, pattern: RegExp) => {
    const match = name.match(pattern);
    if (match) days.add(Number(match[1]));
  };

  for (const name of list(join(dir, 'lib'))) add(name, /^day_(\d+)\.ex$/);
  for (const name of list(join(dir, 'day'))) add(name, /^(\d+)\.go$/);
  for (const name of list(join(dir, 'src', 'days'))) {
    add(name, /^day(\d+)\.ts$/);
    if (existsSync(join(dir, 'src', 'days', name, 'index.ts'))) {
      add(name, /^(\d+)$/);
    }
  }
  return days;
}

function bar(solved: number, total: number): string {
  const filled = Math.round((solved / total) * BAR_WIDTH);
  return '█'.repeat(filled) + '░'.repeat(BAR_WIDTH - filled);
}

function row(year: number): string {
  const dir = join(ROOT, String(year));
  if (!existsSync(dir)) return `| ${year} | | - |`;

  const solved = solvedDays(dir).size;
  const total = totalDays(year);
  return `| [${year}](${year}) | ${language(dir)} | ${bar(solved, total)} ${solved}/${total} |`;
}

const years: number[] = [];
for (let year = lastYear(); year >= FIRST_YEAR; year--) years.push(year);

const block = [
  START,
  '| Year | Language | Days |',
  '| --- | --- | --- |',
  ...years.map(row),
  END,
].join('\n');

const readme = readFileSync(README, 'utf8');
const start = readme.indexOf(START);
const end = readme.indexOf(END);
if (start === -1 || end === -1) {
  console.error(`README.md needs the ${START} and ${END} markers`);
  process.exit(1);
}

writeFileSync(
  README,
  readme.slice(0, start) + block + readme.slice(end + END.length),
);
console.log('README.md progress updated');
