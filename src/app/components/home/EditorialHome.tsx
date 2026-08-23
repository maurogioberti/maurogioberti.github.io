import Image from 'next/image';
import Link from 'next/link';

import { homeViewModel } from '@/app/pages/home/homeViewModel';
import { ROUTES } from '@/core/crosscutting/seo/site';
import { buildHomeStructuredData } from '@/core/crosscutting/seo/structuredData';

import { SectionHeading } from '../editorial/SectionHeading';
import { JsonLd } from '../JsonLd';

const SITE_SOURCE_URL = 'https://github.com/maurogioberti/maurogioberti.github.io';

function normalizeInternalUrl(url: string | undefined): string | undefined {
  if (!url) {
    return undefined;
  }

  return url.replace('https://www.maurogioberti.com', 'https://maurogioberti.com');
}

export async function EditorialHome() {
  const { profile, posts, talks, services, timeline, recommendations } = await homeViewModel();
  const currentRole = timeline[0];
  const connectedPost = posts.find((post) =>
    talks.some((talk) => normalizeInternalUrl(talk.postUrl)?.endsWith(ROUTES.blogPost(post.slug)))
  );
  const connectedTalk = connectedPost
    ? talks.find((talk) => normalizeInternalUrl(talk.postUrl)?.endsWith(ROUTES.blogPost(connectedPost.slug)))
    : undefined;
  const recentPosts = posts.slice(0, 3);

  return (
    <div className="editorial-page home-page">
      <JsonLd data={buildHomeStructuredData(profile)} />

      <section className="site-shell home-hero" aria-labelledby="home-title">
        <div className="home-hero-copy">
          <p className="section-eyebrow">Technical leadership · architecture · applied AI</p>
          <h1 id="home-title">I build systems, explain trade-offs, and grow engineering teams.</h1>
          <p className="home-hero-lede">
            {profile.conciseDescription} I turn practical engineering work into systems, writing,
            talks, and mentorship that other teams can use.
          </p>
          <div className="home-hero-actions">
            <Link href={ROUTES.resume} className="btn-primary">Explore my experience</Link>
            <Link href={ROUTES.talks} className="btn-secondary">See talks & resources</Link>
          </div>
          <dl className="home-proof-strip" aria-label="Professional evidence">
            <div><dt>Experience</dt><dd>{profile.yearsOfExperience}+ years</dd></div>
            <div><dt>Published</dt><dd>{posts.length} articles</dd></div>
            <div><dt>Speaking</dt><dd>{talks.length} sessions</dd></div>
            <div><dt>Proof</dt><dd>{recommendations.length} recs</dd></div>
          </dl>
        </div>

        <div className="home-portrait-column">
          <div className="home-portrait-frame">
            <span className="home-portrait-grid" aria-hidden="true" />
            <Image
              src="/assets/profile/maurogioberti-happy.png"
              alt={`Portrait of ${profile.fullname}`}
              width={520}
              height={520}
              priority
              className="home-portrait"
            />
            <div className="home-role-note editorial-surface">
              <span className="technical-label">Current record</span>
              <strong>{currentRole?.title || profile.position}</strong>
              <span>{currentRole?.company || 'Software architecture & leadership'}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="modes-title">
        <div className="site-shell">
          <SectionHeading
            eyebrow="How the work connects"
            title="Build. Explain. Grow."
            description="Three lenses on the same practice: ship reliable systems, make technical decisions understandable, and help engineers become stronger problem solvers."
            id="modes-title"
          />
          <div className="home-modes">
            <article className="home-mode editorial-surface">
              <span className="evidence-index">01</span>
              <p className="evidence-label">Build · systems</p>
              <h3>Architecture that survives real constraints.</h3>
              <p>{currentRole?.description || profile.longDescription}</p>
              <div className="home-mode-tags" aria-label="Current engineering context">
                {(currentRole?.tags || profile.skills).slice(0, 6).map((tag) => <span className="tag" key={tag}>{tag}</span>)}
              </div>
              <Link href={ROUTES.resume} className="editorial-link">Review the full career record</Link>
            </article>

            <article className="home-mode editorial-surface">
              <span className="evidence-index">02</span>
              <p className="evidence-label">Explain · artifacts</p>
              <h3>Working code, explicit trade-offs, reusable lessons.</h3>
              <p>
                Technical writing and conference sessions connect architecture decisions to demos,
                repositories, slides, and recordings.
              </p>
              <div className="home-mode-evidence">
                {connectedPost ? <Link href={ROUTES.blogPost(connectedPost.slug)}>{connectedPost.title}</Link> : null}
                {connectedTalk ? <Link href={ROUTES.talk(connectedTalk.slug, connectedTalk.sponsorSlug)}>{connectedTalk.eventName || connectedTalk.sponsor}</Link> : null}
                {connectedTalk?.slidesUrl ? <a href={connectedTalk.slidesUrl} target="_blank" rel="noopener noreferrer">Presentation slides ↗</a> : null}
                {connectedTalk?.videoUrl ? <a href={connectedTalk.videoUrl} target="_blank" rel="noopener noreferrer">Talk recording ↗</a> : null}
              </div>
              <Link href={ROUTES.blog} className="editorial-link">Explore technical writing</Link>
            </article>

            <article className="home-mode editorial-surface">
              <span className="evidence-index">03</span>
              <p className="evidence-label">Grow · people</p>
              <h3>Leadership measured in stronger teams.</h3>
              <p>
                Mentoring, technical interviews, collaboration, and practical feedback are part of
                the engineering system—not work that happens after the code.
              </p>
              {recommendations[0] ? (
                <blockquote className="home-recommendation">
                  “{recommendations[0].text}”
                  <cite>{recommendations[0].name}, {recommendations[0].position}</cite>
                </blockquote>
              ) : null}
              <Link href={ROUTES.services} className="editorial-link">See ways to work together</Link>
            </article>
          </div>
        </div>
      </section>

      {connectedPost && connectedTalk ? (
        <section className="page-section" aria-labelledby="connected-evidence-title">
          <div className="site-shell home-connected-evidence editorial-surface">
            <div className="home-connected-copy">
              <p className="section-eyebrow">Connected evidence · AI / RAG</p>
              <h2 id="connected-evidence-title">One engineering investigation, multiple useful artifacts.</h2>
              <p>{connectedPost.description}</p>
              <div className="home-connected-links">
                <Link href={ROUTES.blogPost(connectedPost.slug)}>Read the benchmark article</Link>
                <Link href={ROUTES.talk(connectedTalk.slug, connectedTalk.sponsorSlug)}>Open the session record</Link>
                {connectedTalk.repositoryUrl ? <a href={connectedTalk.repositoryUrl} target="_blank" rel="noopener noreferrer">Inspect the repository ↗</a> : null}
              </div>
            </div>
            <Link href={ROUTES.blogPost(connectedPost.slug)} className="home-connected-image">
              <Image src={connectedPost.imageUrl} alt="RAG benchmarking article artwork" width={1200} height={630} />
            </Link>
          </div>
        </section>
      ) : null}

      <section className="page-section" aria-labelledby="latest-writing-title">
        <div className="site-shell">
          <div className="home-section-heading-row">
            <SectionHeading
              eyebrow="Latest writing"
              title="Ideas with implementation context."
              description="Architecture, automation, AI, and developer growth—written from work that had to function beyond a demo."
              id="latest-writing-title"
            />
            <Link href={ROUTES.blog} className="editorial-link">View all articles</Link>
          </div>
          <div className="home-writing-grid">
            {recentPosts.map((post, index) => (
              <article className="home-writing-card editorial-surface" key={post.id}>
                <Link href={ROUTES.blogPost(post.slug)} className="home-writing-image" aria-label={`Read ${post.title}`}>
                  <Image src={post.imageUrl} alt="" width={1200} height={630} />
                </Link>
                <div className="home-writing-content">
                  <span className="evidence-index">{String(index + 1).padStart(2, '0')}</span>
                  <p className="technical-label">Article · {post.formattedDate}</p>
                  <h3><Link href={ROUTES.blogPost(post.slug)}>{post.title}</Link></h3>
                  <p>{post.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="collaboration-title">
        <div className="site-shell home-collaboration">
          <SectionHeading
            eyebrow="Ways to work together"
            title="Apply the same practice to your team."
            description="Focused engagements grounded in architecture, hiring, and developer growth—not generic consulting packages."
            id="collaboration-title"
          />
          <ol className="home-services-list">
            {services.map((service, index) => (
              <li key={service.title}>
                <span className="evidence-index">{String(index + 1).padStart(2, '0')}</span>
                <strong>{service.title}</strong>
                <span>{service.available ? 'Currently available' : 'Unavailable for new work'}</span>
              </li>
            ))}
          </ol>
          <aside className="home-source-callout" aria-label="Website source code">
            <div>
              <p className="technical-label">Feeling curious?</p>
              <p>Dive into the source straight from the heart of my code.</p>
            </div>
            <a href={SITE_SOURCE_URL} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.207 11.388.6.113.793-.26.793-.577v-2.2c-3.338.725-4.037-1.61-4.037-1.61-.547-1.388-1.334-1.757-1.334-1.757-1.089-.744.083-.729.083-.729 1.205.084 1.838 1.24 1.838 1.24 1.07 1.834 2.809 1.305 3.495.997.11-.775.419-1.305.763-1.605-2.665-.303-5.467-1.332-5.467-5.931 0-1.31.468-2.381 1.235-3.221-.123-.303-.534-1.523.118-3.176 0 0 1.007-.322 3.3 1.233.96-.267 1.99-.4 3.013-.405 1.024.005 2.053.138 3.013.405 2.292-1.556 3.3-1.233 3.3-1.233.652 1.653.241 2.873.118 3.176.768.84 1.234 1.911 1.234 3.221 0 4.61-2.807 5.624-5.479 5.922.43.373.812 1.103.812 2.222v3.293c0 .32.19.694.8.576C20.565 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0z" />
              </svg>
              <span>Discover the magic inside</span>
            </a>
          </aside>
          <div className="home-closing editorial-surface">
            <div>
              <p className="technical-label">Evidence-grounded Q&A</p>
              <h2>Not sure where to begin?</h2>
              <p>Ask Mauro AI about experience, talks, writing, architecture, or mentoring and get answers grounded in the public professional record.</p>
            </div>
            <a href={profile.aiUrl} className="btn-primary">Ask Mauro AI ↗</a>
          </div>
        </div>
      </section>
    </div>
  );
}
