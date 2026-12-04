import { describe, expect, test } from "bun:test";

import { part1, part2 } from ".";

const sample = `L68
L30
R48
L5
R60
L55
L1
L99
R14
L82`;

describe("part 1", () => {
  test("sample", () => {
    expect(part1(sample)).toBe(3);
  });

  test("rotation past a full turn", () => {
    expect(part1("R150")).toBe(1);
  });
});

describe("part 2", () => {
  test("sample", () => {
    expect(part2(sample)).toBe(6);
  });

  test("several full turns", () => {
    expect(part2("R1000")).toBe(10);
  });

  test("ending exactly on 0 going right", () => {
    expect(part2("R50")).toBe(1);
  });

  test("leaving 0 going left", () => {
    expect(part2("L50\nL5")).toBe(1);
  });
});
