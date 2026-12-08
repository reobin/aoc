import { describe, expect, test } from "bun:test";

import { part1, part2 } from ".";

const sample = `Seed: abcde
Password start: 60
Password length: 8`;

describe("part 1", () => {
  test("sample", () => {
    expect(part1(sample)).toBe("dceacbed");
  });

  test("reads a password contained in the seed", () => {
    const input = `Seed: abcde
Password start: 1
Password length: 5`;

    expect(part1(input)).toBe("abcde");
  });

  test("reads across the seed and appended letters", () => {
    const input = `Seed: abcde
Password start: 5
Password length: 4`;

    expect(part1(input)).toBe("eacb");
  });
});

describe("part 2", () => {
  test("sample", () => {
    expect(part2(sample)).toBe("edebcaac");
  });
});
