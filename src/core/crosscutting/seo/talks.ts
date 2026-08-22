import { Metadata } from 'next';

import { createPageMetadata } from './metadata';
import { ROUTES } from './site';

const talkMetadata: Metadata = createPageMetadata({
  title: 'Talks & Presentations',
  description:
    'Conference talks and practical sessions by Mauro Gioberti on applied AI and RAG, .NET, software architecture, automation, testing, and engineering leadership.',
  path: ROUTES.talks,
  image: '/assets/open-graph/talk-og-image.png',
  imageAlt: 'Technical talks and presentations by Mauro Gioberti',
});

export default talkMetadata;
