import { Metadata } from 'next';

import { EditorialHome } from '@/app/components/home/EditorialHome';
import { SiteShell } from '@/app/components/SiteShell';
import homeMetadata from '@/core/crosscutting/seo/home';

export const metadata: Metadata = homeMetadata;

export default function RootPage() {
  return (
    <SiteShell>
      <EditorialHome />
    </SiteShell>
  );
}
