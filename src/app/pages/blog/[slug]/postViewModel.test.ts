import { DependencyIdentifiers } from '@/core/crosscutting/injection/DependencyIdentifiers';
import { container } from '@/core/crosscutting/injection/DependencyInjectionContainer';
import { faker } from '@faker-js/faker';
import { beforeEach, describe, expect, jest, test } from '@jest/globals';

import { postViewModel } from './postViewModel';

describe("postViewModel", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    container.clear();
  });

  test("should return post data for a given slug", async () => {
    const mockSlug = faker.lorem.slug();
    const mockPostData = {
      title: faker.lorem.sentence(),
      content: faker.lorem.paragraphs(),
      author: faker.person.fullName(),
      date: faker.date.past().toISOString(),
    };

    const mockGetPostBySlugExecute = jest
      .fn<(slug: string) => Promise<typeof mockPostData>>()
      .mockResolvedValue(mockPostData);

    container.override(DependencyIdentifiers.USE_CASES.GET_POST_BY_SLUG, { execute: mockGetPostBySlugExecute });

    const result = await postViewModel(mockSlug);

    expect(mockGetPostBySlugExecute).toHaveBeenCalledWith(mockSlug);
    expect(result.post).toBe(mockPostData);
  });

  test("should handle errors from GetPostBySlugUseCase", async () => {
    const mockSlug = faker.lorem.slug();
    const errorMessage = faker.lorem.sentence();
    const mockError = new Error(errorMessage);

    const mockGetPostBySlugExecute = jest
      .fn<(slug: string) => Promise<never>>()
      .mockRejectedValue(mockError);

    container.override(DependencyIdentifiers.USE_CASES.GET_POST_BY_SLUG, { execute: mockGetPostBySlugExecute });

    await expect(postViewModel(mockSlug)).rejects.toThrow(errorMessage);

    expect(mockGetPostBySlugExecute).toHaveBeenCalledWith(mockSlug);
  });
});
