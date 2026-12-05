'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Layers3,
  Pause,
  Play,
  RefreshCw,
} from 'lucide-react';
import { aiLifecycleStages } from '@/lib/data';
import styles from './AILifecycle.module.css';

export default function AILifecycle() {
  const id = useId();
  const root = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const signal = useRef<SVGCircleElement>(null);
  const phase = useRef(0);

  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const stage = aiLifecycleStages[active];
  const Icon = stage.icon;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setReducedMotion(media.matches);
      setPlaying(!media.matches);
    };
    sync();
    media.addEventListener('change', sync);
    const observer = new IntersectionObserver(
      (entries) => setVisible(entries[0]?.isIntersecting ?? false),
      { threshold: 0.25 }
    );
    if (root.current) observer.observe(root.current);
    return () => {
      media.removeEventListener('change', sync);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || !visible) return;
    let frame = 0;
    let last = 0;
    let highlighted = -1;
    function tick(now: number) {
      const delta = last ? Math.min(now - last, 100) : 0;
      last = now;
      if (!document.hidden && visible) {
        phase.current = (phase.current + delta / 420) % 100;
        if (signal.current) {
          signal.current.style.strokeDashoffset = String(14 - phase.current);
        }
        const next =
          Math.round((phase.current * aiLifecycleStages.length) / 100) %
          aiLifecycleStages.length;
        if (playing && next !== highlighted) {
          highlighted = next;
          setActive(next);
        }
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, visible, reducedMotion]);

  function select(index: number, focus = false) {
    const next = (index + aiLifecycleStages.length) % aiLifecycleStages.length;
    phase.current = (next * 100) / aiLifecycleStages.length;
    setActive(next);
    if (focus) tabs.current[next]?.focus();
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next =
      event.key === 'ArrowRight' || event.key === 'ArrowDown'
        ? index + 1
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
          ? index - 1
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? aiLifecycleStages.length - 1
              : null;
    if (next !== null) {
      event.preventDefault();
      select(next, true);
    }
  }

  return (
    <section
      ref={root}
      id="ai-lifecycle"
      className={styles.section}
      aria-labelledby={`${id}-heading`}
    >
      <header className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>
            04 / ENGINEERING LIFECYCLE · INTERACTIVE WALKTHROUGH
          </span>
          <h2 id={`${id}-heading`}>
            From raw data
            <br />
            to <span>production AI.</span>
          </h2>
        </div>
        <p>
          How I take models and multi-agent architectures from problem framing and RAG retrieval
          through calibrated evaluation, MCP guardrails, and live deployment.
        </p>
      </header>

      <div className={styles.workspace}>
        <div className={styles.mapSide}>
          <div className={styles.toolbar}>
            <span>
              <Layers3 size={15} aria-hidden="true" /> End-to-end AI engineering loop
            </span>
            {!reducedMotion && (
              <button
                type="button"
                aria-label={playing ? 'Pause lifecycle tour' : 'Play lifecycle tour'}
                aria-pressed={playing}
                onClick={() => setPlaying((v) => !v)}
              >
                {playing ? <Pause size={13} /> : <Play size={13} />}
                {playing ? 'Pause tour' : 'Play tour'}
              </button>
            )}
          </div>

          <div className={styles.board}>
            <svg
              className={styles.wires}
              viewBox="0 0 600 600"
              fill="none"
              aria-hidden="true"
            >
              <circle className={styles.track} cx="300" cy="300" r="210" />
              <circle
                className={styles.progress}
                cx="300"
                cy="300"
                r="210"
                pathLength="100"
                strokeDasharray={`${((active + 1) / aiLifecycleStages.length) * 100} 100`}
                transform="rotate(-90 300 300)"
              />
              <circle
                ref={signal}
                className={styles.signal}
                cx="300"
                cy="300"
                r="210"
                pathLength="100"
                strokeDasharray="28 72"
                transform="rotate(-90 300 300)"
              />
              <circle className={styles.innerOrbit} cx="300" cy="300" r="138" />
            </svg>

            <div
              className={styles.stations}
              role="tablist"
              aria-label="Explore the six stages of AI production engineering"
            >
              {aiLifecycleStages.map((item, index) => {
                const StageIcon = item.icon;
                return (
                  <button
                    key={item.short}
                    ref={(el) => {
                      tabs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`${id}-tab-${index}`}
                    aria-selected={active === index}
                    aria-controls={`${id}-panel`}
                    tabIndex={active === index ? 0 : -1}
                    className={styles.station}
                    data-stage={index + 1}
                    onClick={() => select(index)}
                    onKeyDown={(event) => navigate(event, index)}
                  >
                    <span className={styles.stationTop}>
                      <span>0{index + 1}</span>
                      <StageIcon size={18} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <strong>{item.short}</strong>
                  </button>
                );
              })}
            </div>

            <div className={styles.feedback}>
              <RefreshCw size={18} strokeWidth={1.5} aria-hidden="true" />
              <small>PRODUCTION LOOP</small>
              <span>
                Build.
                <br />
                Eval. Ship.
              </span>
              <small>0{active + 1} / 06</small>
            </div>
          </div>

          <div className={styles.mapFooter}>
            <span className={styles.indicator} aria-hidden="true" />
            <p>Select any stage to inspect the engineering behind it.</p>
            <span>
              0{active + 1} <span>/ 06</span>
            </span>
          </div>
        </div>

        <div
          className={styles.detail}
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-tab-${active}`}
          tabIndex={0}
        >
          <div className={styles.detailTop}>
            <span className={styles.detailIcon}>
              <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className={styles.eyebrow}>{stage.eyebrow}</span>
            <div className={styles.arrows}>
              <button
                type="button"
                aria-label="Previous stage"
                onClick={() => select(active - 1)}
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                aria-label="Next stage"
                onClick={() => select(active + 1)}
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <h3>{stage.title}</h3>
          <p className={styles.description}>{stage.description}</p>

          <dl className={styles.handoff}>
            <div>
              <dt>INPUT</dt>
              <dd>{stage.input}</dd>
            </div>
            <div>
              <dt>THE ENGINEERING</dt>
              <dd>{stage.work}</dd>
            </div>
            <div>
              <dt>OUTPUT</dt>
              <dd>{stage.output}</dd>
            </div>
          </dl>

          <div className={styles.example}>
            <span>IN MY DEPLOYED PROJECTS</span>
            <p>{stage.example}</p>
          </div>

          <Link href="/playground" className={styles.cta}>
            Explore live models &amp; metrics in ML Studio <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      <p className={styles.footnote}>
        Applied across all 17+ projects — from LangGraph multi-agent systems to calibrated Scikit-Learn &amp; TensorFlow pipelines.
      </p>
    </section>
  );
}
