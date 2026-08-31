import Link from 'next/link';

import { PaginationResult } from '@/core/crosscutting/utils/pagination';

type CollectionPaginationProps = {
  pagination: PaginationResult<unknown>;
  collectionLabel: string;
  hrefForPage: (pageNumber: number) => string;
};

type PageToken = number | `ellipsis-${number}`;

export function CollectionPagination({
  pagination,
  collectionLabel,
  hrefForPage,
}: CollectionPaginationProps) {
  const {
    currentPage,
    totalPages,
    totalItems,
    rangeStart,
    rangeEnd,
    hasPrevious,
    hasNext,
  } = pagination;
  const rangeLabel = totalItems === 0
    ? 'Showing 0 of 0'
    : `Showing ${rangeStart}–${rangeEnd} of ${totalItems}`;

  return (
    <div className="site-shell collection-pagination">
      <p className="collection-pagination-summary">{rangeLabel}</p>
      {totalPages > 1 ? (
        <nav aria-label={`${collectionLabel} pagination`}>
          <div className="collection-pagination-direction">
            {hasPrevious ? (
              <Link href={hrefForPage(currentPage - 1)} rel="prev">← Previous</Link>
            ) : (
              <span aria-disabled="true">← Previous</span>
            )}
          </div>

          <ol className="collection-pagination-pages">
            {buildPageTokens(currentPage, totalPages).map((token) => (
              typeof token === 'number' ? (
                <li key={token}>
                  {token === currentPage ? (
                    <span aria-current="page" aria-label={`Page ${token}`}>{token}</span>
                  ) : (
                    <Link href={hrefForPage(token)} aria-label={`Go to page ${token}`}>{token}</Link>
                  )}
                </li>
              ) : (
                <li key={token}><span aria-hidden="true">…</span></li>
              )
            ))}
          </ol>

          <div className="collection-pagination-direction collection-pagination-next">
            {hasNext ? (
              <Link href={hrefForPage(currentPage + 1)} rel="next">Next →</Link>
            ) : (
              <span aria-disabled="true">Next →</span>
            )}
          </div>
        </nav>
      ) : null}
    </div>
  );
}

export function buildPageTokens(currentPage: number, totalPages: number): PageToken[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const visiblePages = new Set([1, totalPages, currentPage - 1, currentPage, currentPage + 1]);
  const pages = [...visiblePages]
    .filter((pageNumber) => pageNumber >= 1 && pageNumber <= totalPages)
    .sort((left, right) => left - right);
  const tokens: PageToken[] = [];

  pages.forEach((pageNumber, index) => {
    const previousPage = pages[index - 1];
    if (previousPage !== undefined && pageNumber - previousPage > 1) {
      tokens.push(`ellipsis-${previousPage}`);
    }
    tokens.push(pageNumber);
  });

  return tokens;
}
