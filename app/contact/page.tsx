import Link from 'next/link';
import {
  ArrowLeft,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
  Terminal,
} from 'lucide-react';
import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { contactChannels } from '@/lib/data';
import { siteConfig } from '@/lib/site';
import styles from '@/components/home/HomeSections.module.css';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Harsh Pariya for AI/ML Engineer internships, Agentic AI roles, or technical collaborations.',
};

const CHANNEL_ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  mail: Mail,
  linkedin: Linkedin,
  github: Github,
  twitter: Terminal,
  phone: Phone,
};

export default function ContactPage() {
  return (
    <div className={styles.content} style={{ paddingTop: 36, paddingBottom: 72 }}>
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)] hover:text-[var(--accent)]"
      >
        <ArrowLeft size={16} /> Back home
      </Link>

      <header className={styles.heading} style={{ marginTop: 24, marginBottom: 32 }}>
        <span className={styles.eyebrow}>CONTACT HARSH PARIYA</span>
        <h1
          style={{
            fontSize: 'clamp(32px, 4.2vw, 54px)',
            fontWeight: 600,
            letterSpacing: '-0.045em',
            lineHeight: 1.1,
            margin: '12px 0 14px',
          }}
        >
          Let&apos;s build something <span style={{ color: 'var(--accent)' }}>intelligent.</span>
        </h1>
        <p>
          {siteConfig.availability}. Reach out directly about AI/ML internships, full-time roles,
          agentic engineering collaborations, or technical interviews.
        </p>
        <div className="mt-5">
          <a
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--brand-lime)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-ink)]"
          >
            <Download size={15} /> Download Resume (PDF)
          </a>
        </div>
      </header>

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

        <ContactForm
          idPrefix="contact"
          messageRows={5}
          messagePlaceholder="Share role details, interview schedule, or project context..."
        />
      </div>
    </div>
  );
}
