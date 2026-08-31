import { container } from '@/core/crosscutting/injection/DependencyInjectionContainer';
import { Presentation, PRESENTATION_TYPE } from '@/core/domain/model/Presentation';
import { afterEach, describe, expect, jest, test } from '@jest/globals';

import {
  talkPaginationParamsViewModel,
  talksViewModel,
} from './talksViewModel';

describe('talksViewModel', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('should paginate session records without changing the complete collection count', async () => {
    mockTalks(buildTalks(21));

    const firstPage = await talksViewModel();
    const secondPage = await talksViewModel(2);

    expect(firstPage.talks).toHaveLength(20);
    expect(firstPage.totalTalks).toBe(21);
    expect(firstPage.pagination.hasNext).toBe(true);
    expect(secondPage.talks).toHaveLength(1);
    expect(secondPage.talks[0].title).toBe('Session 21');
    expect(secondPage.pagination).toMatchObject({
      rangeStart: 21,
      rangeEnd: 21,
      hasPrevious: true,
      hasNext: false,
    });
  });

  test('should use slug and sponsorSlug as deterministic date tie-breakers', async () => {
    const date = new Date('2026-01-01T00:00:00Z');
    const talks = [
      buildTalk(2, date, 'same-talk', 'z-sponsor'),
      buildTalk(1, date, 'same-talk', 'a-sponsor'),
    ];
    mockTalks(talks);

    const result = await talksViewModel();

    expect(result.talks.map((talk) => talk.sponsorSlug)).toEqual(['a-sponsor', 'z-sponsor']);
  });

  test('should generate only numbered archive pages after page one', async () => {
    mockTalks(buildTalks(41));

    await expect(talkPaginationParamsViewModel()).resolves.toEqual([
      { pageNumber: '2' },
      { pageNumber: '3' },
    ]);
  });

  test('should propagate errors from GetAllPresentationsUseCase', async () => {
    const error = new Error('Unable to read talks');
    const execute = jest.fn<() => Promise<never>>().mockRejectedValue(error);
    jest.spyOn(container, 'resolve').mockReturnValue({ execute });

    await expect(talksViewModel()).rejects.toThrow(error);
  });
});

function buildTalks(count: number): Presentation[] {
  return Array.from({ length: count }, (_, index) => {
    const number = index + 1;
    return buildTalk(
      number,
      new Date(Date.UTC(2026, 0, count - index)),
      `session-${number}`,
      `sponsor-${number}`
    );
  });
}

function buildTalk(number: number, date: Date, slug: string, sponsorSlug: string): Presentation {
  return new Presentation(
    number.toString(),
    `Session ${number}`,
    slug,
    `Sponsor ${number}`,
    sponsorSlug,
    PRESENTATION_TYPE.ONLINE,
    `Description ${number}`,
    'Online',
    'English',
    date,
    `/session-${number}.png`,
    `Event ${number}`,
    'Madrid, Spain',
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    ['testing']
  );
}

function mockTalks(talks: Presentation[]): void {
  const execute = jest.fn<() => Promise<Presentation[]>>().mockResolvedValue(talks);
  jest.spyOn(container, 'resolve').mockReturnValue({ execute });
}
