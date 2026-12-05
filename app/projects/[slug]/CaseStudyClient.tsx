import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Cpu,
  Database,
  Dumbbell,
  ExternalLink,
  Github,
  GraduationCap,
  Network,
  Target,
  Trophy,
} from 'lucide-react';
import type { Project } from '@/lib/data';
import styles from '@/components/home/HomeSections.module.css';

const SECTIONS = [
  { key: 'problem', title: 'Problem Statement', icon: Target },
  { key: 'dataset', title: 'Dataset & Ingestion', icon: Database },
  { key: 'architecture', title: 'System Architecture', icon: Network },
  { key: 'modelSelection', title: 'Model & Agent Selection', icon: Cpu },
  { key: 'training', title: 'Training, Tuning & Guardrails', icon: Dumbbell },
] as const;

export default function CaseStudyClient({
  project,
  nextProject,
}: {
  project: Project;
  nextProject: Project;
}) {
  const cs = project.caseStudy;

  return (
    <article className={styles.content} style={{ paddingTop: 36, paddingBottom: 72 }}>
      <div className="mx-auto max-w-4xl">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)] hover:text-[var(--accent)]"
        >
          <ArrowLeft size={16} /> All projects
        </Link>

        <header className="mt-8">
          <span className={styles.eyebrow}>{project.category}</span>
          <h1
            className="mt-3"
            style={{
              fontSize: 'clamp(30px, 4vw, 48px)',
              fontWeight: 600,
              letterSpacing: '-0.04em',
              lineHeight: 1.12,
            }}
          >
            {project.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--brand-lime)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-ink)] hover:bg-[var(--brand-hover)]"
              >
                <ExternalLink size={15} /> Live Demo
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)]"
              >
                <Github size={15} /> Source Code
              </a>
            )}
          </div>
        </header>

        <figure className={`${styles.preview} mt-8 rounded-xl border border-[var(--border)]`}>
          <div className={styles.browserFrame}>
            <span aria-hidden="true">● ● ●</span>
            <span>{project.links.demo || project.links.github || 'harshpariya.dev'}</span>
            <span>Case Study</span>
          </div>
          <div className={styles.previewImageWrap}>
            <Image
              src={project.image}
              alt={`${project.title} application preview`}
              width={1440}
              height={900}
              unoptimized
              priority
            />
          </div>
        </figure>

        <div className="mt-8 grid gap-6 sm:grid-cols-[1.35fr_1fr]">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              Tech Stack &amp; Tooling
            </h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span key={t} className={styles.stackTag}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              Key Impact
            </h2>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5 text-center"
                >
                  <div className="text-sm font-bold text-[var(--accent)]">{m.value}</div>
                  <div className="mt-0.5 text-[10.5px] text-[var(--muted)]">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 space-y-8">
          {SECTIONS.map((s) => {
            const Icon = s.icon;
            return (
              <section
                key={s.key}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <h2 className="flex items-center gap-3 text-lg font-semibold">
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--accent)]">
                    <Icon size={17} />
                  </span>
                  {s.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
                  {cs[s.key]}
                </p>
              </section>
            );
          })}

          <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="flex items-center gap-3 text-lg font-semibold">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--accent)]">
                <BarChart3 size={17} />
              </span>
              Evaluation &amp; Benchmarks
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {cs.evaluation.map((e) => (
                <div
                  key={e.metric}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4"
                >
                  <div className="text-xl font-bold text-[var(--accent)]">{e.value}</div>
                  <div className="mt-1 text-xs text-[var(--muted)]">{e.metric}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="flex items-center gap-3 text-lg font-semibold">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--accent)]">
                <Trophy size={17} />
              </span>
              Production Results
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
              {cs.results}
            </p>
          </section>

          <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="flex items-center gap-3 text-lg font-semibold">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--accent)]">
                <GraduationCap size={17} />
              </span>
              Engineering Learnings
            </h2>
            <ul className="mt-4 space-y-2.5">
              {cs.learnings.map((l, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3.5"
                >
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-[var(--surface2)] font-mono text-xs font-bold text-[var(--accent)]">
                    0{i + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-[var(--muted)]">{l}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center">
          <div>
            <span className={styles.eyebrow}>NEXT CASE STUDY</span>
            <h3 className="mt-1 text-lg font-semibold">{nextProject.title}</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/projects/${nextProject.slug}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--brand-lime)] px-4 py-2 text-sm font-semibold text-[var(--brand-ink)]"
            >
              Read Next <ArrowRight size={15} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)]"
            >
              Discuss this architecture
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
