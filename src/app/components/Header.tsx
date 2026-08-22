import { headerViewModel } from './headerViewModel';
import { SiteHeaderClient } from './SiteHeaderClient';

export async function Header() {
  const { content, profile } = await headerViewModel();

  return <SiteHeaderClient links={content} name={profile.fullname} />;
}
