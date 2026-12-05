import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Check, Download, GraduationCap, MapPin } from 'lucide-react';
import { aboutParagraphs, journey, languages, softSkills, testimonials } from '@/lib/data';
import { siteConfig } from '@/lib/site';
import styles from '@/components/home/HomeSections.module.css';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Harsh Pariya — B.Tech CSE student (8.98 CGPA), Agentic AI Intern, and Machine Learning builder based in Ahmedabad, India.',
};

export default function AboutPage() {
  return (
    <div className={styles.content} style={{ paddingTop: 36, paddingBottom: 72 }}>
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)] hover:text-[var(--accent)]"
      >
        <ArrowLeft size={16} /> Back home
      </Link>

      <section className={`${styles.about} mt-8 pb-12 border-b border-[var(--border)]`}>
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
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} /> {siteConfig.location}
            </span>
          </div>
        </div>

        <div className={styles.aboutCopy}>
          <span className={styles.eyebrow}>ABOUT HARSH PARIYA</span>
          <h1
            style={{
              fontSize: 'clamp(32px, 4vw, 50px)',
              fontWeight: 600,
              letterSpacing: '-0.04em',
              lineHeight: 1.12,
              margin: '12px 0 18px',
            }}
          >
            Engineering AI that ships <span style={{ color: 'var(--accent)' }}>into production.</span>
          </h1>
          {aboutParagraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--brand-lime)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-ink)]"
            >
              <Download size={15} /> Download Resume (PDF)
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--border)] px-5 py-2.5 text-sm font-semibold text-[var(--text)]"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      <section id="education" className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            <GraduationCap size={16} /> Education
          </div>
          <h2 className="mt-2 text-xl font-semibold">
            B.Tech — Computer Science &amp; Engineering
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Rai University, Ahmedabad · 2024 – 2028 (Expected) · <strong>CGPA: 8.98 / 10</strong>
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
            <strong>Core Coursework:</strong> Data Structures &amp; Algorithms, Object-Oriented
            Programming, Machine Learning, Deep Learning, Probability &amp; Statistics, DBMS,
            Operating Systems, Software Engineering.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
            <strong>Industrial Exposure:</strong> Adani Power Plant &amp; Mundra Port — hands-on
            exposure to PLCs, SCADA, Industrial Control Systems, and Perimeter Cybersecurity.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 flex flex-col justify-between gap-6">
          <div>
            <span className={styles.eyebrow}>WORKING STYLE</span>
            <h2 className="mt-2 text-xl font-semibold">Core Strengths</h2>
            <ul className="mt-3 space-y-2">
              {softSkills.map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm text-[var(--muted)]">
                  <Check size={15} className="text-[var(--accent)]" /> {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className={styles.eyebrow}>LANGUAGES</span>
            <div className="mt-3 flex flex-wrap gap-2">
              {languages.map((l) => (
                <span
                  key={l.name}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs"
                >
                  <strong>{l.name}</strong> · <span className="text-[var(--muted)]">{l.proficiency}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="journey" className="mt-14">
        <span className={styles.eyebrow}>MILESTONES</span>
        <h2 className="mt-2 text-2xl font-semibold">Academic &amp; Engineering Timeline</h2>
        <ol className={styles.timeline}>
          {journey.map((item, idx) => (
            <li key={item.title}>
              <div className={styles.deliveryNode}>
                <span className={styles.step}>{String(idx + 1).padStart(2, '0')}</span>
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
      </section>

      <section className="mt-14">
        <span className={styles.eyebrow}>RECOMMENDATIONS</span>
        <h2 className="mt-2 text-2xl font-semibold">What Mentors &amp; Teammates Say</h2>
        <div className={`${styles.testimonialsRow} mt-5`}>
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
      </section>
    </div>
  );
}
