import { MetadataRoute } from 'next';

import { postsViewModel } from '@/app/pages/blog/postsViewModel';
import { talksViewModel } from '@/app/pages/talks/talksViewModel';
import { absoluteUrl, ROUTES } from '@/core/crosscutting/seo/site';

import { setupDependencies } from '../di';

setupDependencies();

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ posts }, { talks }] = await Promise.all([postsViewModel(), talksViewModel()]);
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
