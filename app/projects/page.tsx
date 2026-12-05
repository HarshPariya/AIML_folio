import { Suspense } from 'react';
import type { Metadata } from 'next';
import ProjectsClient from './ProjectsClient';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Explore 17+ deployed Agentic AI, Machine Learning, Deep Learning, NLP, and Full-Stack applications built by Harsh Pariya.',
};

export default function ProjectsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-6 py-16 text-sm text-[var(--muted)]">
          Loading projects...
        </div>
      }
    >
      <ProjectsClient />
    </Suspense>
  );
}
