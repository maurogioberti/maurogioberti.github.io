import { container } from '@/core/crosscutting/injection/DependencyInjectionContainer';
import { faker } from '@faker-js/faker';
import { beforeEach, describe, expect, jest, test } from '@jest/globals';

import { homeViewModel } from './homeViewModel';

const EXPECTED_CALL_COUNT_ONCE = 1;
const EXPECTED_RESOLVE_CALL_COUNT = 6;

describe("homeViewModel", () => {
  beforeEach(() => {
    jest.restoreAllMocks();
  });

  test("should compose the homepage evidence from existing use cases", async () => {
    const fakeProfile = {
      name: faker.person.fullName(),
      bio: faker.lorem.paragraph(),
      socials: {
        github: faker.internet.url(),
        twitter: faker.internet.url(),
      },
    };

    const mockProfile = fakeProfile;
    const mockPosts = [{ id: 'post-1' }];
    const mockTalks = [{ id: 'talk-1' }];
    const mockServices = [{ title: 'Mentorship' }];
    const mockTimeline = [{ title: 'Tech Lead' }];
    const mockRecommendations = [{ name: 'Reviewer' }];

    const getProfileUseCase = {
      execute: jest.fn<() => Promise<typeof mockProfile>>().mockResolvedValue(mockProfile),
    };

    const getAllPostsUseCase = {
      execute: jest.fn<() => Promise<typeof mockPosts>>().mockResolvedValue(mockPosts),
    };

    const getAllPresentationsUseCase = {
      execute: jest.fn<() => Promise<typeof mockTalks>>().mockResolvedValue(mockTalks),
    };

    const getServicesUseCase = {
      execute: jest.fn<() => Promise<typeof mockServices>>().mockResolvedValue(mockServices),
    };

    const getTimelineUseCase = {
      execute: jest.fn<() => Promise<typeof mockTimeline>>().mockResolvedValue(mockTimeline),
    };

    const getRecommendationsUseCase = {
      execute: jest.fn<() => Promise<typeof mockRecommendations>>().mockResolvedValue(mockRecommendations),
    };

    const resolveSpy = jest.spyOn(container, 'resolve').mockImplementation((useCase) => {
      if (useCase === 'GetProfileUseCase') return getProfileUseCase;
      if (useCase === 'GetAllPostsUseCase') return getAllPostsUseCase;
      if (useCase === 'GetAllPresentationsUseCase') return getAllPresentationsUseCase;
      if (useCase === 'GetServicesUseCase') return getServicesUseCase;
      if (useCase === 'GetTimelineUseCase') return getTimelineUseCase;
      if (useCase === 'GetRecommendationsUseCase') return getRecommendationsUseCase;
      return undefined;
    });

    const result = await homeViewModel();

    expect(result.profile).toEqual(fakeProfile);
    expect(result.posts).toEqual(mockPosts);
    expect(result.talks).toEqual(mockTalks);
    expect(result.services).toEqual(mockServices);
    expect(result.timeline).toEqual(mockTimeline);
    expect(result.recommendations).toEqual(mockRecommendations);
    expect(getProfileUseCase.execute).toHaveBeenCalledTimes(EXPECTED_CALL_COUNT_ONCE);
    expect(getAllPostsUseCase.execute).toHaveBeenCalledTimes(EXPECTED_CALL_COUNT_ONCE);
    expect(getAllPresentationsUseCase.execute).toHaveBeenCalledTimes(EXPECTED_CALL_COUNT_ONCE);
    expect(getServicesUseCase.execute).toHaveBeenCalledTimes(EXPECTED_CALL_COUNT_ONCE);
    expect(getTimelineUseCase.execute).toHaveBeenCalledTimes(EXPECTED_CALL_COUNT_ONCE);
    expect(getRecommendationsUseCase.execute).toHaveBeenCalledTimes(EXPECTED_CALL_COUNT_ONCE);
    expect(resolveSpy).toHaveBeenCalledTimes(EXPECTED_RESOLVE_CALL_COUNT);
  });
});
