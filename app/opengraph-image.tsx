import { ImageResponse } from 'next/og';
import { site } from '@/data/site';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = site.description;
export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
          background: '#fff9ef',
          color: '#65192b',
          border: '16px solid #d3a261',
        }}
      >
        <div style={{ display: 'flex', fontSize: 40 }}>{site.brand}</div>
        <div style={{ display: 'flex', fontSize: 104, margin: '30px 0' }}>Vastu &amp; Numerology</div>
        <div style={{ display: 'flex', fontSize: 42 }}>{'With ' + site.name}</div>
      </div>
    ),
    size,
  );
}
export const dynamic = 'force-static';
