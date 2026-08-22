import { Metadata } from 'next';

import { absoluteUrl, SITE_NAME } from './site';

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  image: string;
  imageAlt: string;
  openGraphType?: 'website' | 'profile';
  robots?: Metadata['robots'];
};

export function createPageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  openGraphType = 'website',
  robots,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const socialTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: socialTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: openGraphType,
      locale: 'en_US',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      creator: '@maurogioberti',
      title: socialTitle,
      description,
      images: [imageUrl],
    },
    robots,
  };
}
