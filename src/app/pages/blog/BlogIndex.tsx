import Image from 'next/image';
import Link from 'next/link';

import { CollectionPagination } from '@/app/components/editorial/Pagination';
import { JsonLd } from '@/app/components/JsonLd';
import { ROUTES } from '@/core/crosscutting/seo/site';
import { buildCollectionStructuredData } from '@/core/crosscutting/seo/structuredData';

import { postsViewModel } from './postsViewModel';

type BlogIndexProps = {
  model: Awaited<ReturnType<typeof postsViewModel>>;
  pagePath: string;
};

export function BlogIndex({ model, pagePath }: BlogIndexProps) {
  const { posts, totalPosts, topicCount, pagination } = model;

  return (
    <div className="editorial-page blog-index-page">
      <JsonLd
        data={buildCollectionStructuredData(
          pagePath,
          'Technical writing by Mauro Gioberti',
          'Articles on software architecture, .NET, testing, developer growth, applied AI, LLMs, and RAG.',
          posts.map((post) => ({ name: post.title, path: ROUTES.blogPost(post.slug) }))
        )}
      />

      <section className="site-shell blog-index-hero" aria-labelledby="blog-title">
        <div>
          <p className="section-eyebrow">Explain · technical writing</p>
          <h1 id="blog-title">Engineering ideas with enough context to use them.</h1>
        </div>
        <div className="blog-index-intro">
          <p>Architecture, automation, AI, testing, and developer growth—grounded in lessons from real systems.</p>
          <dl>
            <div><dt>Published</dt><dd>{totalPosts}</dd></div>
            <div><dt>Topics</dt><dd>{topicCount}</dd></div>
          </dl>
        </div>
      </section>

      <section className="site-shell blog-card-grid" aria-label="Technical articles">
        {posts.map((post) => (
          <article className="blog-card editorial-surface" key={post.id}>
            <Link href={ROUTES.blogPost(post.slug)} className="blog-card-link">
              <div className="blog-card-image">
                <Image src={post.imageUrl} alt={`Article artwork for ${post.title}`} width={1024} height={1024} />
              </div>
              <div className="blog-card-body">
                <p className="technical-label">{post.formattedDate}</p>
                <h2>{post.title}</h2>
                <p>{post.description}</p>
                <div className="blog-card-tags" aria-label="Article topics">
                  {post.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
              </div>
            </Link>
          </article>
        ))}
      </section>

      <CollectionPagination
        pagination={pagination}
        collectionLabel="Blog"
        hrefForPage={ROUTES.blogPage}
      />
    </div>
  );
}
