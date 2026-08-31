import { describe, expect, test } from '@jest/globals';

import {
  getGeneratedPageNumbers,
  paginateCollection,
  parsePageNumber,
} from './pagination';

describe('pagination utilities', () => {
  test.each(['0', '-1', '+2', '02', '2.0', '2abc', ' 2', '2 ', '', '9007199254740992'])(
    'parsePageNumber should reject non-canonical value %p',
    (value) => {
      expect(parsePageNumber(value)).toBeUndefined();
    }
  );

  test.each([
    ['1', 1],
    ['2', 2],
    ['20', 20],
    [Number.MAX_SAFE_INTEGER.toString(), Number.MAX_SAFE_INTEGER],
  ])('parsePageNumber should accept canonical value %s', (value, expected) => {
    expect(parsePageNumber(value)).toBe(expected);
  });

  test.each([
    [0, 1, 0],
    [1, 1, 1],
    [19, 1, 19],
    [20, 1, 20],
    [21, 2, 1],
    [40, 2, 20],
    [41, 3, 1],
  ])(
    'paginateCollection should paginate %i records into the expected last page',
    (recordCount, expectedPageCount, expectedLastPageSize) => {
      const collection = Array.from({ length: recordCount }, (_, index) => index + 1);
      const page = paginateCollection(collection, expectedPageCount, 20);

      expect(page.totalPages).toBe(expectedPageCount);
      expect(page.items).toHaveLength(expectedLastPageSize);
      expect(page.isValid).toBe(true);
    }
  );

  test('paginateCollection should display a zero range for an empty collection', () => {
    const page = paginateCollection([], 1, 20);

    expect(page).toMatchObject({
      totalItems: 0,
      totalPages: 1,
      rangeStart: 0,
      rangeEnd: 0,
      isValid: true,
    });
  });

  test('paginateCollection should mark a page beyond the end as invalid', () => {
    const page = paginateCollection([1, 2, 3], 2, 20);

    expect(page.items).toEqual([]);
    expect(page.isValid).toBe(false);
  });

  test('paginateCollection should reject invalid numeric arguments', () => {
    expect(() => paginateCollection([], 0, 20)).toThrow(RangeError);
    expect(() => paginateCollection([], 1.5, 20)).toThrow(RangeError);
    expect(() => paginateCollection([], 1, 0)).toThrow(RangeError);
  });

  test.each([
    [0, []],
    [20, []],
    [21, [2]],
    [40, [2]],
    [41, [2, 3]],
  ])('getGeneratedPageNumbers should omit page one for %i records', (recordCount, expected) => {
    expect(getGeneratedPageNumbers(recordCount, 20)).toEqual(expected);
  });
});
