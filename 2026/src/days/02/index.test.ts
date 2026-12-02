import { describe, expect, test } from 'bun:test';

import { part1, part2 } from '.';

describe('part 1', () => {
  test.each([
    ['obbvb', 16],
    ['roygbv', 11],
    ['vbgyor', 30],
    ['vvvvvv', 35],
  ])('%s travels %d', (program, distance) => {
    expect(part1(program)).toBe(distance);
  });
});

describe('part 2', () => {
  test.each([
    ['rybryb', 32],
    ['vrvbvg', 33],
    ['groovyyoyo', 55],
    ['roygbvroygbvroygbv', 103],
  ])('%s travels %d', (program, distance) => {
    expect(part2(program)).toBe(distance);
  });
});
