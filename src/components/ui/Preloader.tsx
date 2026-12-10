import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface PreloaderProps {
  reducedMotion: boolean;
  onComplete?: () => void;
}

export function Preloader({ reducedMotion, onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      const quick = window.setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 280);
      return () => window.clearTimeout(quick);
    }

    const start = performance.now();
    const duration = 1150;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05080D] px-6"
          aria-label="Loading digital experience"
        >
          <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />
          <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#1677FF]/12 blur-3xl" />

          <div className="relative flex w-full max-w-sm flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-3 flex items-center gap-2.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#43D9FF] shadow-[0_0_8px_#43D9FF]" />
              <span className="font-mono-tech text-[11px] tracking-[0.28em] text-[#8D9AAA]">
                SYSTEM BOOT // 01
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, letterSpacing: '0.32em' }}
              animate={{ opacity: 1, letterSpacing: '0.24em' }}
              transition={{ duration: 0.55 }}
              className="font-display text-2xl font-semibold tracking-[0.24em] text-[#F5F7FA] sm:text-3xl"
            >
              PIYUSH BARIK
            </motion.h1>

            <p className="font-mono-tech mt-2.5 text-[11px] tracking-[0.24em] text-[#43D9FF]/90">
              INITIALIZING DIGITAL EXPERIENCE...
            </p>

            <div className="mt-7 h-[2px] w-full overflow-hidden bg-[#101B2B]">
              <div
                className="h-full bg-gradient-to-r from-[#1677FF] to-[#43D9FF] transition-[width] duration-75"
                style={{ width: `${reducedMotion ? 100 : progress}%` }}
              />
            </div>

            <div className="font-mono-tech mt-2.5 flex w-full justify-between text-[10px] tracking-[0.18em] text-[#8D9AAA]">
              <span>CALIBRATING SPATIAL TELEMETRY</span>
              <span>{reducedMotion ? 100 : progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
