import { Metadata } from 'next';

import { createPageMetadata } from './metadata';
import { ROUTES } from './site';

const TALKS_DESCRIPTION =
  'Conference talks and practical sessions by Mauro Gioberti on applied AI and RAG, .NET, software architecture, automation, testing, and engineering leadership.';

export function createTalksMetadata(pageNumber = 1): Metadata {
  return createPageMetadata({
    title: pageNumber === 1 ? 'Talks & Presentations' : `Talks & Presentations — Page ${pageNumber}`,
    description: TALKS_DESCRIPTION,
    path: ROUTES.talksPage(pageNumber),
    image: '/assets/open-graph/talk-og-image.png',
    imageAlt: 'Technical talks and presentations by Mauro Gioberti',
  });
}

const talkMetadata: Metadata = createTalksMetadata();

export default talkMetadata;
