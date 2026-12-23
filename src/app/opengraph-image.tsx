import { ImageResponse } from 'next/og';
import { Logo } from '@/components/logo';

export const dynamic = 'force-static';

export const alt = 'AI Native UI Kit — design for AI-native interfaces';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#0c1017',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -200,
            right: -120,
            width: 640,
            height: 640,
            borderRadius: 9999,
            background: 'radial-gradient(circle, rgba(255,255,255,0.10) 0%, transparent 70%)',
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 30, fontWeight: 600 }}>
          <Logo size={64} color="#ffffff" />
          AI Native UI Kit
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.02, letterSpacing: '-0.04em', maxWidth: 960 }}>
            Design for AI-native interfaces
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: '#a1a1aa' }}>
            30 live components · Figma + React · ai-native-ui.com
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
