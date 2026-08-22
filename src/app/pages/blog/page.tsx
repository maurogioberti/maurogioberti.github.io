import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { JsonLd } from '@/app/components/JsonLd';
import blogMetadata from '@/core/crosscutting/seo/blog';
import { ROUTES } from '@/core/crosscutting/seo/site';
import { buildCollectionStructuredData } from '@/core/crosscutting/seo/structuredData';

import { postsViewModel } from './postsViewModel';

export const metadata: Metadata = blogMetadata;

export default async function BlogPage() {
  const { posts } = await postsViewModel();
  const [featuredPost, ...archivePosts] = posts;

  return (
    <div className="editorial-page blog-index-page">
      <JsonLd
        data={buildCollectionStructuredData(
          ROUTES.blog,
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
          <p>
            Architecture, automation, AI, testing, and developer growth—grounded in implementation
            choices, failure modes, and lessons from real systems.
          </p>
          <dl>
            <div><dt>Published</dt><dd>{posts.length}</dd></div>
            <div><dt>Topics</dt><dd>{new Set(posts.flatMap((post) => post.tags)).size}</dd></div>
          </dl>
        </div>
      </section>

      {featuredPost ? (
        <section className="site-shell blog-featured" aria-labelledby="featured-post-title">
          <Link href={ROUTES.blogPost(featuredPost.slug)} className="blog-featured-image" aria-label={`Read ${featuredPost.title}`}>
            <Image src={featuredPost.imageUrl} alt="" width={1200} height={630} priority />
          </Link>
          <div className="blog-featured-copy">
            <p className="technical-label">Latest article · {featuredPost.formattedDate}</p>
            <h2 id="featured-post-title"><Link href={ROUTES.blogPost(featuredPost.slug)}>{featuredPost.title}</Link></h2>
            <p>{featuredPost.description}</p>
            <div className="blog-topic-list">
              {featuredPost.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
            </div>
            <Link href={ROUTES.blogPost(featuredPost.slug)} className="editorial-link">Read the complete article</Link>
          </div>
        </section>
      ) : null}

      <section className="page-section blog-archive" aria-labelledby="article-archive-title">
        <div className="site-shell">
          <header className="blog-archive-heading">
            <div>
              <p className="section-eyebrow">Article archive</p>
              <h2 id="article-archive-title">Browse the full record.</h2>
            </div>
            <p>Every article stays visible and directly linked—no client-only filter between readers and the writing.</p>
          </header>
          <div className="blog-archive-list">
            {archivePosts.map((post, index) => (
              <article className="blog-archive-row" key={post.id}>
                <span className="evidence-index">{String(index + 2).padStart(2, '0')}</span>
                <Link href={ROUTES.blogPost(post.slug)} className="blog-archive-thumbnail" aria-label={`Read ${post.title}`}>
                  <Image src={post.imageUrl} alt="" width={320} height={168} />
                </Link>
                <div className="blog-archive-copy">
                  <p className="technical-label">{post.formattedDate} · {post.tags.slice(0, 2).join(' / ')}</p>
                  <h3><Link href={ROUTES.blogPost(post.slug)}>{post.title}</Link></h3>
                  <p>{post.description}</p>
                </div>
                <Link href={ROUTES.blogPost(post.slug)} className="blog-archive-action" aria-label={`Read ${post.title}`}>→</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
