import { Metadata } from 'next';

import { createPageMetadata } from './metadata';
import { ROUTES } from './site';

const BLOG_DESCRIPTION =
  'Technical writing by Mauro Gioberti on software architecture, .NET, testing, developer growth, applied AI, LLMs, RAG, and engineering trade-offs.';

export function createBlogMetadata(pageNumber = 1): Metadata {
  return createPageMetadata({
    title: pageNumber === 1 ? 'Blog' : `Blog — Page ${pageNumber}`,
    description: BLOG_DESCRIPTION,
    path: ROUTES.blogPage(pageNumber),
    image: '/assets/open-graph/blog-og-image.png',
    imageAlt: 'Technical writing by Mauro Gioberti',
  });
}

const blogMetadata: Metadata = createBlogMetadata();

export default blogMetadata;
