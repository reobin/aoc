import { describe, expect, test } from 'bun:test';

import { gcd, lcm, mod, product, sum } from '@/lib/math';

describe('sum and product', () => {
  test('reduce a list', () => {
    expect(sum([1, 2, 3])).toBe(6);
    expect(product([2, 3, 4])).toBe(24);
  });

  test('handle an empty list', () => {
    expect(sum([])).toBe(0);
    expect(product([])).toBe(1);
  });
});

describe('gcd and lcm', () => {
  test('compute divisors and multiples', () => {
    expect(gcd(12, 18)).toBe(6);
    expect(lcm(4, 6)).toBe(12);
  });
});

describe('mod', () => {
  test('wraps negatives', () => {
    expect(mod(-1, 5)).toBe(4);
  });
});
