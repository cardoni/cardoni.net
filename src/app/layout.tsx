import type { Metadata } from 'next';
import { GoogleAnalytics } from '@next/third-parties/google';
import Arrow from '@/components/Arrow';
import Link from 'next/link';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SocialIcon from '@/components/SocialIcon';
import { ThemeProvider } from '@/components/ThemeProvider';
import TooltipProvider from '@/components/TooltipProvider';
import { siteConfig, SITE_URL, serializeJsonLd } from '@/lib/site';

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
  category: 'Software engineering',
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
      url: SITE_URL,
      email: `mailto:${siteConfig.author.email}`,
      sameAs: siteConfig.author.sameAs,
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'California State University, Northridge',
      },
      jobTitle: 'Lead Software Engineer',
      worksFor: { '@type': 'Organization', name: 'U.S. Bank' },
      image: `${SITE_URL}/images/greg-cardoni.jpg`,
      knowsAbout: ['Backend engineering', 'Cloud infrastructure', 'Applied AI', 'Computer vision', 'Philosophy'],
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
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteJsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <TooltipProvider>
            <a className="skip-link" href="#main-content">
              Skip to content
            </a>
            <SiteHeader />
            <main id="main-content">{children}</main>
            <footer className="site-footer">
              <div className="site-shell footer-grid">
                <a className="footer-email" href={`mailto:${siteConfig.author.email}`}>
                  {siteConfig.author.email} <Arrow direction="up-right" />
                </a>
                <div className="footer-socials">
                  <SocialIcon platform="github" />
                  <SocialIcon platform="linkedin" />
                  <SocialIcon platform="x" />
                </div>
                <p>© {new Date().getFullYear()} {siteConfig.author.name}</p>
                <nav aria-label="Browse the archive">
                  <Link href="/categories">Categories</Link>
                  <Link href="/tags">Tags</Link>
                  <a href="/atom.xml">Atom</a>
                </nav>
              </div>
            </footer>
          </TooltipProvider>
        </ThemeProvider>
      </body>
      {googleAnalyticsId ? <GoogleAnalytics gaId={googleAnalyticsId} /> : null}
    </html>
  );
}
