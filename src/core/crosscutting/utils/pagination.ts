export type PaginationResult<T> = {
  items: T[];
  currentPage: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  rangeStart: number;
  rangeEnd: number;
  hasPrevious: boolean;
  hasNext: boolean;
  isValid: boolean;
};

const CANONICAL_POSITIVE_INTEGER = /^[1-9]\d*$/;

export function parsePageNumber(value: string): number | undefined {
  if (!CANONICAL_POSITIVE_INTEGER.test(value)) {
    return undefined;
  }

  const pageNumber = Number(value);
  return Number.isSafeInteger(pageNumber) ? pageNumber : undefined;
}

export function getTotalPages(totalItems: number, pageSize: number): number {
  assertNonNegativeSafeInteger(totalItems, 'totalItems');
  assertPositiveSafeInteger(pageSize, 'pageSize');

  return Math.max(1, Math.ceil(totalItems / pageSize));
}

export function getGeneratedPageNumbers(totalItems: number, pageSize: number): number[] {
  const totalPages = getTotalPages(totalItems, pageSize);

  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, index) => index + 2);
}

export function paginateCollection<T>(
  collection: readonly T[],
  currentPage: number,
  pageSize: number
): PaginationResult<T> {
  assertPositiveSafeInteger(currentPage, 'currentPage');
  assertPositiveSafeInteger(pageSize, 'pageSize');

  const totalItems = collection.length;
  const totalPages = getTotalPages(totalItems, pageSize);
  const isValid = currentPage <= totalPages;
  const offset = (currentPage - 1) * pageSize;
  const items = isValid ? collection.slice(offset, offset + pageSize) : [];
  const rangeStart = items.length === 0 ? 0 : offset + 1;
  const rangeEnd = items.length === 0 ? 0 : offset + items.length;

  return {
    items,
    currentPage,
    pageSize,
    totalItems,
    totalPages,
    rangeStart,
    rangeEnd,
    hasPrevious: isValid && currentPage > 1,
    hasNext: isValid && currentPage < totalPages,
    isValid,
  };
}

function assertPositiveSafeInteger(value: number, name: string): void {
  if (!Number.isSafeInteger(value) || value < 1) {
    throw new RangeError(`${name} must be a positive safe integer`);
  }
}

function assertNonNegativeSafeInteger(value: number, name: string): void {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new RangeError(`${name} must be a non-negative safe integer`);
  }
}
