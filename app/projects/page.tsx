import type { Metadata } from 'next';
import ProjectsClient from './ProjectsClient';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Explore 17+ deployed Agentic AI, Machine Learning, Deep Learning, NLP, and Full-Stack applications built by Harsh Pariya.',
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
