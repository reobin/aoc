// https://adventofcode.com/2026/day/8

type PasswordRequirements = {
  seed: string;
  start: number;
  length: number;
};

export function part1(input: string) {
  const { seed, start, length } = parsePasswordRequirements(input);
  const startIndex = start - 1;
  const endIndex = startIndex + length;
  return extendSeed(seed, endIndex).slice(startIndex, endIndex);
}

function extendSeed(seed: string, minimumLength: number): string {
  let extendedSeed = seed;

  for (let step = 1; extendedSeed.length < minimumLength; step++) {
    const startIndex = step - 1;

    const toAppend = extendedSeed
      .slice(startIndex, startIndex + step)
      .split("")
      .toReversed()
      .join("");

    extendedSeed = `${extendedSeed}${toAppend}`;
  }

  return extendedSeed;
}

export function part2(input: string) {
  const { seed, start, length } = parsePasswordRequirements(input);
  const passwordStart = start + 100_000_000_000_000;
  const seedPositions = findPasswordSeedPositions(
    seed.length,
    passwordStart,
    length,
  );

  return seedPositions.map(position => seed[position - 1]).join("");
}

function findPasswordSeedPositions(
  seedLength: number,
  start: number,
  length: number,
): number[] {
  const seedPositions: number[] = [];
  for (let position = start; position < start + length; position++) {
    seedPositions.push(findSeedPosition(seedLength, position));
  }
  return seedPositions;
}

function findSeedPosition(seedLength: number, position: number): number {
  let currentPosition = position;
  while (currentPosition > seedLength) {
    const step = findCreatingStep(seedLength, currentPosition);
    const [firstPosition] = findCreatedRange(seedLength, step);
    currentPosition = findSourcePosition(currentPosition, step, firstPosition);
  }
  return currentPosition;
}

function findCreatingStep(seedLength: number, position: number): number {
  const lettersAfterSeed = Math.max(0, position - seedLength);
  return Math.ceil((Math.sqrt(8 * lettersAfterSeed + 1) - 1) / 2);
}

function findCreatedRange(seedLength: number, step: number): [number, number] {
  const lastPosition = seedLength + (step * (step + 1)) / 2;
  const firstPosition = lastPosition - step + 1;
  return [firstPosition, lastPosition];
}

function findSourcePosition(
  position: number,
  step: number,
  firstPosition: number,
): number {
  const offset = position - firstPosition;
  const lastSourcePosition = 2 * step - 1;
  return lastSourcePosition - offset;
}

function parsePasswordRequirements(input: string): PasswordRequirements {
  const match = input.match(
    /^Seed: ([a-zA-Z]+)\r?\nPassword start: (\d+)\r?\nPassword length: (\d+)$/,
  );

  if (!match) {
    throw new Error("invalid password input");
  }

  const [, seed, start, length] = match;
  return { seed, start: Number(start), length: Number(length) };
}
