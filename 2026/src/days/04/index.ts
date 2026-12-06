// https://adventofcode.com/2026/day/4

import { Parse } from "@/lib/parse";

const COLORS = ["r", "o", "y", "g", "b", "v"];

export function part1(input: string) {
  const barcodes = Parse.lines(input);

  let total = 0;

  for (const barcode of barcodes) {
    total += findInstruction(barcode.trim()).length;
  }

  return total;
}

export function part2(input: string) {
  const barcode = Parse.lines(input).join("");
  return findInstruction(barcode).length;
}

function findInstruction(barcode: string): string {
  for (let length = 1; length <= barcode.length; length++) {
    const prefix = barcode.slice(0, length);
    const instruction = completeInstruction(prefix, barcode);
    if (instruction !== undefined) {
      return instruction;
    }
  }

  return barcode;
}

function completeInstruction(
  instruction: string,
  barcode: string,
): string | undefined {
  if (!matchesKnownColors(instruction, barcode)) {
    return undefined;
  }

  const unknown = instruction.indexOf("?");
  if (unknown === -1) {
    return instruction;
  }

  const before = instruction.slice(0, unknown);
  const after = instruction.slice(unknown + 1);

  for (const color of COLORS) {
    const match = completeInstruction(`${before}${color}${after}`, barcode);
    if (match !== undefined) {
      return match;
    }
  }

  return undefined;
}

function matchesKnownColors(instruction: string, barcode: string): boolean {
  for (let i = 0; i < barcode.length; i++) {
    const color = instruction[i % instruction.length];
    if (color !== "?" && barcode[i] !== "?" && barcode[i] !== color) {
      return false;
    }
  }

  return true;
}
