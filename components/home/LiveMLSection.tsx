'use client';

import { useState } from 'react';
import { CheckCircle2, Play, Sparkles, Upload } from 'lucide-react';
import styles from './LiveMLSection.module.css';

const METRIC_MODELS = [
  {
    id: 'fake-news',
    label: 'Fake News Linear SVM',
    subtitle: 'NLP · TF-IDF Bigrams · 44,898 articles',
    auc: 0.998,
    accuracy: 99.29,
    precision: 99.3,
    recall: 99.2,
    f1: 99.25,
    rocPoints: [
      [0, 0],
      [0.01, 0.65],
      [0.02, 0.88],
      [0.04, 0.95],
      [0.08, 0.98],
      [0.16, 0.993],
      [0.35, 0.997],
      [0.65, 0.999],
      [1, 1],
    ] as [number, number][],
  },
  {
    id: 'brain-tumor',
    label: 'Brain Tumor CNN',
    subtitle: 'Deep Learning · 4 MRI classes · 7,200 scans',
    auc: 0.94,
    accuracy: 86.25,
    precision: 87.4,
    recall: 85.9,
    f1: 86.6,
    rocPoints: [
      [0, 0],
      [0.04, 0.34],
      [0.08, 0.56],
      [0.14, 0.71],
      [0.22, 0.81],
      [0.34, 0.88],
      [0.48, 0.92],
      [0.68, 0.96],
      [1, 1],
    ] as [number, number][],
  },
  {
    id: 'resume',
    label: 'Resume XGBoost',
    subtitle: 'Multi-class NLP · TF-IDF · 22+ roles',
    auc: 0.92,
    accuracy: 88.2,
    precision: 87.6,
    recall: 86.4,
    f1: 87.0,
    rocPoints: [
      [0, 0],
      [0.05, 0.32],
      [0.11, 0.54],
      [0.19, 0.68],
      [0.29, 0.78],
      [0.42, 0.85],
      [0.58, 0.91],
      [0.76, 0.95],
      [1, 1],
    ] as [number, number][],
  },
  {
    id: 'telco',
    label: 'Telco Churn XGBoost',
    subtitle: 'Tabular XAI · SHAP TreeExplainer · tau*=0.23',
    auc: 0.84,
    accuracy: 81.4,
    precision: 79.2,
    recall: 93.85,
    f1: 85.9,
    rocPoints: [
      [0, 0],
      [0.06, 0.25],
      [0.14, 0.48],
      [0.24, 0.66],
      [0.36, 0.78],
      [0.5, 0.86],
      [0.66, 0.92],
      [0.84, 0.96],
      [1, 1],
    ] as [number, number][],
  },
];

type DemoId = 'fake-news' | 'resume' | 'mri';

const DEMO_PRESETS: Record<
  DemoId,
  {
    name: string;
    desc: string;
    samples: { label: string; text: string }[];
    steps: string[];
  }
