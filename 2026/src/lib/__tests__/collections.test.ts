import { describe, expect, test } from "bun:test";

import { Collections } from "@/lib/collections";

describe("counts", () => {
  test("counts occurrences", () => {
    expect(Collections.counts([3, 1, 3, 3])).toEqual(
      new Map([
        [3, 3],
        [1, 1],
      ]),
    );
  });
});
