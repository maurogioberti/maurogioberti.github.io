import { beforeEach, describe, expect, jest, test } from '@jest/globals';

import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/core/crosscutting/injection/DependencyInjectionContainer';

import { talktreeViewModel } from './talktreeViewModel';

describe('talktreeViewModel', () => {
  beforeEach(() => {
    jest.restoreAllMocks();
  });

  test('returns the profile and presentation used by the React resource view', async () => {
    const profile = { fullname: 'Mauro Gioberti' };
    const presentation = { title: 'RAG Systems' };
    const getProfileUseCase = { execute: jest.fn<() => Promise<typeof profile>>().mockResolvedValue(profile) };
    const getPresentationUseCase = {
      execute: jest.fn<(slug: string, sponsorSlug: string) => Promise<typeof presentation>>().mockResolvedValue(presentation),
    };

    jest.spyOn(container, 'resolve').mockImplementation((identifier) => {
      if (identifier === DependencyIdentifiers.USE_CASES.GET_PROFILE) return getProfileUseCase;
      if (identifier === DependencyIdentifiers.USE_CASES.GET_PRESENTATION_CONTENT) return getPresentationUseCase;
      return undefined;
    });

    await expect(talktreeViewModel('rag-systems', 'community')).resolves.toEqual({ profile, presentation });
    expect(getPresentationUseCase.execute).toHaveBeenCalledWith('rag-systems', 'community');
  });

  test('propagates content failures without attempting template rendering', async () => {
    const error = new Error('Presentation unavailable');
    const getProfileUseCase = { execute: jest.fn<() => Promise<Record<string, never>>>().mockResolvedValue({}) };
    const getPresentationUseCase = {
      execute: jest.fn<(slug: string, sponsorSlug: string) => Promise<never>>().mockRejectedValue(error),
    };

    jest.spyOn(container, 'resolve').mockImplementation((identifier) => {
      if (identifier === DependencyIdentifiers.USE_CASES.GET_PROFILE) return getProfileUseCase;
      if (identifier === DependencyIdentifiers.USE_CASES.GET_PRESENTATION_CONTENT) return getPresentationUseCase;
      return undefined;
    });

    await expect(talktreeViewModel('missing', 'event')).rejects.toThrow(error);
  });
});
