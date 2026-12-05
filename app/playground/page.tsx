import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import LiveMLSection from '@/components/home/LiveMLSection';
import TechGraphSection from '@/components/TechGraphSection';
import styles from '@/components/home/HomeSections.module.css';

export const metadata: Metadata = {
  title: 'ML Studio & Playground',
  description:
    'Interactive machine learning inference sandbox, ROC evaluation profiles, skill radar, and interconnected AI/ML tech stack topology.',
};

export default function PlaygroundPage() {
  return (
    <div className={styles.content} style={{ paddingTop: 36, paddingBottom: 72 }}>
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)] hover:text-[var(--accent)]"
      >
        <ArrowLeft size={16} /> Back home
      </Link>

      <header className={styles.heading} style={{ marginTop: 24, marginBottom: 32 }}>
        <span className={styles.eyebrow}>ML STUDIO · LIVE BENCHMARKS &amp; TOPOLOGY</span>
        <h1
          style={{
            fontSize: 'clamp(32px, 4.2vw, 54px)',
            fontWeight: 600,
            letterSpacing: '-0.045em',
            lineHeight: 1.1,
            margin: '12px 0 14px',
          }}
        >
          Interactive AI/ML <span style={{ color: 'var(--accent)' }}>Studio</span>
        </h1>
        <p>
          Explore holdout ROC profiles across trained models, run real-time classification demos, and
          inspect how my Python, LangGraph, ML, and Next.js stack connects.
        </p>
      </header>

      <div id="live-models" className="mb-12">
        <div id="metrics">
          <LiveMLSection />
        </div>
      </div>

      <TechGraphSection />
    </div>
  );
}
