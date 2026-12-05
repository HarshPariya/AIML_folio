import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section
      style={{
        maxWidth: 720,
        margin: '10vh auto',
        padding: '48px 24px',
        color: 'var(--text)',
      }}
    >
      <span
        style={{
          color: 'var(--accent)',
          fontFamily: 'var(--font-mono)',
          fontSize: 12,
          letterSpacing: '0.1em',
        }}
      >
        404 / NOT FOUND
      </span>
      <h1
        style={{
          fontSize: 'clamp(32px, 5vw, 52px)',
          fontWeight: 600,
          lineHeight: 1.15,
          letterSpacing: '-0.04em',
          margin: '14px 0 18px',
        }}
      >
        This route doesn&apos;t exist.
      </h1>
      <p style={{ fontSize: 16, lineHeight: 1.8, color: 'var(--muted)', marginBottom: 28 }}>
        The page or case study you requested may have moved. Explore all AI/ML projects or return to the homepage.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            minHeight: 44,
            padding: '11px 20px',
            borderRadius: 8,
            background: 'var(--brand-lime)',
            color: 'var(--brand-ink)',
            fontWeight: 600,
            fontSize: 14,
            textDecoration: 'none',
          }}
        >
          <ArrowLeft size={16} /> Back home
        </Link>
        <Link
          href="/projects"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: 44,
            padding: '11px 20px',
            borderRadius: 8,
            border: '1px solid var(--border)',
            color: 'var(--text)',
            fontWeight: 600,
            fontSize: 14,
            textDecoration: 'none',
          }}
        >
          Browse all projects
        </Link>
      </div>
    </section>
  );
}
