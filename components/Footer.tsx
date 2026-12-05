import Link from 'next/link';
import BrandLockup from './BrandLockup';
import { siteConfig } from '@/lib/site';
import styles from './Footer.module.css';

const groups = [
  {
    title: 'Work',
    links: [
      ['All Projects (17+)', '/projects'],
      ['Agentic AI & GenAI', '/projects?tab=agentic'],
      ['Machine Learning & DL', '/projects?tab=ml'],
      ['Development Projects', '/projects?tab=dev'],
      ['AegisCode Case Study', '/projects/aegiscode'],
    ],
  },
  {
    title: 'ML Studio',
    links: [
      ['Interactive Models', '/playground#live-models'],
      ['Evaluation ROC Curves', '/playground#metrics'],
      ['Tech Stack Graph', '/playground#tech-graph'],
      ['Production Lifecycle', '/#ai-lifecycle'],
      ['Skill Matrix', '/#toolkit'],
    ],
  },
  {
    title: 'Credentials',
    links: [
      ['Experience & Timeline', '/experience#internships'],
      ['Offer Letters (4)', '/experience#offers'],
      ['Certifications', '/experience#certifications'],
      ['Education (8.98 CGPA)', '/about#education'],
      ['Download Resume PDF', siteConfig.resumeUrl],
    ],
  },
  {
    title: 'Connect',
    links: [
      ['Email', `mailto:${siteConfig.email}`],
      ['LinkedIn', siteConfig.links.linkedin],
      ['GitHub', siteConfig.links.github],
      ['Kaggle', siteConfig.links.kaggle],
      ['Hugging Face', siteConfig.links.huggingface],
      ['Contact Page', '/contact'],
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.main}>
        <div className={styles.brand}>
          <Link href="/" aria-label="Harsh Pariya — Home">
            <BrandLockup />
          </Link>
          <p>
            Agentic AI &amp; Machine Learning Engineer building autonomous multi-agent workflows,
            production RAG pipelines, and full-stack ML applications.
          </p>
          <span>{siteConfig.location} · Open to Internships &amp; Full-Time Roles</span>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </div>

        {groups.map((group) => (
          <nav key={group.title} aria-label={`${group.title} footer links`}>
            <h2>{group.title}</h2>
            <ul>
              {group.links.map(([label, href]) => {
                const isExternal =
                  href.startsWith('https:') ||
                  href.startsWith('mailto:') ||
                  href.endsWith('.pdf');
                return (
                  <li key={label}>
                    {isExternal ? (
                      <a
                        href={href}
                        target={href.startsWith('mailto:') ? undefined : '_blank'}
                        rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      >
                        {label}
                      </a>
                    ) : (
                      <Link href={href}>{label}</Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}
      </div>

      <div className={styles.notice}>
        <span className={styles.statusDot}>
          <span aria-hidden="true" />
          {siteConfig.availability}
        </span>
        <span>
          B.Tech CSE · Rai University (8.98 CGPA) · 1,900+ GitHub Contributions
        </span>
      </div>

      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} Harsh Pariya. Built with Next.js &amp; Tailwind CSS.</p>
        <nav aria-label="Footer quick links">
          <Link href="/">Home</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/playground">ML Studio</Link>
          <Link href="/experience">Credentials</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
