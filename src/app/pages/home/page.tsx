import { Metadata } from 'next';
import Link from 'next/link';

import homeMetadata from '@/core/crosscutting/seo/home';
import { ROUTES } from '@/core/crosscutting/seo/site';

export const metadata: Metadata = {
  ...homeMetadata,
  alternates: {
    canonical: ROUTES.home,
  },
};

export default function LegacyHomePage() {
  return (
    <div className="editorial-page legacy-home-page">
      <meta httpEquiv="refresh" content={`0; url=${ROUTES.home}`} />
      <div className="site-shell legacy-home-card editorial-surface">
        <p className="section-eyebrow">Portfolio home moved</p>
        <h1>Mauro Gioberti</h1>
        <p>The canonical portfolio homepage now lives at the site root.</p>
        <Link href={ROUTES.home} className="btn-primary">Continue to the homepage</Link>
      </div>
    </div>
  );
}
