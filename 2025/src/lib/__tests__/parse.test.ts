import { describe, expect, test } from 'bun:test';

import { Parse } from '@/lib/parse';

describe('lines', () => {
  test('drops the trailing newline', () => {
    expect(Parse.lines('a\nb\n')).toEqual(['a', 'b']);
  });
});

describe('blocks', () => {
  test('splits on blank lines', () => {
    expect(Parse.blocks('a\nb\n\nc\n')).toEqual(['a\nb', 'c']);
  });
});

describe('ints', () => {
  test('keeps negatives', () => {
    expect(Parse.ints('x=3, y=-12 -> 7')).toEqual([3, -12, 7]);
  });

  test('returns an empty list without numbers', () => {
    expect(Parse.ints('abc')).toEqual([]);
  });
});

describe('chars', () => {
  test('splits into characters without the trailing newline', () => {
    expect(Parse.chars('roy\n')).toEqual(['r', 'o', 'y']);
  });
});
