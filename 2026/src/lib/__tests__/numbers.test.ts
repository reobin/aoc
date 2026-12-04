import { describe, expect, test } from "bun:test";

import { Numbers } from "@/lib/numbers";

describe("sum and product", () => {
  test("reduce a list", () => {
    expect(Numbers.sum([1, 2, 3])).toBe(6);
    expect(Numbers.product([2, 3, 4])).toBe(24);
  });

  test("handle an empty list", () => {
    expect(Numbers.sum([])).toBe(0);
    expect(Numbers.product([])).toBe(1);
  });
});

describe("gcd and lcm", () => {
  test("compute divisors and multiples", () => {
    expect(Numbers.gcd(12, 18)).toBe(6);
    expect(Numbers.lcm(4, 6)).toBe(12);
  });
});

describe("mod", () => {
  test("wraps negatives", () => {
    expect(Numbers.mod(-1, 5)).toBe(4);
  });
});
