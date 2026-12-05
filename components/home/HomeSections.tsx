'use client';

/* eslint-disable @next/next/no-img-element */
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Download,
  ExternalLink,
  FileText,
  GitBranch,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  ShieldCheck,
  Terminal,
  Trophy,
  Box,
} from 'lucide-react';
import {
  aboutParagraphs,
  capabilityGroups,
  certifications,
  contactChannels,
  credibilityStats,
  journey,
  offerLetters,
  projects,
  recruiterFaqs,
  skillCategories,
  testimonials,
} from '@/lib/data';
import { siteConfig } from '@/lib/site';
import ProjectPreview from './ProjectPreview';
import LiveMLSection from './LiveMLSection';
import AILifecycle from './AILifecycle';
import styles from './HomeSections.module.css';

type FilterTab = 'featured' | 'agentic' | 'ml' | 'dev' | 'all';

const FILTER_TABS: { id: FilterTab; label: string; count: number }[] = [
  { id: 'featured', label: 'Featured Work', count: projects.filter((p) => p.featured).length },
  { id: 'agentic', label: 'Agentic AI & GenAI', count: projects.filter((p) => p.type === 'agentic').length },
  { id: 'ml', label: 'ML & Vision', count: projects.filter((p) => p.type === 'ml').length },
  { id: 'dev', label: 'Development', count: projects.filter((p) => p.type === 'dev').length },
  { id: 'all', label: 'All Projects', count: projects.length },
];

const CHANNEL_ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  mail: Mail,
  linkedin: Linkedin,
  github: Github,
  kaggle: Trophy,
  hf: Box,
  twitter: Terminal,
  phone: Phone,
};

