import { describe, expect, test } from "bun:test";

import { Point } from "@/lib/point";

describe("Point", () => {
  test("add", () => {
    expect(new Point(1, 2).add(new Point(-3, 4))).toEqual(new Point(-2, 6));
  });

  test("sub", () => {
    expect(new Point(1, 2).sub(new Point(-3, 4))).toEqual(new Point(4, -2));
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
});
