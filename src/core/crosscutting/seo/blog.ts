import { Metadata } from 'next';

import { createPageMetadata } from './metadata';
import { ROUTES } from './site';

const blogMetadata: Metadata = createPageMetadata({
  title: 'Blog',
  description:
    'Technical writing by Mauro Gioberti on software architecture, .NET, testing, developer growth, applied AI, LLMs, RAG, and engineering trade-offs.',
  path: ROUTES.blog,
  image: '/assets/open-graph/blog-og-image.png',
  imageAlt: 'Technical writing by Mauro Gioberti',
});

export default blogMetadata;
