import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { AskMauroPrompt } from '@/app/components/ask-mauro/AskMauroPrompt';
import resumeMetadata from '@/core/crosscutting/seo/resume';
import { ROUTES } from '@/core/crosscutting/seo/site';

import { resumeViewModel } from './resumeViewModel';

export const metadata: Metadata = resumeMetadata;

// Each chip seeds the assistant with a question the timeline above can answer,
// for the reader who has scrolled the whole record and still has a question.
const RESUME_QUESTIONS = [
  { label: 'Fintech experience', question: 'Where has Mauro worked in fintech, and on what?' },
  { label: '.NET systems', question: 'What systems has Mauro built or led in .NET?' },
  { label: 'Consulting & interviews', question: 'Does Mauro take consulting or technical interview work?' },
] as const;

export default async function ResumePage() {
  const { profile, timeline, recommendations } = await resumeViewModel();
  const currentRole = timeline[0];

  return (
    <div className="editorial-page resume-page">
      <header className="site-shell resume-hero" aria-labelledby="resume-title">
        <div className="resume-hero-copy">
          <p className="section-eyebrow">Professional record · 2011—present</p>
          <h1 id="resume-title">Experience across systems, teams, and technical change.</h1>
          <p>{profile.conciseDescription}</p>
          <div className="resume-hero-actions">
            <Link href={ROUTES.services} className="btn-primary">Discuss a collaboration</Link>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">View LinkedIn ↗</a>
          </div>
        </div>
        <Image
          src="/assets/profile/maurogioberti.png"
          alt={`Portrait of ${profile.fullname}`}
          width={176}
          height={176}
          priority
          className="resume-portrait"
        />
      </header>

      {currentRole ? (
        <section className="site-shell resume-current" aria-labelledby="current-work-title">
          <div className="resume-current-heading">
            <p className="section-eyebrow">Current focus</p>
            <h2 id="current-work-title">Leading architecture, delivery, and engineering teams.</h2>
          </div>
          <div className="resume-current-summary">
            <p>
              Currently <strong>{currentRole.title}</strong> at{' '}
              {currentRole.companyUrl ? (
                <a href={currentRole.companyUrl} target="_blank" rel="noopener noreferrer">{currentRole.company}</a>
              ) : currentRole.company}, focused on business-critical systems and platform modernization.
            </p>
            <a href="#current-position" className="editorial-link">View current position in the chronology ↓</a>
          </div>
        </section>
      ) : null}

      <section className="site-shell resume-records" aria-label="Professional history and recommendations">
        <div className="resume-timeline-panel">
          <div className="resume-section-heading">
            <p className="section-eyebrow">Full chronology</p>
            <h2>Professional timeline</h2>
          </div>
          <ol className="resume-timeline">
            {timeline.map((item, index) => (
              <li
                className="resume-timeline-record"
                id={index === 0 ? 'current-position' : undefined}
                key={`${item.year}-${item.title}-${item.company}`}
              >
                <div className="resume-timeline-index">
                  <time>{item.year}</time>
                  <span className="evidence-index">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="resume-timeline-body">
                  <div className="resume-timeline-heading">
                    <div className="resume-company-logos" aria-hidden="true">
                      {item.companyLogoUrl ? <Image src={item.companyLogoUrl} alt="" width={56} height={56} /> : null}
                      {item.consultingCompanyLogoUrl ? <Image src={item.consultingCompanyLogoUrl} alt="" width={56} height={56} /> : null}
                    </div>
                    <div>
                      <h3>{item.title}</h3>
                      <p className="resume-company-line">
                        {item.companyUrl ? <a href={item.companyUrl} target="_blank" rel="noopener noreferrer">{item.company}</a> : item.company}
                        {item.consultingCompany ? (
                          <>
                            <span> · Services for </span>
                            {item.consultingCompanyUrl ? <a href={item.consultingCompanyUrl} target="_blank" rel="noopener noreferrer">{item.consultingCompany}</a> : item.consultingCompany}
                          </>
                        ) : null}
                      </p>
                      <p className="technical-label">
                        {[item.location, item.workType].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                  </div>
                  <p className="resume-timeline-description">{item.description}</p>
                  <div className="resume-tag-list" aria-label={`${item.title} technologies`}>
                    {item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="resume-recommendations-panel editorial-surface" aria-labelledby="recommendations-title">
          <div className="resume-section-heading">
            <p className="section-eyebrow">Peer evidence</p>
            <h2 id="recommendations-title">Recommendations</h2>
          </div>
          <div className="resume-recommendations">
            {recommendations.map((recommendation) => (
              <figure className="resume-recommendation" key={recommendation.name}>
                <figcaption>
                  <Image src={recommendation.profilePictureUrl} alt="" width={48} height={48} />
                  <span>
                    <a href={recommendation.linkedInProfileUrl} target="_blank" rel="noopener noreferrer">
                      {recommendation.name}
                    </a>
                    <small>{recommendation.position}</small>
                    <small>{recommendation.relation}</small>
                  </span>
                </figcaption>
                <blockquote>
                  <a href={recommendation.linkedInRecommendationUrl} target="_blank" rel="noopener noreferrer">
                    {recommendation.text}
                  </a>
                </blockquote>
                <a
                  href={recommendation.linkedInRecommendationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resume-recommendation-date"
                  aria-label={`View ${recommendation.name}'s recommendation on LinkedIn`}
                >
                  <time dateTime={recommendation.date.toISOString().slice(0, 10)}>{recommendation.formattedDate}</time> ↗
                </a>
                {recommendation.translation ? <span className="sr-only">{recommendation.translation}</span> : null}
              </figure>
            ))}
          </div>
        </aside>
      </section>

      <section className="site-shell resume-next-step" aria-labelledby="resume-contact-title">
        <div className="ask-mauro-callout editorial-surface">
          <div>
            <p className="section-eyebrow">Next step</p>
            <h2 id="resume-contact-title">Still not sure I&apos;m the fit?</h2>
            <p>
              Ask my AI. It answers only from what I&apos;ve published — the roles, the systems I built, the talks I
              gave — and it says &ldquo;I don&apos;t have that&rdquo; rather than guessing.
            </p>
            <div className="ask-mauro-callout-chips">
              {RESUME_QUESTIONS.map((item) => (
                <AskMauroPrompt className="tag" question={item.question} key={item.label}>
                  {item.label}
                </AskMauroPrompt>
              ))}
            </div>
          </div>
          <div className="ask-mauro-callout-contact">
            <p className="technical-label">Direct contact</p>
            {profile.email ? <a href={`mailto:${profile.email}`}>{profile.email}</a> : null}
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <Link href={ROUTES.services}>Ways to work together →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
