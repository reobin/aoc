import { describe, expect, test } from "bun:test";

import { Grid } from "@/lib/grid";
import { Point } from "@/lib/point";

import { part1, part2 } from ".";

const region1 = `###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################`;

const region2 = `#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################`;

const region3 = `#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################`;

const sample = [region1, region2, region3].join("\n\n");

describe("bfs", () => {
  const grid = Grid.parse(region1);

  test("reaches the shelters from the puzzle's walkthrough", () => {
    expect(grid.bfs(new Point(1, 1), { walls: ["#"] }).get("5,5")).toBe(8);
    expect(grid.bfs(new Point(7, 1), { walls: ["#"] }).get("11,5")).toBe(8);
    expect(grid.bfs(new Point(13, 1), { walls: ["#"] }).get("17,5")).toBe(12);
  });

  test("never enters crystals", () => {
    expect(grid.bfs(new Point(1, 1), { walls: ["#"] }).has("0,0")).toBe(false);
  });
});

describe("part 1", () => {
  test("first region", () => {
    expect(part1(region1)).toBe(28);
  });

  test("second region", () => {
    expect(part1(region2)).toBe(36);
  });

  test("third region", () => {
    expect(part1(region3)).toBe(48);
  });

  test("sample", () => {
    expect(part1(sample)).toBe(48384);
  });
});

describe("part 2", () => {
  test("first region", () => {
    expect(part2(region1)).toBe(21);
  });

  test("second region", () => {
    expect(part2(region2)).toBe(16);
  });

  test("third region", () => {
    expect(part2(region3)).toBe(34);
  });

  test("sample", () => {
    expect(part2(sample)).toBe(11424);
  });
});
