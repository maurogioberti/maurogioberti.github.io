import { container } from '@/core/crosscutting/injection/DependencyInjectionContainer';
import { Post } from '@/core/domain/model/Post';
import { afterEach, describe, expect, jest, test } from '@jest/globals';

import sitemap from './sitemap';

describe('sitemap', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('should retain every detail URL and add generated archive pages', async () => {
    const posts = buildPosts(21);
    const getAllPosts = { execute: jest.fn<() => Promise<Post[]>>().mockResolvedValue(posts) };
    const getAllTalks = { execute: jest.fn<() => Promise<[]>>().mockResolvedValue([]) };
    jest.spyOn(container, 'resolve');
    (container.resolve as jest.Mock).mockImplementation((identifier: unknown) => {
      if (identifier === 'GetAllPostsUseCase') return getAllPosts;
      if (identifier === 'GetAllPresentationsUseCase') return getAllTalks;
      throw new Error(`Unexpected dependency: ${identifier}`);
    });

    const entries = await sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls).toContain('https://maurogioberti.com/pages/blog/page/2');
    posts.forEach((post) => {
      expect(urls).toContain(`https://maurogioberti.com/pages/blog/${post.slug}`);
    });
    expect(getAllPosts.execute).toHaveBeenCalledTimes(1);
    expect(getAllTalks.execute).toHaveBeenCalledTimes(1);
  });
});

function buildPosts(count: number): Post[] {
  return Array.from({ length: count }, (_, index) => {
    const number = index + 1;
    return new Post(
      number.toString(),
      `Sitemap article ${number}`,
      'Description',
      '<p>Content</p>',
      ['sitemap'],
      `/article-${number}.png`,
      new Date(Date.UTC(2026, 0, number))
    );
  });
}
