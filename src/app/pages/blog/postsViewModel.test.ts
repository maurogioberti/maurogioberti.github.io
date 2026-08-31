import { container } from '@/core/crosscutting/injection/DependencyInjectionContainer';
import { Post } from '@/core/domain/model/Post';
import { afterEach, describe, expect, jest, test } from '@jest/globals';

import {
  postPaginationParamsViewModel,
  postsViewModel,
} from './postsViewModel';

describe('postsViewModel', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('should return the first 20 posts with totals calculated from the complete collection', async () => {
    const posts = buildPosts(21);
    mockPosts(posts);

    const result = await postsViewModel();

    expect(result.posts).toHaveLength(20);
    expect(result.posts[0].title).toBe('Article 01');
    expect(result.totalPosts).toBe(21);
    expect(result.topicCount).toBe(3);
    expect(result.pagination).toMatchObject({
      currentPage: 1,
      totalPages: 2,
      rangeStart: 1,
      rangeEnd: 20,
      hasNext: true,
    });
  });

  test('should return the remaining post on page two', async () => {
    mockPosts(buildPosts(21));

    const result = await postsViewModel(2);

    expect(result.posts).toHaveLength(1);
    expect(result.posts[0].title).toBe('Article 21');
    expect(result.pagination).toMatchObject({
      rangeStart: 21,
      rangeEnd: 21,
      hasPrevious: true,
      hasNext: false,
      isValid: true,
    });
  });

  test('should use the slug as a deterministic tie-breaker for equal dates', async () => {
    const sameDate = new Date('2026-01-01T00:00:00Z');
    const posts = [
      new Post('2', 'Zulu', 'Description', '<p>Content</p>', ['one'], '/zulu.png', sameDate),
      new Post('1', 'Alpha', 'Description', '<p>Content</p>', ['one'], '/alpha.png', sameDate),
    ];
    mockPosts(posts);

    const result = await postsViewModel();

    expect(result.posts.map((post) => post.slug)).toEqual(['alpha', 'zulu']);
  });

  test('should generate only numbered archive pages after page one', async () => {
    mockPosts(buildPosts(41));

    await expect(postPaginationParamsViewModel()).resolves.toEqual([
      { pageNumber: '2' },
      { pageNumber: '3' },
    ]);
  });

  test('should propagate errors from GetAllPostsUseCase', async () => {
    const error = new Error('Unable to read posts');
    const execute = jest.fn<() => Promise<never>>().mockRejectedValue(error);
    jest.spyOn(container, 'resolve').mockReturnValue({ execute });

    await expect(postsViewModel()).rejects.toThrow(error);
  });
});

function buildPosts(count: number): Post[] {
  return Array.from({ length: count }, (_, index) => {
    const number = index + 1;
    return new Post(
      number.toString(),
      `Article ${number.toString().padStart(2, '0')}`,
      `Description ${number}`,
      `<p>Content ${number}</p>`,
      ['shared-topic', number % 2 === 0 ? 'even' : 'odd'],
      `/article-${number}.png`,
      new Date(Date.UTC(2026, 0, count - index))
    );
  });
}

function mockPosts(posts: Post[]): void {
  const execute = jest.fn<() => Promise<Post[]>>().mockResolvedValue(posts);
  jest.spyOn(container, 'resolve').mockReturnValue({ execute });
}
