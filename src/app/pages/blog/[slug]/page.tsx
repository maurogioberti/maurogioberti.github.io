import './post.css';

import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Breadcrumbs } from '@/app/components/editorial/Breadcrumbs';
import { JsonLd } from '@/app/components/JsonLd';
import { highlightBlogCodeBlocks } from '@/core/crosscutting/content/shiki';
import { PostMetadata } from '@/core/crosscutting/seo/post';
import { ROUTES } from '@/core/crosscutting/seo/site';
import { buildArticleStructuredData } from '@/core/crosscutting/seo/structuredData';

import { postDetailViewModel } from './postDetailViewModel';
import { postParamsViewModel } from './postParamsViewModel';
import { postViewModel } from './postViewModel';

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { post } = await postViewModel(slug);
  return PostMetadata.generate(post);
}

export default async function PostPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const { post, profile, relatedTalks } = await postDetailViewModel(slug);

  if (!post) {
    notFound();
  }

  const highlightedContent = await highlightBlogCodeBlocks(post.content);

  return (
    <div className="editorial-page blog-post-page">
      <JsonLd data={buildArticleStructuredData(post, profile)} />
      <article className="blog-article">
        <header className="site-shell blog-article-hero">
          <div className="blog-article-heading">
            <Breadcrumbs items={[
              { label: 'Home', href: ROUTES.home },
              { label: 'Blog', href: ROUTES.blog },
              { label: post.title },
            ]} />
            <p className="technical-label">Article · {post.formattedDate}</p>
            <h1>{post.title}</h1>
            <p className="blog-article-description">{post.description}</p>
            <div className="blog-topic-list">
              {post.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
            </div>
            <div className="blog-author">
              <Image src="/assets/profile/maurogioberti-avatar.png" alt="" width={48} height={48} />
              <span>
                <strong>{profile.fullname}</strong>
                <small>{profile.position} · technical writer · speaker</small>
              </span>
              <Link href={ROUTES.resume}>Professional profile →</Link>
            </div>
          </div>
          <div className="blog-article-image">
            <Image src={post.imageUrl} alt={`${post.title} article artwork`} width={1200} height={630} priority />
          </div>
        </header>

        <div className="site-shell blog-article-layout">
          <aside className="blog-article-rail" aria-label="Article context">
            <p className="technical-label">In this record</p>
            <span>{post.formattedDate}</span>
            <span>{post.tags.length} topics</span>
            <Link href={ROUTES.blog}>All technical writing</Link>
          </aside>
          <section className="blog-post prose" aria-label="Article content">
            <div dangerouslySetInnerHTML={{ __html: highlightedContent }} />
          </section>
        </div>

        {relatedTalks.length > 0 ? (
          <section className="page-section blog-related-evidence" aria-labelledby="related-talks-title">
            <div className="site-shell">
              <p className="section-eyebrow">Connected evidence</p>
              <h2 id="related-talks-title">See the same work presented live.</h2>
              <div className="blog-related-list">
                {relatedTalks.map((talk, index) => (
                  <article className="evidence-row" key={talk.id}>
                    <span className="evidence-index">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <p className="technical-label">Session · {talk.language}</p>
                      <h3>{talk.eventName || talk.sponsor}</h3>
                    </div>
                    <p>{talk.title}</p>
                    <Link href={ROUTES.talk(talk.slug, talk.sponsorSlug)} className="editorial-link">Session resources</Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </article>
    </div>
  );
}

export async function generateStaticParams() {
  return await postParamsViewModel();
}
