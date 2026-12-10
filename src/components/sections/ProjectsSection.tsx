import { motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  Database,
  ExternalLink,
  FolderGit2,
  Image as ImageIcon,
  Layers,
  Lock,
  MapPin,
  Radar,
  ShieldAlert,
  TrendingDown,
  UserCheck,
} from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, type ProjectPlaceholderLinks } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

interface DemoIntelNode {
  id: string;
  label: string;
  sector: string;
  coords: string;
  x: number;
  y: number;
  admiralty: string;
  admiraltyMeaning: string;
  threat: 'ELEVATED' | 'MODERATE' | 'LOW';
  sourceType: string;
  summary: string;
}

const DRISHTI_DEMO_NODES: DemoIntelNode[] = [
  {
    id: 'n1',
    label: 'NODE-01 // MARITIME CORRIDOR',
    sector: 'Sector Alpha (Demo)',
    coords: '14.82° N, 74.11° E',
    x: 195,
    y: 165,
    admiralty: 'A1',
    admiraltyMeaning: 'Completely reliable source · Confirmed by independent feeds',
    threat: 'ELEVATED',
    sourceType: 'Multi-Source Telemetry (Synthetic)',
    summary:
      'Demonstration anomaly indicator correlated across open maritime AIS & signal logs.',
  },
  {
    id: 'n2',
    label: 'NODE-02 // NORTHERN RELAY',
    sector: 'Sector Bravo (Demo)',
    coords: '31.45° N, 76.92° E',
    x: 245,
    y: 78,
    admiralty: 'B2',
    admiraltyMeaning: 'Usually reliable source · Probably true assessment',
    threat: 'MODERATE',
    sourceType: 'Geospatial Feed (Synthetic)',
    summary:
      'Synthetic terrain relay alert flagged for analyst cross-verification workflow.',
  },
  {
    id: 'n3',
    label: 'NODE-03 // EASTERN HUB',
    sector: 'Sector Charlie (Demo)',
    coords: '20.29° N, 85.82° E',
    x: 315,
    y: 132,
    admiralty: 'A2',
    admiraltyMeaning: 'Completely reliable source · Probably true assessment',
    threat: 'LOW',
    sourceType: 'Baseline Monitor (Synthetic)',
    summary:
      'Nominal regional infrastructure status with continuous AI-assisted triage.',
  },
  {
    id: 'n4',
    label: 'NODE-04 // STRAIT MONITOR',
    sector: 'Sector Delta (Demo)',
    coords: '06.92° N, 79.86° E',
    x: 255,
    y: 220,
    admiralty: 'C3',
    admiraltyMeaning: 'Fairly reliable source · Possibly true assessment',
    threat: 'MODERATE',
    sourceType: 'Open-Source Digest (Synthetic)',
    summary:
      'Queued for Admiralty credibility scoring and contextual correlation.',
  },
];

const FCCPS_MONTHLY_COHORTS = [
  { month: 'M1', retained: 96, predictedRisk: 4 },
  { month: 'M2', retained: 92, predictedRisk: 8 },
  { month: 'M3', retained: 88, predictedRisk: 12 },
  { month: 'M4', retained: 84, predictedRisk: 16 },
  { month: 'M5', retained: 81, predictedRisk: 19 },
  { month: 'M6', retained: 79, predictedRisk: 21 },
];

