import '@testing-library/jest-dom/jest-globals';

import { paginateCollection } from '@/core/crosscutting/utils/pagination';
import { render, screen } from '@testing-library/react';
import { describe, expect, test } from '@jest/globals';

import { buildPageTokens, CollectionPagination } from './Pagination';

describe('CollectionPagination', () => {
  test('should display 0 of 0 without rendering navigation for an empty collection', () => {
    render(
      <CollectionPagination
        pagination={paginateCollection([], 1, 20)}
        collectionLabel="Blog"
        hrefForPage={(pageNumber) => `/page/${pageNumber}`}
      />
    );

    expect(screen.getByText('Showing 0 of 0')).toBeInTheDocument();
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
  });

  test('should compact large page ranges with stable ellipsis tokens', () => {
    expect(buildPageTokens(6, 12)).toEqual([
      1,
      'ellipsis-1',
      5,
      6,
      7,
      'ellipsis-7',
      12,
    ]);
  });
});