> = {
  'fake-news': {
    name: 'Fake News Detector (Linear SVM)',
    desc: 'Paste a headline or article snippet to run TF-IDF bigram scoring + Linear SVM decision boundary simulation.',
    samples: [
      {
        label: 'Reuters Fed Rate Report',
        text: 'Federal Reserve raises interest rates by 0.25%, citing persistent inflation according to Reuters.',
      },
      {
        label: 'Sensational Clickbait',
        text: 'SHOCKING BOMBSHELL: Secret miracle cure exposed — mainstream media refuses to report this hoax!',
      },
      {
        label: 'Nature Study Publication',
        text: 'Researchers confirmed in Nature that the new therapy achieved 95% efficacy across clinical trials.',
      },
    ],
    steps: [
      'Tokenizing & lemmatizing text',
      'Building TF-IDF (1-2 n-gram) vector',
      'Evaluating Linear SVM hyperplane',
      'Calibrating prediction confidence',
    ],
  },
  resume: {
    name: 'Resume Role Classifier (XGBoost)',
    desc: 'Paste resume skills or experience bullets to classify candidate fit across AI/ML, Engineering, and Product tracks.',
    samples: [
      {
        label: 'AI / Agentic Engineer',
        text: 'Python, LangGraph, Model Context Protocol, FastAPI, RAG, MongoDB Vector Search, PyTorch, XGBoost, Docker',
      },
      {
        label: 'Full-Stack Web Dev',
        text: 'Next.js 15, React 19, TypeScript, Tailwind CSS, Node.js, REST APIs, PostgreSQL, Vercel deployment',
      },
      {
        label: 'Data & BI Analyst',
        text: 'SQL, Power BI, Python, Pandas, ETL pipelines, KPI reporting, revenue analytics, stakeholder dashboards',
      },
    ],
    steps: [
      'Parsing resume tokens & n-grams',
      'Extracting TF-IDF feature weights',
      'Running XGBoost multi-class trees',
      'Ranking top role categories',
    ],
  },
  mri: {
    name: 'Brain Tumor MRI Simulator (CNN)',
    desc: 'Select a sample MRI clinical profile or inspect the 4-class TensorFlow CNN softmax confidence distribution.',
    samples: [
      {
        label: 'Healthy Scan Sample',
        text: 'Normal parenchymal symmetry, no mass effect, no abnormal lesion or pituitary enlargement detected.',
      },
      {
        label: 'Meningioma Profile',
        text: 'Extra-axial dural-based homogeneous enhancing mass along the cerebral convexity and falx.',
      },
      {
        label: 'Glioma Profile',
        text: 'Infiltrative intra-axial glial lesion with irregular ring enhancement and peritumoral edema.',
      },
    ],
    steps: [
      'Resizing tensor to 224 × 224 × 3',
      'Running convolutional feature blocks',
      'Computing global spatial pooling',
      'Applying 4-class softmax layer',
    ],
  },
};

function runSimulatedInference(
  demo: DemoId,
  input: string
): { label: string; score: number }[] {
  const t = input.toLowerCase();
  if (demo === 'fake-news') {
    const fakeHits = [
      'shocking',
      'bombshell',
      'secret',
      'miracle',
      'exposed',
      'hoax',
      'conspiracy',
      'refuses',
    ].filter((k) => t.includes(k)).length;
    const realHits = [
      'reuters',
      'researchers',
      'confirmed',
      'according to',
      'nature',
      'clinical',
      'federal',
      'published',
    ].filter((k) => t.includes(k)).length;
    const fakePct = Math.min(
      96,
      Math.max(4, Math.round(48 + fakeHits * 14 - realHits * 13))
    );
    const realPct = 100 - fakePct;
    return [
      { label: 'REAL NEWS', score: realPct },
      { label: 'FAKE NEWS', score: fakePct },
    ].sort((a, b) => b.score - a.score);
  }

  if (demo === 'resume') {
    const buckets = [
      {
        label: 'AI / ML & Agentic Eng.',
        keys: ['python', 'langgraph', 'rag', 'pytorch', 'xgboost', 'mcp', 'ml', 'fastapi', 'docker'],
      },
      {
        label: 'Full-Stack Engineering',
        keys: ['next.js', 'react', 'typescript', 'tailwind', 'node', 'vercel', 'api', 'postgresql'],
      },
      {
        label: 'Data & Analytics',
        keys: ['sql', 'power bi', 'pandas', 'etl', 'kpi', 'analytics', 'dashboard'],
      },
      {
        label: 'Systems & Cloud Ops',
        keys: ['docker', 'ci/cd', 'linux', 'aws', 'redis'],
      },
    ];
    const raw = buckets.map((b) => ({
      label: b.label,
      score: 14 + b.keys.filter((k) => t.includes(k)).length * 19,
    }));
    const total = raw.reduce((s, x) => s + x.score, 0);
    return raw
      .map((r) => ({ ...r, score: Math.round((r.score / total) * 100) }))
      .sort((a, b) => b.score - a.score);
  }

  const mriBuckets = [
    { label: 'No Tumor', keys: ['normal', 'no mass', 'no abnormal', 'symmetry'] },
    { label: 'Meningioma', keys: ['meningioma', 'dural', 'extra-axial', 'falx'] },
    { label: 'Glioma', keys: ['glioma', 'glial', 'infiltrative', 'edema'] },
    { label: 'Pituitary Tumor', keys: ['pituitary', 'sellar', 'adenoma'] },
  ];
  const raw = mriBuckets.map((b) => ({
    label: b.label,
    score: 10 + b.keys.filter((k) => t.includes(k)).length * 26,
  }));
  const total = raw.reduce((s, x) => s + x.score, 0);
  return raw
    .map((r) => ({ ...r, score: Math.round((r.score / total) * 100) }))
    .sort((a, b) => b.score - a.score);
}

