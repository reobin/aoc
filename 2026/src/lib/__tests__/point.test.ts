import { describe, expect, test } from "bun:test";

import { Point } from "@/lib/point";

describe("Point", () => {
  test("add", () => {
    expect(new Point(1, 2).add(new Point(-3, 4))).toEqual(new Point(-2, 6));
  });

  test("sub", () => {
    expect(new Point(1, 2).sub(new Point(-3, 4))).toEqual(new Point(4, -2));
  });

  test("equals compares coordinates", () => {
    expect(new Point(1, 2).equals(new Point(1, 2))).toBe(true);
    expect(new Point(1, 2).equals(new Point(2, 1))).toBe(false);
  });

  test("key", () => {
    expect(new Point(-3, 4).key()).toBe("-3,4");
  });

  test("midpoint preserves fractional coordinates", () => {
    expect(new Point(2, -3).midpoint(new Point(-5, 2))).toEqual(
      new Point(-1.5, -0.5),
    );
  });

  test("rotate turns a quarter clockwise on a y-down grid", () => {
    expect(new Point(0, 1).rotate()).toEqual(new Point(-1, 0));
    expect(new Point(3, 1).rotate()).toEqual(new Point(-1, 3));
  });

  test("neighbors defaults to the 4 orthogonal ones, clockwise from up", () => {
    expect(new Point(2, 5).neighbors()).toEqual([
      new Point(2, 4),
      new Point(3, 5),
      new Point(2, 6),
      new Point(1, 5),
    ]);
  });

  test("neighbors with 8 adds diagonals, clockwise from up", () => {
    expect(new Point(0, 0).neighbors(8)).toEqual([
      new Point(0, -1),
      new Point(1, -1),
      new Point(1, 0),
      new Point(1, 1),
      new Point(0, 1),
      new Point(-1, 1),
      new Point(-1, 0),
      new Point(-1, -1),
    ]);
  });
});
