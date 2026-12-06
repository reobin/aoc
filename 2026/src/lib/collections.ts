export const Collections = {
  counts<T>(items: Iterable<T>): Map<T, number> {
    const map = new Map<T, number>();
    for (const item of items) map.set(item, (map.get(item) ?? 0) + 1);
    return map;
  },

  sequences<T>(items: readonly T[], length: number): T[][] {
    if (!Number.isInteger(length) || length < 0) {
      throw new RangeError("sequence length must be a nonnegative integer");
    }

    let sequences: T[][] = [[]];
    for (let i = 0; i < length; i++) {
      sequences = sequences.flatMap(sequence =>
        items.map(item => [...sequence, item]),
      );
    }
    return sequences;
  },
};
