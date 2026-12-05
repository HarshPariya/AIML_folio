'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Pause, Play, X } from 'lucide-react';
import { siteConfig } from '@/lib/site';
import styles from './TopAnnouncementBar.module.css';

export default function TopAnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    try {
      setDismissed(sessionStorage.getItem('hp-announcement-dismissed') === '1');
    } catch {
      // Optional storage
    }
  }, []);

  if (dismissed) return null;

  const messages = (duplicate = false) => (
    <>
      <a
        tabIndex={duplicate ? -1 : undefined}
        className={styles.message}
        href={siteConfig.resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>
          Open to AI/ML Engineer &amp; Agentic AI Internships / Full-Time Roles · B.Tech CSE (8.98 CGPA)
        </span>
        <strong>Download Resume (PDF) ↗</strong>
      </a>
      <Link
        tabIndex={duplicate ? -1 : undefined}
        className={styles.message}
        href="/projects"
      >
        <span>
          1,900+ GitHub Contributions · 17+ Deployed AI/ML &amp; Full-Stack Systems · 4 Internship Offers
        </span>
        <strong>Explore Case Studies ↗</strong>
        <small>LIVE DEMOS</small>
      </Link>
    </>
  );

  return (
    <div
      className={styles.wrap}
      data-announcement-bar
      data-paused={paused}
      role="region"
      aria-label="Availability announcement"
    >
      <div className={styles.viewport}>
        <div className={styles.track}>
          <div className={styles.group}>{messages()}</div>
          <div className={styles.group} aria-hidden="true" inert>
            {messages(true)}
          </div>
        </div>
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          aria-label={paused ? 'Play announcements' : 'Pause announcements'}
          aria-pressed={paused}
          onClick={() => setPaused((v) => !v)}
        >
          {paused ? <Play size={13} /> : <Pause size={13} />}
        </button>
        <button
          type="button"
          aria-label="Dismiss announcement bar"
          onClick={() => {
            setDismissed(true);
            try {
              sessionStorage.setItem('hp-announcement-dismissed', '1');
            } catch {
              // Optional storage
            }
          }}
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
}
