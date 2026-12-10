import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Radar, Cpu, Globe, Code2, ChevronRight } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';
import { INTEREST_DOMAINS, type InterestDomain } from '../../data/portfolio';
import type { MediaCapabilities } from '../../hooks/useCapabilities';
import { SectionHeader } from '../ui/SectionHeader';

const DomainArtifactScene = lazy(() =>
  import('../three/DomainArtifactScene').then((m) => ({ default: m.DomainArtifactScene }))
);

interface InterestsSectionProps {
  capabilities: MediaCapabilities;
}

const DOMAIN_ICONS: Record<InterestDomain['id'], typeof Shield> = {
  cybersecurity: Shield,
  defence: Radar,
  ai: Cpu,
  geopolitics: Globe,
  software: Code2,
};

export function InterestsSection({ capabilities }: InterestsSectionProps) {
  const [selectedId, setSelectedId] = useState<InterestDomain['id']>('cybersecurity');
  const activeDomain =
    INTEREST_DOMAINS.find((d) => d.id === selectedId) ?? INTEREST_DOMAINS[0];

  return (
    <section
      id="interests"
      className="relative overflow-hidden border-t border-[#C5D0DC]/8 bg-[#0A1220]/45 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-40" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="02"
          eyebrow="Domains of Exploration"
          title="Three Intersecting Disciplines."
          description="Select a domain to inspect the technical and strategic themes that shape my learning, systems thinking, and engineering direction."
        />

        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive Domain Selector List */}
          <div className="flex flex-col gap-2.5 lg:col-span-5">
            {INTEREST_DOMAINS.map((domain) => {
              const Icon = DOMAIN_ICONS[domain.id];
              const isSelected = domain.id === selectedId;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setSelectedId(domain.id)}
                  className={`group relative flex cursor-pointer items-center justify-between border px-5 py-4 text-left transition-all ${
                    isSelected
                      ? 'border-[#43D9FF]/60 bg-[#101B2B]/90 shadow-[0_0_26px_-12px_rgba(67,217,255,0.45)]'
                      : 'border-[#C5D0DC]/10 bg-[#05080D]/60 hover:border-[#C5D0DC]/25 hover:bg-[#101B2B]/40'
                  }`}
                >
                  {isSelected && (
                    <span className="absolute top-0 bottom-0 left-0 w-[3px] bg-gradient-to-b from-[#43D9FF] to-[#1677FF]" />
                  )}
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-10 w-10 items-center justify-center border transition-colors ${
                        isSelected
                          ? 'border-[#43D9FF]/50 bg-[#1677FF]/15 text-[#43D9FF]'
                          : 'border-[#C5D0DC]/12 bg-[#0A1220] text-[#8D9AAA] group-hover:text-[#F5F7FA]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="font-mono-tech block text-[10px] tracking-[0.2em] text-[#8D9AAA]">
                        {domain.code}
                      </span>
                      <span className="font-display text-base font-semibold text-[#F5F7FA] sm:text-lg">
                        {domain.title}
                      </span>
                    </div>
                  </div>

                  <ChevronRight
                    className={`h-4 w-4 transition-transform ${
                      isSelected
                        ? 'translate-x-0.5 text-[#43D9FF]'
                        : 'text-[#8D9AAA]/50 group-hover:translate-x-0.5'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Interactive 3D Artifact & Domain Briefing Panel */}
          <div className="surface-panel relative flex flex-col justify-between overflow-hidden p-6 sm:p-8 lg:col-span-7">
            <div className="pointer-events-none absolute inset-0 bg-tech-grid-fine opacity-45" />

            <div className="relative z-10 grid grid-cols-1 items-center gap-6 md:grid-cols-12">
              {/* 3D Interactive Visual Metaphor */}
              <div className="relative h-56 w-full md:col-span-5 md:h-72">
                <div className="pointer-events-none absolute top-0 left-0 font-mono-tech text-[10px] tracking-[0.2em] text-[#43D9FF]/80">
                  3D MODEL // {activeDomain.code}
                </div>
                <Suspense
                  fallback={
                    <div className="flex h-full items-center justify-center font-mono-tech text-xs text-[#8D9AAA]">
                      INITIALIZING MESH...
                    </div>
                  }
                >
                  <DomainArtifactScene
                    domainId={activeDomain.id}
                    reducedMotion={capabilities.reducedMotion}
                    isMobile={capabilities.isMobile}
                    webglSupported={capabilities.webglSupported}
                  />
                </Suspense>
              </div>

              {/* Domain Topics & Narrative */}
              <div className="md:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDomain.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#43D9FF] uppercase">
                      {activeDomain.subtitle}
                    </span>
                    <h3 className="font-display mt-2 text-2xl font-semibold text-[#F5F7FA] sm:text-3xl">
                      {activeDomain.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#8D9AAA] sm:text-base">
                      {activeDomain.summary}
                    </p>

                    <div className="mt-6 border-t border-[#C5D0DC]/12 pt-5">
                      <span className="font-mono-tech mb-3 block text-[10px] tracking-[0.22em] text-[#8D9AAA] uppercase">
                        Key Focus Areas
                      </span>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {activeDomain.topics.map((topic) => (
                          <div
                            key={topic}
                            className="flex items-center gap-2.5 border border-[#C5D0DC]/10 bg-[#05080D]/60 px-3 py-2 text-xs text-[#C5D0DC]"
                          >
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#43D9FF]" />
                            <span>{topic}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