function PlaceholderActionBar({
  placeholders,
  projectName,
  classifiedLocked = false,
}: {
  placeholders: ProjectPlaceholderLinks;
  projectName: string;
  classifiedLocked?: boolean;
}) {
  const [notice, setNotice] = useState<string | null>(null);

  if (classifiedLocked) {
    const lockedItems = [
      { label: 'GitHub Repository', icon: FolderGit2 },
      { label: 'Live Demo', icon: ExternalLink },
      { label: 'Screenshots', icon: ImageIcon },
    ];

    return (
      <div className="mt-8 border-t border-[#C5D0DC]/12 pt-6">
        <div className="mb-3 flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.2em] text-[#F59E0B]/90 uppercase">
          <Lock className="h-3.5 w-3.5" />
          <span>Access Controls Locked // Classified Defence Project</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {lockedItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              type="button"
              aria-disabled="true"
              onClick={() =>
                setNotice(
                  `ACCESS RESTRICTED — ${projectName} is a defence project. ${label} access is classified and locked.`
                )
              }
              className="inline-flex w-full cursor-not-allowed items-center justify-between gap-2.5 border border-[#F59E0B]/30 bg-[#0A1220]/85 px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-[#8D9AAA] uppercase transition-colors hover:border-[#F59E0B]/60 hover:text-[#F5F7FA] sm:w-auto sm:justify-start"
            >
              <span className="inline-flex items-center gap-2.5">
                <Icon className="h-4 w-4 text-[#8D9AAA]/70" />
                <span>{label}</span>
              </span>
              <span className="inline-flex items-center gap-1 border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-1.5 py-0.5 font-mono-tech text-[9px] tracking-[0.14em] text-[#F59E0B]">
                <Lock className="h-2.5 w-2.5" />
                LOCKED
              </span>
            </button>
          ))}
        </div>

        {notice && (
          <p className="font-mono-tech mt-3 flex items-center gap-2 border-l-2 border-[#F59E0B] bg-[#0A1220]/90 px-3.5 py-2 text-[11px] text-[#FDE68A]">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
            <span>{notice}</span>
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="mt-8 border-t border-[#C5D0DC]/12 pt-6">
      <div className="flex flex-wrap items-center gap-3">
        {placeholders.githubUrl ? (
          <a
            href={placeholders.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-[#C5D0DC]/25 bg-[#05080D] px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-[#F5F7FA] uppercase transition-colors hover:border-[#43D9FF]"
          >
            <FolderGit2 className="h-4 w-4 text-[#43D9FF]" />
            <span>View GitHub</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() =>
              setNotice(
                `${projectName} GitHub URL placeholder — supply repository URL in src/data/portfolio.ts.`
              )
            }
            className="inline-flex cursor-pointer items-center gap-2 border border-dashed border-[#C5D0DC]/25 bg-[#05080D]/60 px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-[#C5D0DC] uppercase transition-colors hover:border-[#43D9FF]/60 hover:text-[#F5F7FA]"
          >
            <FolderGit2 className="h-4 w-4 text-[#8D9AAA]" />
            <span>GitHub Link (Placeholder)</span>
          </button>
        )}

        {placeholders.liveDemoUrl ? (
          <a
            href={placeholders.liveDemoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#1677FF] px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-[#F5F7FA] uppercase transition-colors hover:bg-[#2482FF]"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Live Demo</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() =>
              setNotice(
                `${projectName} Live Demo URL placeholder — supply deployment URL in src/data/portfolio.ts.`
              )
            }
            className="inline-flex cursor-pointer items-center gap-2 border border-dashed border-[#1677FF]/45 bg-[#1677FF]/10 px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-[#7FB5FF] uppercase transition-colors hover:border-[#43D9FF]"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Live Demo (Placeholder)</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setNotice(placeholders.screenshotsNote)}
          className="inline-flex cursor-pointer items-center gap-2 border border-dashed border-[#C5D0DC]/20 px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-[#8D9AAA] uppercase transition-colors hover:border-[#C5D0DC]/45 hover:text-[#F5F7FA]"
        >
          <ImageIcon className="h-4 w-4" />
          <span>Screenshots (Placeholder)</span>
        </button>
      </div>

      {notice && (
        <p className="font-mono-tech mt-3 border-l-2 border-[#43D9FF] bg-[#05080D]/80 px-3.5 py-2 text-[11px] text-[#C5D0DC]">
          {notice}
        </p>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const drishti = PROJECTS[0];
  const fccps = PROJECTS[1];

  const [selectedNodeId, setSelectedNodeId] = useState<string>(DRISHTI_DEMO_NODES[0].id);
  const activeNode =
    DRISHTI_DEMO_NODES.find((n) => n.id === selectedNodeId) ?? DRISHTI_DEMO_NODES[0];

  const [fccpsRole, setFccpsRole] = useState<'admin' | 'analyst'>('admin');
  const [selectedMonthIdx, setSelectedMonthIdx] = useState<number>(5);

  return (
    <section id="projects" className="relative bg-[#05080D] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="03"
          eyebrow="Featured Systems & Engineering"
          title="Selected Work."
          description="Dedicated architectural showcases highlighting system workflows, data pipelines, and interactive interface engineering."
        />

        {/* ============================================================ */}
        {/* PROJECT 01: DRISHTI                                          */}
        {/* ============================================================ */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.7 }}
          className="mt-16 border border-[#C5D0DC]/14 bg-gradient-to-b from-[#0A1220]/90 to-[#05080D] p-6 sm:p-10"
        >
          {/* Header Row */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#C5D0DC]/12 pb-6">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono-tech text-xs tracking-[0.22em] text-[#43D9FF]">
                  {drishti.index}
                </span>
                <span className="inline-flex items-center gap-1.5 border border-[#43D9FF]/40 bg-[#43D9FF]/10 px-2.5 py-0.5 font-mono-tech text-[10px] tracking-[0.18em] text-[#43D9FF] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#43D9FF]" />
                  Status: {drishti.status}
                </span>
              </div>
              <h3 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl">
                {drishti.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#C5D0DC] sm:text-base">
                {drishti.fullName}
              </p>
            </div>

            <div className="border-l-2 border-[#1677FF] pl-4">
              <span className="font-mono-tech block text-[10px] tracking-[0.2em] text-[#8D9AAA] uppercase">
                Tagline
              </span>
              <span className="font-display text-lg font-medium text-[#F5F7FA]">
                &ldquo;{drishti.tagline}&rdquo;
              </span>
            </div>
          </div>

          {/* Interactive DRISHTI Intelligence Workspace Mockup */}
          <div className="mt-8 border border-[#1677FF]/25 bg-[#05080D]">
            {/* Mockup Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C5D0DC]/12 bg-[#0A1220] px-4 py-2.5">
              <div className="flex items-center gap-2.5">
                <Radar className="h-4 w-4 text-[#43D9FF]" />
                <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#F5F7FA]">
                  DRISHTI // GEOSPATIAL &amp; CREDIBILITY CONSOLE
                </span>
              </div>
              <span className="border border-[#C5D0DC]/20 bg-[#101B2B] px-2.5 py-0.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#43D9FF] uppercase">
                CONCEPTUAL DEMONSTRATION — SYNTHETIC DATA
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Interactive MapLibre-inspired Dark Vector Map */}
              <div className="relative border-b border-[#C5D0DC]/12 bg-[#060C16] p-4 sm:p-5 lg:col-span-7 lg:border-r lg:border-b-0">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8D9AAA] uppercase">
                    MapLibre Dark Vector Projection (Interactive Nodes)
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#43D9FF]">
                    CLICK NODE TO INSPECT
                  </span>
                </div>

                <div className="relative overflow-hidden border border-[#C5D0DC]/10 bg-[#05080D]">
                  <svg
                    viewBox="0 0 460 270"
                    className="h-64 w-full sm:h-72"
                    role="img"
                    aria-label="DRISHTI conceptual geospatial demonstration interface"
                  >
                    <defs>
                      <pattern
                        id="drishtiGrid"
                        width="28"
                        height="28"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 28 0 L 0 0 0 28"
                          fill="none"
                          stroke="#1677FF"
                          strokeOpacity="0.12"
                          strokeWidth="0.7"
                        />
                      </pattern>
                      <radialGradient id="radarSweep" cx="55%" cy="48%" r="45%">
                        <stop offset="0%" stopColor="#1677FF" stopOpacity="0.18" />
                        <stop offset="100%" stopColor="#05080D" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    <rect width="460" height="270" fill="url(#drishtiGrid)" />
                    <rect width="460" height="270" fill="url(#radarSweep)" />

                    {/* Stylized regional coastline contour */}
                    <path
                      d="M150 42 L245 36 L310 68 L355 96 L338 142 L292 162 L262 212 L236 226 L212 184 L182 140 L152 106 Z"
                      fill="#0A1220"
                      fillOpacity="0.85"
                      stroke="#1677FF"
                      strokeOpacity="0.45"
                      strokeWidth="1.1"
                    />

                    {/* Elevation & range rings */}
                    <circle
                      cx="250"
                      cy="135"
                      r="55"
                      fill="none"
                      stroke="#43D9FF"
                      strokeOpacity="0.16"
                      strokeDasharray="3 4"
                    />
                    <circle
                      cx="250"
                      cy="135"
                      r="105"
                      fill="none"
                      stroke="#1677FF"
                      strokeOpacity="0.18"
                    />

                    {/* Inter-node intelligence correlation links */}
                    <line
                      x1="195"
                      y1="165"
                      x2="315"
                      y2="132"
                      stroke="#43D9FF"
                      strokeOpacity="0.35"
                      strokeDasharray="4 3"
                    />
                    <line
                      x1="245"
                      y1="78"
                      x2="315"
                      y2="132"
                      stroke="#1677FF"
                      strokeOpacity="0.45"
                    />
                    <line
                      x1="195"
                      y1="165"
                      x2="255"
                      y2="220"
                      stroke="#1677FF"
                      strokeOpacity="0.4"
                    />

                    {/* Clickable Synthetic Nodes */}
                    {DRISHTI_DEMO_NODES.map((node) => {
                      const isSel = node.id === activeNode.id;
                      const color =
                        node.threat === 'ELEVATED'
                          ? '#43D9FF'
                          : node.threat === 'MODERATE'
                            ? '#1677FF'
                            : '#8D9AAA';
                      return (
                        <g
                          key={node.id}
                          onClick={() => setSelectedNodeId(node.id)}
                          className="cursor-pointer"
                        >
                          {isSel && (
                            <circle
                              cx={node.x}
                              cy={node.y}
                              r="16"
                              fill={color}
                              fillOpacity="0.16"
                              stroke={color}
                              strokeWidth="1"
                            />
                          )}
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r={isSel ? 6 : 4.5}
                            fill={color}
                          />
                          <text
                            x={node.x + 11}
                            y={node.y + 3}
                            fill={isSel ? '#F5F7FA' : '#8D9AAA'}
                            fontSize="9"
                            fontFamily="monospace"
                          >
                            {node.admiralty} · {node.sector.replace(' (Demo)', '')}
                          </text>
                        </g>
                      );
                    })}
                  </svg>

                  {/* Map overlay coordinates */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#C5D0DC]/10 bg-[#0A1220]/90 px-3 py-2 font-mono-tech text-[10px] text-[#8D9AAA]">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3 w-3 text-[#43D9FF]" />
                      {activeNode.coords}
                    </span>
                    <span>VIEWPORT: SYNTHETIC SECTOR PROJECTION</span>
                  </div>
                </div>
              </div>

              {/* Right Panel: Admiralty Rating & Threat Assessment Inspector (Classified & Blurred) */}
              <div className="relative flex flex-col justify-between bg-[#080E18] p-4 sm:p-5 lg:col-span-5">
                <div className="flex items-center justify-between border-b border-[#C5D0DC]/10 pb-3">
                  <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#43D9FF] uppercase">
                    Active Intelligence Brief
                  </span>
                  <span className="inline-flex items-center gap-1.5 border border-[#F59E0B]/50 bg-[#F59E0B]/12 px-2 py-0.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#F59E0B]">
                    <Lock className="h-3 w-3" />
                    CLASSIFIED
                  </span>
                </div>

                {/* Blurred Sensitive Content */}
                <div className="relative mt-3 min-h-[250px] flex-1 overflow-hidden sm:min-h-[280px]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none blur-[6px] opacity-35"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-display text-base font-semibold text-[#F5F7FA]">
                        {activeNode.label}
                      </h4>
                      <span className="border border-[#43D9FF]/50 px-2 py-0.5 font-mono-tech text-[10px] text-[#43D9FF]">
                        THREAT: {activeNode.threat}
                      </span>
                    </div>
                    <p className="mt-1 font-mono-tech text-[11px] text-[#8D9AAA]">
                      {activeNode.sourceType}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#C5D0DC]">
                      {activeNode.summary}
                    </p>

                    <div className="mt-5 border border-[#C5D0DC]/12 bg-[#05080D]/80 p-3.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#8D9AAA] uppercase">
                          Admiralty Rating System
                        </span>
                        <span className="font-mono-tech text-sm font-semibold text-[#43D9FF]">
                          GRADE {activeNode.admiralty}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-[#C5D0DC]">
                        {activeNode.admiraltyMeaning}
                      </p>
                      <div className="mt-3 grid grid-cols-6 gap-1 font-mono-tech text-[10px]">
                        {['A1', 'A2', 'B2', 'C3', 'D4', 'E5'].map((code) => (
                          <div
                            key={code}
                            className="border border-[#C5D0DC]/15 py-1 text-center text-[#8D9AAA]"
                          >
                            {code}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Cinematic Classified Warning Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center p-3">
                    <div className="w-full border border-[#F59E0B]/40 bg-[#05080D]/85 p-5 text-center shadow-[0_0_40px_-10px_rgba(245,158,11,0.3)] backdrop-blur-md">
                      <div className="mx-auto mb-2.5 flex h-9 w-9 items-center justify-center border border-[#F59E0B]/45 bg-[#F59E0B]/10 text-[#F59E0B]">
                        <AlertTriangle className="h-4 w-4" />
                      </div>
                      <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[#F59E0B] uppercase">
                        CLASSIFIED BRIEF
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#F5F7FA] sm:text-sm">
                        This is a defence project, Brief is classified.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Narrative, Capabilities & Stack */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h4 className="font-mono-tech text-[11px] tracking-[0.22em] text-[#43D9FF] uppercase">
                Platform Architecture &amp; Purpose
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-[#8D9AAA] sm:text-base">
                {drishti.description}
              </p>

              <div className="mt-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech block text-[10px] tracking-[0.2em] text-[#8D9AAA] uppercase">
                    Technology Stack
                  </span>
                  <span className="inline-flex items-center gap-1 border border-[#F59E0B]/45 bg-[#F59E0B]/10 px-2 py-0.5 font-mono-tech text-[9px] tracking-[0.16em] text-[#F59E0B] uppercase">
                    <Lock className="h-2.5 w-2.5" />
                    CLASSIFIED
                  </span>
                </div>

                <div className="relative mt-2.5 min-h-[80px] overflow-hidden border border-[#F59E0B]/25 bg-[#05080D]/60 p-3">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none flex select-none flex-wrap gap-2 blur-[6px] opacity-35"
                  >
                    {drishti.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#C5D0DC]/15 bg-[#101B2B]/70 px-3 py-1 font-mono-tech text-xs text-[#C5D0DC]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center px-3">
                    <div className="flex items-center gap-2 border border-[#F59E0B]/40 bg-[#05080D]/88 px-3 py-2 text-center backdrop-blur-md">
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
                      <span className="font-mono-tech text-[9px] tracking-[0.14em] text-[#F5F7FA] uppercase sm:text-[10px] sm:tracking-[0.16em]">
                        CLASSIFIED // DEFENCE STACK RESTRICTED
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech block text-[11px] tracking-[0.22em] text-[#43D9FF] uppercase">
                  Key Capabilities Under Development
                </span>
                <span className="inline-flex items-center gap-1.5 border border-[#F59E0B]/45 bg-[#F59E0B]/10 px-2.5 py-0.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#F59E0B] uppercase">
                  <Lock className="h-3 w-3" />
                  CLASSIFIED
                </span>
              </div>

              <div className="relative mt-3 min-h-[200px] overflow-hidden border border-[#F59E0B]/25 bg-[#05080D]/60 p-3">
                <div
                  aria-hidden="true"
                  className="pointer-events-none grid select-none grid-cols-1 gap-2.5 blur-[6px] opacity-35 sm:grid-cols-2"
                >
                  {drishti.capabilities.map((cap, idx) => (
                    <div
                      key={cap}
                      className="flex items-start gap-3 border border-[#C5D0DC]/10 bg-[#0A1220]/60 px-3.5 py-2.5"
                    >
                      <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#43D9FF]" />
                      <span className="text-xs leading-relaxed text-[#F5F7FA] sm:text-sm">
                        <span className="font-mono-tech mr-1.5 text-[10px] text-[#8D9AAA]">
                          0{idx + 1}
                        </span>
                        {cap}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Cinematic Classified Warning Overlay */}
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <div className="max-w-md border border-[#F59E0B]/45 bg-[#05080D]/88 px-6 py-5 text-center shadow-[0_0_45px_-12px_rgba(245,158,11,0.35)] backdrop-blur-md">
                    <div className="mx-auto mb-2.5 flex items-center justify-center gap-2 font-mono-tech text-[10px] tracking-[0.24em] text-[#F59E0B] uppercase">
                      <AlertTriangle className="h-4 w-4" />
                      <span>CLASSIFIED DEFENCE ARCHITECTURE</span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#F5F7FA] sm:text-sm">
                      DRISHTI is a defence project, Data are classified and intentionally blurred.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <PlaceholderActionBar
            placeholders={drishti.placeholders}
            projectName="DRISHTI"
            classifiedLocked
          />
        </motion.article>

        {/* ============================================================ */}
        {/* PROJECT 02: FCCPS                                            */}
        {/* ============================================================ */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.7 }}
          className="mt-14 border border-[#C5D0DC]/14 bg-gradient-to-b from-[#0A1220]/85 to-[#05080D] p-6 sm:p-10"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#C5D0DC]/12 pb-6">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono-tech text-xs tracking-[0.22em] text-[#43D9FF]">
                  {fccps.index}
                </span>
                <span className="inline-flex items-center gap-1.5 border border-[#1677FF]/45 bg-[#1677FF]/12 px-2.5 py-0.5 font-mono-tech text-[10px] tracking-[0.18em] text-[#7FB5FF] uppercase">
                  Full-Stack ML Platform
                </span>
              </div>
              <h3 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl">
                {fccps.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#C5D0DC] sm:text-base">
                {fccps.fullName}
              </p>
            </div>

            {/* Interactive Role Switcher demonstrating RBAC */}
            <div className="flex flex-col items-start sm:items-end">
              <span className="font-mono-tech mb-1.5 text-[10px] tracking-[0.18em] text-[#8D9AAA] uppercase">
                JWT Role-Based Interface Preview
              </span>
              <div className="inline-flex border border-[#C5D0DC]/15 bg-[#05080D] p-1">
                <button
                  type="button"
                  onClick={() => setFccpsRole('admin')}
                  className={`cursor-pointer px-3 py-1 font-mono-tech text-[11px] uppercase transition-colors ${
                    fccpsRole === 'admin'
                      ? 'bg-[#1677FF] text-[#F5F7FA]'
                      : 'text-[#8D9AAA] hover:text-[#F5F7FA]'
                  }`}
                >
                  Admin View
                </button>
                <button
                  type="button"
                  onClick={() => setFccpsRole('analyst')}
                  className={`cursor-pointer px-3 py-1 font-mono-tech text-[11px] uppercase transition-colors ${
                    fccpsRole === 'analyst'
                      ? 'bg-[#1677FF] text-[#F5F7FA]'
                      : 'text-[#8D9AAA] hover:text-[#F5F7FA]'
                  }`}
                >
                  User View
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Financial Analytics Dashboard Mockup */}
          <div className="mt-8 border border-[#C5D0DC]/14 bg-[#05080D]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C5D0DC]/12 bg-[#0A1220] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-[#43D9FF]" />
                <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#F5F7FA]">
                  FCCPS // CHURN PREDICTION WORKBENCH ({fccpsRole.toUpperCase()} SESSION)
                </span>
              </div>
              <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#8D9AAA]">
                REPRESENTATIVE DEMO METRICS
              </span>
            </div>

            <div className="grid grid-cols-1 gap-0 lg:grid-cols-12">
              {/* Chart Area */}
              <div className="border-b border-[#C5D0DC]/12 p-5 lg:col-span-8 lg:border-r lg:border-b-0">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#43D9FF] uppercase">
                      Cohort Retention vs. Predicted Churn Curve
                    </span>
                    <p className="mt-0.5 text-xs text-[#8D9AAA]">
                      Hover or select a cohort interval to inspect retention probability
                    </p>
                  </div>
                  <div className="flex items-center gap-4 font-mono-tech text-[10px]">
                    <span className="flex items-center gap-1.5 text-[#43D9FF]">
                      <span className="h-2 w-2 bg-[#43D9FF]" /> Retained %
                    </span>
                    <span className="flex items-center gap-1.5 text-[#1677FF]">
                      <span className="h-2 w-2 bg-[#1677FF]" /> Churn Risk %
                    </span>
                  </div>
                </div>

                {/* Interactive SVG Bar + Curve Chart */}
                <div className="grid grid-cols-6 items-end gap-2.5 border border-[#C5D0DC]/10 bg-[#080E18] px-4 pt-8 pb-4 sm:gap-4">
                  {FCCPS_MONTHLY_COHORTS.map((item, idx) => {
                    const isSel = idx === selectedMonthIdx;
                    return (
                      <button
                        key={item.month}
                        type="button"
                        onClick={() => setSelectedMonthIdx(idx)}
                        className="group flex cursor-pointer flex-col items-center gap-2 focus:outline-none"
                      >
                        <div className="flex h-36 w-full items-end justify-center gap-1.5">
                          <div
                            className={`w-3.5 transition-all sm:w-5 ${
                              isSel ? 'bg-[#43D9FF]' : 'bg-[#43D9FF]/60 group-hover:bg-[#43D9FF]'
                            }`}
                            style={{ height: `${item.retained}%` }}
                            title={`Retained: ${item.retained}%`}
                          />
                          <div
                            className={`w-3.5 transition-all sm:w-5 ${
                              isSel ? 'bg-[#1677FF]' : 'bg-[#1677FF]/60 group-hover:bg-[#1677FF]'
                            }`}
                            style={{ height: `${Math.max(12, item.predictedRisk * 2.5)}%` }}
                            title={`Churn Risk: ${item.predictedRisk}%`}
                          />
                        </div>
                        <span
                          className={`font-mono-tech text-[11px] ${
                            isSel ? 'text-[#43D9FF]' : 'text-[#8D9AAA]'
                          }`}
                        >
                          {item.month}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Metrics & Auth Pipeline */}
              <div className="flex flex-col justify-between bg-[#080E18] p-5 lg:col-span-4">
                <div className="space-y-4">
                  <div className="border border-[#C5D0DC]/12 bg-[#05080D]/80 p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[10px] text-[#8D9AAA]">
                        SELECTED COHORT ({FCCPS_MONTHLY_COHORTS[selectedMonthIdx].month})
                      </span>
                      <TrendingDown className="h-4 w-4 text-[#43D9FF]" />
                    </div>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="font-display text-2xl font-semibold text-[#F5F7FA]">
                        {FCCPS_MONTHLY_COHORTS[selectedMonthIdx].retained}%
                      </span>
                      <span className="font-mono-tech text-xs text-[#7FB5FF]">
                        {FCCPS_MONTHLY_COHORTS[selectedMonthIdx].predictedRisk}% Churn Risk
                      </span>
                    </div>
                  </div>

                  <div className="border border-[#C5D0DC]/12 bg-[#05080D]/80 p-3.5">
                    <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.16em] text-[#43D9FF] uppercase">
                      {fccpsRole === 'admin' ? (
                        <Lock className="h-3.5 w-3.5" />
                      ) : (
                        <UserCheck className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {fccpsRole === 'admin'
                          ? 'Admin Privileges Active'
                          : 'Standard User Scope'}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#8D9AAA]">
                      {fccpsRole === 'admin'
                        ? 'Full portfolio churn segmentation, model inference threshold monitoring, and user role administration via JWT-protected REST APIs.'
                        : 'Single-customer churn prediction lookup, account retention scorecards, and visual trend summaries.'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 border border-[#C5D0DC]/10 bg-[#05080D]/60 px-3 py-2.5 font-mono-tech text-[11px] text-[#C5D0DC]">
                    <Database className="h-3.5 w-3.5 text-[#1677FF]" />
                    <span>React → Express REST → Python ML → MongoDB</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Description, Features, Stack */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h4 className="font-mono-tech text-[11px] tracking-[0.22em] text-[#43D9FF] uppercase">
                System Overview
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-[#8D9AAA] sm:text-base">
                {fccps.description}
              </p>
              <div className="mt-6">
                <span className="font-mono-tech block text-[10px] tracking-[0.2em] text-[#8D9AAA] uppercase">
                  Technology Stack
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {fccps.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#C5D0DC]/15 bg-[#101B2B]/70 px-3 py-1 font-mono-tech text-xs text-[#C5D0DC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="font-mono-tech block text-[11px] tracking-[0.22em] text-[#43D9FF] uppercase">
                Implemented Platform Features
              </span>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {fccps.capabilities.map((feat, idx) => (
                  <div
                    key={feat}
                    className="flex items-start gap-3 border border-[#C5D0DC]/10 bg-[#0A1220]/60 px-3.5 py-2.5"
                  >
                    <Layers className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1677FF]" />
                    <span className="text-xs leading-relaxed text-[#F5F7FA] sm:text-sm">
                      <span className="font-mono-tech mr-1.5 text-[10px] text-[#8D9AAA]">
                        0{idx + 1}
                      </span>
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <PlaceholderActionBar placeholders={fccps.placeholders} projectName="FCCPS" />
        </motion.article>
      </div>
    </section>
  );
}
