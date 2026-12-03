import { describe, expect, test } from 'bun:test';

import { Grid } from '@/lib/grid';
import { Point } from '@/lib/point';

describe('Grid', () => {
  const grid = Grid.parse('ab\ncd\n');

  test('size and lookup', () => {
    expect([grid.width, grid.height]).toEqual([2, 2]);
    expect(grid.get(new Point(1, 0))).toBe('b');
    expect(grid.get(new Point(5, 5))).toBeUndefined();
  });

  test('is', () => {
    expect(grid.is(new Point(1, 0), 'b')).toBe(true);
    expect(grid.is(new Point(1, 0), 'a')).toBe(false);
    expect(grid.is(new Point(5, 5), 'a')).toBe(false);
  });

  test('findAll in reading order', () => {
    expect(Grid.parse('#.\n##').findAll('#')).toEqual([
      new Point(0, 0),
      new Point(0, 1),
      new Point(1, 1),
    ]);
    expect(grid.findAll('z')).toEqual([]);
  });
});
