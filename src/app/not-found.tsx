import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="editorial-page min-h-[70vh] grid place-items-center px-4 py-16 text-vs-foreground">
      <div className="site-shell max-w-3xl editorial-surface p-6 text-left sm:p-10">
        <p className="section-eyebrow">404 · Missing record</p>
        <h1 className="mt-4 max-w-xl text-4xl sm:text-6xl">This page is not part of the current portfolio.</h1>
        <p className="mt-6 max-w-2xl text-vs-foreground-muted">
          The URL may have changed or the resource may no longer exist. The main professional,
          writing, and speaking records are still available below.
        </p>
        <nav className="mt-8 flex flex-wrap gap-3" aria-label="404 destinations">
          <Link className="btn-primary text-center" href="/">Homepage</Link>
          <Link className="btn-secondary text-center" href="/pages/resume">Resume</Link>
          <Link className="btn-secondary text-center" href="/pages/talks">Talks</Link>
          <Link className="btn-secondary text-center" href="/pages/blog">Blog</Link>
        </nav>
      </div>
    </div>
  );
}
