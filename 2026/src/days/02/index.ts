// https://adventofcode.com/2026/day/2

import { Collections } from '@/lib/collections';
import { Numbers } from '@/lib/numbers';
import { Parse } from '@/lib/parse';

const WAYPOINTS: string[] = ['r', 'o', 'y', 'g', 'b', 'v'];
const LOOP_COUNT = WAYPOINTS.length;

export function part1(input: string) {
  return travel(Parse.chars(input));
}

export function part2(input: string) {
  return travel(rearrange(Parse.chars(input)));
}

function travel(program: string[]): number {
  let current = 'r';
  let total = 0;

  for (const instruction of program) {
    total += distance(current, instruction);
    current = instruction;
  }

  return total;
}

function rearrange(program: string[]): string[] {
  const remaining = Collections.counts(program);
  let result = '';
  let current = 'r';

  while (remaining.size > 0) {
    current = pickNext(current, remaining);
    result += current.repeat(remaining.get(current) ?? 0);
    remaining.delete(current);
  }

  return Parse.chars(result);
}

function pickNext(
  color: string,
  remaining: Map<string, number>,
  tries = LOOP_COUNT,
): string {
  if (tries === 0) {
    throw new Error('no instructions left');
  }

  if (remaining.has(color)) {
    return color;
  }

  return pickNext(previous(color), remaining, tries - 1);
}

function previous(color: string): string {
  return WAYPOINTS[Numbers.mod(WAYPOINTS.indexOf(color) - 1, LOOP_COUNT)];
}

function distance(from: string, to: string): number {
  const distanceToIndex = WAYPOINTS.indexOf(to) - WAYPOINTS.indexOf(from);
  return distanceToIndex + (distanceToIndex <= 0 ? LOOP_COUNT : 0);
}
