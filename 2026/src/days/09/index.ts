// https://adventofcode.com/2026/day/9

import { Grid } from "@/lib/grid";
import { Point } from "@/lib/point";

const BASE_PRINT_TIMES = new Map<string, number>([
  ["|", 2],
  ["-", 3],
  ["F", 5],
  ["7", 7],
  ["L", 11],
  ["J", 13],
]);

const SHAPE_CONNECTIONS = new Map<string, Point[]>([
  ["|", [Point.UP, Point.DOWN]],
  ["-", [Point.LEFT, Point.RIGHT]],
  ["F", [Point.DOWN, Point.RIGHT]],
  ["7", [Point.DOWN, Point.LEFT]],
  ["L", [Point.UP, Point.RIGHT]],
  ["J", [Point.UP, Point.LEFT]],
]);

type NeighborState = "connected" | "potential" | "disconnected";

type Side = { direction: Point; state: NeighborState };

type WalkResult =
  | { kind: "open"; end: Point }
  | { kind: "closed"; length: number }
  | { kind: "broken" };

export function part1(input: string) {
  const grid = Grid.parse(input);
  fillForcedTraces(grid);
  return getPrintTime(grid);
}

function fillForcedTraces(grid: Grid<string>): Point[] | undefined {
  const placed: Point[] = [];
  let changed = true;
  while (changed) {
    changed = false;
    for (const brokenTrace of grid.findAll(".")) {
      const shapes = getCandidateShapes(getSides(grid, brokenTrace));
      if (shapes.length === 0) {
        return undefined;
      }

      if (shapes.length === 1) {
        grid.set(brokenTrace, shapes[0]);
        placed.push(brokenTrace);
        changed = true;
      }
    }
  }

  return placed;
}

function getCandidateShapes(sides: Side[]): string[] {
  return [...SHAPE_CONNECTIONS]
    .filter(([, directions]) => fitsSides(directions, sides))
    .map(([shape]) => shape);
}

function fitsSides(directions: Point[], sides: Side[]): boolean {
  return sides.every(side => {
    const used = directions.some(direction => direction.equals(side.direction));
    return used ? side.state !== "disconnected" : side.state !== "connected";
  });
}

function getSides(grid: Grid<string>, point: Point): Side[] {
  return point.neighbors().map(neighbor => ({
    direction: neighbor.sub(point),
    state: getNeighborState(grid, point, neighbor),
  }));
}

function getNeighborState(
  grid: Grid<string>,
  point: Point,
  neighbor: Point,
): NeighborState {
  const tile = grid.get(neighbor);
  switch (tile) {
    case ".":
      return "potential";
    case "#":
    case undefined:
      return "disconnected";
    default: {
      const pointsAtUs = SHAPE_CONNECTIONS.get(tile)?.some(direction =>
        neighbor.add(direction).equals(point),
      );
      return pointsAtUs ? "connected" : "disconnected";
    }
  }
}

function getPrintTime(grid: Grid<string>): number {
  let total = 0;
  for (const [point, tile] of grid.entries()) {
    const baseTime = BASE_PRINT_TIMES.get(tile);
    if (baseTime !== undefined) {
      total += baseTime * (1 + point.y + 1000 * point.x);
    }
  }
  return total;
}

export function part2(input: string) {
  const grid = Grid.parse(input);
  const traceCount = grid.width * grid.height - grid.findAll("#").length;
  const solved = solveLoop(grid, traceCount);
  if (!solved) {
    throw new Error("no single loop fits the board");
  }
  return getPrintTime(solved);
}

