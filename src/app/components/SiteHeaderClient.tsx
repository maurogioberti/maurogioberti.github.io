'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { ThemeToggle } from './theme/ThemeToggle';

type NavigationLink = {
  href: string;
  label: string;
};

type SiteHeaderClientProps = {
  links: NavigationLink[];
  name: string;
};

function isActivePath(pathname: string, href: string): boolean {
  if (href === '/') {
    return pathname === '/' || pathname === '/pages/home';
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeaderClient({ links, name }: SiteHeaderClientProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="site-header">
      <nav className="site-shell site-header-inner" aria-label="Primary navigation">
        <Link href="/" className="site-brand" aria-label={`${name} — home`} onClick={() => setIsOpen(false)}>
          <span className="site-brand-mark" aria-hidden="true">MG</span>
          <span className="site-brand-copy">
            <strong>{name}</strong>
            <small>Technical lead · architect</small>
          </span>
        </Link>

        <div className="site-header-actions">
          <ul className="site-nav-desktop">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="site-nav-link"
                  data-active={isActivePath(pathname, link.href) || undefined}
                  aria-current={isActivePath(pathname, link.href) ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          <button
            type="button"
            className="site-menu-toggle"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setIsOpen((open) => !open)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>

        <div id="mobile-navigation" className="site-nav-mobile" data-open={isOpen || undefined}>
          <ul>
            {links.map((link, index) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="site-nav-mobile-link"
                  data-active={isActivePath(pathname, link.href) || undefined}
                  aria-current={isActivePath(pathname, link.href) ? 'page' : undefined}
                  onClick={() => setIsOpen(false)}
                >
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a className="site-nav-mobile-ai" href="https://ai.maurogioberti.com">
            Ask Mauro AI <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
