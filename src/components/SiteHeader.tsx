'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import SocialIcon from './SocialIcon';
import ThemeToggle from './ThemeToggle';

const NAV_ITEMS = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/writing', label: 'Writing' },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="site-shell">
        <nav className="site-nav" aria-label="Primary navigation">
          <Link href="/" className="wordmark" aria-label="Cardoni.net home">
            cardoni.net<span className="wordmark-mark" aria-hidden="true" />
          </Link>

          <div className="nav-actions">
            <div className="nav-links">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`) ||
                  (item.href === '/writing' &&
                    (pathname.startsWith('/categories') || pathname.startsWith('/tag')));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="nav-link"
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <div className="nav-utilities">
              <SocialIcon platform="github" variant="icon-only" size="sm" className="nav-icon-btn" />
              <SocialIcon platform="linkedin" variant="icon-only" size="sm" className="nav-icon-btn" />
              <ThemeToggle />
            </div>
          </div>
        </nav>
      </div>
      <div className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
