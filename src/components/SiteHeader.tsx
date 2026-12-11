'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { siteConfig } from '@/lib/site';
import Arrow from './Arrow';
import ThemeToggle from './ThemeToggle';

const navigation = [
  { href: '/', label: 'Home' },
  { href: '/#work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/writing', label: 'Writing' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [section, setSection] = useState('/');

  useEffect(() => {
    if (pathname !== '/') return;

    const updateSection = () => {
      const reached = (id: string) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 120;
      setSection(reached('writing') ? '/writing' : reached('work') ? '/#work' : '/');
    };
    updateSection();
    window.addEventListener('scroll', updateSection, { passive: true });
    return () => window.removeEventListener('scroll', updateSection);
  }, [pathname]);

  const current = pathname === '/' ? section
    : pathname.startsWith('/work/') ? '/#work'
    : pathname === '/about' || pathname.startsWith('/about/') ? '/about'
    : '/writing';

  return (
    <header className="site-header">
      <nav className="site-shell site-nav" aria-label="Primary navigation">
        <Link href="/" className="wordmark" aria-label="Cardoni.net home">
          <svg width="54" height="32" viewBox="0 0 62 36" fill="none" aria-hidden="true">
            <path
              d="M29 10A14 14 0 1 0 31 18H17M59 10A14 14 0 1 0 59 26"
              stroke="currentColor" strokeWidth="5.5"
            />
            <path d="M55 31h6v5h-6z" fill="var(--accent)" />
          </svg>
        </Link>
        <div className="nav-links">
          {navigation.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="nav-link"
              aria-current={current === href ? pathname === href ? 'page' : 'location' : undefined}
            >
              {label}
            </Link>
          ))}
        </div>
        <ThemeToggle />
        <a href={`mailto:${siteConfig.author.email}`} className="contact-link" aria-label="Get in touch">
          <span>Get in touch</span>
          <Arrow direction="up-right" />
          <svg className="mail" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7"
            viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="3" />
            <path d="m3 6 9 7 9-7" />
          </svg>
        </a>
      </nav>
    </header>
  );
}
