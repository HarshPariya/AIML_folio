'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Box,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  Terminal,
  Trophy,
} from 'lucide-react';
import { contactChannels } from '@/lib/data';
import { siteConfig } from '@/lib/site';
import styles from '@/components/home/HomeSections.module.css';

const CHANNEL_ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  mail: Mail,
  linkedin: Linkedin,
  github: Github,
  kaggle: Trophy,
  hf: Box,
  twitter: Terminal,
  phone: Phone,
};

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const company = String(data.get('company') ?? '').trim();
    const role = String(data.get('role') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (name.length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.length < 10) {
      setError('Please share at least 10 characters in your message.');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, company, role, message }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('sent');
      e.currentTarget.reset();
    } catch {
      setStatus('error');
      setError(
        `Could not reach the instant email relay — opening your mail app to send to ${siteConfig.email}.`
      );
      const subject = encodeURIComponent(`Portfolio Inquiry: ${name}`);
      const body = encodeURIComponent(`${message}\n\n--\n${name} (${email})\n${company} ${role}`);
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    }
  }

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

        <form className={styles.contactFormCard} onSubmit={onSubmit} noValidate>
          <div className={styles.formRow}>
            <div className={styles.fieldGroup}>
              <label htmlFor="contact-name">Name</label>
              <input id="contact-name" name="name" type="text" placeholder="Your name" required />
            </div>
            <div className={styles.fieldGroup}>
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@company.com"
                required
              />
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.fieldGroup}>
              <label htmlFor="contact-company">Company / Organization</label>
              <input id="contact-company" name="company" type="text" placeholder="Optional" />
            </div>
            <div className={styles.fieldGroup}>
              <label htmlFor="contact-role">Role / Opportunity</label>
              <input
                id="contact-role"
                name="role"
                type="text"
                placeholder="AI/ML Intern, Engineer, etc."
              />
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="Share role details, interview schedule, or project context..."
              required
            />
          </div>

          {error && <p className="mb-3 text-xs font-medium text-rose-500">{error}</p>}
          {status === 'sent' && (
            <p className="mb-3 text-xs font-semibold" style={{ color: 'var(--accent)' }}>
              Message received! I will respond shortly at {siteConfig.email}.
            </p>
          )}

          <button type="submit" disabled={status === 'sending'} className={styles.submitBtn}>
            <Send size={15} />
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
}
