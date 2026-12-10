import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative border-t border-[#C5D0DC]/8 bg-[#0A1220]/35 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="06"
          eyebrow="Academic Progression"
          title="Education Timeline."
        />

        <div className="relative mt-14">
          {/* Vertical center line on desktop, left line on mobile */}
          <div className="absolute top-0 bottom-0 left-3 w-[1px] bg-gradient-to-b from-[#43D9FF] via-[#1677FF]/50 to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-8">
            {EDUCATION_TIMELINE.map((edu, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={edu.degree + edu.period}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className={`relative flex flex-col pl-10 md:flex-row md:items-center md:pl-0 ${
                    isEven ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Node marker */}
                  <div className="absolute top-6 left-[5px] flex h-4 w-4 items-center justify-center rounded-full border border-[#43D9FF] bg-[#05080D] md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        idx === 0 ? 'bg-[#43D9FF]' : 'bg-[#1677FF]'
                      }`}
                    />
                  </div>

                  <div
                    className={`w-full md:w-[46%] ${
                      isEven ? 'md:pr-8' : 'md:pl-8'
                    }`}
                  >
                    <div className="surface-panel p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-tech text-xs font-semibold tracking-[0.18em] text-[#43D9FF]">
                          {edu.period}
                        </span>
                        <span className="border border-[#C5D0DC]/15 bg-[#05080D] px-2.5 py-0.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#C5D0DC] uppercase">
                          {edu.status}
                        </span>
                      </div>

                      <h3 className="font-display mt-3 flex items-start gap-2.5 text-lg font-semibold text-[#F5F7FA] sm:text-xl">
                        <GraduationCap className="mt-1 h-4 w-4 shrink-0 text-[#1677FF]" />
                        <span>{edu.degree}</span>
                      </h3>

                      <p className="mt-1.5 text-sm text-[#C5D0DC]">{edu.institution}</p>

                      <div className="mt-4 flex items-center justify-between border-t border-[#C5D0DC]/10 pt-3 font-mono-tech text-xs">
                        <span className="text-[#8D9AAA]">{edu.location}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
