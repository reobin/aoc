import { describe, expect, test } from "bun:test";

import { part1 } from ".";

const sample = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`;

describe("part 1", () => {
  test("sample", () => {
    expect(part1(sample)).toBe(6);
  });
});
