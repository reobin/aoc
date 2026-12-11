import { describe, expect, test } from "bun:test";

import { Collections } from "@/lib/collections";

describe("counts", () => {
  test("counts occurrences", () => {
    expect(Collections.counts([3, 1, 3, 3])).toEqual(
      new Map([
        [3, 3],
        [1, 1],
      ]),
    );
  });
});

describe("sumBy", () => {
  test("sums the selected values", () => {
    expect(Collections.sumBy(["a", "bb", "ccc"], word => word.length)).toBe(6);
  });

  test("is zero for no items", () => {
    expect(Collections.sumBy([], () => 1)).toBe(0);
  });
});

describe("minOf and maxOf", () => {
  const words = ["bb", "a", "ccc"];

  test("return the extreme selected value", () => {
    expect(Collections.minOf(words, word => word.length)).toBe(1);
    expect(Collections.maxOf(words, word => word.length)).toBe(3);
  });

  test("match Math.min and Math.max for no items", () => {
    expect(Collections.minOf([], () => 1)).toBe(Infinity);
    expect(Collections.maxOf([], () => 1)).toBe(-Infinity);
  });
});

describe("minBy and maxBy", () => {
  const words = ["bb", "a", "ccc", "d"];

  test("return the first item with the extreme value", () => {
    expect(Collections.minBy(words, word => word.length)).toBe("a");
    expect(Collections.maxBy(words, word => word.length)).toBe("ccc");
  });

  test("handle infinite values", () => {
    expect(Collections.minBy(["x"], () => Infinity)).toBe("x");
    expect(Collections.maxBy(["x"], () => -Infinity)).toBe("x");
  });

  test("are undefined for no items", () => {
    expect(Collections.minBy([], () => 1)).toBeUndefined();
    expect(Collections.maxBy([], () => 1)).toBeUndefined();
  });
});
