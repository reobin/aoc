import { describe, expect, test } from 'bun:test';

import { blocks, chars, ints, lines } from '@/lib/parse';

describe('lines', () => {
  test('drops the trailing newline', () => {
    expect(lines('a\nb\n')).toEqual(['a', 'b']);
  });
});

describe('blocks', () => {
  test('splits on blank lines', () => {
    expect(blocks('a\nb\n\nc\n')).toEqual(['a\nb', 'c']);
  });
});

describe('ints', () => {
  test('keeps negatives', () => {
    expect(ints('x=3, y=-12 -> 7')).toEqual([3, -12, 7]);
  });

  test('returns an empty list without numbers', () => {
    expect(ints('abc')).toEqual([]);
  });
});

describe('chars', () => {
  test('splits into characters without the trailing newline', () => {
    expect(chars('roy\n')).toEqual(['r', 'o', 'y']);
  });
});
