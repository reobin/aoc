import { describe, expect, test } from "bun:test";

import { part1, part2 } from ".";

const sample = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

describe("part 1", () => {
  test("sample", () => {
    expect(part1(sample)).toBe(186276);
  });
});

describe("part 2", () => {
  test("sample", () => {
    expect(part2(sample)).toBe(193050);
  });
});
