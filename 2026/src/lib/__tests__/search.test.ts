import { describe, expect, test } from "bun:test";

import { Search } from "@/lib/search";

describe("bfs", () => {
  const line = {
    key: (n: number) => String(n),
    next: (n: number) => [n - 1, n + 1].filter(m => m >= 0 && m <= 4),
  };

  test("maps every reachable state to its distance", () => {
    expect(Search.bfs(2, line).distances).toEqual(
      new Map([
        ["2", 0],
        ["1", 1],
        ["3", 1],
        ["0", 2],
        ["4", 2],
      ]),
    );
  });

  test("stops at the first goal with its distance", () => {
    const { goal, distances } = Search.bfs(0, {
      ...line,
      isGoal: n => n === 2,
    });
    expect(goal).toEqual({ state: 2, distance: 2 });
    expect(distances.has("4")).toBe(false);
  });

  test("has no goal when none is reachable", () => {
    expect(Search.bfs(0, { ...line, isGoal: n => n > 4 }).goal).toBeUndefined();
  });

  test("dedupes states by key", () => {
    const { distances } = Search.bfs([0, 0], {
      key: ([a, b]) => `${a}|${b}`,
      next: ([a, b]) => [
        [Math.min(a + 1, 2), Math.min(b + 1, 3)],
        [Math.max(a - 1, 0), Math.max(b - 1, 0)],
      ],
    });
    expect([...distances.keys()].sort()).toEqual([
      "0|0",
      "0|1",
      "1|1",
      "1|2",
      "2|2",
      "2|3",
    ]);
  });
});

describe("astar", () => {
  const size = 10;
  const square = {
    key: ([x, y]: number[]) => `${x},${y}`,
    next: ([x, y]: number[]) =>
      [
        [x + 1, y],
        [x - 1, y],
        [x, y + 1],
        [x, y - 1],
      ].filter(([a, b]) => a >= 0 && a < size && b >= 0 && b < size),
    isGoal: ([x, y]: number[]) => x === size - 1 && y === size - 1,
  };
  const remaining = ([x, y]: number[]) => size - 1 - x + (size - 1 - y);

  test("finds the same shortest distance as bfs", () => {
    const astar = Search.astar([0, 0], { ...square, estimate: remaining });
    expect(astar.goal?.distance).toBe(
      Search.bfs([0, 0], square).goal?.distance,
    );
    expect(astar.goal?.distance).toBe(18);
  });

  test("explores fewer states with a good estimate", () => {
    const astar = Search.astar([0, 0], { ...square, estimate: remaining });
    const bfs = Search.bfs([0, 0], square);
    expect(astar.distances.size).toBeLessThan(bfs.distances.size);
  });

  test("corrects a state first reached through a longer path", () => {
    const graph: Record<string, string[]> = {
      start: ["long1", "short"],
      long1: ["long2"],
      long2: ["middle"],
      short: ["middle"],
      middle: ["goal"],
      goal: [],
    };
    const estimates: Record<string, number> = { short: 2, middle: 0 };
    const { goal, distances } = Search.astar("start", {
      key: state => state,
      next: state => graph[state],
      isGoal: state => state === "goal",
      estimate: state => estimates[state] ?? 0,
    });
    expect(distances.get("middle")).toBe(2);
    expect(goal?.distance).toBe(3);
  });

  test("has no goal when none is reachable", () => {
    const { goal } = Search.astar([0, 0], {
      ...square,
      isGoal: () => false,
      estimate: () => 0,
    });
    expect(goal).toBeUndefined();
  });
});
