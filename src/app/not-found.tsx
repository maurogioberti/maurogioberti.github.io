import Link from 'next/link';

import { AskMauroPrompt } from '@/app/components/ask-mauro/AskMauroPrompt';
import { SiteShell } from '@/app/components/SiteShell';
import { ROUTES } from '@/core/crosscutting/seo/site';

// Rendered under the root layout, so the shell (header, footer and the Ask
// Mauro launcher) is mounted here explicitly, as the site root does.
export default function NotFound() {
  return (
    <SiteShell>
      <div className="editorial-page min-h-[70vh] grid place-items-center px-4 py-16 text-vs-foreground">
        <div className="site-shell max-w-3xl editorial-surface p-6 text-left sm:p-10">
          <p className="section-eyebrow">404 · Missing record</p>
          <h1 className="mt-4 max-w-xl text-4xl sm:text-6xl">This page is not part of the current portfolio.</h1>
          <p className="mt-6 max-w-2xl text-vs-foreground-muted">
            The URL may have changed or the resource may no longer exist. You were probably looking for
            something specific — ask for it instead, or head to one of the main records below.
          </p>
          <nav className="mt-8 flex flex-wrap gap-3" aria-label="404 destinations">
            <AskMauroPrompt className="btn-primary text-center">Ask Mauro instead</AskMauroPrompt>
            <Link className="btn-secondary text-center" href={ROUTES.home}>Homepage</Link>
            <Link className="btn-secondary text-center" href={ROUTES.resume}>Resume</Link>
            <Link className="btn-secondary text-center" href={ROUTES.talks}>Talks</Link>
            <Link className="btn-secondary text-center" href={ROUTES.blog}>Blog</Link>
          </nav>
        </div>
      </div>
    </SiteShell>
  );
}
