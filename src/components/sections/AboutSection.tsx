import { motion } from 'framer-motion';
import portraitImg from '../../assets/piyush-profile.png';
import { ABOUT_CONTENT, PORTFOLIO_CONFIG } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#05080D] py-24 sm:py-32">
      {/* Subtle architectural world network vector backdrop */}
      <svg
        className="pointer-events-none absolute top-10 right-0 h-[520px] w-[680px] opacity-[0.07]"
        viewBox="0 0 680 520"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="340" cy="260" r="220" stroke="#43D9FF" strokeDasharray="3 5" />
        <circle cx="340" cy="260" r="150" stroke="#1677FF" />
        <path d="M60 280 Q240 120 420 220 T640 170" stroke="#43D9FF" strokeWidth="1.2" />
        <path d="M110 370 Q280 230 480 310 T620 280" stroke="#1677FF" strokeWidth="1" />
        <circle cx="420" cy="220" r="4" fill="#43D9FF" />
        <circle cx="240" cy="180" r="3" fill="#1677FF" />
        <circle cx="480" cy="310" r="3.5" fill="#43D9FF" />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="01"
          eyebrow="Profile & Perspective"
          title={ABOUT_CONTENT.title}
        />

        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Portrait & Telemetry Frame */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="relative border border-[#C5D0DC]/12 bg-[#0A1220] p-4 sm:p-5">
              {/* Technical corner reticles */}
              <span className="absolute -top-[1px] -left-[1px] h-4 w-4 border-t-2 border-l-2 border-[#43D9FF]" />
              <span className="absolute -top-[1px] -right-[1px] h-4 w-4 border-t-2 border-r-2 border-[#43D9FF]" />
              <span className="absolute -bottom-[1px] -left-[1px] h-4 w-4 border-b-2 border-l-2 border-[#43D9FF]" />
              <span className="absolute -bottom-[1px] -right-[1px] h-4 w-4 border-r-2 border-b-2 border-[#43D9FF]" />

              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#43D9FF]">
                  IDENTITY // {PORTFOLIO_CONFIG.identity.upperName}
                </span>
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#8D9AAA]">
                  IND-OD-BBSR
                </span>
              </div>

              <div className="relative aspect-[4/4.6] overflow-hidden bg-[#0E1726]">
                <img
                  src={portraitImg}
                  alt="Portrait of Piyush Barik"
                  loading="lazy"
                  className="h-full w-full object-cover object-[center_22%] contrast-105 saturate-95"
                />
                {/* Dark studio atmospheric vignette & slate blend */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 38%, transparent 40%, rgba(5,8,13,0.72) 100%), linear-gradient(180deg, rgba(16,27,43,0.12) 0%, rgba(5,8,13,0.85) 100%)',
                  }}
                />
                {/* Subtle animated horizontal scan line */}
                <div className="pointer-events-none absolute right-0 bottom-0 left-0 border-t border-[#43D9FF]/25 bg-[#05080D]/75 px-4 py-3 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display text-sm font-semibold text-[#F5F7FA]">
                        {PORTFOLIO_CONFIG.identity.name}
                      </p>
                      <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[#8D9AAA]">
                        MCA Candidate · Software &amp; Security Systems
                      </p>
                    </div>
                    <span className="h-2 w-2 rounded-full bg-[#43D9FF] shadow-[0_0_8px_#43D9FF]" />
                  </div>
                </div>
              </div>

              {/* Positioning tags */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {PORTFOLIO_CONFIG.identity.positioningTags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#C5D0DC]/12 bg-[#101B2B]/70 px-2.5 py-1 text-[11px] text-[#C5D0DC]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Editorial Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="space-y-6 border-l border-[#C5D0DC]/15 pl-5 sm:pl-8">
              <p className="font-display text-xl leading-relaxed font-medium text-[#F5F7FA] sm:text-2xl">
                {ABOUT_CONTENT.paragraphs[0]}
              </p>

              {ABOUT_CONTENT.paragraphs.slice(1).map((para, i) => (
                <p
                  key={i}
                  className="text-base leading-[1.8] text-[#8D9AAA] sm:text-[17px]"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Structured Editorial Specs */}
            <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-[#C5D0DC]/12 pt-8 sm:grid-cols-2">
              {ABOUT_CONTENT.highlights.map((item) => (
                <div key={item.label} className="group">
                  <div className="font-mono-tech text-[10px] tracking-[0.22em] text-[#43D9FF] uppercase">
                    {item.label}
                  </div>
                  <div className="mt-1.5 text-sm font-medium text-[#F5F7FA] sm:text-base">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
