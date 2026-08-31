export const SITE_URL = 'https://maurogioberti.com';
export const SITE_NAME = 'Mauro Gioberti';
export const SITE_TITLE = 'Mauro Gioberti — Technical Lead, Architect & Speaker';
export const SITE_DESCRIPTION =
  'Technical Lead and software architect with 15+ years of .NET experience, connecting cloud systems, applied AI and RAG, engineering leadership, technical writing, and international speaking.';

export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PERSON_ID = `${SITE_URL}/#person`;

export const ROUTES = {
  home: '/',
  legacyHome: '/pages/home',
  resume: '/pages/resume',
  services: '/pages/services',
  blog: '/pages/blog',
  blogPage: (pageNumber: number) => pageNumber === 1 ? '/pages/blog' : `/pages/blog/page/${pageNumber}`,
  blogPost: (slug: string) => `/pages/blog/${slug}`,
  talks: '/pages/talks',
  talksPage: (pageNumber: number) => pageNumber === 1 ? '/pages/talks' : `/pages/talks/page/${pageNumber}`,
  talk: (slug: string, sponsorSlug: string) => `/pages/talks/${slug}/${sponsorSlug}`,
  standalone: '/standalone',
  speaker: '/standalone/speaker',
  linktree: '/standalone/linktree',
  recordings: '/standalone/recordings',
  talktree: (slug: string, sponsorSlug: string) =>
    `/standalone/talktree/${slug}/${sponsorSlug}`,
} as const;

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalizedPath}`;
}

export function pageEntityId(path: string, fragment = 'webpage'): string {
  return `${absoluteUrl(path)}#${fragment}`;
}
