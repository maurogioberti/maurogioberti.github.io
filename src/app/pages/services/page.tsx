import { Metadata } from 'next';
import Link from 'next/link';

import { SectionHeading } from '@/app/components/editorial/SectionHeading';
import servicesMetadata from '@/core/crosscutting/seo/services';
import { ROUTES } from '@/core/crosscutting/seo/site';

import { serviceViewModel } from './serviceViewModel';

export const metadata: Metadata = servicesMetadata;

const SERVICE_CONTEXT = [
  {
    label: 'Hiring signal',
    audience: 'For teams that need a clear, impartial view of technical capability and role fit.',
    proofLabel: 'Interviewing',
    proofHref: ROUTES.resume,
  },
  {
    label: 'System delivery',
    audience: 'For teams building or modernizing maintainable .NET and microservice-based systems.',
    proofLabel: 'Architecture experience',
    proofHref: ROUTES.resume,
  },
  {
    label: 'Developer growth',
    audience: 'For engineers who want practical guidance, pairing, and stronger testing habits.',
    proofLabel: 'Talks & teaching',
    proofHref: ROUTES.talks,
  },
] as const;

export default async function ServicesPage() {
  const { services, profile } = await serviceViewModel();

  return (
    <div className="editorial-page services-page">
      <section className="site-shell services-hero" aria-labelledby="services-title">
        <div>
          <p className="section-eyebrow">Focused collaboration · evidence-led practice</p>
          <h1 id="services-title">Ways I can help your team make better technical decisions.</h1>
        </div>
        <div className="services-hero-summary editorial-surface">
          <p>{profile.conciseDescription}</p>
          <p>
            Each engagement draws on the same work documented across my professional timeline,
            technical writing, talks, repositories, and public recommendations.
          </p>
          <a href={`mailto:${profile.email}`} className="editorial-link">Start with a short brief</a>
        </div>
      </section>

      <section className="page-section" aria-labelledby="service-options-title">
        <div className="site-shell">
          <SectionHeading
            eyebrow="Current offers"
            title="Three focused ways to work together."
            description="Clear scope, practical engineering context, and an honest availability signal for each type of engagement."
            id="service-options-title"
          />
          <div className="services-grid">
            {services.map((service, index) => {
              const context = SERVICE_CONTEXT[index];
              return (
                <article className="service-record editorial-surface" key={service.title}>
                  <div className="service-record-topline">
                    <span className="evidence-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="technical-label">{context?.label || 'Professional service'}</span>
                    <span className="service-availability" data-available={service.available || undefined}>
                      {service.available ? 'Available' : 'Fully booked'}
                    </span>
                  </div>
                  <h2>{service.title}</h2>
                  {context ? <p className="service-audience">{context.audience}</p> : null}
                  <div className="service-content" dangerouslySetInnerHTML={{ __html: service.content }} />
                  <div className="service-record-footer">
                    {context ? <Link href={context.proofHref}>{context.proofLabel} →</Link> : null}
                    {service.available ? <a href={`mailto:${profile.email}?subject=${encodeURIComponent(service.title)}`}>Discuss this engagement →</a> : <span>Check back for availability</span>}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="contact-title">
        <div className="site-shell services-contact">
          <SectionHeading
            eyebrow="Professional inquiries"
            title="Context first, then the right conversation."
            description="Include your organization, the problem you are trying to solve, and the kind of collaboration you have in mind."
            id="contact-title"
          />
          <div className="services-contact-grid">
            <article className="editorial-surface">
              <p className="technical-label">Email · preferred starting point</p>
              <h3>Send a short project brief.</h3>
              <p>Useful for consulting, technical interviews, mentoring, speaking opportunities, and engineering collaboration.</p>
              <a href={`mailto:${profile.email}`} className="editorial-link">{profile.email}</a>
            </article>
            <article className="editorial-surface">
              <p className="technical-label">U.S. business phone</p>
              <h3>Schedule a project conversation.</h3>
              <p>Calls or SMS are welcome, typically scheduled between 1:00 PM–6:00 PM ET / 12:00 PM–5:00 PM CT.</p>
              {profile.phone ? <a href={`tel:${profile.phoneInternational}`} className="editorial-link">{profile.phone}</a> : null}
            </article>
            <article className="editorial-surface">
              <p className="technical-label">WhatsApp</p>
              <h3>Share the same context by message.</h3>
              <p>Include your project or organization and the purpose of the inquiry so the next step is clear.</p>
              {profile.phone ? (
                <a href={`https://wa.me/${profile.phoneWhatsApp}`} target="_blank" rel="noopener noreferrer" className="editorial-link">Open WhatsApp</a>
              ) : null}
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
