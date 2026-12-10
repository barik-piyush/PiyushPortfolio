import { motion } from 'framer-motion';
import { useState } from 'react';
import { SKILL_GROUPS } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

interface ConstellationNode {
  id: string;
  label: string;
  x: number;
  y: number;
}

const CONSTELLATION_POSITIONS: ConstellationNode[] = [
  { id: 'frontend', label: 'Frontend', x: 110, y: 85 },
  { id: 'backend', label: 'Backend & APIs', x: 320, y: 68 },
  { id: 'programming', label: 'Languages', x: 110, y: 215 },
  { id: 'databases', label: 'Databases', x: 320, y: 210 },
  { id: 'tools', label: 'Tools & AI', x: 215, y: 142 },
  { id: 'developing', label: 'Developing', x: 215, y: 270 },
];

const CONSTELLATION_EDGES: Array<[string, string]> = [
  ['frontend', 'tools'],
  ['backend', 'tools'],
  ['programming', 'tools'],
  ['databases', 'tools'],
  ['frontend', 'backend'],
  ['backend', 'databases'],
  ['programming', 'developing'],
  ['tools', 'developing'],
];

export function SkillsSection() {
  const [activeGroupId, setActiveGroupId] = useState<string>('frontend');
  const activeGroup =
    SKILL_GROUPS.find((g) => g.id === activeGroupId) ?? SKILL_GROUPS[0];

  const nodeMap = new Map(CONSTELLATION_POSITIONS.map((n) => [n.id, n]));

  return (
    <section
      id="skills"
      className="relative border-t border-[#C5D0DC]/8 bg-[#0A1220]/40 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-35" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="04"
          eyebrow="Technical Architecture & Tooling"
          title="Technical Constellation."
          description="An interconnected stack across frontend engineering, backend APIs, databases, and AI-assisted development — paired with foundational studies in cybersecurity and machine learning."
        />

        <div className="mt-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Interactive Node Constellation Diagram */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="surface-panel p-5 sm:p-6 lg:col-span-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#43D9FF] uppercase">
                Interactive Stack Graph
              </span>
              <span className="font-mono-tech text-[10px] text-[#8D9AAA]">
                SELECT NODE
              </span>
            </div>

            <svg
              viewBox="0 0 430 325"
              className="w-full"
              role="img"
              aria-label="Interactive technical skills constellation"
            >
              {/* Connection lines */}
              {CONSTELLATION_EDGES.map(([fromId, toId]) => {
                const a = nodeMap.get(fromId);
                const b = nodeMap.get(toId);
                if (!a || !b) return null;
                const highlighted =
                  fromId === activeGroupId || toId === activeGroupId;
                return (
                  <line
                    key={`${fromId}-${toId}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={highlighted ? '#43D9FF' : '#1677FF'}
                    strokeOpacity={highlighted ? 0.72 : 0.22}
                    strokeWidth={highlighted ? 1.6 : 1}
                    strokeDasharray={highlighted ? undefined : '3 4'}
                  />
                );
              })}

              {/* Constellation nodes */}
              {CONSTELLATION_POSITIONS.map((node) => {
                const isSel = node.id === activeGroupId;
                return (
                  <g
                    key={node.id}
                    onClick={() => setActiveGroupId(node.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSel ? 28 : 20}
                      fill={isSel ? '#1677FF' : '#0A1220'}
                      fillOpacity={isSel ? 0.25 : 0.9}
                      stroke={isSel ? '#43D9FF' : '#C5D0DC'}
                      strokeOpacity={isSel ? 0.95 : 0.25}
                      strokeWidth={isSel ? 1.5 : 1}
                    />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSel ? 5 : 3.5}
                      fill={isSel ? '#43D9FF' : '#7FB5FF'}
                    />
                    <text
                      x={node.x}
                      y={node.y + 38}
                      textAnchor="middle"
                      fill={isSel ? '#F5F7FA' : '#8D9AAA'}
                      fontSize="11"
                      fontFamily="monospace"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Active node readout */}
            <div className="mt-4 border-t border-[#C5D0DC]/12 pt-4">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#43D9FF] uppercase">
                  CLUSTER {activeGroup.label} // {activeGroup.category}
                </span>
                <span className="font-mono-tech text-[10px] text-[#8D9AAA]">
                  {activeGroup.items.length} ITEMS
                </span>
              </div>
              {activeGroup.note && (
                <p className="mt-1.5 text-xs text-[#8D9AAA]">{activeGroup.note}</p>
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                {activeGroup.items.map((item) => (
                  <span
                    key={item}
                    className="border border-[#43D9FF]/35 bg-[#1677FF]/12 px-2.5 py-1 font-mono-tech text-xs text-[#F5F7FA]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Complete Structured Technical Matrix */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {SKILL_GROUPS.map((group) => {
              const isSelected = group.id === activeGroupId;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveGroupId(group.id)}
                  className={`cursor-pointer border p-5 text-left transition-all ${
                    isSelected
                      ? 'border-[#43D9FF]/55 bg-[#101B2B]/85'
                      : 'border-[#C5D0DC]/10 bg-[#05080D]/75 hover:border-[#C5D0DC]/25'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#43D9FF]">
                      {group.label} // DOMAIN
                    </span>
                    {group.id === 'developing' && (
                      <span className="border border-[#1677FF]/40 bg-[#1677FF]/12 px-2 py-0.5 font-mono-tech text-[9px] tracking-[0.14em] text-[#7FB5FF] uppercase">
                        Developing
                      </span>
                    )}
                  </div>
                  <h3 className="font-display mt-2 text-lg font-semibold text-[#F5F7FA]">
                    {group.category}
                  </h3>
                  {group.note && (
                    <p className="mt-1 text-xs text-[#8D9AAA]">{group.note}</p>
                  )}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="border border-[#C5D0DC]/12 bg-[#0A1220] px-2.5 py-1 font-mono-tech text-[11px] text-[#C5D0DC]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
