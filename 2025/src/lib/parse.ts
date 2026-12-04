export const Parse = {
  lines(input: string): string[] {
    return input.trim().split("\n");
  },

  blocks(input: string): string[] {
    return input.trim().split(/\n\s*\n/);
  },

  ints(text: string): number[] {
    return (text.match(/-?\d+/g) ?? []).map(Number);
  },

  chars(input: string): string[] {
    return [...input.trim()];
  },
};
