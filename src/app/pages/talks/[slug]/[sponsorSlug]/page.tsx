import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { AskMauroPrompt } from '@/app/components/ask-mauro/AskMauroPrompt';
import { Breadcrumbs } from '@/app/components/editorial/Breadcrumbs';
import { JsonLd } from '@/app/components/JsonLd';
import { TalkMetadata } from '@/core/crosscutting/seo/talk';
import { ROUTES } from '@/core/crosscutting/seo/site';
import { buildEventStructuredData } from '@/core/crosscutting/seo/structuredData';
import { formatDate } from '@/core/crosscutting/utils/date';
import { PRESENTATION_STATUS, PRESENTATION_TYPE } from '@/core/domain/model/Presentation';

import { talkParamsViewModel } from './talkParamsViewModel';
import { talkViewModel } from './talkViewModel';

type TalksPageProps = {
  params: Promise<{ slug: string; sponsorSlug: string }>;
};

type TalkResource = {
  label: string;
  description: string;
  href: string;
  marker: string;
  icon: string;
  internal?: boolean;
};

const STATUS_LABELS = {
  [PRESENTATION_STATUS.UPCOMING]: 'Upcoming session',
  [PRESENTATION_STATUS.ONGOING]: 'Happening today',
  [PRESENTATION_STATUS.PAST]: 'Past session',
};

function internalPostHref(postUrl: string): string {
  return postUrl
    .replace('https://www.maurogioberti.com', '')
    .replace('https://maurogioberti.com', '');
}

export async function generateMetadata({ params }: TalksPageProps): Promise<Metadata> {
  const { slug, sponsorSlug } = await params;
  const { talk } = await talkViewModel(slug, sponsorSlug);
  return TalkMetadata.generate(talk);
}

