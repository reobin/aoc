export class Point {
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

  rotate(): Point {
    return new Point(-this.y, this.x);
  }
}
