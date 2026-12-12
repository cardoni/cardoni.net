import type { Metadata } from 'next';
import { GoogleAnalytics } from '@next/third-parties/google';
import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from 'next/font/google';
import Link from 'next/link';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SocialIcon from '@/components/SocialIcon';
import { ThemeProvider } from '@/components/ThemeProvider';
import TooltipProvider from '@/components/TooltipProvider';
import { siteConfig, SITE_URL, serializeJsonLd } from '@/lib/site';

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  display: 'swap',
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: siteConfig.name,
  title: {
    default: siteConfig.title,
    template: `%s — ${siteConfig.author.name}`,
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.author.name, url: siteConfig.author.url }],
  creator: siteConfig.author.name,
  publisher: siteConfig.author.name,
  category: 'Software engineering and applied AI',
  alternates: {
    types: { 'application/atom+xml': siteConfig.feed.url },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  archives: ['/writing', '/categories', '/tags'],
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: 'website',
    url: '/',
    siteName: siteConfig.name,
    locale: siteConfig.openGraphLocale,
    images: [siteConfig.socialImage],
  },
  twitter: {
    card: 'summary_large_image',
    site: siteConfig.author.handle,
    title: siteConfig.title,
    description: siteConfig.description,
    creator: siteConfig.author.handle,
    images: [{ url: siteConfig.socialImage.url, alt: siteConfig.socialImage.alt }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': siteConfig.author.id,
      name: siteConfig.author.name,
      jobTitle: 'Lead Software Engineer, Platform Engineering & Cloud Operations',
      url: SITE_URL,
      email: `mailto:${siteConfig.author.email}`,
      sameAs: siteConfig.author.sameAs,
      worksFor: {
        '@type': 'Organization',
        name: 'U.S. Bank',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'California State University, Northridge',
      },
      knowsAbout: [
        'Backend engineering',
        'Cloud platform engineering',
        'Amazon Web Services (AWS)',
        'Microsoft Azure',
        'Applied AI systems',
        'Model evaluation',
        'Distributed systems',
        'Developer SDKs',
        'Philosophy',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: siteConfig.locale,
      author: { '@id': siteConfig.author.id },
      publisher: { '@id': siteConfig.author.id },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const googleAnalyticsId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID;

  return (
    <html
      lang={siteConfig.locale}
      className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} ${newsreader.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteJsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <TooltipProvider>
            <a className="skip-link" href="#main-content">
              Skip to content
            </a>
            <SiteHeader />
            <main id="main-content">{children}</main>
            <footer className="site-footer">
              <div className="site-shell footer-frame">
                <div className="footer-grid">
                  <div className="footer-brand">
                    <p className="eyebrow">cardoni.net // Los Angeles, CA</p>
                    <p className="footer-statement font-reading">
                      Reliable backend infrastructure, multi-cloud platforms, and applied AI built for real operations.
                    </p>
                  </div>

                  <div className="footer-columns">
                    <nav className="footer-nav" aria-label="Footer navigation">
                      <p className="footer-col-label">Index</p>
                      <Link href="/">Overview</Link>
                      <Link href="/work">Selected Work</Link>
                      <Link href="/about">About &amp; Experience</Link>
                      <Link href="/writing">Writing</Link>
                      <Link href="/categories">Categories</Link>
                      <Link href="/tags">Tags</Link>
                    </nav>

                    <div className="footer-contact">
                      <p className="footer-col-label">Direct</p>
                      <a href={`mailto:${siteConfig.author.email}`} className="footer-email">
                        {siteConfig.author.email}
                      </a>
                      <a href="/atom.xml">Atom Feed</a>
                      <div className="footer-socials" aria-label="Social links">
                        <SocialIcon platform="github" variant="icon-only" size="md" />
                        <SocialIcon platform="linkedin" variant="icon-only" size="md" />
                        <SocialIcon platform="x" variant="icon-only" size="md" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="footer-colophon">
                  <span>© {new Date().getFullYear()} {siteConfig.author.name}</span>
                  <span>Set in Newsreader, IBM Plex Sans &amp; IBM Plex Mono · Native CSS Grid, Subgrid &amp; OKLCH</span>
                </div>
              </div>
            </footer>
          </TooltipProvider>
        </ThemeProvider>
      </body>
      {googleAnalyticsId ? <GoogleAnalytics gaId={googleAnalyticsId} /> : null}
    </html>
  );
}