export default function LiveMLSection() {
  const [metricId, setMetricId] = useState(METRIC_MODELS[0].id);
  const [demoId, setDemoId] = useState<DemoId>('fake-news');
  const [inputText, setInputText] = useState(DEMO_PRESETS['fake-news'].samples[0].text);
  const [completedSteps, setCompletedSteps] = useState(4);
  const [results, setResults] = useState(() =>
    runSimulatedInference('fake-news', DEMO_PRESETS['fake-news'].samples[0].text)
  );
  const [running, setRunning] = useState(false);

  const model = METRIC_MODELS.find((m) => m.id === metricId) ?? METRIC_MODELS[0];
  const demo = DEMO_PRESETS[demoId];

  const W = 320;
  const H = 190;
  const PAD = { top: 14, right: 14, bottom: 26, left: 32 };
  const PW = W - PAD.left - PAD.right;
  const PH = H - PAD.top - PAD.bottom;

  const curvePath = model.rocPoints
    .map(
      ([x, y], i) =>
        `${i === 0 ? 'M' : 'L'}${(PAD.left + x * PW).toFixed(1)},${(
          PAD.top +
          (1 - y) * PH
        ).toFixed(1)}`
    )
    .join(' ');
  const areaPath = `${curvePath} L${PAD.left + PW},${PAD.top + PH} L${PAD.left},${
    PAD.top + PH
  } Z`;

  const handleDemoChange = (next: DemoId) => {
    setDemoId(next);
    const defaultText = DEMO_PRESETS[next].samples[0].text;
    setInputText(defaultText);
    setResults(runSimulatedInference(next, defaultText));
    setCompletedSteps(4);
  };

  const handleRun = () => {
    if (!inputText.trim() || running) return;
    setRunning(true);
    setCompletedSteps(0);
    [1, 2, 3, 4].forEach((step) => {
      setTimeout(() => {
        setCompletedSteps(step);
        if (step === 4) {
          setResults(runSimulatedInference(demoId, inputText));
          setRunning(false);
        }
      }, step * 180);
    });
  };

  return (
    <div className={styles.panel}>
      <div className={styles.top}>
        <div>
          <span className={styles.eyebrow}>MODEL EVALUATION BENCHMARKS</span>
        </div>
        <div className={styles.tabs} role="tablist" aria-label="Trained ML models">
          {METRIC_MODELS.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={m.id === metricId}
              className={`${styles.tabBtn} ${m.id === metricId ? styles.tabActive : ''}`}
              onClick={() => setMetricId(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.rocBox}>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-auto"
            aria-label={`ROC curve for ${model.label}`}
          >
            <defs>
              <linearGradient id={`roc-fill-${model.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.32" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {[0.25, 0.5, 0.75].map((t) => (
              <g key={t}>
                <line
                  x1={PAD.left + t * PW}
                  y1={PAD.top}
                  x2={PAD.left + t * PW}
                  y2={PAD.top + PH}
                  stroke="var(--border)"
                  strokeDasharray="3 4"
                />
                <line
                  x1={PAD.left}
                  y1={PAD.top + (1 - t) * PH}
                  x2={PAD.left + PW}
                  y2={PAD.top + (1 - t) * PH}
                  stroke="var(--border)"
                  strokeDasharray="3 4"
                />
              </g>
            ))}

            <line
              x1={PAD.left}
              y1={PAD.top}
              x2={PAD.left}
              y2={PAD.top + PH}
              stroke="var(--muted)"
              strokeOpacity="0.35"
            />
            <line
              x1={PAD.left}
              y1={PAD.top + PH}
              x2={PAD.left + PW}
              y2={PAD.top + PH}
              stroke="var(--muted)"
              strokeOpacity="0.35"
            />
            <path
              d={`M${PAD.left},${PAD.top + PH} L${PAD.left + PW},${PAD.top}`}
              stroke="var(--muted)"
              strokeOpacity="0.35"
              strokeDasharray="4 4"
              fill="none"
            />
            <path d={areaPath} fill={`url(#roc-fill-${model.id})`} />
            <path
              d={curvePath}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x={PAD.left + PW / 2}
              y={H - 5}
              textAnchor="middle"
              fill="var(--muted)"
              fontSize="8.5"
              fontFamily="var(--font-mono)"
            >
              False Positive Rate (FPR)
            </text>
          </svg>

          <div className={styles.rocMeta}>
            <strong>{model.label}</strong>
            <span>ROC-AUC: {model.auc.toFixed(3)}</span>
          </div>
          <p className={styles.rocSub}>{model.subtitle}</p>
        </div>

        <div className={styles.barsCol}>
          {[
            { label: 'Test Accuracy', value: model.accuracy },
            { label: 'Precision', value: model.precision },
            { label: 'Recall', value: model.recall },
            { label: 'F1 Score', value: model.f1 },
          ].map((metric) => (
            <div key={metric.label} className={styles.barRow}>
              <div className={styles.barLabel}>
                <span>{metric.label}</span>
                <span>{metric.value.toFixed(2)}%</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{ width: `${metric.value}%` }} />
              </div>
            </div>
          ))}

          <div className={styles.statTiles}>
            <div className={styles.statTile}>
              <strong>{model.accuracy.toFixed(1)}%</strong>
              <span>Accuracy</span>
            </div>
            <div className={styles.statTile}>
              <strong>{model.precision.toFixed(1)}%</strong>
              <span>Precision</span>
            </div>
            <div className={styles.statTile}>
              <strong>{model.recall.toFixed(1)}%</strong>
              <span>Recall</span>
            </div>
            <div className={styles.statTile}>
              <strong>{model.auc.toFixed(2)}</strong>
              <span>ROC-AUC</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.playground}>
        <div className={styles.playHead}>
          <div>
            <span className={styles.eyebrow}>INTERACTIVE INFERENCE SANDBOX</span>
            <h3>Test the ML Pipelines Live</h3>
          </div>
          <div className={styles.tabs} role="tablist" aria-label="Interactive model sandbox">
            {(
              [
                ['fake-news', 'Fake News SVM'],
                ['resume', 'Resume XGBoost'],
                ['mri', 'Brain Tumor CNN'],
              ] as [DemoId, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={demoId === id}
                className={`${styles.tabBtn} ${demoId === id ? styles.tabActive : ''}`}
                onClick={() => handleDemoChange(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.playBody}>
          <div className={styles.inputCard}>
            <p className="text-[13px] text-[var(--muted)]">{demo.desc}</p>
            <div className={styles.presets}>
              {demo.samples.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  className={styles.presetBtn}
                  onClick={() => {
                    setInputText(s.text);
                    setResults(runSimulatedInference(demoId, s.text));
                    setCompletedSteps(4);
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <textarea
              className={styles.textarea}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              aria-label="Model inference input"
            />
            <button type="button" className={styles.runBtn} onClick={handleRun}>
              {demoId === 'mri' ? <Upload size={15} /> : <Play size={15} />}
              {running ? 'Running pipeline...' : `Run ${demo.name.split(' (')[0]}`}
            </button>
          </div>

          <div className={styles.outputCard}>
            <div className="flex items-center justify-between">
              <span className={styles.eyebrow}>EXECUTION TRACE &amp; SOFTMAX</span>
              <Sparkles size={15} style={{ color: 'var(--accent)' }} />
            </div>
            <ul className={styles.stepList}>
              {demo.steps.map((s, idx) => {
                const done = completedSteps > idx;
                return (
                  <li
                    key={s}
                    className={`${styles.stepItem} ${done ? styles.stepItemDone : ''}`}
                  >
                    <CheckCircle2 size={14} />
                    <span>{s}</span>
                  </li>
                );
              })}
            </ul>

            <div className={styles.resultBars}>
              {results.map((r) => (
                <div key={r.label} className={styles.resultRow}>
                  <div className={styles.resultHead}>
                    <span>{r.label}</span>
                    <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
                      {r.score}%
                    </span>
                  </div>
                  <div className={styles.barTrack}>
                    <div className={styles.barFill} style={{ width: `${r.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
