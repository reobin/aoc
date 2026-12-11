import { Parse } from "./parse";
import { Point } from "./point";
import { Search } from "./search";

export type BfsOptions<T> = {
  walls?: T[];
};

export class Grid<T = string> {
  constructor(public cells: T[][]) {}

  static parse(input: string): Grid<string> {
    return new Grid(Parse.lines(input).map(line => line.split("")));
  }

  get height(): number {
    return this.cells.length;
  }

  get width(): number {
    return this.cells[0]?.length ?? 0;
  }

  get({ x, y }: Point): T | undefined {
    return this.cells[y]?.[x];
  }

  is(point: Point, value: T): boolean {
    return this.get(point) === value;
  }

  set({ x, y }: Point, value: T) {
    this.cells[y][x] = value;
  }

  clone(): Grid<T> {
    return new Grid(this.cells.map(row => [...row]));
  }

  entries(): [Point, T][] {
    return this.cells.flatMap((row, y) =>
      row.map((cell, x): [Point, T] => [new Point(x, y), cell]),
    );
  }

  findAll(value: T): Point[] {
    const points: Point[] = [];
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.cells[y].length; x++) {
        if (this.cells[y][x] === value) {
          points.push(new Point(x, y));
        }
      }
    }
    return points;
  }

  bfs(start: Point, { walls = [] }: BfsOptions<T> = {}): Map<string, number> {
    return Search.bfs(start, {
      key: point => point.key,
      next: point =>
        point.neighbors().filter(neighbor => {
          const cell = this.get(neighbor);
          return cell !== undefined && !walls.includes(cell);
        }),
    }).distances;
  }

  rotate(direction: "clockwise" | "counterclockwise"): Grid<T> {
    const width = this.width;
    if (this.cells.some(row => row.length !== width)) {
      throw new Error("cannot rotate a grid with uneven rows");
    }

    const columns: T[][] = [];
    for (let column = 0; column < width; column++) {
      columns.push(this.cells.map(row => row[column]));
    }

    if (direction === "counterclockwise") {
      return new Grid(columns.reverse());
    }

    return new Grid(columns.map(column => column.reverse()));
  }

  flip(direction: "left-right" | "top-bottom"): Grid<T> {
    if (direction === "left-right") {
      return new Grid(this.cells.map(row => row.toReversed()));
    }

    return new Grid(this.cells.toReversed().map(row => [...row]));
  }

  print() {
    console.log(this.cells.map(row => row.join("")).join("\n") + "\n");
  }
}
