import Image from 'next/image';
import Link from 'next/link';

import { homeViewModel } from '@/app/pages/home/homeViewModel';
import { ROUTES } from '@/core/crosscutting/seo/site';
import { buildHomeStructuredData } from '@/core/crosscutting/seo/structuredData';

import { SectionHeading } from '../editorial/SectionHeading';
import { JsonLd } from '../JsonLd';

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
            <div><dt>Proof</dt><dd>{recommendations.length} recommendations</dd></div>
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
