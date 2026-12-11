import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

export async function GET() {
  const photo = await readFile(join(process.cwd(), 'public/images/greg-cardoni.jpg'), 'base64');
  return new ImageResponse(
    <div style={{
      display: 'flex', alignItems: 'center', width: '100%', height: '100%',
      background: '#000', color: 'white', fontFamily: 'sans-serif',
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', paddingLeft: 76, flex: 1 }}>
        <div style={{ color: '#72aaff', fontSize: 26, letterSpacing: 3 }}>LEAD SOFTWARE ENGINEER</div>
        <div style={{ fontSize: 96, letterSpacing: -5, margin: '20px 0 36px' }}>Greg Cardoni</div>
        <div style={{ color: '#bdc6d6', fontSize: 31 }}>Backend · Infrastructure · Applied AI</div>
        <div style={{ color: '#72aaff', marginTop: 80, fontSize: 26 }}>cardoni.net</div>
      </div>
      {/* ImageResponse renders this markup directly into the share image. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={`data:image/jpeg;base64,${photo}`} width={520} height={520} />
    </div>,
    { width: 1200, height: 630 },
  );
}
