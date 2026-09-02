import Link from 'next/link';

import { ROUTES } from '@/core/crosscutting/seo/site';

import { footerViewModel } from './footerViewModel';

export async function Footer() {
  const { content, profile } = await footerViewModel();

  return (
    <footer className="site-footer">
      <div className="site-shell site-footer-grid">
        <div className="site-footer-identity">
          <Link href={ROUTES.home} className="site-brand site-brand-footer">
            <span className="site-brand-mark" aria-hidden="true">MG</span>
            <span>
              <strong>{profile.fullname}</strong>
              <small>{profile.position} · Architect · Speaker</small>
            </span>
          </Link>
          <p>{profile.conciseDescription}</p>
        </div>
        <nav aria-label="Footer navigation" className="site-footer-links">
          <strong>Explore</strong>
          <Link href={ROUTES.resume}>Professional experience</Link>
          <Link href={ROUTES.services}>Ways to work together</Link>
          <Link href={ROUTES.talks}>Talks & presentations</Link>
          <Link href={ROUTES.blog}>Technical writing</Link>
        </nav>
        <nav aria-label="Professional profiles" className="site-footer-links">
          <strong>Connect</strong>
          <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={profile.sessionizeUrl} target="_blank" rel="noopener noreferrer">Sessionize</a>
          {profile.email ? <a href={`mailto:${profile.email}`}>{profile.email}</a> : null}
          {/* A plain link, not the in-page panel: this row exists for crawlers and no-JS visitors. */}
          <a href={profile.aiUrl} target="_blank" rel="noopener noreferrer">Ask my AI</a>
          <Link href={ROUTES.standalone}>Shareable views</Link>
        </nav>
      </div>
      <div className="site-shell site-footer-bottom">
        <p>{content.copyright}</p>
        <p>
          <a
            href={content.sourceLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            {content.sourceText}
          </a>
        </p>
      </div>
    </footer>
  );
}
