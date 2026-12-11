import { describe, expect, test } from "bun:test";

import { Grid } from "@/lib/grid";
import { Point } from "@/lib/point";

describe("Grid", () => {
  const grid = Grid.parse("ab\ncd\n");

  test("size and lookup", () => {
    expect([grid.width, grid.height]).toEqual([2, 2]);
    expect(grid.get(new Point(1, 0))).toBe("b");
    expect(grid.get(new Point(5, 5))).toBeUndefined();
  });

  test("is", () => {
    expect(grid.is(new Point(1, 0), "b")).toBe(true);
    expect(grid.is(new Point(1, 0), "a")).toBe(false);
    expect(grid.is(new Point(5, 5), "a")).toBe(false);
  });

  test("findAll in reading order", () => {
    expect(Grid.parse("#.\n##").findAll("#")).toEqual([
      new Point(0, 0),
      new Point(0, 1),
      new Point(1, 1),
    ]);
    expect(grid.findAll("z")).toEqual([]);
  });

  test("entries in reading order", () => {
    expect(grid.entries()).toEqual([
      [new Point(0, 0), "a"],
      [new Point(1, 0), "b"],
      [new Point(0, 1), "c"],
      [new Point(1, 1), "d"],
    ]);
  });

  test("set writes one cell", () => {
    const copy = Grid.parse("ab\ncd\n");
    copy.set(new Point(0, 1), "z");
    expect(copy.cells).toEqual([
      ["a", "b"],
      ["z", "d"],
    ]);
  });

  test("bfs maps each reachable cell to its distance", () => {
    const maze = Grid.parse("..#\n#..\n.#.");
    expect(maze.bfs(new Point(0, 0), { walls: ["#"] })).toEqual(
      new Map([
        ["0,0", 0],
        ["1,0", 1],
        ["1,1", 2],
        ["2,1", 3],
        ["2,2", 4],
      ]),
    );
  });

  test("bfs without walls reaches every cell", () => {
    expect(grid.bfs(new Point(0, 0)).get("1,1")).toBe(2);
  });

  test("clone returns independent rows", () => {
    const copy = grid.clone();
    copy.set(new Point(0, 0), "z");
    expect(copy.get(new Point(0, 0))).toBe("z");
    expect(grid.get(new Point(0, 0))).toBe("a");
  });
});

describe("grid transforms", () => {
  const grid = new Grid([
    [1, 2, 3],
    [4, 5, 6],
  ]);

  test("rotates clockwise", () => {
    expect(grid.rotate("clockwise").cells).toEqual([
      [4, 1],
      [5, 2],
      [6, 3],
    ]);
  });

  test("rotates counterclockwise", () => {
    expect(grid.rotate("counterclockwise").cells).toEqual([
      [3, 6],
      [2, 5],
      [1, 4],
    ]);
  });

  test("flips left to right", () => {
    expect(grid.flip("left-right").cells).toEqual([
      [3, 2, 1],
      [6, 5, 4],
    ]);
  });

  test("flips top to bottom", () => {
    expect(grid.flip("top-bottom").cells).toEqual([
      [4, 5, 6],
      [1, 2, 3],
    ]);
  });

  test("handles empty grids", () => {
    const empty = new Grid([]);
    expect(empty.rotate("clockwise").cells).toEqual([]);
    expect(empty.flip("top-bottom").cells).toEqual([]);
  });

  test("rejects uneven rows when rotating", () => {
    const uneven = new Grid([[1, 2], [3]]);
    expect(() => uneven.rotate("clockwise")).toThrow("uneven rows");
  });

  test("returns independent rows", () => {
    const before = structuredClone(grid.cells);
    const results = [
      grid.rotate("clockwise"),
      grid.rotate("counterclockwise"),
      grid.flip("left-right"),
      grid.flip("top-bottom"),
    ];

    for (const result of results) {
      result.cells[0][0] = 0;
    }

    expect(grid.cells).toEqual(before);
  });
});
