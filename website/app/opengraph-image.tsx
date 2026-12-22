import { ImageResponse } from 'next/og';

import { profile } from '@/content/profile';

export const alt = profile.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 80,
        background: '#171717',
        color: '#f1eee7',
      }}
    >
      <div style={{ display: 'flex', width: 120, height: 8, background: '#c98e5f' }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ fontSize: 112, letterSpacing: -4 }}>{profile.name}</div>
        <div style={{ fontSize: 40 }}>AI Engineering Leader and Technical Founder</div>
      </div>
      <div style={{ fontSize: 30, color: '#c98e5f' }}>{profile.location}</div>
    </div>,
    size,
  );
}