export default async function TalkPage({ params }: TalksPageProps) {
  const { slug, sponsorSlug } = await params;
  const { talk, profile } = await talkViewModel(slug, sponsorSlug);

  if (!talk) {
    notFound();
  }

  const formattedDate = formatDate(talk.date);
  const timeOptions: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit', hour12: true };
  const times = [
    { label: 'Eastern Time', value: talk.date.toLocaleTimeString('en-US', { ...timeOptions, timeZone: 'America/New_York' }) },
    { label: 'Central Time', value: talk.date.toLocaleTimeString('en-US', { ...timeOptions, timeZone: 'America/Chicago' }) },
    { label: 'Spain', value: talk.date.toLocaleTimeString('en-US', { ...timeOptions, timeZone: 'Europe/Madrid' }) },
    { label: 'Argentina', value: talk.date.toLocaleTimeString('en-US', { ...timeOptions, timeZone: 'America/Argentina/Buenos_Aires' }) },
  ];
  const resources: TalkResource[] = [
    talk.slidesUrl ? { label: 'Presentation slides', description: 'Review the complete slide deck.', href: talk.slidesUrl, marker: 'SLIDES', icon: '📊' } : undefined,
    talk.videoUrl ? { label: 'Talk recording', description: 'Watch the recorded conference session.', href: talk.videoUrl, marker: 'VIDEO', icon: '🎬' } : undefined,
    talk.demoVideoUrl ? { label: 'Demo video', description: 'Watch the implementation demonstration.', href: talk.demoVideoUrl, marker: 'DEMO', icon: '🧪' } : undefined,
    talk.repositoryUrl ? { label: 'Code repository', description: 'Inspect the code samples and implementation.', href: talk.repositoryUrl, marker: 'CODE', icon: '💻' } : undefined,
    talk.resourcesUrl && talk.resourcesUrl !== talk.repositoryUrl ? { label: 'Additional resources', description: 'Open the supplementary material.', href: talk.resourcesUrl, marker: 'FILES', icon: '📚' } : undefined,
    talk.postUrl ? { label: 'Related article', description: 'Read the written engineering context.', href: internalPostHref(talk.postUrl), marker: 'READ', icon: '📝', internal: true } : undefined,
    talk.feedbackUrl ? { label: 'Feedback form', description: 'Share feedback about the session.', href: talk.feedbackUrl, marker: 'NOTE', icon: '✍️' } : undefined,
  ].filter(Boolean) as TalkResource[];

  return (
    <div className="editorial-page talk-detail-page">
      <JsonLd data={buildEventStructuredData(talk, profile)} />

      <header className="talk-detail-hero">
        <div className="talk-detail-hero-image" aria-hidden="true">
          <Image src={talk.thumbnailUrl} alt="" fill priority sizes="100vw" />
        </div>
        <div className="talk-detail-overlay" aria-hidden="true" />
        <div className="site-shell talk-detail-hero-content">
          <Breadcrumbs items={[
            { label: 'Home', href: ROUTES.home },
            { label: 'Talks', href: ROUTES.talks },
            { label: talk.title },
          ]} />
          <span className="talk-status" data-status={talk.status}>{STATUS_LABELS[talk.status]}</span>
          <p className="technical-label">{talk.eventName || talk.sponsor} · {formattedDate}</p>
          <h1>{talk.title}</h1>
          <div className="talk-detail-tags">
            <span className="tag">{talk.type}</span>
            {talk.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
          </div>
        </div>
      </header>

      <section className="site-shell talk-detail-summary" aria-labelledby="talk-overview-title">
        <div className="talk-detail-description">
          <p className="section-eyebrow">Session overview</p>
          <h2 id="talk-overview-title">About this talk</h2>
          <div className="talk-description-content" dangerouslySetInnerHTML={{ __html: talk.description }} />
        </div>
        <aside className="talk-detail-facts editorial-surface" aria-label="Event details">
          <div><span className="technical-label">Event</span><strong>{talk.eventName || talk.sponsor}</strong></div>
          <div><span className="technical-label">Location</span><strong>{talk.place}</strong>{talk.location ? <small>{talk.location}</small> : null}</div>
          <div><span className="technical-label">Language / format</span><strong>{talk.language} · {talk.type}</strong></div>
          <div><span className="technical-label">Date</span><strong>{formattedDate}</strong></div>
        </aside>
      </section>

      <section className="page-section" aria-labelledby="time-zones-title">
        <div className="site-shell">
          <div className="talk-section-heading">
            <div>
              <p className="section-eyebrow">Schedule reference</p>
              <h2 id="time-zones-title">One start time, four useful zones.</h2>
            </div>
            <p>Times are derived from the recorded event date and zone—not manually copied labels.</p>
          </div>
          <dl className="talk-time-grid">
            {times.map((time, index) => (
              <div key={time.label}>
                <span className="evidence-index">{String(index + 1).padStart(2, '0')}</span>
                <dt>{time.label}</dt>
                <dd>{time.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="page-section" aria-labelledby="talk-resources-title">
        <div className="site-shell">
          <div className="talk-section-heading">
            <div>
              <p className="section-eyebrow">Evidence & artifacts</p>
              <h2 id="talk-resources-title">Continue with the actual material.</h2>
            </div>
            <Link href={ROUTES.talktree(talk.slug, talk.sponsorSlug)} className="editorial-link">Open focused resource view</Link>
          </div>
          {resources.length === 0 ? (
            <p className="talk-resource-empty editorial-surface">Resources for this session will be added when they are published.</p>
          ) : null}
          <div className="talk-resource-grid">
            {resources.map((resource, index) => {
              const content = (
                <>
                  <span className="talk-resource-topline">
                    <span className="evidence-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="talk-resource-icon" aria-hidden="true">{resource.icon}</span>
                  </span>
                  <span className="technical-label">{resource.marker}</span>
                  <h3>{resource.label}</h3>
                  <p>{resource.description}</p>
                  <span className="talk-resource-action">Open resource {resource.internal ? '→' : '↗'}</span>
                </>
              );
              return resource.internal ? (
                <Link href={resource.href} className="talk-resource editorial-surface" key={resource.label}>{content}</Link>
              ) : (
                <a href={resource.href} target="_blank" rel="noopener noreferrer" className="talk-resource editorial-surface" key={resource.label}>{content}</a>
              );
            })}
            {/* The assistant is the last "resource": it answers from the same slides, repo and write-up. */}
            <AskMauroPrompt
              className="talk-resource editorial-surface"
              question={`What did Mauro cover in his talk "${talk.title}"?`}
            >
              <span className="talk-resource-topline">
                <span className="evidence-index">{String(resources.length + 1).padStart(2, '0')}</span>
                <span className="talk-resource-icon" aria-hidden="true">🤖</span>
              </span>
              <span className="technical-label">ASK</span>
              <span className="talk-resource-heading">Ask about this talk</span>
              <p>Questions the Q&amp;A didn&apos;t cover — answered from the slides, repo and write-up.</p>
              <span className="talk-resource-action">Open Ask Mauro →</span>
            </AskMauroPrompt>
          </div>
        </div>
      </section>

      {(talk.status === PRESENTATION_STATUS.UPCOMING || talk.status === PRESENTATION_STATUS.ONGOING) && talk.registrationUrl ? (
        <section className="site-shell talk-registration editorial-surface" aria-labelledby="registration-title">
          <div>
            <p className="technical-label">{talk.type === PRESENTATION_TYPE.ONLINE ? 'Online registration' : 'Event registration'}</p>
            <h2 id="registration-title">Join this session.</h2>
            <p>{talk.status === PRESENTATION_STATUS.UPCOMING ? 'Review the event details and reserve your place.' : 'The session is happening today.'}</p>
          </div>
          <a href={talk.registrationUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">Open registration ↗</a>
        </section>
      ) : null}

      <section className="page-section" aria-labelledby="speaker-title">
        <div className="site-shell talk-speaker editorial-surface">
          <Image src="/assets/profile/maurogioberti-avatar.png" alt={`Portrait of ${profile.fullname}`} width={144} height={144} />
          <div>
            <p className="technical-label">Speaker</p>
            <h2 id="speaker-title">{profile.fullname}</h2>
            <p>{profile.position} · {profile.additionalPositions.join(' · ')}</p>
            <p>{profile.shortDescription}</p>
            <div className="talk-speaker-links">
              <Link href={ROUTES.speaker}>Full speaker profile</Link>
              <a href={profile.sessionizeUrl} target="_blank" rel="noopener noreferrer">Sessionize ↗</a>
              <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export async function generateStaticParams() {
  return talkParamsViewModel();
}
