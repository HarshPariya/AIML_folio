import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  FileText,
  GitBranch,
  ShieldCheck,
} from 'lucide-react';
import { certifications, offerLetters } from '@/lib/data';
import { siteConfig } from '@/lib/site';
import styles from '@/components/home/HomeSections.module.css';

export const metadata: Metadata = {
  title: 'Experience & Credentials',
  description:
    'Internships at Codage Habitation and Codec Technologies India, four verified offer letters, AWS certifications, and open-source achievements.',
};

const detailedInternships = [
  {
    role: 'Agentic AI Intern',
    org: 'Codage Habitation · Ahmedabad (On-site)',
    period: 'Jul 2026 – Present',
    bullets: [
      'Architecting and deploying enterprise Agentic AI systems using Python, LangGraph, and open-source foundation LLMs to automate multi-step operational reasoning.',
      'Engineering state-machine execution graphs with dynamic runtime nodes (retrieve_only, tool_only, answer_directly), MCP tool bindings, and human-in-the-loop approval rails.',
      'Designing high-precision RAG pipelines with token-based chunking (300–500 tokens, 15% overlap) and vector similarity caching, cutting latency by 45% and eliminating factual hallucinations.',
      'Conducting prompt and context-engineering experiments optimizing system instructions and context windows for deterministic production LLM workflows.',
    ],
  },
  {
    role: 'Artificial Intelligence Intern',
    org: 'Codec Technologies India · Ahmedabad (Remote)',
    period: 'May 2026 – Jul 2026',
    bullets: [
      'Developed and evaluated machine learning models and NLP preprocessing pipelines using Python, Scikit-Learn, Pandas, and NumPy.',
      'Trained and benchmarked classification algorithms (XGBoost, SVM, Random Forest), tuning hyperparameters via cross-validation to achieve 90%+ baseline validation accuracy.',
      'Containerized ML inference models using FastAPI and Docker, establishing REST endpoints for real-time inference with automated schema validation.',
    ],
  },
  {
    role: 'Full-Stack Development Intern (Offer)',
    org: 'Codveda Technologies',
    period: 'Dec 2025',
    bullets: [
      'Received internship offer to architect and ship end-to-end AI/ML and full-stack web applications.',
      'Built production REST APIs, modular React/Next.js UIs, and automated cloud deployments.',
    ],
  },
];

export default function ExperiencePage() {
  return (
    <div className={styles.content} style={{ paddingTop: 36, paddingBottom: 72 }}>
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)] hover:text-[var(--accent)]"
      >
        <ArrowLeft size={16} /> Back home
      </Link>

      <header className={styles.heading} style={{ marginTop: 24, marginBottom: 32 }}>
        <span className={styles.eyebrow}>EXPERIENCE &amp; CREDENTIALS</span>
        <h1
          style={{
            fontSize: 'clamp(32px, 4.2vw, 54px)',
            fontWeight: 600,
            letterSpacing: '-0.045em',
            lineHeight: 1.1,
            margin: '12px 0 14px',
          }}
        >
          Industry Internships &amp; <span style={{ color: 'var(--accent)' }}>Verified Proof</span>
        </h1>
        <p>
          Hands-on industry engineering in Agentic AI and Machine Learning, backed by four verified
          internship offer letters and cloud/ML certifications.
        </p>
      </header>

      <section id="internships" className="space-y-5">
        {detailedInternships.map((exp) => (
          <article
            key={exp.role + exp.org}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border)] pb-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent)]">
                  <Briefcase size={14} /> {exp.period}
                </div>
                <h2 className="mt-1.5 text-xl font-semibold">{exp.role}</h2>
                <p className="text-sm text-[var(--muted)]">{exp.org}</p>
              </div>
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)]"
              >
                Resume PDF <ArrowUpRight size={13} />
              </a>
            </div>
            <ul className="mt-4 space-y-2.5">
              {exp.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--muted)]">
                  <Check size={16} className="mt-1 shrink-0 text-[var(--accent)]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section id="offers" className="mt-14">
        <span className={styles.eyebrow}>VERIFIED DOCUMENTS</span>
        <h2 className="mt-2 text-2xl font-semibold">Internship Offer Letters (4 PDFs)</h2>
        <div className={`${styles.credentialsGrid} mt-5`}>
          {offerLetters.map((offer) => (
            <a
              key={offer.title + offer.company}
              href={offer.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.credCard}
            >
              <div className={styles.credCardTop}>
                <FileText size={20} />
                <ArrowUpRight size={16} />
              </div>
              <h3>{offer.title}</h3>
              <p>{offer.company}</p>
              <div className={styles.credCardFoot}>
                <span>{offer.date}</span>
                <span>Open PDF ↗</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="certifications" className="mt-14">
        <span className={styles.eyebrow}>CONTINUOUS LEARNING</span>
        <h2 className="mt-2 text-2xl font-semibold">Certifications &amp; Specializations</h2>
        <div className={`${styles.certsGrid} mt-5`}>
          {certifications.map((cert) => (
            <a
              key={cert.title}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.credCard}
            >
              <div className={styles.credCardTop}>
                <Award size={20} />
                <ShieldCheck size={16} />
              </div>
              <h3>{cert.title}</h3>
              <p>{cert.issuer}</p>
              <div className={styles.credCardFoot}>
                <span>{cert.year}</span>
                <span>{cert.verified ? 'Verify on LinkedIn ↗' : 'View Profile ↗'}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className={styles.eyebrow}>PROBLEM SOLVING &amp; HACKATHONS</span>
            <h2 className="mt-1 text-xl font-semibold">Open Source &amp; Competitive Coding</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              1,900+ GitHub contributions · 200+ DSA problems solved (LeetCode &amp; GeeksforGeeks) ·
              AMD Slingshot Ideathon &amp; Google Developer Group (GDG) AI Events.
            </p>
          </div>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--brand-lime)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-ink)]"
          >
            <GitBranch size={16} /> GitHub @HarshPariya
          </a>
        </div>
      </section>
    </div>
  );
}
