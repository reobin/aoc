import { describe, expect, test } from "bun:test";

import { part1, part2 } from ".";

const sample = "[9] [*9] [/2] [1->9] [oct] [bksp]";

describe("part 1", () => {
  test("sample", () => {
    expect(part1(sample)).toBe(4268);
  });
});

describe("part 2", () => {
  test("sample", () => {
    expect(part2(sample)).toBe(35_332_647);
  });
});
