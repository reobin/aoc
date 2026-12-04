import { Parse } from "./parse";
import { Point } from "./point";

export class Grid {
  constructor(public cells: string[][]) {}

  static parse(input: string): Grid {
    return new Grid(Parse.lines(input).map(line => line.split("")));
  }

  get height(): number {
    return this.cells.length;
  }

  get width(): number {
    return this.cells[0]?.length ?? 0;
  }

  get({ x, y }: Point): string | undefined {
    return this.cells[y]?.[x];
  }

  is(point: Point, value: string): boolean {
    return this.get(point) === value;
  }

  findAll(value: string): Point[] {
    const points: Point[] = [];
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        if (this.cells[y][x] === value) {
          points.push(new Point(x, y));
        }
      }
    }
    return points;
  }

  print() {
    console.log(this.cells.map(row => row.join("")).join("\n") + "\n");
  }
}
