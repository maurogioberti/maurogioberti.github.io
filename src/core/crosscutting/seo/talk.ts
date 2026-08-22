import { Metadata } from 'next';

import talksMetadata from '@/core/crosscutting/seo/talks';
import { Presentation } from '@/core/domain/model/Presentation';

import { createPageMetadata } from './metadata';
import { toPlainText } from './plainText';
import { absoluteUrl, ROUTES } from './site';

export class TalkMetadata {
  static generate(talk: Presentation | undefined): Metadata {
    if (!talk) {
      return {
        ...talksMetadata,
        title: "Talk not found",
        description: "The requested talk could not be found.",
      };
    }

    const path = ROUTES.talk(talk.slug, talk.sponsorSlug);
    const description = toPlainText(talk.description);
    const metadata = createPageMetadata({
      title: talk.title,
      description,
      path,
      image: talk.imageUrl,
      imageAlt: `${talk.title} presented by Mauro Gioberti`,
    });

    return {
      ...metadata,
      openGraph: {
        ...metadata.openGraph,
        title: talk.title,
        description,
        url: absoluteUrl(path),
      },
      twitter: {
        ...metadata.twitter,
        title: talk.title,
        description,
      },
    };
  }
}
