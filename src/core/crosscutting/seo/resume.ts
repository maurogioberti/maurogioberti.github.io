import { Metadata } from 'next';

import { createPageMetadata } from './metadata';
import { ROUTES } from './site';

const resumeMetadata: Metadata = createPageMetadata({
  title: 'Resume',
  description:
    "Mauro Gioberti's professional timeline, recommendations, and 15+ years of evidence across .NET engineering, architecture, fintech systems, technical leadership, and mentoring.",
  path: ROUTES.resume,
  image: '/assets/open-graph/resume-og-image.png',
  imageAlt: "Mauro Gioberti's professional experience and recommendations",
});

export default resumeMetadata;
