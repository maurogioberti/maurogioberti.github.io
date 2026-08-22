import { Metadata } from 'next';

import { createPageMetadata } from './metadata';
import { ROUTES } from './site';

const recordingsMetadata: Metadata = createPageMetadata({
  title: 'Talk Recordings',
  description:
    'Watch Mauro Gioberti share practical engineering lessons on automation, testing, .NET systems, architecture, applied AI, and RAG at conferences and meetups.',
  path: ROUTES.recordings,
  image: '/assets/open-graph/recordings-og-image.png',
  imageAlt: 'Technical talk recordings by Mauro Gioberti',
});

export default recordingsMetadata;
