import { motion } from 'framer-motion';
import { ArrowDownRight, Download, ShieldCheck, Globe2 } from 'lucide-react';
import { lazy, Suspense } from 'react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';
import type { MediaCapabilities } from '../../hooks/useCapabilities';

const HeroBackdrop3D = lazy(() =>
  import('../three/HeroBackdrop3D').then((m) => ({ default: m.HeroBackdrop3D }))
);

interface HeroSectionProps {
  capabilities: MediaCapabilities;
}

export function HeroSection({ capabilities }: HeroSectionProps) {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#05080D] pt-24 pb-16"
    >
      {/* Unified Full-Bleed 3D Scene (Intelligence Globe + Cyber-Terrain + Particles) */}
      <Suspense fallback={<div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-70" />}>
        <HeroBackdrop3D
          reducedMotion={capabilities.reducedMotion}
          isMobile={capabilities.isMobile}
          webglSupported={capabilities.webglSupported}
        />
      </Suspense>

      {/* Soft editorial contrast scrims — no hard edges, blends 3D scene seamlessly */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#05080D]/82 via-[#05080D]/44 to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#05080D]/40 via-transparent to-[#05080D]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl lg:max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-3 border border-[#C5D0DC]/14 bg-[#0A1220]/75 px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#43D9FF] shadow-[0_0_8px_#43D9FF]" />
            <span className="font-mono-tech text-[11px] tracking-[0.24em] text-[#C5D0DC] uppercase">
              {PORTFOLIO_CONFIG.identity.upperName}
            </span>
            <span className="h-3 w-[1px] bg-[#C5D0DC]/20" />
            <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#8D9AAA]">
              MCA &apos;28 · BHUBANESWAR
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[2rem] leading-[1.08] font-semibold tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-6xl xl:text-[64px]"
          >
            <span className="block">{PORTFOLIO_CONFIG.identity.heroHeadline[0]}</span>
            <span className="block text-[#C5D0DC]">
              {PORTFOLIO_CONFIG.identity.heroHeadline[1]}
            </span>
            <span className="block bg-gradient-to-r from-[#F5F7FA] via-[#43D9FF] to-[#1677FF] bg-clip-text text-transparent">
              {PORTFOLIO_CONFIG.identity.heroHeadline[2]}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35 }}
            className="font-mono-tech mt-6 text-xs tracking-[0.16em] text-[#43D9FF] uppercase sm:text-[13px]"
          >
            {PORTFOLIO_CONFIG.identity.heroSubtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="mt-4 max-w-2xl text-base leading-relaxed text-[#C5D0DC]/85 sm:text-lg"
          >
            {PORTFOLIO_CONFIG.identity.heroSupporting}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.55 }}
            className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <button
              type="button"
              onClick={scrollToProjects}
              className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 bg-[#1677FF] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#F5F7FA] uppercase transition-all hover:bg-[#2382FF] hover:shadow-[0_0_30px_-4px_rgba(22,119,255,0.7)] sm:w-auto"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <a
              href={PORTFOLIO_CONFIG.identity.resumePath}
              download={PORTFOLIO_CONFIG.identity.resumeFileName}
              className="inline-flex w-full items-center justify-center gap-2.5 border border-[#C5D0DC]/25 bg-[#0A1220]/70 px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#F5F7FA] uppercase backdrop-blur-md transition-all hover:border-[#43D9FF]/60 hover:bg-[#101B2B] sm:w-auto"
            >
              <Download className="h-4 w-4 text-[#43D9FF]" />
              <span>DOWNLOAD RESUME</span>
            </a>
          </motion.div>

          {/* Bottom Telemetry Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-12 grid max-w-xl grid-cols-2 gap-4 border-t border-[#C5D0DC]/12 pt-6 sm:grid-cols-3"
          >
            <div>
              <div className="font-mono-tech flex items-center gap-1.5 text-[10px] tracking-[0.2em] text-[#8D9AAA] uppercase">
                <ShieldCheck className="h-3.5 w-3.5 text-[#43D9FF]" />
                <span>FLAGSHIP SYSTEM</span>
              </div>
              <p className="mt-1 text-sm font-medium text-[#F5F7FA]">DRISHTI (Ongoing)</p>
            </div>
            <div>
              <div className="font-mono-tech flex items-center gap-1.5 text-[10px] tracking-[0.2em] text-[#8D9AAA] uppercase">
                <Globe2 className="h-3.5 w-3.5 text-[#1677FF]" />
                <span>FOCUS AXIS</span>
              </div>
              <p className="mt-1 text-sm font-medium text-[#F5F7FA]">Security · AI · Systems</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8D9AAA] uppercase">
                BASE COORDINATES
              </div>
              <p className="mt-1 text-sm font-medium text-[#F5F7FA]">20.29° N, 85.82° E</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="font-mono-tech text-[10px] tracking-[0.28em] text-[#8D9AAA] uppercase">
          SCROLL TO EXPLORE
        </span>
        <div className="h-7 w-[1px] bg-gradient-to-b from-[#43D9FF] to-transparent" />
      </div>
    </section>
  );
}
