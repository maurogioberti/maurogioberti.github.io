import { Metadata } from 'next';

import { createPageMetadata } from './metadata';
import { ROUTES } from './site';

const servicesMetadata: Metadata = createPageMetadata({
  title: 'Services',
  description:
    'Work with Mauro Gioberti on technical interviews, .NET and microservices engineering, or practical mentorship for mid-to-senior developers and teams.',
  path: ROUTES.services,
  image: '/assets/open-graph/services-og-image.png',
  imageAlt: 'Technical interviews, software engineering, and mentorship with Mauro Gioberti',
});

export default servicesMetadata;
