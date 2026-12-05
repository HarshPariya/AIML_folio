'use client';

import { useMemo, useState } from 'react';
import { radarSkills, skillCategories, techGraph } from '@/lib/data';
import styles from '@/components/home/HomeSections.module.css';

const GROUP_COLOR: Record<string, string> = {
  lang: '#0059B3',
  framework: '#0ea5e9',
  ai: '#8b5cf6',
  data: '#10b981',
  product: '#f59e0b',
  cloud: '#6366f1',
};

const GROUP_LABEL: Record<string, string> = {
  lang: 'Languages',
  framework: 'ML & DL Frameworks',
  ai: 'Agentic AI & LLMs',
  data: 'RAG & Vector Stores',
  product: 'APIs & Frontend',
  cloud: 'MLOps & Cloud',
};

function RadarProfile() {
  const size = 280;
  const c = size / 2;
  const maxR = c - 42;
  const axes = radarSkills.length;

  const point = (i: number, value: number) => {
    const angle = (Math.PI * 2 * i) / axes - Math.PI / 2;
    const r = (value / 100) * maxR;
    return [c + r * Math.cos(angle), c + r * Math.sin(angle)] as const;
  };

  const polygon = radarSkills.map((s, i) => point(i, s.value).join(',')).join(' ');
  const rings = [0.25, 0.5, 0.75, 1];

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[300px]">
      {rings.map((r) => (
        <polygon
          key={r}
          points={radarSkills.map((_, i) => point(i, r * 100).join(',')).join(' ')}
          fill="none"
          stroke="var(--border)"
          strokeWidth={1}
        />
      ))}
      {radarSkills.map((s, i) => {
        const [x, y] = point(i, 100);
        const [lx, ly] = point(i, 120);
        return (
          <g key={s.axis}>
            <line x1={c} y1={c} x2={x} y2={y} stroke="var(--border)" />
            <text
              x={lx}
              y={ly}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="var(--muted)"
              fontSize="9"
              fontFamily="var(--font-mono)"
            >
              {s.axis}
            </text>
          </g>
        );
      })}
      <polygon
        points={polygon}
        fill="var(--accent)"
        fillOpacity="0.2"
        stroke="var(--accent)"
        strokeWidth="2"
      />
      {radarSkills.map((s, i) => {
        const [x, y] = point(i, s.value);
        return <circle key={s.axis} cx={x} cy={y} r={3.5} fill="var(--accent)" />;
      })}
    </svg>
  );
}

export default function TechGraphSection() {
  const W = 960;
  const H = 520;
  const [hover, setHover] = useState<string | null>(null);

  const positions = useMemo(() => {
    const groups = Array.from(new Set(techGraph.nodes.map((n) => n.group)));
    const map: Record<string, { x: number; y: number }> = {};
    groups.forEach((g, gi) => {
      const members = techGraph.nodes.filter((n) => n.group === g);
      const gAngle = (Math.PI * 2 * gi) / groups.length;
      const gx = W / 2 + Math.cos(gAngle) * 245;
      const gy = H / 2 + Math.sin(gAngle) * 155;
      members.forEach((m, mi) => {
        const a = (Math.PI * 2 * mi) / members.length;
        const spread = members.length > 1 ? 76 : 0;
        map[m.id] = {
          x: Math.round(gx + Math.cos(a) * spread),
          y: Math.round(gy + Math.sin(a) * spread),
        };
      });
    });
    return map;
  }, []);

  const isActive = (id: string) =>
    !hover ||
    hover === id ||
    techGraph.links.some(
      ([a, b]) => (a === hover && b === id) || (b === hover && a === id)
    );

  const groups = Array.from(new Set(techGraph.nodes.map((n) => n.group)));

  return (
    <div className="space-y-10">
      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.45fr]">
        <div className="flex flex-col items-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div className="self-start">
            <span className={styles.eyebrow}>CAPABILITY PROFILE</span>
            <h3 className="mt-1 text-lg font-semibold">Core AI/ML Balance</h3>
          </div>
          <div className="my-4">
            <RadarProfile />
          </div>
          <p className="text-center text-xs text-[var(--muted)]">
            Relative engineering strength across Agentic AI, RAG, Classical ML, DL, NLP &amp; MLOps
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {skillCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--accent)]">
                    <Icon size={17} />
                  </span>
                  <h3 className="text-sm font-semibold">{cat.title}</h3>
                </div>
                <div className="mt-4 space-y-3">
                  {cat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-1 flex justify-between text-xs">
                        <span className="text-[var(--text)]">{skill.name}</span>
                        <span className="font-mono text-[var(--muted)]">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface2)]">
                        <div
                          className="h-full rounded-full bg-[var(--accent)]"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section
        id="tech-graph"
        className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className={styles.eyebrow}>ARCHITECTURE TOPOLOGY</span>
            <h2 className="mt-1 text-xl font-semibold">How My Stack Connects</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {groups.map((g) => (
              <span key={g} className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)]">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: GROUP_COLOR[g] }}
                />
                {GROUP_LABEL[g]}
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full min-w-[720px] rounded-xl border border-[var(--border)] bg-[var(--bg)]"
            aria-label="Interactive technology stack network graph"
          >
            {techGraph.links.map(([a, b], idx) => {
              const pa = positions[a];
              const pb = positions[b];
              if (!pa || !pb) return null;
              const active = !hover || hover === a || hover === b;
              return (
                <line
                  key={idx}
                  x1={pa.x}
                  y1={pa.y}
                  x2={pb.x}
                  y2={pb.y}
                  stroke={active ? 'var(--accent)' : 'var(--border)'}
                  strokeOpacity={active ? 0.55 : 0.4}
                  strokeWidth={active ? 1.6 : 0.9}
                />
              );
            })}

            {techGraph.nodes.map((node) => {
              const p = positions[node.id];
              const active = isActive(node.id);
              const color = GROUP_COLOR[node.group];
              return (
                <g
                  key={node.id}
                  onMouseEnter={() => setHover(node.id)}
                  onMouseLeave={() => setHover(null)}
                  onClick={() => setHover((prev) => (prev === node.id ? null : node.id))}
                  style={{ cursor: 'pointer' }}
                  opacity={active ? 1 : 0.28}
                >
                  <circle cx={p.x} cy={p.y} r={14} fill={color} opacity={0.14} />
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={hover === node.id ? 9 : 6}
                    fill={color}
                  />
                  <text
                    x={p.x}
                    y={p.y - 16}
                    textAnchor="middle"
                    fill="var(--text)"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="var(--font-inter)"
                    style={{ pointerEvents: 'none' }}
                  >
                    {node.id}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <p className="mt-3 text-xs text-[var(--muted)]">
          Hover or tap any node to isolate its production dependencies across ML, Agentic AI, and deployment layers.
        </p>
      </section>
    </div>
  );
}
