import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/site';

export const runtime = 'edge';

const size = { width: 1200, height: 630 };

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          background: '#fafafa',
          color: '#18181b',
          fontFamily: 'sans-serif',
          border: '12px solid #0059B3',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 14,
              background: '#0059B3',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              fontWeight: 800,
              color: '#ffffff',
            }}
          >
            HP
          </div>
          <div style={{ fontSize: 24, color: '#52525b', letterSpacing: 2 }}>
            AI / ML / AGENTIC ENGINEERING
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 16,
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: -2,
            }}
          >
            <span>Production AI.</span>
            <span style={{ color: '#0059B3' }}>Autonomous systems.</span>
          </div>
          <div style={{ fontSize: 28, color: '#52525b', maxWidth: 920 }}>
            {`${siteConfig.role} · LangGraph, Model Context Protocol (MCP), Production RAG & Deep Learning`}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid #e4e4e7',
            paddingTop: 28,
          }}
        >
          <div style={{ fontSize: 30, fontWeight: 700 }}>{siteConfig.name}</div>
          <div style={{ fontSize: 22, color: '#0059B3', fontWeight: 600 }}>
            17+ Projects · 1,900+ GitHub Contributions · 8.98 CGPA
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
