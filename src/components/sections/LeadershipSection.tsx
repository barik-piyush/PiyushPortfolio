import { motion } from 'framer-motion';
import { Award, Compass, Presentation } from 'lucide-react';
import { LEADERSHIP_ITEMS, SEMINARS_AND_WORKSHOPS } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

export function LeadershipSection() {
  const leadershipRoles = LEADERSHIP_ITEMS.filter((i) => i.category === 'Leadership');
  const certifications = LEADERSHIP_ITEMS.filter((i) => i.category === 'Certification');

  return (
    <section id="leadership" className="relative bg-[#05080D] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="07"
          eyebrow="Character, Discipline & Service"
          title="Leadership Beyond Technology."
          description="Leadership roles, national cadet initiatives, and technical seminars that shaped teamwork, composure, and continuous inquiry."
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Leadership Appointments & National Camp Certifications */}
          <div className="space-y-8 lg:col-span-7">
            <div>
              <div className="mb-4 flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.22em] text-[#43D9FF] uppercase">
                <Compass className="h-4 w-4" />
                <span>Leadership Appointments</span>
              </div>

              <div className="divide-y divide-[#C5D0DC]/10 border-y border-[#C5D0DC]/12">
                {leadershipRoles.map((item, idx) => (
                  <motion.div
                    key={item.role}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#F5F7FA] sm:text-xl">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#8D9AAA]">{item.organization}</p>
                    </div>
                    <span className="font-mono-tech self-start border border-[#C5D0DC]/15 bg-[#0A1220] px-3 py-1 text-xs text-[#C5D0DC] sm:self-center">
                      {item.period}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-4 flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.22em] text-[#43D9FF] uppercase">
                <Award className="h-4 w-4" />
                <span>National Training &amp; Distinctions</span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {certifications.map((cert) => (
                  <div
                    key={cert.role}
                    className="border border-[#C5D0DC]/12 bg-[#0A1220]/70 p-5"
                  >
                    <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#1677FF] uppercase">
                      {cert.period}
                    </span>
                    <h4 className="font-display mt-2 text-lg font-semibold text-[#F5F7FA]">
                      {cert.role}
                    </h4>
                    <p className="mt-1 text-xs text-[#C5D0DC]">{cert.organization}</p>
                    {cert.detail && (
                      <p className="mt-2.5 border-t border-[#C5D0DC]/10 pt-2.5 text-xs leading-relaxed text-[#8D9AAA]">
                        {cert.detail}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Seminars & Workshops */}
          <div className="surface-panel p-6 sm:p-8 lg:col-span-5">
            <div className="mb-6 flex items-center justify-between border-b border-[#C5D0DC]/12 pb-4">
              <div className="flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.2em] text-[#43D9FF] uppercase">
                <Presentation className="h-4 w-4" />
                <span>Seminars &amp; Workshops</span>
              </div>
              <span className="font-mono-tech text-[10px] text-[#8D9AAA]">03 ATTENDED</span>
            </div>

            <div className="space-y-6">
              {SEMINARS_AND_WORKSHOPS.map((sem, idx) => (
                <div key={sem.title} className="group border-l border-[#1677FF]/45 pl-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#43D9FF]">
                      0{idx + 1} // {sem.format.toUpperCase()}
                    </span>
                  </div>
                  <h4 className="font-display mt-1.5 text-base leading-snug font-medium text-[#F5F7FA]">
                    {sem.title}
                  </h4>
                  <p className="mt-1 text-xs text-[#8D9AAA]">{sem.conductor}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
