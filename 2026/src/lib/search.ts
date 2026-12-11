export type SearchOptions<S> = {
  key: (state: S) => string;
  next: (state: S) => S[];
  isGoal?: (state: S) => boolean;
};

export type AStarOptions<S> = SearchOptions<S> & {
  estimate: (state: S) => number;
};

export type SearchResult<S> = {
  distances: Map<string, number>;
  goal?: { state: S; distance: number };
};

export const Search = {
  bfs<S>(start: S, { key, next, isGoal }: SearchOptions<S>): SearchResult<S> {
    const distances = new Map([[key(start), 0]]);
    const queue = [{ state: start, distance: 0 }];

    for (let i = 0; i < queue.length; i++) {
      const { state, distance } = queue[i];
      if (isGoal?.(state)) {
        return { distances, goal: { state, distance } };
      }

      for (const neighbor of next(state)) {
        const neighborKey = key(neighbor);
        if (!distances.has(neighborKey)) {
          distances.set(neighborKey, distance + 1);
          queue.push({ state: neighbor, distance: distance + 1 });
        }
      }
    }

    return { distances };
  },

  astar<S>(
    start: S,
    { key, next, isGoal, estimate }: AStarOptions<S>,
  ): SearchResult<S> {
    const distances = new Map([[key(start), 0]]);
    const buckets: { state: S; key: string; distance: number }[][] = [];
    let score = estimate(start);
    buckets[score] = [{ state: start, key: key(start), distance: 0 }];

    while (score < buckets.length) {
      const entry = buckets[score]?.pop();
      if (entry === undefined) {
        score++;
        continue;
      }

      const { state, key: stateKey, distance } = entry;
      if (distance > distances.get(stateKey)!) {
        continue;
      }
      if (isGoal?.(state)) {
        return { distances, goal: { state, distance } };
      }

      for (const neighbor of next(state)) {
        const neighborKey = key(neighbor);
        const known = distances.get(neighborKey);
        if (known === undefined || distance + 1 < known) {
          distances.set(neighborKey, distance + 1);
          const neighborScore = distance + 1 + estimate(neighbor);
          (buckets[neighborScore] ??= []).push({
            state: neighbor,
            key: neighborKey,
            distance: distance + 1,
          });
          score = Math.min(score, neighborScore);
        }
      }
    }

    return { distances };
  },
};
