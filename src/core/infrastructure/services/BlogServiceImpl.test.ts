import { afterEach, describe, expect, jest, test } from '@jest/globals';

import { BlogServiceImpl } from './BlogServiceImpl';

describe('BlogServiceImpl', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('should return compatible published content without filtering it', async () => {
    const service = new BlogServiceImpl();
    const posts = [buildPost('1', 'First post')];
    jest.spyOn(service, 'fetchContent').mockImplementation(async () => posts);

    await expect(service.fetchPosts()).resolves.toBe(posts);
  });

  test('should reject duplicate generated detail-route slugs', async () => {
    const service = new BlogServiceImpl();
    const posts = [buildPost('1', 'Same title'), buildPost('2', 'Same title')];
    jest.spyOn(service, 'fetchContent').mockImplementation(async () => posts);

    await expect(service.fetchPosts()).rejects.toThrow("duplicate detail-route slug 'same-title'");
  });

  test('should reject the reserved pagination slug', async () => {
    const service = new BlogServiceImpl();
    jest.spyOn(service, 'fetchContent').mockImplementation(async () => [buildPost('1', 'Page')]);

    await expect(service.fetchPosts()).rejects.toThrow("reserved pagination slug 'page'");
  });

  test('should report invalid dates instead of removing the content', async () => {
    const service = new BlogServiceImpl();
    const post = { ...buildPost('1', 'Invalid date'), postedDate: 'not-a-date' };
    jest.spyOn(service, 'fetchContent').mockImplementation(async () => [post]);

    await expect(service.fetchPosts()).rejects.toThrow('postedDate must be a valid date');
  });
});

function buildPost(id: string, title: string) {
  return {
    id,
    title,
    description: 'Description',
    content: '<p>Content</p>',
    tags: ['testing'],
    imageUrl: '/post.png',
    postedDate: '2026-01-01T00:00:00Z',
  };
}
