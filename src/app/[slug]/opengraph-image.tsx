import { ImageResponse } from 'next/og';
import { getPostBySlug } from '@/lib/mdx';

export const alt = 'Greg Cardoni — technical writing';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const accents = ['#74acff', '#63ddce', '#9ebeff', '#bc96ff'];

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
  const card = await getPostBySlug(slug);
  const title = card?.title || titleFromSlug(slug);
  const category = card?.categories[0] || 'Writing';
  const accent = accentFor(slug);
  const titleSize = title.length > 72 ? 54 : title.length > 44 ? 63 : 72;

  return new ImageResponse(
    (
      <div
        style={{
          position: 'relative',
          display: 'flex',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          background: '#090b10',
          color: '#eff4ff',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            width: '42%',
            display: 'flex',
            overflow: 'hidden',
            borderLeft: '1px solid rgba(23, 23, 19, 0.2)',
            background: '#142238',
          }}
        >
          <div style={{ position: 'absolute', inset: 0, display: 'flex', opacity: 0.32, background: 'linear-gradient(90deg, transparent 49.5%, #eff4ff 50%, transparent 50.5%), linear-gradient(0deg, transparent 49.5%, #eff4ff 50%, transparent 50.5%)', backgroundSize: '96px 96px' }} />
          <div style={{ position: 'absolute', top: 82, left: 98, display: 'flex', width: 286, height: 286, border: '3px solid #eff4ff', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', top: 82, left: 98, display: 'flex', width: 143, height: 286, background: '#eff4ff' }} />
          <div style={{ position: 'absolute', top: 166, left: 300, display: 'flex', width: 112, height: 112, borderRadius: '50%', background: accent, opacity: 0.9 }} />
          <div style={{ position: 'absolute', right: 42, bottom: 56, display: 'flex', width: 218, height: 94, background: '#eff4ff' }} />
          <div style={{ position: 'absolute', left: 44, bottom: 60, display: 'flex', width: 72, height: 72, borderRadius: '50%', background: '#4182ff' }} />
        </div>
        <div
          style={{
            position: 'relative',
            display: 'flex',
            width: '700px',
            height: '100%',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '58px 64px 52px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', color: accent, fontSize: 18, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            <span style={{ display: 'flex', width: 36, height: 4, background: accent }} />
            {category}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', maxWidth: '650px', fontSize: titleSize, fontWeight: 560, letterSpacing: '-0.045em', lineHeight: 0.98 }}>
              {title}
            </div>
            <div style={{ display: 'flex', fontSize: 24, color: '#b1bcce' }}>
              Greg Cardoni · cardoni.net
            </div>
          </div>
          <div style={{ display: 'flex', fontSize: 16, color: '#8293ad', letterSpacing: '0.05em' }}>
            ENGINEERING NOTES
          </div>
        </div>
        <div style={{ position: 'absolute', top: 0, right: 0, width: 18, height: '100%', background: accent }} />
      </div>
    ),
    { ...size },
  );
}
