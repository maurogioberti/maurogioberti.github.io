import { Metadata } from 'next';

import { Presentation } from '@/core/domain/model/Presentation';

import { createPageMetadata } from './metadata';
import { toPlainText } from './plainText';
import { ROUTES } from './site';

export class TalktreeMetadata {
  static generate(presentation: Presentation | undefined): Metadata {
    const defaultDescription =
      "Access the slides, code, recordings, and related resources for Mauro Gioberti's technical presentation.";

    if (!presentation) {
      return {
        title: 'Presentation not found',
        description: 'The requested presentation content could not be found.',
        robots: {
          index: false,
          follow: true,
        },
      };
    }

    return createPageMetadata({
      title: `${presentation.title} — Resources`,
      description: toPlainText(presentation.description) || defaultDescription,
      path: ROUTES.talktree(presentation.slug, presentation.sponsorSlug),
      image: presentation.imageUrl || '/assets/open-graph/talktree-og-image.png',
      imageAlt: `${presentation.title} presentation resources`,
      robots: {
        index: false,
        follow: true,
      },
    });
  }
}
