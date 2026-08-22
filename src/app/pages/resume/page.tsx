import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { SectionHeading } from '@/app/components/editorial/SectionHeading';
import { toPlainText } from '@/core/crosscutting/seo/plainText';
import resumeMetadata from '@/core/crosscutting/seo/resume';
import { ROUTES } from '@/core/crosscutting/seo/site';

import { resumeViewModel } from './resumeViewModel';

export const metadata: Metadata = resumeMetadata;

export default async function ResumePage() {
  const { profile, timeline, recommendations } = await resumeViewModel();
  const currentRole = timeline[0];

  return (
    <div className="editorial-page resume-page">
      <section className="site-shell resume-hero" aria-labelledby="resume-title">
        <div className="resume-hero-copy">
          <p className="section-eyebrow">Professional record · 2011—present</p>
          <h1 id="resume-title">Experience built across systems, teams, and technical change.</h1>
          <p>{profile.conciseDescription}</p>
          <div className="resume-hero-actions">
            <Link href={ROUTES.services} className="btn-primary">Discuss a collaboration</Link>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">View LinkedIn ↗</a>
          </div>
        </div>
        <div className="resume-profile-card editorial-surface">
          <Image
            src="/assets/profile/maurogioberti.png"
            alt={`Portrait of ${profile.fullname}`}
            width={180}
            height={180}
            priority
          />
          <div>
            <p className="technical-label">Current position</p>
            <h2>{currentRole?.title || profile.position}</h2>
            <p>{currentRole?.company}</p>
          </div>
          <dl>
            <div><dt>Experience</dt><dd>{profile.yearsOfExperience}+ years</dd></div>
            <div><dt>Career records</dt><dd>{timeline.length}</dd></div>
            <div><dt>Recommendations</dt><dd>{recommendations.length}</dd></div>
          </dl>
        </div>
      </section>

      {currentRole ? (
        <section className="page-section resume-current" aria-labelledby="current-work-title">
          <div className="site-shell">
            <SectionHeading
              eyebrow="Current evidence"
              title="Leading architecture and delivery in business-critical systems."
              description="The latest role combines technical decisions, platform modernization, cross-functional coordination, mentoring, and production responsibility."
              id="current-work-title"
            />
            <article className="resume-current-record editorial-surface">
              <div className="resume-current-company">
                {currentRole.companyLogoUrl ? (
                  <Image src={currentRole.companyLogoUrl} alt="" width={72} height={72} />
                ) : null}
                <div>
                  <p className="technical-label">{currentRole.year} · {currentRole.location} · {currentRole.workType}</p>
                  <h3>{currentRole.title}</h3>
                  {currentRole.companyUrl ? (
                    <a href={currentRole.companyUrl} target="_blank" rel="noopener noreferrer">{currentRole.company} ↗</a>
                  ) : <span>{currentRole.company}</span>}
                </div>
              </div>
              <p>{currentRole.description}</p>
              <div className="resume-tag-list" aria-label="Current technologies">
                {currentRole.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
              </div>
            </article>
          </div>
        </section>
      ) : null}

      <section className="page-section" aria-labelledby="recommendations-title">
        <div className="site-shell">
          <SectionHeading
            eyebrow="Peer evidence"
            title="What collaborators and engineering leaders observed."
            description="Public recommendations preserved from LinkedIn and linked back to their original professional context."
            id="recommendations-title"
          />
          <div className="resume-recommendations">
            {recommendations.map((recommendation, index) => (
              <figure className="resume-recommendation editorial-surface" key={recommendation.name}>
                <span className="evidence-index">{String(index + 1).padStart(2, '0')}</span>
                <blockquote>{recommendation.text}</blockquote>
                <figcaption>
                  <Image
                    src={recommendation.profilePictureUrl}
                    alt=""
                    width={48}
                    height={48}
                  />
                  <span>
                    <a href={recommendation.linkedInProfileUrl} target="_blank" rel="noopener noreferrer">
                      {recommendation.name}
                    </a>
                    <small>{recommendation.position}</small>
                    <small>{recommendation.relation}</small>
                  </span>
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
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="timeline-title">
        <div className="site-shell resume-timeline-shell">
          <SectionHeading
            eyebrow="Full chronology"
            title="The complete professional timeline."
            description={toPlainText(profile.longDescription)}
            id="timeline-title"
          />
          <ol className="resume-timeline">
            {timeline.map((item, index) => (
              <li className="resume-timeline-record" key={`${item.year}-${item.title}-${item.company}`}>
                <div className="resume-timeline-index">
                  <span className="evidence-index">{String(index + 1).padStart(2, '0')}</span>
                  <time>{item.year}</time>
                </div>
                <div className="resume-timeline-body">
                  <div className="resume-timeline-heading">
                    <div className="resume-company-logos" aria-hidden="true">
                      {item.companyLogoUrl ? <Image src={item.companyLogoUrl} alt="" width={56} height={56} /> : null}
                      {item.consultingCompanyLogoUrl ? <Image src={item.consultingCompanyLogoUrl} alt="" width={56} height={56} /> : null}
                    </div>
                    <div>
                      <p className="technical-label">
                        {[item.location, item.workType].filter(Boolean).join(' · ')}
                      </p>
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
                    </div>
                  </div>
                  <p className="resume-timeline-description">{item.description}</p>
                  <div className="resume-tag-list">
                    {item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
