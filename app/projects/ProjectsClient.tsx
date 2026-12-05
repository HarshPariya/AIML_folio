'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, ExternalLink, Github, Search } from 'lucide-react';
import { projects } from '@/lib/data';
import ProjectPreview from '@/components/home/ProjectPreview';
import styles from '@/components/home/HomeSections.module.css';

type Tab = 'all' | 'agentic' | 'ml' | 'dev';

const TABS: { id: Tab; label: string; desc: string }[] = [
  {
    id: 'all',
    label: 'All Projects',
    desc: 'Every deployed AI/ML, Agentic AI, Deep Learning, and Full-Stack project with source code and live demos.',
  },
  {
    id: 'agentic',
    label: 'Agentic AI & GenAI',
    desc: 'Multi-agent LangGraph state machines, Model Context Protocol (MCP), GraphRAG, and autonomous operations platforms.',
  },
  {
    id: 'ml',
    label: 'ML & Vision',
    desc: 'Calibrated tabular ML with SHAP explainability, medical imaging CNNs, multimodal CNN+LSTM, and NLP classifiers.',
  },
  {
    id: 'dev',
    label: 'Development',
    desc: 'Production React, Next.js, and TypeScript full-stack applications and interactive developer interfaces.',
  },
];

export default function ProjectsClient() {
  const [activeTab, setActiveTab] = useState<Tab>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const syncFromUrl = () => {
      const t = new URLSearchParams(window.location.search).get('tab');
      if (t === 'agentic' || t === 'ml' || t === 'dev' || t === 'all') {
        setActiveTab(t);
      } else {
        setActiveTab('all');
      }
    };
    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    const url = new URL(window.location.href);
    if (tab === 'all') url.searchParams.delete('tab');
    else url.searchParams.set('tab', tab);
    window.history.replaceState(null, '', url.toString());
  };

  const counts: Record<Tab, number> = {
    all: projects.length,
    agentic: projects.filter((p) => p.type === 'agentic').length,
    ml: projects.filter((p) => p.type === 'ml').length,
    dev: projects.filter((p) => p.type === 'dev').length,
  };

  const filtered = projects.filter((p) => {
    const matchesTab = activeTab === 'all' || p.type === activeTab;
    const q = query.trim().toLowerCase();
    if (!q) return matchesTab;
    return (
      matchesTab &&
      (p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q)))
    );
  });

  const currentTab = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  return (
    <div className={styles.content} style={{ paddingTop: 36, paddingBottom: 72 }}>
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)] hover:text-[var(--accent)]"
      >
        <ArrowLeft size={16} /> Back home
      </Link>

      <header className={styles.heading} style={{ marginTop: 24, marginBottom: 28 }}>
        <span className={styles.eyebrow}>PORTFOLIO CATALOG · {projects.length} VERIFIED BUILDS</span>
        <h1
          style={{
            fontSize: 'clamp(32px, 4.2vw, 56px)',
            fontWeight: 600,
            letterSpacing: '-0.045em',
            lineHeight: 1.1,
            margin: '12px 0 14px',
          }}
        >
          All AI/ML &amp; Engineering <span style={{ color: 'var(--accent)' }}>Projects</span>
        </h1>
        <p>{currentTab.desc}</p>
      </header>

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className={styles.filterRow} style={{ marginBottom: 0 }} role="tablist" aria-label="Filter projects by category">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={activeTab === t.id}
              onClick={() => handleTabChange(t.id)}
              className={`${styles.filterBtn} ${activeTab === t.id ? styles.filterBtnActive : ''}`}
            >
              <span>{t.label}</span>
              <span className={styles.filterCount}>({counts[t.id]})</span>
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by tech, title..."
            aria-label="Search projects"
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] py-2 pl-9 pr-3 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
          <p className="text-sm text-[var(--muted)]">
            No projects matched &ldquo;{query}&rdquo;. Clear the search filter to view all projects.
          </p>
        </div>
      ) : (
        <div className={styles.workGrid}>
          {filtered.map((project, index) => (
            <article
              key={project.slug}
              className={index === 0 && !query ? styles.featuredProject : styles.project}
            >
              <ProjectPreview
                image={project.image}
                alt={`${project.title} preview`}
                status={
                  project.type === 'agentic'
                    ? 'Agentic AI'
                    : project.type === 'ml'
                      ? 'ML & Vision'
                      : 'Full-Stack'
                }
                url={project.links.demo || project.links.github}
                caption={`${project.category} · Live deployment`}
                priority={index === 0}
              />

              <div className={styles.projectBody}>
                <span className={styles.eyebrow}>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className={styles.projectMetrics}>
                  {project.metrics.map((m) => (
                    <span key={m.label} className={styles.projectMetricPill}>
                      <strong>{m.value}</strong>
                      {m.label}
                    </span>
                  ))}
                </div>

                <span className={styles.projectTech}>{project.tech.join(' · ')}</span>

                <div className={styles.projectLinks}>
                  <Link href={`/projects/${project.slug}`}>
                    Read case study <ArrowUpRight size={15} />
                  </Link>
                  {project.links.demo && (
                    <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                      Live demo <ExternalLink size={14} />
                    </a>
                  )}
                  {project.links.github && (
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                      GitHub <Github size={14} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
