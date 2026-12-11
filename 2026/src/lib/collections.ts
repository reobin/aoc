export const Collections = {
  counts<T>(items: Iterable<T>): Map<T, number> {
    const map = new Map<T, number>();
    for (const item of items) map.set(item, (map.get(item) ?? 0) + 1);
    return map;
  },

  sumBy<T>(items: Iterable<T>, value: (item: T) => number): number {
    let total = 0;
    for (const item of items) {
      total += value(item);
    }
    return total;
  },

  minOf<T>(items: Iterable<T>, value: (item: T) => number): number {
    let min = Infinity;
    for (const item of items) {
      min = Math.min(min, value(item));
    }
    return min;
  },

  maxOf<T>(items: Iterable<T>, value: (item: T) => number): number {
    let max = -Infinity;
    for (const item of items) {
      max = Math.max(max, value(item));
    }
    return max;
  },

  minBy<T>(items: Iterable<T>, value: (item: T) => number): T | undefined {
    let best: { item: T; value: number } | undefined;
    for (const item of items) {
      const itemValue = value(item);
      if (best === undefined || itemValue < best.value) {
        best = { item, value: itemValue };
      }
    }
    return best?.item;
  },

  maxBy<T>(items: Iterable<T>, value: (item: T) => number): T | undefined {
    let best: { item: T; value: number } | undefined;
    for (const item of items) {
      const itemValue = value(item);
      if (best === undefined || itemValue > best.value) {
        best = { item, value: itemValue };
      }
    }
    return best?.item;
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
