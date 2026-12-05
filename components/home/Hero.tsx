import Image from 'next/image';
import Link from 'next/link';
import { Bot, Brain, Code2, Download, ArrowRight } from 'lucide-react';
import HeroWorkbench from './HeroWorkbench';
import { siteConfig } from '@/lib/site';
import styles from './Hero.module.css';

const teasers = [
  {
    image: '/projects/aegiscode.png',
    title: 'AegisCode',
    href: '/projects/aegiscode',
    label: '6-Agent Autonomous SWE · LangGraph + MCP',
  },
  {
    image: '/projects/telco-churn.png',
    title: 'Telco Churn XAI',
    href: '/projects/telco-churn-retention',
    label: 'XGBoost + SHAP · 0.84 ROC-AUC · 93.85% Recall',
  },
];

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="home-hero-title">
      <div className={styles.layout}>
        <div className={styles.copy}>
          <div className={styles.eyebrow}>
            AGENTIC AI &amp; MACHINE LEARNING ENGINEER · B.TECH CSE
          </div>
          <h1 id="home-hero-title">
            Production AI.
            <br />
            <em>Autonomous systems.</em>
          </h1>
          <p className={styles.introduction}>
            I&apos;m Harsh Pariya — an AI/ML Engineer building autonomous multi-agent LangGraph
            workflows, Model Context Protocol (MCP) tools, production RAG pipelines, and
            full-stack machine learning applications that ship beyond notebooks.
          </p>

          <div className={styles.actions}>
            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primary}
            >
              <Download size={16} /> Download Resume (PDF)
            </a>
            <Link href="#selected-work" className={styles.secondary}>
              View Selected Work
            </Link>
            <Link href="/contact" className={styles.tertiary}>
              Hire / Contact <ArrowRight size={15} />
            </Link>
          </div>

          <p className={styles.availability}>
            <span aria-hidden="true" />
            {siteConfig.availability}
          </p>
          <p className={styles.trust}>
            Agentic AI Intern @ Codage Habitation · AI Intern @ Codec Technologies · 8.98 CGPA ·
            1,900+ GitHub Contributions
          </p>
        </div>

        <div className={styles.visual}>
          <HeroWorkbench />
          <p className={styles.visualCaption}>
            Live benchmark telemetry across deployed models.
            <span>Interactive TensorPulse preview · Verified metrics</span>
          </p>
        </div>
      </div>

      <div className={styles.proofRow}>
        <div className={styles.proofIntro}>
          <span className={styles.proofEyebrow}>EXPLORE THE WORK</span>
          <h2>Working AI products. Verified metrics you can inspect.</h2>
          <div className={styles.expertise}>
            <span>
              <Bot size={15} /> Agentic AI &amp; LangGraph
            </span>
            <span>
              <Brain size={15} /> Machine Learning &amp; XAI
            </span>
            <span>
              <Code2 size={15} /> Full-Stack Deployment
            </span>
          </div>
        </div>

        <div className={styles.workTeasers}>
          {teasers.map((item) => (
            <Link key={item.title} href={item.href}>
              <span className={styles.teaserThumb}>
                <Image
                  src={item.image}
                  alt={item.title}
                  width={320}
                  height={240}
                  unoptimized
                />
              </span>
              <span className={styles.teaserMeta}>
                <strong>
                  {item.title}
                  <span aria-hidden="true">↗</span>
                </strong>
                <small>{item.label}</small>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
