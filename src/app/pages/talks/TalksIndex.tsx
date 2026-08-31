import Image from 'next/image';
import Link from 'next/link';

import { CollectionPagination } from '@/app/components/editorial/Pagination';
import { JsonLd } from '@/app/components/JsonLd';
import { toPlainText } from '@/core/crosscutting/seo/plainText';
import { ROUTES } from '@/core/crosscutting/seo/site';
import { buildCollectionStructuredData } from '@/core/crosscutting/seo/structuredData';
import { formatDate } from '@/core/crosscutting/utils/date';
import { PRESENTATION_STATUS } from '@/core/domain/model/Presentation';

import { talksViewModel } from './talksViewModel';

const STATUS_LABELS = {
  [PRESENTATION_STATUS.UPCOMING]: 'Upcoming',
  [PRESENTATION_STATUS.ONGOING]: 'Live today',
  [PRESENTATION_STATUS.PAST]: 'Past event',
};

type TalksIndexProps = {
  model: Awaited<ReturnType<typeof talksViewModel>>;
  pagePath: string;
};

export function TalksIndex({ model, pagePath }: TalksIndexProps) {
  const { talks, totalTalks, pagination } = model;

  return (
    <div className="editorial-page talks-index-page">
      <JsonLd
        data={buildCollectionStructuredData(
          pagePath,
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
          <p>Conference talks and live demos connect architecture decisions to code, slides, recordings, and reusable lessons.</p>
          <div>
            <span><strong>{totalTalks}</strong> session records</span>
            <Link href={ROUTES.speaker}>Speaker profile →</Link>
          </div>
        </div>
      </section>

      <section className="site-shell talk-card-grid" aria-label="Talks and presentations">
        {talks.map((talk) => (
          <article className="talk-card editorial-surface" key={talk.id}>
            <Link href={ROUTES.talk(talk.slug, talk.sponsorSlug)} className="talk-card-link">
              <div className="talk-card-media">
                <Image
                  src={talk.thumbnailUrl}
                  alt={`Event artwork for ${talk.title}`}
                  width={640}
                  height={336}
                  priority={talk.status !== PRESENTATION_STATUS.PAST}
                />
                <span className="talk-sponsor">{talk.sponsor}</span>
                <span className="talk-status" data-status={talk.status}>{STATUS_LABELS[talk.status]}</span>
                <div className="talk-card-media-meta">
                  <span>{formatDate(talk.date)}</span>
                  <span>{talk.type}</span>
                </div>
              </div>
              <div className="talk-card-body">
                <h2>{talk.title}</h2>
                <p className="talk-card-event">{talk.eventName || talk.sponsor}</p>
                <p className="talk-card-location"><strong>Where:</strong> {talk.place}{talk.location ? ` · ${talk.location}` : ''}</p>
                <p className="talk-card-description">{toPlainText(talk.description)}</p>
                <div className="talk-card-artifacts" aria-label="Available session material">
                  {talk.videoUrl ? <span data-kind="recording">Recording available</span> : null}
                  {talk.slidesUrl ? <span data-kind="slides">Slides available</span> : null}
                  {talk.repositoryUrl ? <span data-kind="code">Code available</span> : null}
                </div>
                <div className="talk-card-tags" aria-label="Talk topics">
                  {talk.tags.slice(0, 3).map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                  {talk.tags.length > 3 ? <span className="tag">+{talk.tags.length - 3}</span> : null}
                </div>
              </div>
            </Link>
          </article>
        ))}
      </section>

      <CollectionPagination
        pagination={pagination}
        collectionLabel="Talks"
        hrefForPage={ROUTES.talksPage}
      />
    </div>
  );
}
