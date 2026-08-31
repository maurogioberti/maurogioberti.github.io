import { Post } from '@/core/domain/model/Post';

import { BlogService } from '../../domain/services/BlogService';
import { BaseService } from './base/BaseService';

export class BlogServiceImpl extends BaseService implements BlogService {
  private static readonly POSTS_GET: string = "posts";

  async fetchPosts(): Promise<Post[]> {
    const posts = await this.fetchContent<unknown>(BlogServiceImpl.POSTS_GET);
    validatePosts(posts);
    return posts;
  }
}

function validatePosts(posts: unknown[]): asserts posts is Post[] {
  const slugs = new Set<string>();
  const ids = new Set<string>();

  posts.forEach((value, index) => {
    const context = `Blog post at index ${index}`;
    assertRecord(value, context);
    const id = assertNonEmptyString(value.id, `${context} id`);
    const title = assertNonEmptyString(value.title, `${context} title`);
    assertNonEmptyString(value.description, `${context} description`);
    assertNonEmptyString(value.content, `${context} content`);
    assertNonEmptyString(value.imageUrl, `${context} imageUrl`);
    const postedDate = assertValidDate(value.postedDate, `${context} postedDate`);

    if (!Array.isArray(value.tags) || value.tags.some((tag) => typeof tag !== 'string' || tag.trim() === '')) {
      throw new Error(`${context} tags must be an array of non-empty strings`);
    }

    const slug = new Post(
      id,
      title,
      value.description as string,
      value.content as string,
      value.tags,
      value.imageUrl as string,
      postedDate
    ).slug;

    if (slug === 'page') {
      throw new Error(`${context} generates the reserved pagination slug 'page'`);
    }
    if (slugs.has(slug)) {
      throw new Error(`${context} generates duplicate detail-route slug '${slug}'`);
    }
    if (ids.has(id)) {
      throw new Error(`${context} has duplicate id '${id}'`);
    }

    slugs.add(slug);
    ids.add(id);
  });
}

function assertRecord(value: unknown, context: string): asserts value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new Error(`${context} must be an object`);
  }
}

function assertNonEmptyString(value: unknown, context: string): string {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`${context} must be a non-empty string`);
  }
  return value;
}

function assertValidDate(value: unknown, context: string): Date {
  if (!(typeof value === 'string' || typeof value === 'number' || value instanceof Date)) {
    throw new Error(`${context} must be a valid date`);
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`${context} must be a valid date`);
  }
  return date;
}
