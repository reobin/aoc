// https://adventofcode.com/2026/day/1

import { Collections } from "@/lib/collections";
import { Numbers } from "@/lib/numbers";
import { Parse } from "@/lib/parse";

export function part1(input: string) {
  return Numbers.product(idsByFrequency(input).slice(0, 3));
}

export function part2(input: string) {
  return Numbers.product(idsByFrequency(input).slice(-3));
}

function idsByFrequency(input: string): number[] {
  return [...Collections.counts(Parse.ints(input))]
    .toSorted(([, a], [, b]) => b - a)
    .map(([id]) => id);
}
