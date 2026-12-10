import { describe, expect, test } from "bun:test";

import { part1, part2 } from ".";

const sample = `...#..
......
F...F.
L..7..
......
...#..`;

const largerBoard = `..........
.|.F..|...
..|....-..
...L.F-..J
L...#...-.
.....-...|
..7#L..|..
|.........
..||..-.-.
..........`;

describe("part 1", () => {
  test("sample", () => {
    expect(part1(sample)).toBe(290521);
  });

  test("fully known board", () => {
    const input = `F-7
|#|
L-J`;

    expect(part1(input)).toBe(50104);
  });

  test("larger board", () => {
    expect(part1(largerBoard)).toBe(1853455);
  });
});

describe("part 2", () => {
  test("sample", () => {
    expect(part2(sample)).toBe(662985);
  });

  test("larger board", () => {
    expect(part2(largerBoard)).toBe(2663193);
  });
});
