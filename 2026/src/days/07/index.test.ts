import { describe, expect, test } from "bun:test";

import { part1, part2 } from ".";

const sample = `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`;

describe("part 1", () => {
  test("sample", () => {
    expect(part1(sample)).toBe("10185,13797");
  });

  test("rejects a cycle on the current path", () => {
    const input = `SHOVEL is +1,+0 from A
A is -1,+0 from SHOVEL`;

    expect(() => part1(input)).toThrow("could not resolve location: SHOVEL");
  });

  test("can use the same rule in both midpoint branches", () => {
    const input = `SHOVEL is between A and A
A is at 3,5`;

    expect(part1(input)).toBe("3,5");
  });
});

describe("part 2", () => {
  test("keeps X when its coordinates are given directly", () => {
    expect(part2("X is at 3,5")).toBe("3,5");
  });

  test("returns the coordinates of X", () => {
    const input = `${sample}\nX is +2,-3 from SHOVEL`;

    expect(part2(input)).toBe("10187,13794");
  });

  test("eliminates two undefined locations with different coefficients", () => {
    const input = `X is between C and C
X is between D and C
X is between A and D
A is at 3,5`;

    expect(part2(input)).toBe("3,5");
  });

  test("finds X when it only appears as a reference", () => {
    const input = `${sample}\nB is +17,-161 from X`;

    expect(part2(input)).toBe("10606,13707");
  });
});
