import { Metadata } from 'next';

import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from './site';

const layoutMetadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/assets/open-graph/default-og-image.png',
        width: 1200,
        height: 630,
        alt: 'Mauro Gioberti — Technical Lead, architect, writer, and speaker',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@maurogioberti',
    creator: '@maurogioberti',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [`${SITE_URL}/assets/open-graph/twitter-card.png`],
  },
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
};

export default layoutMetadata;
