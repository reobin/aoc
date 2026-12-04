// https://adventofcode.com/2025/day/1

import { Parse } from "@/lib/parse";

const DIAL_START = 50;
const DIAL_MIN = 0;
const DIAL_MAX = 99;
const DIAL_COUNT = DIAL_MAX - DIAL_MIN + 1;

type Direction = "L" | "R";

type Instruction = { direction: Direction; count: number };

export function part1(input: string) {
  const instructions = Parse.lines(input).map<Instruction>(block => ({
    direction: block[0] as Direction,
    count: parseInt(block.slice(1)),
  }));

  let currentPosition = DIAL_START;
  let zeroCounts = 0;

  for (const instruction of instructions) {
    const { position: endPosition } = getEndPosition(
      currentPosition,
      instruction,
    );

    if (endPosition === 0) {
      zeroCounts++;
    }

    currentPosition = endPosition;
  }

  return zeroCounts;
}

export function part2(input: string) {
  const instructions = Parse.lines(input).map<Instruction>(block => ({
    direction: block[0] as Direction,
    count: parseInt(block.slice(1)),
  }));

  let currentPosition = DIAL_START;
  let zeroCounts = 0;

  for (const instruction of instructions) {
    const { position: endPosition, zeroCountsDelta } = getEndPosition(
      currentPosition,
      instruction,
    );

    zeroCounts += zeroCountsDelta;

    if (endPosition === 0) {
      zeroCounts++;
    }

    currentPosition = endPosition;
  }

  return zeroCounts;
}

function getEndPosition(
  position: number,
  { direction, count }: Instruction,
): { position: number; zeroCountsDelta: number } {
  if (count >= DIAL_COUNT) {
    const { position: endPosition, zeroCountsDelta } = getEndPosition(
      position,
      { direction, count: count - DIAL_COUNT },
    );
    return { position: endPosition, zeroCountsDelta: zeroCountsDelta + 1 };
  }

  const deltaMultiplier = direction === "L" ? -1 : 1;
  const delta = count * deltaMultiplier;
  const newRawPosition = position + delta;

  if (newRawPosition > DIAL_MAX) {
    const newPosition = newRawPosition - DIAL_COUNT;
    return {
      position: newPosition,
      zeroCountsDelta: newPosition === 0 ? 0 : 1,
    };
  }

  if (newRawPosition < DIAL_MIN) {
    return {
      position: newRawPosition + DIAL_COUNT,
      zeroCountsDelta: position === 0 ? 0 : 1,
    };
  }

  return { position: newRawPosition, zeroCountsDelta: 0 };
}
