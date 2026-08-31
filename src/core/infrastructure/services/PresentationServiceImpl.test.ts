import { afterEach, describe, expect, jest, test } from '@jest/globals';

import { PresentationServiceImpl } from './PresentationServiceImpl';

describe('PresentationServiceImpl', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('should treat slug and sponsorSlug as the exact detail-route identity', async () => {
    const service = new PresentationServiceImpl();
    const presentations = [
      buildPresentation('1', 'same-talk', 'first-sponsor'),
      buildPresentation('2', 'same-talk', 'second-sponsor'),
    ];
    jest.spyOn(service, 'fetchData').mockImplementation(async () => presentations);

    await expect(service.fetchPresentations()).resolves.toBe(presentations);
  });

  test('should reject duplicate slug and sponsorSlug route parameters', async () => {
    const service = new PresentationServiceImpl();
    const presentations = [
      buildPresentation('1', 'same-talk', 'same-sponsor'),
      buildPresentation('2', 'same-talk', 'same-sponsor'),
    ];
    jest.spyOn(service, 'fetchData').mockImplementation(async () => presentations);

    await expect(service.fetchPresentations()).rejects.toThrow(
      "duplicates detail-route parameters 'same-talk/same-sponsor'"
    );
  });

  test('should reject the reserved pagination slug', async () => {
    const service = new PresentationServiceImpl();
    jest.spyOn(service, 'fetchData').mockImplementation(async () => [
      buildPresentation('1', 'page', 'conference'),
    ]);

    await expect(service.fetchPresentations()).rejects.toThrow("reserved pagination slug 'page'");
  });

  test('should report invalid dates instead of removing the presentation', async () => {
    const service = new PresentationServiceImpl();
    const presentation = { ...buildPresentation('1', 'talk', 'conference'), date: 'not-a-date' };
    jest.spyOn(service, 'fetchData').mockImplementation(async () => [presentation]);

    await expect(service.fetchPresentations()).rejects.toThrow('date must be a valid date');
  });
});

function buildPresentation(id: string, slug: string, sponsorSlug: string) {
  return {
    id,
    title: 'Presentation',
    slug,
    sponsor: 'Conference',
    sponsorSlug,
    type: 'online',
    description: 'Description',
    place: 'Online',
    language: 'English',
    date: '2026-01-01T00:00:00Z',
    imageUrl: '/presentation.png',
    tags: ['testing'],
  };
}
