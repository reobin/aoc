// https://adventofcode.com/2026/day/1

import { counts } from '@/lib/collections';
import { product } from '@/lib/math';
import { ints } from '@/lib/parse';

export function part1(input: string) {
  return product(idsByFrequency(input).slice(0, 3));
}

export function part2(input: string) {
  return product(idsByFrequency(input).slice(-3));
}

function idsByFrequency(input: string): number[] {
  return [...counts(ints(input))]
    .toSorted(([, a], [, b]) => b - a)
    .map(([id]) => id);
}
