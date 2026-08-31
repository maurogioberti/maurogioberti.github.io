import { MetadataRoute } from 'next';

import { BLOG_PAGE_SIZE } from '@/app/pages/blog/postsViewModel';
import { TALKS_PAGE_SIZE } from '@/app/pages/talks/talksViewModel';
import { absoluteUrl, ROUTES } from '@/core/crosscutting/seo/site';
import { getGeneratedPageNumbers } from '@/core/crosscutting/utils/pagination';

import { setupDependencies } from '../di';
import { sitemapViewModel } from './sitemapViewModel';

setupDependencies();

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { posts, talks } = await sitemapViewModel();
  const staticRoutes = [
    ROUTES.home,
    ROUTES.resume,
    ROUTES.services,
    ROUTES.blog,
    ROUTES.talks,
    ROUTES.standalone,
    ROUTES.speaker,
    ROUTES.linktree,
    ROUTES.recordings,
  ];

  return [
    ...staticRoutes.map((path) => ({
      url: absoluteUrl(path),
    })),
    ...getGeneratedPageNumbers(posts.length, BLOG_PAGE_SIZE).map((pageNumber) => ({
      url: absoluteUrl(ROUTES.blogPage(pageNumber)),
    })),
    ...getGeneratedPageNumbers(talks.length, TALKS_PAGE_SIZE).map((pageNumber) => ({
      url: absoluteUrl(ROUTES.talksPage(pageNumber)),
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(ROUTES.blogPost(post.slug)),
      ...(post.postedDate ? { lastModified: post.postedDate } : {}),
    })),
    ...talks.map((talk) => ({
      url: absoluteUrl(ROUTES.talk(talk.slug, talk.sponsorSlug)),
      lastModified: talk.date,
    })),
  ];
}