function solveLoop(
  grid: Grid<string>,
  traceCount: number,
  guessed?: Point,
): Grid<string> | undefined {
  const placed = fillForcedTraces(grid);
  if (!placed) {
    return undefined;
  }

  const fresh = guessed ? [guessed, ...placed] : placed;
  if (fresh.some(point => closesShortLoop(grid, point, traceCount))) {
    return undefined;
  }

  const start = findFirstTrace(grid);
  if (!mainPathReachesAllBrokenTraces(grid, start)) {
    return undefined;
  }

  const walk = walkTrace(grid, start);
  switch (walk.kind) {
    case "broken":
      return undefined;
    case "closed":
      return walk.length === traceCount ? grid : undefined;
    case "open":
      for (const shape of getCandidateShapes(getSides(grid, walk.end))) {
        const guess = grid.clone();
        guess.set(walk.end, shape);
        const solved = solveLoop(guess, traceCount, walk.end);
        if (solved) {
          return solved;
        }
      }
      return undefined;
  }
}

function closesShortLoop(
  grid: Grid<string>,
  point: Point,
  traceCount: number,
): boolean {
  const walk = walkTrace(grid, point);
  return walk.kind === "closed" && walk.length < traceCount;
}

function mainPathReachesAllBrokenTraces(
  grid: Grid<string>,
  start: Point,
): boolean {
  const mainPath = new Set([start.key()]);
  const openEnds = getConnections(grid, start)
    .map(direction =>
      getOpenEnd(followTrace(grid, start, start.add(direction), mainPath)),
    )
    .filter(end => end !== undefined);
  if (openEnds.length < 2) {
    return true;
  }

  const seen = new Set(openEnds.map(end => end.key()));
  const queue = [...openEnds];
  while (queue.length > 0) {
    const brokenTrace = queue.shift()!;
    for (const neighbor of brokenTrace.neighbors()) {
      const next = getReachableBrokenTrace(
        grid,
        brokenTrace,
        neighbor,
        mainPath,
      );
      if (next && !seen.has(next.key())) {
        seen.add(next.key());
        queue.push(next);
      }
    }
  }

  return seen.size === grid.findAll(".").length;
}

function getReachableBrokenTrace(
  grid: Grid<string>,
  brokenTrace: Point,
  neighbor: Point,
  mainPath: Set<string>,
): Point | undefined {
  if (grid.get(neighbor) === ".") {
    return neighbor;
  }

  if (
    mainPath.has(neighbor.key()) ||
    getNeighborState(grid, brokenTrace, neighbor) !== "connected"
  ) {
    return undefined;
  }

  return getOpenEnd(followTrace(grid, brokenTrace, neighbor));
}

function walkTrace(grid: Grid<string>, start: Point): WalkResult {
  return followTrace(grid, start, start.add(getConnections(grid, start)[0]));
}

function followTrace(
  grid: Grid<string>,
  from: Point,
  to: Point,
  visited?: Set<string>,
): WalkResult {
  let previous = from;
  let current = to;
  let length = 1;
  while (true) {
    const tile = grid.get(current);
    if (tile === ".") {
      return { kind: "open", end: current };
    }

    const connections = SHAPE_CONNECTIONS.get(tile ?? "");
    if (!connections) {
      return { kind: "broken" };
    }

    const exits = connections.map(direction => current.add(direction));
    const backIndex = exits.findIndex(exit => exit.equals(previous));
    if (backIndex === -1) {
      return { kind: "broken" };
    }

    if (current.equals(from)) {
      return { kind: "closed", length };
    }

    visited?.add(current.key());
    previous = current;
    current = exits[1 - backIndex];
    length++;
  }
}

function getOpenEnd(walk: WalkResult): Point | undefined {
  return walk.kind === "open" ? walk.end : undefined;
}

function getConnections(grid: Grid<string>, point: Point): Point[] {
  const connections = SHAPE_CONNECTIONS.get(grid.get(point) ?? "");
  if (!connections) {
    throw new Error(`no trace at ${point.key()}`);
  }
  return connections;
}

function findFirstTrace(grid: Grid<string>): Point {
  for (const [point, tile] of grid.entries()) {
    if (SHAPE_CONNECTIONS.has(tile)) {
      return point;
    }
  }
  throw new Error("no trace on the board");
}
