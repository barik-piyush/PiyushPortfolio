import { motion } from 'framer-motion';
import { Globe2 } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';
import { GEOPOLITICS_TOPICS } from '../../data/portfolio';
import type { MediaCapabilities } from '../../hooks/useCapabilities';
import { SectionHeader } from '../ui/SectionHeader';

const GlobeScene = lazy(() =>
  import('../three/GlobeScene').then((m) => ({ default: m.GlobeScene }))
);

interface GeopoliticsSectionProps {
  capabilities: MediaCapabilities;
}

const STRATEGIC_PILLARS = [
  "India's strategic interests",
  'Global geopolitics',
  'International relations',
  'Defence innovation across nations',
  'Emerging military technologies',
  'Global security architecture',
  'Technology and national security',
];

export function GeopoliticsSection({ capabilities }: GeopoliticsSectionProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(GEOPOLITICS_TOPICS[0].id);
  const activeTopic =
    GEOPOLITICS_TOPICS.find((t) => t.id === selectedTopicId) ?? GEOPOLITICS_TOPICS[0];

  return (
    <section
      id="insights"
      className="relative overflow-hidden border-t border-[#C5D0DC]/8 bg-[#0A1220]/50 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-45" />
      <div className="pointer-events-none absolute top-1/2 left-0 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#1677FF]/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="08"
          eyebrow="Geopolitics & Strategic Interests"
          title="Technology Meets the Global Landscape."
          description="My curiosity extends beyond technology into the geopolitical forces, international relationships, and strategic developments shaping the modern world."
        />

        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Interactive 3D Strategic Globe */}
          <div className="relative flex h-[290px] items-center justify-center border border-[#C5D0DC]/12 bg-[#05080D]/80 sm:h-[400px] lg:col-span-6 lg:h-[480px]">
            <div className="pointer-events-none absolute top-3.5 left-3.5 z-10 flex max-w-[82%] items-center gap-2 sm:top-4 sm:left-4">
              <Globe2 className="h-3.5 w-3.5 shrink-0 text-[#43D9FF]" />
              <span className="truncate font-mono-tech text-[10px] tracking-[0.18em] text-[#43D9FF] uppercase sm:tracking-[0.2em]">
                {activeTopic.regionLabel}
              </span>
            </div>
            <div className="pointer-events-none absolute right-4 bottom-4 z-10 font-mono-tech text-[10px] tracking-[0.18em] text-[#8D9AAA]">
              {activeTopic.coordinates}
            </div>

            <Suspense
              fallback={
                <div className="font-mono-tech text-xs text-[#8D9AAA]">
                  LOADING STRATEGIC GLOBE...
                </div>
              }
            >
              <GlobeScene
                variant="geopolitics"
                focusRegionId={selectedTopicId}
                reducedMotion={capabilities.reducedMotion}
                isMobile={capabilities.isMobile}
                webglSupported={capabilities.webglSupported}
              />
            </Suspense>
          </div>

          {/* Editorial Topic Explorer */}
          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-3">
              {GEOPOLITICS_TOPICS.map((topic) => {
                const isSel = topic.id === selectedTopicId;
                return (
                  <motion.button
                    key={topic.id}
                    type="button"
                    onClick={() => setSelectedTopicId(topic.id)}
                    whileHover={capabilities.reducedMotion ? undefined : { x: 3 }}
                    className={`w-full cursor-pointer border p-5 text-left transition-all ${
                      isSel
                        ? 'border-[#43D9FF]/60 bg-[#101B2B]/90'
                        : 'border-[#C5D0DC]/10 bg-[#05080D]/70 hover:border-[#C5D0DC]/25'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#43D9FF] uppercase">
                        {topic.regionLabel}
                      </span>
                      <span className="font-mono-tech text-[10px] text-[#8D9AAA]">
                        {topic.coordinates}
                      </span>
                    </div>
                    <h3 className="font-display mt-1.5 text-lg font-semibold text-[#F5F7FA]">
                      {topic.title}
                    </h3>
                    {isSel && (
                      <p className="mt-2 text-sm leading-relaxed text-[#8D9AAA]">
                        {topic.summary}
                      </p>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Curated Areas of Strategic Study */}
            <div className="border-t border-[#C5D0DC]/12 pt-5">
              <span className="font-mono-tech mb-3 block text-[10px] tracking-[0.22em] text-[#8D9AAA] uppercase">
                Themes Followed &amp; Studied
              </span>
              <div className="flex flex-wrap gap-2">
                {STRATEGIC_PILLARS.map((pillar) => (
                  <span
                    key={pillar}
                    className="border border-[#C5D0DC]/12 bg-[#05080D]/80 px-3 py-1.5 text-xs text-[#C5D0DC]"
                  >
                    {pillar}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
