import { Metadata } from 'next';

import { createPageMetadata } from './metadata';
import { ROUTES } from './site';

const linktreeMetadata: Metadata = createPageMetadata({
  title: 'Links',
  description:
    "Find Mauro Gioberti's portfolio, technical writing, talks, AI assistant, and verified professional and social profiles in one compact page.",
  path: ROUTES.linktree,
  image: '/assets/open-graph/linktree-og-image.png',
  imageAlt: 'Official links for Mauro Gioberti',
});

export default linktreeMetadata;
