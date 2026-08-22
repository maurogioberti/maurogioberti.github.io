import { Metadata } from 'next';

import { createPageMetadata } from './metadata';
import { ROUTES } from './site';

const DESCRIPTION =
  'Mauro Gioberti is a Barcelona-based technical speaker sharing practical sessions on applied AI, LLMs, RAG, .NET, software architecture, testing, and engineering leadership.';

const speakerMetadata: Metadata = createPageMetadata({
  title: 'Technical Speaker',
  description: DESCRIPTION,
  path: ROUTES.speaker,
  image: '/assets/open-graph/talk-og-image.png',
  imageAlt: 'Mauro Gioberti technical speaker profile',
  openGraphType: 'profile',
});

export default speakerMetadata;
