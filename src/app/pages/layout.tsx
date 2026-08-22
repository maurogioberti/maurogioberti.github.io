import { SiteShell } from '@/app/components/SiteShell';

export default function PagesLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
