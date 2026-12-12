import { ImageResponse } from 'next/og';

export const alt = 'Greg Cardoni — Engineering & Technical Notes';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const accents = ['#1d4ed8', '#c84b24', '#141517', '#335c81'];
const essayCards: Record<string, { title: string; category: string }> = {
  'parsing-proper-nouns-with-regex': { title: 'Parsing Proper Nouns', category: 'Regex' },
  'a-b-testing-with-nginx': { title: 'A/B Testing With Nginx', category: 'Nginx' },
  'how-to-install-and-configure-openvpn': {
    title: "Making DigitalOcean's Private Networking Secure",
    category: 'Security',
  },
  'install-mysql-on-mac-os-x-10-7': {
    title: 'Install MySQL on Mac OS X 10.7+',
    category: 'Personal pivot',
  },
  'install-homebrew-on-mac-os-x-10-7': {
    title: 'Install Homebrew on Mac OS X 10.7+',
    category: 'Personal pivot',
  },
  'how-to-change-archive-utility-mac-os-x-default-preferences': {
    title: "Change OS X's Archive Utility Preferences",
    category: 'Personal pivot',
  },
  'how-to-install-postgresql-os-x-mac-rails-3-heroku': {
    title: 'Setting up PostgreSQL on Mac OS X',
    category: 'Personal pivot',
  },
  'rake-after-deploying-to-heroku': {
    title: "Don't forget to rake after deploying to heroku",
    category: 'Personal pivot',
  },
  'rails-button-to-vs-link-to-url-helpers': {
    title: "Rails' default HTTP methods for button_to and link_to helpers",
    category: 'Personal pivot',
  },
  'how-to-use-git-with-personal-projects': {
    title: 'So you wanna use Git, huh?',
    category: 'Personal pivot',
  },
  'code-academy-has-begun': { title: 'Code Academy Has Begun!', category: 'Personal pivot' },
};

function titleFromSlug(value: string) {
  return value
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function accentFor(value: string) {
  const total = Array.from(value).reduce((sum, character) => sum + character.charCodeAt(0), 0);
  return accents[total % accents.length];
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const card = essayCards[slug];
  const title = card?.title || titleFromSlug(slug);
  const category = card?.category || 'Engineering Note';
  const accent = accentFor(slug);
  const titleSize = title.length > 72 ? 52 : title.length > 44 ? 62 : 70;

  return new ImageResponse(
    (
      <div
        style={{
          position: 'relative',
          display: 'flex',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          background: '#f5f4f0',
          color: '#141517',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            width: '38%',
            display: 'flex',
            overflow: 'hidden',
            borderLeft: '1px solid #d8d5cc',
            background: '#ffffff',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              opacity: 0.28,
              background:
                'linear-gradient(90deg, transparent 49.5%, #1d4ed8 50%, transparent 50.5%), linear-gradient(0deg, transparent 49.5%, #1d4ed8 50%, transparent 50.5%)',
              backgroundSize: '64px 64px',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 120,
              left: 88,
              display: 'flex',
              width: 240,
              height: 240,
              border: '2px solid #1d4ed8',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 170,
              left: 138,
              display: 'flex',
              width: 140,
              height: 140,
              border: '2px solid #141517',
              borderRadius: '50%',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 230,
              left: 198,
              display: 'flex',
              width: 20,
              height: 20,
              background: '#c84b24',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 44,
              left: 44,
              display: 'flex',
              fontSize: 14,
              letterSpacing: '0.14em',
              color: '#52565e',
            }}
          >
            CARDONI.NET // ARCHIVE
          </div>
        </div>

        <div
          style={{
            position: 'relative',
            display: 'flex',
            width: '744px',
            height: '100%',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '56px 64px 52px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              color: accent,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
            }}
          >
            <span style={{ display: 'flex', width: 28, height: 3, background: '#c84b24' }} />
            {category}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            <div
              style={{
                display: 'flex',
                maxWidth: '640px',
                fontSize: titleSize,
                fontWeight: 600,
                letterSpacing: '-0.04em',
                lineHeight: 1.02,
              }}
            >
              {title}
            </div>
            <div style={{ display: 'flex', fontSize: 22, color: '#52565e' }}>
              Greg Cardoni · cardoni.net
            </div>
          </div>

          <div style={{ display: 'flex', fontSize: 15, color: '#6c7079', letterSpacing: '0.08em' }}>
            BACKEND · CLOUD PLATFORMS · APPLIED AI
          </div>
        </div>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: 6, background: accent }} />
      </div>
    ),
    { ...size },
  );
}
