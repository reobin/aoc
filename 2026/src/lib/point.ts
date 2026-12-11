export class Point {
  static readonly UP = new Point(0, -1);
  static readonly RIGHT = new Point(1, 0);
  static readonly DOWN = new Point(0, 1);
  static readonly LEFT = new Point(-1, 0);
  static readonly UP_RIGHT = new Point(1, -1);
  static readonly DOWN_RIGHT = new Point(1, 1);
  static readonly DOWN_LEFT = new Point(-1, 1);
  static readonly UP_LEFT = new Point(-1, -1);

  constructor(
    public x: number,
    public y: number,
  ) {}

  add(other: Point): Point {
    return new Point(this.x + other.x, this.y + other.y);
  }

  sub(other: Point): Point {
    return new Point(this.x - other.x, this.y - other.y);
  }

  equals(other: Point): boolean {
    return this.x === other.x && this.y === other.y;
  }

  get key(): string {
    return `${this.x},${this.y}`;
  }

  midpoint(other: Point): Point {
    return new Point((this.x + other.x) / 2, (this.y + other.y) / 2);
  }

  rotate(): Point {
    return new Point(-this.y, this.x);
  }

  neighbors(count: 4 | 8 = 4): Point[] {
    const offsets = count === 4 ? ORTHOGONAL_OFFSETS : ALL_OFFSETS;
    return offsets.map(offset => this.add(offset));
  }
}

const ORTHOGONAL_OFFSETS = [Point.UP, Point.RIGHT, Point.DOWN, Point.LEFT];

const ALL_OFFSETS = [
  Point.UP,
  Point.UP_RIGHT,
  Point.RIGHT,
  Point.DOWN_RIGHT,
  Point.DOWN,
  Point.DOWN_LEFT,
  Point.LEFT,
  Point.UP_LEFT,
];
