// https://adventofcode.com/2026/day/6

import { Grid } from "@/lib/grid";
import { Parse } from "@/lib/parse";
import { Point } from "@/lib/point";

const ANCHORS = [
  { id: 1, position: new Point(47, 30) },
  { id: 2, position: new Point(29, 59) },
  { id: 3, position: new Point(56, 35) },
];

const TARGET_ID = 2026;

export function part1(input: string) {
  const connections = parseConnections(input);
  const grid = fillGrid(connections);
  const middle = Math.floor(grid.height / 2);
  return grid.cells[middle][middle];
}

export function part2(input: string): string {
  const connections = parseConnections(input);
  const grid = fillGrid(connections);

  for (const orientation of gridOrientations(grid)) {
    const offset = findAnchorOffset(orientation);
    if (offset === undefined) {
      continue;
    }

    const target = findLightPosition(orientation, TARGET_ID).add(offset);
    return `${target.x},${target.y}`;
  }

  throw new Error("no orientation matches the anchor coordinates");
}

function findAnchorOffset(grid: Grid<number>): Point | undefined {
  const [reference, ...others] = ANCHORS;
  const expectedPosition = reference.position;
  const currentPosition = findLightPosition(grid, reference.id);
  const offset = expectedPosition.sub(currentPosition);

  for (const { id, position } of others) {
    const shifted = findLightPosition(grid, id).add(offset);
    if (shifted.x !== position.x || shifted.y !== position.y) {
      return undefined;
    }
  }

  return offset;
}

function findLightPosition(grid: Grid<number>, id: number): Point {
  for (const [row, lights] of grid.cells.entries()) {
    const x = lights.indexOf(id);
    if (x !== -1) {
      return new Point(x, grid.height - 1 - row);
    }
  }

  throw new Error(`light ${id} is missing from the grid`);
}

function gridOrientations(grid: Grid<number>): Grid<number>[] {
  const orientations: Grid<number>[] = [];

  for (const start of [grid, grid.flip("left-right")]) {
    let current = start;
    orientations.push(current);

    for (let turn = 1; turn < 4; turn++) {
      current = current.rotate("clockwise");
      orientations.push(current);
    }
  }

  return orientations;
}

function fillGrid(connections: Map<number, number[]>): Grid<number> {
  const { topEdge, leftEdge } = walkStartingEdges(connections);
  const sideLength = Math.sqrt(connections.size);
  const cells = leftEdge.map(id => [id]);
  cells[0] = topEdge;

  for (let column = 1; column < sideLength; column++) {
    for (let row = 1; row < sideLength; row++) {
      const above = cells[row - 1][column];
      const left = cells[row][column - 1];
      const aboveLeft = cells[row - 1][column - 1];
      const aboveNeighbors = connections.get(above) ?? [];
      const leftNeighbors = connections.get(left) ?? [];
      const id = aboveNeighbors.find(
        neighbor => neighbor !== aboveLeft && leftNeighbors.includes(neighbor),
      );

      if (id === undefined) {
        throw new Error("could not fill the grid");
      }

      cells[row].push(id);
    }
  }

  return new Grid(cells);
}

function walkStartingEdges(connections: Map<number, number[]>) {
  const corner = findCorner(connections);
  const [firstRight, firstDown] = connections.get(corner) ?? [];

  if (firstRight === undefined || firstDown === undefined) {
    throw new Error("could not start both edges");
  }

  const topEdge = walkAlongEdge(connections, corner, firstRight);
  const leftEdge = walkAlongEdge(connections, corner, firstDown);
  return { topEdge, leftEdge };
}

function walkAlongEdge(
  connections: Map<number, number[]>,
  corner: number,
  firstLight: number,
): number[] {
  const path = [corner, firstLight];

  while (true) {
    const current = path[path.length - 1];
    const neighbors = connections.get(current) ?? [];
    if (neighbors.length === 2) {
      return path;
    }

    const next = neighbors.find(id => {
      const degree = connections.get(id)?.length;
      return !path.includes(id) && (degree === 2 || degree === 3);
    });

    if (next === undefined) {
      throw new Error("could not continue along the edge");
    }

    path.push(next);
  }
}

function findCorner(connections: Map<number, number[]>): number {
  for (const [id, neighbors] of connections) {
    if (neighbors.length === 2) {
      return id;
    }
  }

  throw new Error("could not find a corner");
}

function parseConnections(input: string): Map<number, number[]> {
  const connections = new Map<number, number[]>();

  for (const line of Parse.lines(input)) {
    const [label, neighbors] = line.split("-");
    const id = Number(label);

    for (const neighbor of neighbors.split(",").map(Number)) {
      addConnection(connections, id, neighbor);
      addConnection(connections, neighbor, id);
    }
  }

  return connections;
}

function addConnection(
  connections: Map<number, number[]>,
  from: number,
  to: number,
) {
  const neighbors = connections.get(from);
  if (neighbors === undefined) {
    connections.set(from, [to]);
  } else if (!neighbors.includes(to)) {
    neighbors.push(to);
  }
}
