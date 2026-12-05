'use client';

import { useEffect, useId, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Cpu,
  Database,
  Layers,
  Pause,
  Play,
} from 'lucide-react';
import { heroWorkbenchViews } from '@/lib/data';
import styles from './HeroWorkbench.module.css';

const splits = ['Train', 'Val', 'Prod'];

export default function HeroWorkbench() {
  const [viewIndex, setViewIndex] = useState(0);
  const [splitIndex, setSplitIndex] = useState(2);
  const [selectedSystem, setSelectedSystem] = useState<number | null>(null);
  const [point, setPoint] = useState(7);
  const [playing, setPlaying] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [tone, setTone] = useState('signature');

  const plotRef = useRef<HTMLDivElement>(null);
  const [plotWidth, setPlotWidth] = useState(460);
  const gradientId = useId().replace(/:/g, '');

  useEffect(() => {
    const element = plotRef.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) =>
      setPlotWidth(Math.max(220, entry.contentRect.width))
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || engaged) return;
    const timer = window.setInterval(() => {
      setViewIndex((v) => (v + 1) % heroWorkbenchViews.length);
      setSelectedSystem(null);
      setPoint(0);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [playing, engaged]);

  const view = heroWorkbenchViews[viewIndex];
  const splitFactor = [0.96, 0.985, 1][splitIndex];
  const channelFactor = selectedSystem === null ? 1 : [1, 0.96, 0.92][selectedSystem];
  const adjustedData = view.data.map((val) =>
    Math.min(100, Math.round(val * splitFactor * channelFactor * 10) / 10)
  );

  const safePoint = Math.min(point, adjustedData.length - 1);
  const step = (plotWidth - 66) / Math.max(1, adjustedData.length - 1);
  const maxVal = 105;
  const points = adjustedData.map((val, i) => [
    34 + i * step,
    118 - (val / maxVal) * 94,
  ]);

  const linePath = points
    .map(([x, y], i) =>
      i === 0
        ? `M ${x} ${y}`
        : `C ${x - step / 2} ${points[i - 1][1]}, ${x - step / 2} ${y}, ${x} ${y}`
    )
    .join(' ');

  const ringColors = [
    'var(--accent)',
    'var(--accent2)',
    'var(--muted)',
    'color-mix(in srgb, var(--text) 70%, var(--border))',
  ];
  const ringCircumference = 2 * Math.PI * 52;
  const ringRates = [0.28, 0.25, 0.24, 0.23];
  const ringIndex = Math.min(safePoint, 3);

  const chooseView = (idx: number) => {
    setViewIndex(idx);
    setSelectedSystem(null);
    setPoint(idx === 2 ? 0 : heroWorkbenchViews[idx].data.length - 1);
    setPlaying(false);
  };

  return (
    <div
      className={styles.scene}
      data-tone={tone}
      onPointerEnter={() => setEngaged(true)}
      onPointerLeave={() => setEngaged(false)}
    >
      <div className={styles.panel}>
        <div className={styles.topbar}>
          <div className={styles.brand}>
            <span className={styles.brandIcon}>
              <Cpu size={17} />
            </span>
            <strong>TensorPulse</strong>
          </div>
          <span className={styles.demo}>
            <i /> Interactive preview
          </span>
        </div>

        <div className={styles.workspace}>
          <div className={styles.heading}>
            <div>
              <span className={styles.kicker}>VERIFIED MODEL &amp; AGENT TELEMETRY</span>
              <h2>{view.label}</h2>
            </div>
            <button
              type="button"
              className={styles.play}
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause tour' : 'Play tour'}
              title={playing ? 'Pause tour' : 'Play tour'}
            >
              {playing ? <Pause size={13} /> : <Play size={13} />}
            </button>
          </div>

          <div className={styles.toolbar}>
            <div className={styles.tabs} role="group" aria-label="Telemetry category">
              {heroWorkbenchViews.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={viewIndex === idx}
                  className={viewIndex === idx ? styles.selected : ''}
                  onClick={() => chooseView(idx)}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <div className={styles.periods} role="group" aria-label="Evaluation stage">
              {splits.map((s, idx) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={splitIndex === idx}
                  className={splitIndex === idx ? styles.periodSelected : ''}
                  onClick={() => {
                    setSplitIndex(idx);
                    setPlaying(false);
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.metrics}>
            <div className={styles.primaryMetric}>
              <span>{view.primaryLabel}</span>
              <div>
                <strong>{view.primaryValue}</strong>
                <em>
                  <ArrowUpRight size={11} />
                  {view.primaryBadge}
                </em>
              </div>
              <small>
                {selectedSystem === null
                  ? view.subNote
                  : `${view.channels[selectedSystem].name} · ${splits[splitIndex]} split`}
              </small>
            </div>
            <div className={styles.miniMetric}>
              <span>{view.metric2Label}</span>
              <strong>{view.metric2Value}</strong>
              <small>{view.metric2Sub}</small>
            </div>
            <div className={styles.miniMetric}>
              <span>{view.metric3Label}</span>
              <strong>{view.metric3Value}</strong>
              <small>{view.metric3Sub}</small>
            </div>
          </div>

          <div className={styles.chartSurface}>
            <div className={styles.chartHeader}>
              <span>
                <i />
                {view.chartTitle}
              </span>
              <strong>
                {view.labels[safePoint]}
                <span>
                  {viewIndex === 2
                    ? `${Math.round(ringRates[ringIndex] * 7200)} scans`
                    : `${adjustedData[safePoint]}%`}
                </span>
              </strong>
            </div>

            <div className={styles.plotStage} ref={plotRef}>
              {viewIndex === 2 ? (
                <div className={styles.pipelineVisual}>
                  <div className={styles.ringVisual}>
                    <svg
                      className={styles.ring}
                      viewBox="0 0 150 150"
                      role="group"
                      aria-label="MRI class distribution"
                    >
                      <circle cx="75" cy="75" r="52" className={styles.ringTrack} />
                      {view.labels.map((label, idx) => (
                        <circle
                          key={label}
                          cx="75"
                          cy="75"
                          r="52"
                          className={styles.ringSegment}
                          stroke={ringColors[idx]}
                          strokeWidth={ringIndex === idx ? 19 : 15}
                          strokeDasharray={`${ringRates[idx] * ringCircumference - 4} ${ringCircumference}`}
                          strokeDashoffset={
                            -ringRates
                              .slice(0, idx)
                              .reduce((sum, r) => sum + r, 0) * ringCircumference
                          }
                          transform="rotate(-90 75 75)"
                          tabIndex={0}
                          role="button"
                          aria-label={`${label}: ${Math.round(ringRates[idx] * 100)}%`}
                          onPointerEnter={() => setPoint(idx)}
                          onClick={() => setPoint(idx)}
                        />
                      ))}
                    </svg>
                    <div className={styles.ringCenter}>
                      <span>{view.labels[ringIndex]}</span>
                      <strong>{Math.round(ringRates[ringIndex] * 100)}%</strong>
                      <small>7.2K total</small>
                    </div>
                  </div>
                  <div className={styles.stageList} role="group" aria-label="Tumor classes">
                    {view.labels.map((label, idx) => (
                      <button
                        key={label}
                        type="button"
                        className={ringIndex === idx ? styles.mixSelected : ''}
                        onPointerEnter={() => setPoint(idx)}
                        onClick={() => setPoint(idx)}
                      >
                        <i style={{ background: ringColors[idx] }} />
                        <span>{label}</span>
                        <strong>{Math.round(ringRates[idx] * 100)}%</strong>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <svg
                  className={styles.chart}
                  viewBox={`0 0 ${plotWidth} 142`}
                  role="group"
                  aria-label={`${view.name} benchmark chart`}
                  onPointerMove={(event) => {
                    const box = event.currentTarget.getBoundingClientRect();
                    const idx = Math.round(
                      (((event.clientX - box.left) / box.width) * plotWidth - 34) / step
                    );
                    setPoint(Math.max(0, Math.min(adjustedData.length - 1, idx)));
                  }}
                >
                  <defs>
                    <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor="var(--accent)"
                        stopOpacity={viewIndex === 0 ? '0.32' : '0.92'}
                      />
                      <stop
                        offset="100%"
                        stopColor="var(--accent)"
                        stopOpacity={viewIndex === 0 ? '0.02' : '0.25'}
                      />
                    </linearGradient>
                  </defs>

                  {[24, 55, 86, 118].map((y, idx) => (
                    <g key={y}>
                      <line
                        x1="34"
                        x2={plotWidth - 12}
                        y1={y}
                        y2={y}
                        className={styles.grid}
                      />
                      <text x="0" y={y + 3} className={styles.axis}>
                        {Math.round(100 * (1 - idx / 3))}%
                      </text>
                    </g>
                  ))}

                  {viewIndex === 0 && (
                    <>
                      <path
                        d={`${linePath} L ${points[points.length - 1][0]} 118 L 34 118 Z`}
                        fill={`url(#${gradientId})`}
                      />
                      <path d={linePath} className={styles.trendGlow} />
                      <path d={linePath} className={styles.trend} />
                      <line
                        x1={points[safePoint][0]}
                        x2={points[safePoint][0]}
                        y1="16"
                        y2="118"
                        className={styles.crosshair}
                      />
                      <circle
                        cx={points[safePoint][0]}
                        cy={points[safePoint][1]}
                        r="10"
                        className={styles.pointHalo}
                      />
                    </>
                  )}

                  {points.map(([x, y], idx) => (
                    <g key={view.labels[idx]}>
                      <text x={x} y="135" textAnchor="middle" className={styles.axis}>
                        {view.labels[idx]}
                      </text>
                      {viewIndex === 0 ? (
                        <circle
                          cx={x}
                          cy={y}
                          r={safePoint === idx ? 5 : 3}
                          className={safePoint === idx ? styles.activePoint : styles.point}
                          onClick={() => setPoint(idx)}
                        />
                      ) : (
                        <>
                          <rect
                            x={x - step * 0.34}
                            y="18"
                            width={step * 0.68}
                            height="100"
                            rx="7"
                            className={styles.barLane}
                            data-active={safePoint === idx}
                          />
                          <rect
                            x={x - step * 0.22}
                            y={y}
                            width={step * 0.44}
                            height={118 - y}
                            rx="4"
                            fill={`url(#${gradientId})`}
                            className={styles.completedBar}
                            data-active={safePoint === idx}
                            onClick={() => setPoint(idx)}
                          />
                        </>
                      )}
                    </g>
                  ))}
                </svg>
              )}
            </div>

            <div className={styles.chartNote}>
              {viewIndex === 2
                ? 'Select any class segment to inspect MRI dataset breakdown'
                : 'Hover or tap any point to inspect model & agent milestones'}
            </div>
          </div>
        </div>

        <details className={styles.exploreDetails}>
          <summary>
            <span>
              <Layers size={15} /> Explore &amp; personalize accent
            </span>
            <ChevronDown size={16} />
          </summary>
          <div className={styles.appearance}>
            <span>
              <Layers size={14} /> Preview accent
            </span>
            <div className={styles.swatches} role="group" aria-label="Preview accent color">
              {[
                ['signature', 'Signature'],
                ['ocean', 'Ocean'],
                ['iris', 'Iris'],
                ['emerald', 'Emerald'],
                ['amber', 'Amber'],
                ['rose', 'Rose'],
              ].map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  data-swatch={val}
                  aria-pressed={tone === val}
                  onClick={() => setTone(val)}
                >
                  <i />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className={styles.channelControls}>
            <div className={styles.channelHeader}>
              <span>Active project focus</span>
              <button
                type="button"
                onClick={() => setSelectedSystem(null)}
                disabled={selectedSystem === null}
              >
                Reset filter
              </button>
            </div>
            <div className={styles.channels}>
              {view.channels.map((ch, idx) => (
                <button
                  key={ch.name}
                  type="button"
                  aria-pressed={selectedSystem === idx}
                  className={selectedSystem === idx ? styles.channelSelected : ''}
                  onClick={() => setSelectedSystem(selectedSystem === idx ? null : idx)}
                >
                  <span>
                    {ch.name}
                    <ArrowUpRight size={11} />
                  </span>
                  <div>
                    <i style={{ width: `${ch.share * 1.8}%` }} />
                  </div>
                  <strong>{ch.share}%</strong>
                </button>
              ))}
            </div>
          </div>
        </details>

        <div className={styles.status}>
          <span>
            <Database size={13} /> Verified benchmarks from deployed projects
          </span>
          <span>
            Built to explore <ArrowUpRight size={13} />
          </span>
        </div>
      </div>
    </div>
  );
}
