// https://adventofcode.com/2026/day/3

import { Grid } from "@/lib/grid";
import { Point } from "@/lib/point";

const TREE = "#";

export function part1(input: string) {
  return countSquares(input, ({ x, y }) => x > 0 && y === 0);
}

export function part2(input: string) {
  return countSquares(input, ({ x, y }) => x > 0 && y >= 0);
}

function countSquares(input: string, keep: (delta: Point) => boolean) {
  const grid = Grid.parse(input);
  const trees = grid.findAll(TREE);

  let count = 0;

  for (const a of trees) {
    for (const b of trees) {
      const delta = b.sub(a);

      if (!keep(delta)) {
        continue;
      }

      const c = a.add(delta.rotate());
      const d = c.add(delta);

      if (grid.is(c, TREE) && grid.is(d, TREE)) {
        count++;
      }
    }
  }

  return count;
}
