import { Post } from '@/core/domain/model/Post';
import { PRESENTATION_STATUS, PRESENTATION_TYPE, Presentation } from '@/core/domain/model/Presentation';
import { Profile } from '@/core/domain/model/Profile';

import { toPlainText } from './plainText';
import {
  absoluteUrl,
  pageEntityId,
  PERSON_ID,
  ROUTES,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  WEBSITE_ID,
} from './site';

export type StructuredData = Record<string, unknown>;

const KNOWS_ABOUT = [
  'Technical leadership',
  'Software architecture',
  '.NET and C#',
  'Cloud and distributed systems',
  'Applied AI and retrieval-augmented generation',
  'Technical writing',
  'Public speaking',
];

function compact<T>(values: Array<T | undefined | null | ''>): T[] {
  return values.filter(Boolean) as T[];
}

export function buildPerson(profile: Profile): StructuredData {
  const city = profile.location?.city.trim();
  const country = profile.location?.country.trim();
  const person: StructuredData = {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: profile.fullname,
    url: SITE_URL,
    image: absoluteUrl('/assets/profile/maurogioberti-avatar.png'),
    jobTitle: profile.position,
    description: toPlainText(profile.conciseDescription || profile.longDescription),
    sameAs: compact([
      profile.linkedinUrl,
      profile.githubUrl,
      profile.sessionizeUrl,
      profile.youtubeUrl,
      profile.twitterUrl,
      profile.instagramUrl,
      profile.tiktokUrl,
    ]),
    knowsAbout: KNOWS_ABOUT,
  };

  if (city || country) {
    person.address = {
      '@type': 'PostalAddress',
      ...(city ? { addressLocality: city } : {}),
      ...(country ? { addressCountry: country } : {}),
    };
  }

  return person;
}

export function buildHomeStructuredData(profile: Profile): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: { '@id': PERSON_ID },
      },
      {
        '@type': 'ProfilePage',
        '@id': pageEntityId(ROUTES.home),
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': PERSON_ID },
      },
      buildPerson(profile),
    ],
  };
}

export function buildArticleStructuredData(post: Post, profile: Profile): StructuredData {
  const path = ROUTES.blogPost(post.slug);
  const canonicalUrl = absoluteUrl(path);
  const publishedDate = post.postedDate?.toISOString();

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': pageEntityId(path, 'article'),
        headline: post.title,
        description: toPlainText(post.description),
        image: absoluteUrl(post.imageUrl),
        url: canonicalUrl,
        mainEntityOfPage: { '@id': pageEntityId(path) },
        author: { '@id': PERSON_ID },
        ...(publishedDate ? { datePublished: publishedDate, dateModified: publishedDate } : {}),
        keywords: post.tags,
      },
      {
        '@type': 'WebPage',
        '@id': pageEntityId(path),
        url: canonicalUrl,
        name: post.title,
        isPartOf: { '@id': WEBSITE_ID },
        breadcrumb: { '@id': pageEntityId(path, 'breadcrumb') },
      },
      buildBreadcrumbStructuredData([
        { name: 'Home', path: ROUTES.home },
        { name: 'Blog', path: ROUTES.blog },
        { name: post.title, path },
      ], path),
      buildPerson(profile),
    ],
  };
}

export function buildEventStructuredData(
  presentation: Presentation,
  profile: Profile
): StructuredData | undefined {
  if (!presentation.title || !presentation.date || (!presentation.location && !presentation.place)) {
    return undefined;
  }

  const path = ROUTES.talk(presentation.slug, presentation.sponsorSlug);
  const canonicalUrl = absoluteUrl(path);
  const isOnline = presentation.type === PRESENTATION_TYPE.ONLINE;
  const location = isOnline
    ? {
        '@type': 'VirtualLocation',
        url: presentation.registrationUrl || canonicalUrl,
      }
    : {
        '@type': 'Place',
        name: presentation.place,
        address: presentation.location || presentation.place,
      };
  const eventStatus =
    presentation.status === PRESENTATION_STATUS.PAST
      ? 'https://schema.org/EventCompleted'
      : 'https://schema.org/EventScheduled';
  const attendanceMode = {
    [PRESENTATION_TYPE.ONLINE]: 'https://schema.org/OnlineEventAttendanceMode',
    [PRESENTATION_TYPE.ONSITE]: 'https://schema.org/OfflineEventAttendanceMode',
    [PRESENTATION_TYPE.HYBRID]: 'https://schema.org/MixedEventAttendanceMode',
  }[presentation.type];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Event',
        '@id': pageEntityId(path, 'event'),
        name: presentation.title,
        description: toPlainText(presentation.description),
        startDate: presentation.date.toISOString(),
        eventStatus,
        eventAttendanceMode: attendanceMode,
        location,
        image: absoluteUrl(presentation.imageUrl),
        url: canonicalUrl,
        organizer: {
          '@type': 'Organization',
          name: presentation.sponsor,
        },
        performer: { '@id': PERSON_ID },
        inLanguage: presentation.language,
      },
      {
        '@type': 'WebPage',
        '@id': pageEntityId(path),
        url: canonicalUrl,
        name: presentation.title,
        isPartOf: { '@id': WEBSITE_ID },
        breadcrumb: { '@id': pageEntityId(path, 'breadcrumb') },
      },
      buildBreadcrumbStructuredData([
        { name: 'Home', path: ROUTES.home },
        { name: 'Talks', path: ROUTES.talks },
        { name: presentation.title, path },
      ], path),
      buildPerson(profile),
    ],
  };
}

export function buildCollectionStructuredData(
  path: string,
  name: string,
  description: string,
  items: Array<{ name: string; path: string }>
): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': pageEntityId(path),
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: absoluteUrl(item.path),
      })),
    },
  };
}

type BreadcrumbItem = {
  name: string;
  path: string;
};

export function buildBreadcrumbStructuredData(
  items: BreadcrumbItem[],
  pagePath: string
): StructuredData {
  return {
    '@type': 'BreadcrumbList',
    '@id': pageEntityId(pagePath, 'breadcrumb'),
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
