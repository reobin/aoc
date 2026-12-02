export function lines(input: string): string[] {
  return input.trim().split('\n');
}

export function blocks(input: string): string[] {
  return input.trim().split(/\n\s*\n/);
}

export function ints(text: string): number[] {
  return (text.match(/-?\d+/g) ?? []).map(Number);
}

export function chars(input: string): string[] {
  return [...input.trim()];
}
