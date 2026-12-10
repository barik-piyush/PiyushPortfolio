import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

export function ExperienceSection() {
  return (
    <section id="experience" className="relative bg-[#05080D] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="05"
          eyebrow="Practical Exposure"
          title="Professional Experience."
          description="Hands-on frontend engineering and high-priority operational resolution across product and service environments."
        />

        <div className="relative mt-14 border-l border-[#C5D0DC]/15 pl-6 sm:pl-10">
          <div className="space-y-10">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.organization + exp.role}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline Node */}
                <span className="absolute top-1.5 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#43D9FF] bg-[#05080D] sm:-left-[47px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#43D9FF]" />
                </span>

                <div className="surface-panel p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#C5D0DC]/10 pb-5">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <Briefcase className="h-3.5 w-3.5 text-[#43D9FF]" />
                        <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#43D9FF] uppercase">
                          {exp.index} · {exp.type}
                        </span>
                      </div>
                      <h3 className="font-display mt-2 text-2xl font-semibold text-[#F5F7FA]">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 text-base font-medium text-[#C5D0DC]">
                        {exp.organization}
                      </p>
                    </div>

                    <span className="border border-[#C5D0DC]/15 bg-[#05080D] px-3 py-1.5 font-mono-tech text-xs text-[#C5D0DC]">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#8D9AAA]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1677FF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
