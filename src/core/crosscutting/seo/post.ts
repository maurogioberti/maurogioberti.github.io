import { Metadata } from 'next';

import blogMetadata from '@/core/crosscutting/seo/blog';
import { Post } from '@/core/domain/model/Post';

import { createPageMetadata } from './metadata';
import { toPlainText } from './plainText';
import { absoluteUrl, ROUTES, SITE_NAME } from './site';

export class PostMetadata {
  static generate(post: Post | undefined): Metadata {
    if (!post) {
      return {
        ...blogMetadata,
        title: "Post not found",
        description: "The requested blog post could not be found.",
      };
    }

    const path = ROUTES.blogPost(post.slug);
    const description = toPlainText(post.description);
    const metadata = createPageMetadata({
      title: post.title,
      description,
      path,
      image: post.imageUrl,
      imageAlt: `${post.title} — technical article by ${SITE_NAME}`,
    });

    return {
      ...metadata,
      openGraph: {
        ...metadata.openGraph,
        title: post.title,
        description,
        url: absoluteUrl(path),
        type: 'article',
        publishedTime: post.postedDate?.toISOString(),
        modifiedTime: post.postedDate?.toISOString(),
        authors: [SITE_NAME],
        tags: post.tags,
      },
      twitter: {
        ...metadata.twitter,
        title: post.title,
        description,
      },
    };
  }
}
