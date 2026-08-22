import { Metadata } from 'next';

import { createPageMetadata } from './metadata';
import { ROUTES, SITE_DESCRIPTION, SITE_TITLE } from './site';

const baseHomeMetadata = createPageMetadata({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: ROUTES.home,
  image: '/assets/open-graph/default-og-image.png',
  imageAlt: 'Mauro Gioberti — Technical Lead, architect, writer, and speaker',
});

const homeMetadata: Metadata = {
  ...baseHomeMetadata,
  title: {
    absolute: SITE_TITLE,
  },
  openGraph: {
    ...baseHomeMetadata.openGraph,
    title: SITE_TITLE,
  },
  twitter: {
    ...baseHomeMetadata.twitter,
    title: SITE_TITLE,
  },
};

export default homeMetadata;
