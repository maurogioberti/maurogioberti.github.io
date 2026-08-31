import { Metadata } from 'next';

import blogMetadata from '@/core/crosscutting/seo/blog';
import { ROUTES } from '@/core/crosscutting/seo/site';

import { BlogIndex } from './BlogIndex';
import { postsViewModel } from './postsViewModel';

export const metadata: Metadata = blogMetadata;

export default async function BlogPage() {
  const model = await postsViewModel();

  return <BlogIndex model={model} pagePath={ROUTES.blog} />;
}
