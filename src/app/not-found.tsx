import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page you were looking for does not exist on cardoni.net.',
  robots: null,
};

export default function NotFound() {
  return (
    <div className="not-found-page">
      <section className="band-bottom">
        <header className="site-shell frame-shell not-found-header">
          <p className="eyebrow eyebrow-ruled">404 // Route Not Found</p>
          <h1 className="font-reading">This page doesn&rsquo;t exist.</h1>
          <p className="not-found-copy">
            The link you followed may be outdated, or the route may have moved. Continue from one of the main sections below:
          </p>
          <nav className="not-found-nav" aria-label="Not found">
            <Link href="/" className="btn-primary">Overview</Link>
            <Link href="/work" className="btn-secondary">Selected Work</Link>
            <Link href="/about" className="btn-secondary">About &amp; Experience</Link>
            <Link href="/writing" className="btn-secondary">Writing Archive</Link>
          </nav>
        </header>
      </section>
    </div>
  );
}
