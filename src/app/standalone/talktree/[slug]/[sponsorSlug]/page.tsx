import './talktree.css';

import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { TalktreeMetadata } from '@/core/crosscutting/seo/talktree';
import { ROUTES } from '@/core/crosscutting/seo/site';
import { formatDate } from '@/core/crosscutting/utils/date';

import { talkParamsViewModel } from '../../../../pages/talks/[slug]/[sponsorSlug]/talkParamsViewModel';
import { talktreeViewModel } from './talktreeViewModel';

type TalktreePageProps = {
  params: Promise<{ slug: string; sponsorSlug: string }>;
};

type Resource = {
  label: string;
  detail: string;
  href: string;
  marker: string;
  internal?: boolean;
};

function internalPostHref(url: string): string {
  return url.replace('https://www.maurogioberti.com', '').replace('https://maurogioberti.com', '');
}

export async function generateMetadata({ params }: TalktreePageProps): Promise<Metadata> {
  const { slug, sponsorSlug } = await params;
  const { presentation } = await talktreeViewModel(slug, sponsorSlug);
  return TalktreeMetadata.generate(presentation);
}

export default async function TalktreePage({ params }: TalktreePageProps) {
  const { slug, sponsorSlug } = await params;
  const { profile, presentation } = await talktreeViewModel(slug, sponsorSlug);
  const mainTalkHref = ROUTES.talk(presentation.slug, presentation.sponsorSlug);
  const resources: Resource[] = [
    presentation.slidesUrl ? { label: 'Slides', detail: 'Review the presentation deck.', href: presentation.slidesUrl, marker: '01' } : undefined,
    presentation.repositoryUrl ? { label: 'Source code', detail: 'Inspect the implementation and examples.', href: presentation.repositoryUrl, marker: '02' } : undefined,
    presentation.demoVideoUrl ? { label: 'Demo video', detail: 'Watch the working demonstration.', href: presentation.demoVideoUrl, marker: '03' } : undefined,
    presentation.videoUrl ? { label: 'Talk recording', detail: 'Watch the complete session.', href: presentation.videoUrl, marker: '04' } : undefined,
    presentation.postUrl ? { label: 'Related article', detail: 'Read the written engineering context.', href: internalPostHref(presentation.postUrl), marker: '05', internal: true } : undefined,
    presentation.resourcesUrl && presentation.resourcesUrl !== presentation.repositoryUrl ? { label: 'Additional resources', detail: 'Open the supporting material.', href: presentation.resourcesUrl, marker: '06' } : undefined,
  ].filter(Boolean) as Resource[];

  return (
    <div className="talktree-page">
      <div className="talktree-grid" aria-hidden="true" />
      <header className="talktree-topbar">
        <div className="talktree-shell talktree-topbar-inner">
          <Link href={ROUTES.home} className="talktree-brand">
            <span aria-hidden="true">MG</span>
            <strong>{profile.fullname}</strong>
          </Link>
          <Link href={mainTalkHref}>Full session page →</Link>
        </div>
      </header>

      <main className="talktree-shell">
        <section className="talktree-hero" aria-labelledby="talktree-title">
          <div className="talktree-hero-copy">
            <p className="talktree-label">Talk companion · {formatDate(presentation.date)}</p>
            <h1 id="talktree-title">{presentation.title}</h1>
            <p>{presentation.eventName || presentation.sponsor}</p>
            <p>{presentation.place}{presentation.location ? ` · ${presentation.location}` : ''}</p>
            <div className="talktree-hero-actions">
              <Link href={mainTalkHref}>Session context</Link>
              <a href={profile.aiUrl} target="_blank" rel="noopener noreferrer">Ask Mauro AI ↗</a>
            </div>
          </div>
          <div className="talktree-profile">
            <Image src="/assets/profile/maurogioberti-avatar.png" alt={`Portrait of ${profile.fullname}`} width={128} height={128} priority />
            <span>
              <strong>{profile.fullname}</strong>
              <small>{profile.position} · speaker</small>
            </span>
          </div>
        </section>

        <section className="talktree-resources" aria-labelledby="talktree-resources-title">
          <div className="talktree-section-heading">
            <p className="talktree-label">Useful material</p>
            <h2 id="talktree-resources-title">Continue with the artifacts.</h2>
          </div>
          <div className="talktree-resource-list">
            {resources.map((resource) => {
              const content = (
                <>
                  <span>{resource.marker}</span>
                  <strong>{resource.label}</strong>
                  <small>{resource.detail}</small>
                  <b aria-hidden="true">{resource.internal ? '→' : '↗'}</b>
                </>
              );
              return resource.internal ? (
                <Link href={resource.href} key={resource.label}>{content}</Link>
              ) : (
                <a href={resource.href} target="_blank" rel="noopener noreferrer" key={resource.label}>{content}</a>
              );
            })}
          </div>
        </section>

        {presentation.feedbackUrl ? (
          <section className="talktree-feedback">
            <div>
              <p className="talktree-label">Session feedback</p>
              <h2>What was useful? What should improve?</h2>
            </div>
            <a href={presentation.feedbackUrl} target="_blank" rel="noopener noreferrer">Leave feedback ↗</a>
          </section>
        ) : null}

        <footer className="talktree-footer">
          <p>More from {profile.fullname}</p>
          <nav aria-label="Professional profiles">
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={profile.youtubeUrl} target="_blank" rel="noopener noreferrer">YouTube</a>
            <Link href={ROUTES.speaker}>Speaker profile</Link>
          </nav>
        </footer>
      </main>
    </div>
  );
}

export async function generateStaticParams() {
  return talkParamsViewModel();
}
