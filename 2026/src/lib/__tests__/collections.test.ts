import { describe, expect, test } from 'bun:test';

import { counts } from '@/lib/collections';

describe('counts', () => {
  test('counts occurrences', () => {
    expect(counts([3, 1, 3, 3])).toEqual(
      new Map([
        [3, 3],
        [1, 1],
      ]),
    );
  });
});
