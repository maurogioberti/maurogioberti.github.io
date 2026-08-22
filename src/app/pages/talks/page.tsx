import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { JsonLd } from '@/app/components/JsonLd';
import { toPlainText } from '@/core/crosscutting/seo/plainText';
import { ROUTES } from '@/core/crosscutting/seo/site';
import { buildCollectionStructuredData } from '@/core/crosscutting/seo/structuredData';
import talkMetadata from '@/core/crosscutting/seo/talks';
import { formatDate } from '@/core/crosscutting/utils/date';
import { PRESENTATION_STATUS } from '@/core/domain/model/Presentation';

import { talksViewModel } from './talksViewModel';

export const metadata: Metadata = talkMetadata;

const STATUS_LABELS = {
  [PRESENTATION_STATUS.UPCOMING]: 'Upcoming',
  [PRESENTATION_STATUS.ONGOING]: 'Live today',
  [PRESENTATION_STATUS.PAST]: 'Past session',
};

export default async function TalksPage() {
  const { talks } = await talksViewModel();
  const featuredTalk = talks.find((talk) => talk.status !== PRESENTATION_STATUS.PAST) || talks[0];
  const archiveTalks = talks.filter((talk) => talk.id !== featuredTalk?.id);

  return (
    <div className="editorial-page talks-index-page">
      <JsonLd
        data={buildCollectionStructuredData(
          ROUTES.talks,
          'Talks and presentations by Mauro Gioberti',
          'Practical conference sessions on applied AI, RAG, .NET, software architecture, automation, testing, and engineering leadership.',
          talks.map((talk) => ({
            name: `${talk.title} — ${talk.eventName || talk.sponsor}`,
            path: ROUTES.talk(talk.slug, talk.sponsorSlug),
          }))
        )}
      />

      <section className="site-shell talks-index-hero" aria-labelledby="talks-title">
        <div>
          <p className="section-eyebrow">Explain · talks & demonstrations</p>
          <h1 id="talks-title">Practical sessions built from real engineering decisions.</h1>
        </div>
        <div className="talks-index-summary">
          <p>
            Conference talks and live demos connect architecture choices to code, testing,
            repositories, slides, recordings, and lessons teams can apply.
          </p>
          <div>
            <span><strong>{talks.length}</strong> session records</span>
            <Link href={ROUTES.speaker}>Speaker profile →</Link>
          </div>
        </div>
      </section>

      {featuredTalk ? (
        <section className="site-shell talk-featured editorial-surface" aria-labelledby="featured-talk-title">
          <Link href={ROUTES.talk(featuredTalk.slug, featuredTalk.sponsorSlug)} className="talk-featured-image" aria-label={`Open ${featuredTalk.title}`}>
            <Image src={featuredTalk.thumbnailUrl} alt="" width={1200} height={630} priority />
            <span className="talk-status" data-status={featuredTalk.status}>{STATUS_LABELS[featuredTalk.status]}</span>
          </Link>
          <div className="talk-featured-copy">
            <p className="technical-label">Featured session · {formatDate(featuredTalk.date)}</p>
            <h2 id="featured-talk-title"><Link href={ROUTES.talk(featuredTalk.slug, featuredTalk.sponsorSlug)}>{featuredTalk.title}</Link></h2>
            <p className="talk-event-name">{featuredTalk.eventName || featuredTalk.sponsor}</p>
            <p>{toPlainText(featuredTalk.description)}</p>
            <dl>
              <div><dt>Format</dt><dd>{featuredTalk.type}</dd></div>
              <div><dt>Language</dt><dd>{featuredTalk.language}</dd></div>
              <div><dt>Place</dt><dd>{featuredTalk.location || featuredTalk.place}</dd></div>
            </dl>
            <Link href={ROUTES.talk(featuredTalk.slug, featuredTalk.sponsorSlug)} className="editorial-link">Open session & resources</Link>
          </div>
        </section>
      ) : null}

      <section className="page-section" aria-labelledby="talk-archive-title">
        <div className="site-shell">
          <header className="talk-archive-heading">
            <div>
              <p className="section-eyebrow">Session archive</p>
              <h2 id="talk-archive-title">Events, resources, and recordings.</h2>
            </div>
            <Link href={ROUTES.recordings} className="editorial-link">Browse recording library</Link>
          </header>
          <div className="talk-archive-grid">
            {archiveTalks.map((talk, index) => (
              <article className="talk-archive-card editorial-surface" key={talk.id}>
                <Link href={ROUTES.talk(talk.slug, talk.sponsorSlug)} className="talk-archive-image" aria-label={`Open ${talk.title}`}>
                  <Image src={talk.thumbnailUrl} alt="" width={640} height={336} />
                  <span className="talk-status" data-status={talk.status}>{STATUS_LABELS[talk.status]}</span>
                </Link>
                <div className="talk-archive-content">
                  <div className="talk-archive-topline">
                    <span className="evidence-index">{String(index + 2).padStart(2, '0')}</span>
                    <span className="technical-label">{formatDate(talk.date)} · {talk.language}</span>
                  </div>
                  <h3><Link href={ROUTES.talk(talk.slug, talk.sponsorSlug)}>{talk.title}</Link></h3>
                  <p className="talk-event-name">{talk.eventName || talk.sponsor}</p>
                  <p>{toPlainText(talk.description)}</p>
                  <div className="talk-artifact-flags">
                    {talk.slidesUrl ? <span>Slides</span> : null}
                    {talk.videoUrl ? <span>Recording</span> : null}
                    {talk.repositoryUrl ? <span>Code</span> : null}
                    {talk.postUrl ? <span>Article</span> : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
