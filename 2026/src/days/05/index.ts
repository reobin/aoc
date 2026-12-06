// https://adventofcode.com/2026/day/5

import { Collections } from "@/lib/collections";
import { Numbers } from "@/lib/numbers";

type Button =
  | { operation: "append" | "multiply" | "divide"; value: number }
  | { operation: "swap"; value: number; replacement: number }
  | { operation: "remove" | "to-base-8" };

export function part1(input: string) {
  const buttons = parseButtons(input);
  const displays = new Set([0]);

  for (const sequence of Collections.sequences(buttons, 3)) {
    let display = 0;

    for (const button of sequence) {
      display = pressButton(display, button);
      displays.add(display);
    }
  }

  return Numbers.sum(Array.from(displays));
}

export function part2(input: string) {
  const buttons = parseButtons(input);

  const seen = new Set<number>([0]);
  const pending: number[] = [0];

  while (pending.length > 0) {
    const display = pending.pop()!;

    for (const button of buttons) {
      const newDisplay = pressButton(display, button);
      if (seen.has(newDisplay)) {
        continue;
      }

      if (newDisplay.toString().length > 4) {
        continue;
      }

      seen.add(newDisplay);
      pending.push(newDisplay);
    }
  }

  return Numbers.sum(Array.from(seen));
}

function pressButton(display: number, button: Button): number {
  switch (button.operation) {
    case "append":
      return Number(`${display}${button.value}`);
    case "remove":
      return Number(String(display).slice(0, -1));
    case "multiply":
      return display * button.value;
    case "divide":
      return Math.floor(display / button.value);
    case "swap": {
      const { value, replacement } = button;
      return Number(
        String(display).replaceAll(String(value), String(replacement)),
      );
    }
    case "to-base-8":
      return Number(display.toString(8));
  }
}

function parseButtons(input: string): Button[] {
  return input.split(/\s+/).map(parseButton);
}

function parseButton(button: string): Button {
  const label = button.slice(1, -1);

  if (label === "oct") {
    return { operation: "to-base-8" };
  }

  if (label === "bksp") {
    return { operation: "remove" };
  }

  const arithmetic = label.match(/^([*/])(\d+)$/);
  if (arithmetic) {
    const [, operator, value] = arithmetic;
    const operation = operator === "*" ? "multiply" : "divide";
    return { operation, value: Number(value) };
  }

  const swap = label.match(/^(\d+)->(\d+)$/);
  if (swap) {
    const [, from, to] = swap;
    return { operation: "swap", value: Number(from), replacement: Number(to) };
  }

  if (/^\d+$/.test(label)) {
    return { operation: "append", value: Number(label) };
  }

  throw new Error(`invalid button: ${button}`);
}