export default function HomeSections() {
  const [activeTab, setActiveTab] = useState<FilterTab>('featured');
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [formError, setFormError] = useState<string | null>(null);

  const visibleProjects =
    activeTab === 'featured'
      ? projects.filter((p) => p.featured).slice(0, 5)
      : activeTab === 'all'
        ? projects
        : projects.filter((p) => p.type === activeTab);

  async function handleContactSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const company = String(data.get('company') ?? '').trim();
    const role = String(data.get('role') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (name.length < 2) {
      setFormError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (message.length < 10) {
      setFormError('Please share at least a short message (10+ characters).');
      return;
    }

    setFormState('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, company, role, message }),
      });
      if (!res.ok) throw new Error('Request failed');
      setFormState('sent');
      e.currentTarget.reset();
    } catch {
      setFormState('error');
      setFormError(
        `Could not reach the instant email relay — opening your mail app to send to ${siteConfig.email}.`
      );
      const subject = encodeURIComponent(`Portfolio Inquiry: ${name}`);
      const body = encodeURIComponent(`${message}\n\n--\n${name} (${email})\n${company} ${role}`);
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    }
  }

  return (
    <div className={styles.content}>
      {/* Credibility 4-Column Bar */}
      <section className={styles.credibility} aria-label="Key career highlights">
        {credibilityStats.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      {/* Open Source & GitHub Highlight (Community Contributions Layout) */}
      <section className={styles.communitySection} aria-label="Open Source and Problem Solving">
        <div className={styles.communityIntro}>
          <span className={styles.eyebrow}>
            <GitBranch size={15} aria-hidden="true" /> OPEN SOURCE &amp; ENGINEERING PROOF
          </span>
          <h2>I build and ship in public.</h2>
          <p>
            Over 1,900+ GitHub contributions across 36+ repositories, 200+ solved DSA problems on
            LeetCode &amp; GeeksforGeeks, and active hackathon prototyping at AMD Slingshot &amp; GDG
            AI events.
          </p>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.communityLink}
          >
            Explore GitHub profile @HarshPariya <ArrowUpRight size={16} />
          </a>
        </div>

        <article className={styles.communityCard}>
          <div className={styles.communityBrand}>
            <div className={styles.communityBrandLeft}>
              <Github size={24} />
              <span>
                github.com/HarshPariya
                <span>Live contribution graph · Production repositories</span>
              </span>
            </div>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold underline"
              style={{ color: 'inherit' }}
            >
              View Repos ↗
            </a>
          </div>
          <img
            src={`https://ghchart.rshah.org/0059B3/${siteConfig.githubUsername}`}
            alt="Harsh Pariya GitHub contribution graph"
            className="w-full rounded-md"
            loading="lazy"
          />
          <div className={styles.communityPills}>
            <span className={styles.communityPill}>1,900+ Contributions</span>
            <span className={styles.communityPill}>36+ Repositories</span>
            <span className={styles.communityPill}>200+ DSA Solved</span>
            <span className={styles.communityPill}>AMD Slingshot &amp; GDG</span>
          </div>
        </article>
      </section>

      {/* 01 / Core Capabilities (3-Column Visual Layout) */}
      <section id="capabilities" className={styles.section} aria-label="Core AI and ML capabilities">
        <header className={styles.heading}>
          <span className={styles.eyebrow}>01 / CAPABILITIES</span>
          <h2>Engineered from research to production.</h2>
          <p>
            From autonomous multi-agent LangGraph execution and GraphRAG code intelligence to
            calibrated ML models and fast full-stack deployments.
          </p>
        </header>

        <div className={styles.serviceColumns}>
          {capabilityGroups.map((group) => (
            <div className={styles.serviceColumn} key={group.groupLabel}>
              <Image
                src={group.image}
                alt={group.alt}
                width={960}
                height={600}
                unoptimized
                className={styles.serviceColumnImage}
              />
              <span className={styles.groupLabel}>{group.groupLabel}</span>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <article className={styles.service} key={item.title}>
                    <h3>
                      <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                      {item.title}
                    </h3>
                    <p>{item.description}</p>
                    <details>
                      <summary>Capabilities &amp; stack</summary>
                      <ul>
                        {item.capabilities.map((cap) => (
                          <li key={cap}>{cap}</li>
                        ))}
                      </ul>
                      <small>{item.technology}</small>
                    </details>
                    <Link href={item.href}>
                      {item.cta} <span aria-hidden="true">↗</span>
                    </Link>
                  </article>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      {/* 02 / Selected Work (Browser-Framed Project Showcase + Category Filter) */}
      <section id="selected-work" className={styles.section} aria-label="Selected projects">
        <div className={styles.headingRow}>
          <header className={styles.heading}>
            <span className={styles.eyebrow}>02 / SELECTED WORK</span>
            <h2>Real systems. Live deployments.</h2>
            <p>
              Every project ships with source code, measurable evaluation metrics, a live web
              deployment, and a full engineering case study.
            </p>
          </header>
          <Link href="/projects">
            Explore all {projects.length} projects <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className={styles.filterRow} role="tablist" aria-label="Project categories">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`${styles.filterBtn} ${
                activeTab === tab.id ? styles.filterBtnActive : ''
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span>{tab.label}</span>
              <span className={styles.filterCount}>({tab.count})</span>
            </button>
          ))}
        </div>

        <div className={styles.workGrid}>
          {visibleProjects.map((project, index) => (
            <article
              key={project.slug}
              className={index === 0 ? styles.featuredProject : styles.project}
            >
              <ProjectPreview
                image={project.image}
                alt={`${project.title} application screen`}
                status={project.type === 'agentic' ? 'Agentic AI' : project.type === 'ml' ? 'ML & Vision' : 'Full-Stack'}
                url={project.links.demo || project.links.github}
                caption={`${project.category} · Live deployment preview`}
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

                {index === 0 && (
                  <details className={styles.projectProblem}>
                    <summary>Behind the build (Problem &amp; Architecture)</summary>
                    <strong>The challenge</strong>
                    <p>{project.caseStudy.problem}</p>
                    <strong>The architecture</strong>
                    <p>{project.caseStudy.architecture}</p>
                  </details>
                )}

                <span className={styles.projectTech}>
                  {project.tech.slice(0, 6).join(' · ')}
                </span>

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
      </section>

      {/* 03 / Evaluation Metrics & Live Inference Sandbox */}
      <section
        id="ml-studio"
        className={styles.section}
        aria-label="Model evaluation and interactive playground"
      >
        <div className={styles.twoColumn}>
          <header className={styles.heading}>
            <span className={styles.eyebrow}>03 / MODEL EVALUATION &amp; PLAYGROUND</span>
            <h2>Measurable accuracy. Interactive proof.</h2>
            <p>
              Inspect holdout ROC profiles across trained NLP, tabular, and CNN models, or run live
              pipeline inference right in your browser.
            </p>
          </header>
          <p className={styles.sideNote}>
            Full interactive playground and Tech Stack Topology available in ML Studio.
          </p>
        </div>

        <LiveMLSection />

        <div className={styles.comparison}>
          <div>
            <span className={styles.eyebrow}>TYPICAL NOTEBOOK PROTOTYPES</span>
            <p>
              Static Jupyter cells, hardcoded thresholds, leaked validation splits, unverified LLM
              prompts, and zero production API or UI packaging.
            </p>
          </div>
          <div>
            <span className={styles.eyebrow}>HOW I SHIP PRODUCTION AI</span>
            <p>
              Stratified zero-leakage pipelines, SHAP explainability, calibrated 0.65 RAG gates,
              ephemeral Docker sandboxes, FastAPI SSE microservices, and Next.js interfaces.
            </p>
          </div>
        </div>
      </section>

      {/* 04 / Orbital 6-Stage AI Production Lifecycle */}
      <AILifecycle />

      {/* 05 / Experience, Education, Offer Letters & Certifications */}
      <section id="experience" className={styles.section} aria-label="Experience and credentials">
        <div className={styles.headingRow}>
          <header className={styles.heading}>
            <span className={styles.eyebrow}>05 / EXPERIENCE &amp; CREDENTIALS</span>
            <h2>Hands-on internships &amp; verified offers.</h2>
            <p>
              Real industry delivery building LangGraph agents, RAG systems, and Dockerized ML APIs —
              backed by four verified internship offer letters and AWS certifications.
            </p>
          </header>
          <Link href="/experience">
            Full credentials page <ArrowUpRight size={16} />
          </Link>
        </div>

        <ol className={styles.timeline}>
          {journey.map((item, idx) => (
            <li key={item.title}>
              <div className={styles.deliveryNode}>
                <span className={styles.step}>{String(idx + 1).padStart(2, '0')}</span>
                <Briefcase size={18} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className={styles.deliveryOutput}>
                <span>{item.year}</span>
                <strong>{item.org}</strong>
              </div>
            </li>
          ))}
        </ol>

        <h3 className={styles.subBlockTitle}>Verified Internship Offer Letters (PDF)</h3>
        <div className={styles.credentialsGrid}>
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
                <span>View PDF ↗</span>
              </div>
            </a>
          ))}
        </div>

        <h3 className={styles.subBlockTitle}>Certifications &amp; Specialized Training</h3>
        <div className={styles.certsGrid}>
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
                <span>{cert.verified ? 'Verify credential ↗' : 'Training ↗'}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 06 / About Harsh Pariya (Circular Framed Headshot Layout) */}
      <section id="about" className={`${styles.section} ${styles.about}`} aria-label="About Harsh Pariya">
        <div className={styles.identity}>
          <Image
            src={siteConfig.avatar}
            alt="Harsh Pariya"
            width={480}
            height={480}
            unoptimized
          />
          <div>
            <strong>{siteConfig.name}</strong>
            <span>{siteConfig.role}</span>
            <span>
              {siteConfig.location} · {siteConfig.educationShort}
            </span>
          </div>
        </div>

        <div className={styles.aboutCopy}>
          <header className={styles.heading}>
            <span className={styles.eyebrow}>06 / ABOUT ME</span>
            <h2>From curiosity to production-grade AI systems.</h2>
          </header>
          {aboutParagraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
          <ul className={styles.highlights}>
            {[
              'Production-first ML & Agentic AI',
              'LangGraph, MCP & 0.65-gated RAG',
              'FastAPI, Docker & Next.js delivery',
              '8.98 CGPA · 200+ DSA problems',
            ].map((item) => (
              <li key={item}>
                <Check size={16} />
                {item}
              </li>
            ))}
          </ul>
          <div className={styles.projectLinks} style={{ borderTop: 0, paddingTop: 6 }}>
            <Link href="/about">
              More about me <ArrowRight size={15} />
            </Link>
            <a href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer">
              <Download size={14} /> Download Resume (PDF)
            </a>
            <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer">
              Connect on LinkedIn <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* 07 / Technical Toolkit Matrix */}
      <section id="toolkit" className={styles.section} aria-label="Technical skills matrix">
        <div className={styles.headingRow}>
          <header className={styles.heading}>
            <span className={styles.eyebrow}>07 / THE ENGINEERING TOOLKIT</span>
            <h2>Practical tools. Purposeful architecture.</h2>
            <p>
              Core languages, agentic frameworks, vector databases, ML libraries, and deployment
              tooling used across my internships and production systems.
            </p>
          </header>
          <Link href="/playground#tech-graph">
            Interactive Tech Stack Graph <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className={styles.stack}>
          {skillCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div key={cat.title} className={styles.stackCard}>
                <h3>
                  <Icon size={17} />
                  {cat.title}
                </h3>
                <div className={styles.stackTags}>
                  {cat.tags.map((tag) => (
                    <span key={tag} className={styles.stackTag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 08 / Recruiter Quick-Start Brief, Testimonials & FAQs */}
      <section className={`${styles.section} ${styles.faq}`} aria-label="Recruiter guide and endorsements">
        <aside className={styles.briefPanel} aria-label="Recruiter quick review">
          <div className={styles.briefTop}>
            <span className={styles.eyebrow}>HIRING FOR AI / ML?</span>
            <span aria-hidden="true">↗</span>
          </div>
          <h3>
            Ready to contribute
            <br />
            from day one.
          </h3>
          <p>
            Looking for an AI/ML Engineer or Agentic AI Intern who ships production code cleanly and
            collaborates fast? Here is the quickest way to review my work:
          </p>
          <ol>
            <li>
              <span>01</span>
              <div>
                <strong>Review Resume &amp; Offer Letters</strong>
                <p>2-page ATS PDF + 4 verified internship offer letters.</p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <strong>Inspect Live Demos &amp; Code</strong>
                <p>17+ deployed Vercel &amp; Streamlit apps with full GitHub repos.</p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <strong>Schedule an Interview</strong>
                <p>Available immediately for internships and full-time roles.</p>
              </div>
            </li>
          </ol>
          <a
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.briefAction}
          >
            <span>Download Resume (PDF)</span>
            <Download size={17} />
          </a>
        </aside>

        <div>
          <span className={styles.eyebrow} style={{ marginBottom: 14 }}>
            ENDORSEMENTS &amp; FREQUENTLY ASKED
          </span>
          <div className={styles.testimonialsRow}>
            {testimonials.map((t) => (
              <blockquote key={t.name} className={styles.quoteCard}>
                <p>&ldquo;{t.quote}&rdquo;</p>
                <div className={styles.quoteAuthor}>
                  <span className={styles.quoteAvatar}>{t.initials}</span>
                  <div>
                    <strong>{t.name}</strong>
                    <small>{t.title}</small>
                  </div>
                </div>
              </blockquote>
            ))}
          </div>

          <div className={styles.faqList}>
            {recruiterFaqs.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA + Contact Hub */}
      <section id="contact" className={styles.finalCta} aria-label="Contact Harsh Pariya">
        <span className={styles.eyebrow}>LET&apos;S BUILD SOMETHING INTELLIGENT</span>
        <h2>
          Open to AI/ML internships
          <br />
          and engineering roles.
        </h2>
        <p>
          Whether you&apos;re hiring for an AI/ML Engineer, Agentic AI Intern, or LLM Systems
          role — reach out directly via email, LinkedIn, or the form below.
        </p>

        <div className={styles.contactGrid}>
          <div className={styles.channelList}>
            {contactChannels.map((c) => {
              const Icon = CHANNEL_ICONS[c.key] ?? Mail;
              const external = c.href.startsWith('http');
              return (
                <a
                  key={c.label}
                  href={c.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className={styles.channelLink}
                >
                  <span className={styles.channelIcon}>
                    <Icon size={17} />
                  </span>
                  <div>
                    <strong>{c.label}</strong>
                    <span>{c.value}</span>
                  </div>
                </a>
              );
            })}
          </div>

          <form className={styles.contactFormCard} onSubmit={handleContactSubmit} noValidate>
            <div className={styles.formRow}>
              <div className={styles.fieldGroup}>
                <label htmlFor="home-name">Name</label>
                <input id="home-name" name="name" type="text" placeholder="Your name" required />
              </div>
              <div className={styles.fieldGroup}>
                <label htmlFor="home-email">Email</label>
                <input
                  id="home-email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  required
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.fieldGroup}>
                <label htmlFor="home-company">Company / Organization</label>
                <input
                  id="home-company"
                  name="company"
                  type="text"
                  placeholder="Optional"
                />
              </div>
              <div className={styles.fieldGroup}>
                <label htmlFor="home-role">Role / Opportunity</label>
                <input
                  id="home-role"
                  name="role"
                  type="text"
                  placeholder="AI/ML Intern, Engineer, etc."
                />
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="home-message">Message</label>
              <textarea
                id="home-message"
                name="message"
                rows={4}
                placeholder="Share role details, interview availability, or project context..."
                required
              />
            </div>

            {formError && (
              <p className="mb-3 text-xs font-medium text-rose-500">{formError}</p>
            )}
            {formState === 'sent' && (
              <p className="mb-3 text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                Message delivered! I&apos;ll reply promptly at {siteConfig.email}.
              </p>
            )}

            <button
              type="submit"
              disabled={formState === 'sending'}
              className={styles.submitBtn}
            >
              <Send size={15} />
              {formState === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
