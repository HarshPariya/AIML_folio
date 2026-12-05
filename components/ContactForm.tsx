'use client';

import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { siteConfig } from '@/lib/site';
import styles from '@/components/home/HomeSections.module.css';

interface SentMeta {
  to: string;
  fromName: string;
  fromEmail: string;
}

export default function ContactForm({
  idPrefix = 'contact',
  messageRows = 4,
  messagePlaceholder = 'Share role details, interview availability, or project context...',
}: {
  idPrefix?: string;
  messageRows?: number;
  messagePlaceholder?: string;
}) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [sentMeta, setSentMeta] = useState<SentMeta | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSentMeta(null);

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const company = String(data.get('company') ?? '').trim();
    const role = String(data.get('role') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (name.length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address so I can reply to you.');
      return;
    }
    if (message.length < 5) {
      setError('Please enter a brief message (at least 5 characters).');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, company, role, message }),
      });
      const json = (await res.json().catch(() => null)) as
        | { ok?: boolean; to?: string; error?: string }
        | null;

      if (res.status === 422 || res.status === 400) {
        setStatus('error');
        setError(json?.error || 'Please check your name, email, and message.');
        return;
      }

      if (!res.ok || !json?.ok) {
        throw new Error(json?.error || 'Relay unavailable');
      }

      setStatus('sent');
      setSentMeta({
        to: json.to || siteConfig.email,
        fromName: name,
        fromEmail: email,
      });
      form.reset();
    } catch {
      setStatus('error');
      setError(
        `Instant email relay is currently unavailable. Opening your email client to send directly to ${siteConfig.email}.`
      );
      const subject = encodeURIComponent(`Hire / Contact Inquiry: ${name}`);
      const body = encodeURIComponent(
        `${message}\n\n--\nFrom: ${name} (${email})\nCompany: ${company || '-'}\nRole: ${role || '-'}`
      );
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    }
  }

  return (
    <form className={styles.contactFormCard} onSubmit={onSubmit} noValidate>
      <div className={styles.formRow}>
        <div className={styles.fieldGroup}>
          <label htmlFor={`${idPrefix}-name`}>Name</label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            placeholder="Your name"
            required
          />
        </div>
        <div className={styles.fieldGroup}>
          <label htmlFor={`${idPrefix}-email`}>Email</label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            placeholder="you@company.com"
            required
          />
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.fieldGroup}>
          <label htmlFor={`${idPrefix}-company`}>Company / Organization</label>
          <input
            id={`${idPrefix}-company`}
            name="company"
            type="text"
            placeholder="Optional"
          />
        </div>
        <div className={styles.fieldGroup}>
          <label htmlFor={`${idPrefix}-role`}>Role / Opportunity</label>
          <input
            id={`${idPrefix}-role`}
            name="role"
            type="text"
            placeholder="AI/ML Intern, Engineer, etc."
          />
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor={`${idPrefix}-message`}>Message</label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={messageRows}
          placeholder={messagePlaceholder}
          required
        />
      </div>

      {error && (
        <p className="mb-3 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-500">
          {error}
        </p>
      )}

      {status === 'sent' && sentMeta && (
        <div
          role="status"
          aria-live="polite"
          className="mb-3 flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-xs leading-relaxed"
          style={{
            borderColor: 'color-mix(in srgb, var(--accent) 45%, var(--border))',
            background: 'color-mix(in srgb, var(--accent) 8%, var(--surface))',
            color: 'var(--text)',
          }}
        >
          <CheckCircle2
            size={16}
            className="mt-0.5 shrink-0"
            style={{ color: 'var(--accent)' }}
            aria-hidden="true"
          />
          <div>
            <strong className="block font-semibold" style={{ color: 'var(--accent)' }}>
              Message sent to {sentMeta.to}
            </strong>
            <span className="text-[var(--muted)]">
              Thank you, {sentMeta.fromName}. Your inquiry from{' '}
              <strong className="font-medium text-[var(--text)]">{sentMeta.fromEmail}</strong> has
              been delivered to {sentMeta.to}.
            </span>
          </div>
        </div>
      )}

      <button type="submit" disabled={status === 'sending'} className={styles.submitBtn}>
        <Send size={15} />
        {status === 'sending' ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
}
