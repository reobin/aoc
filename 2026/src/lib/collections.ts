export const Collections = {
  counts<T>(items: Iterable<T>): Map<T, number> {
    const map = new Map<T, number>();
    for (const item of items) map.set(item, (map.get(item) ?? 0) + 1);
    return map;
  },
};
