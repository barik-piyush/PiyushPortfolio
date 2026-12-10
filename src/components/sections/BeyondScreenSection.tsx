import { motion } from 'framer-motion';
import { BEYOND_THE_SCREEN_ITEMS } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

export function BeyondScreenSection() {
  return (
    <section className="relative border-t border-[#C5D0DC]/8 bg-[#05080D] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="09"
          eyebrow="Personal Interests"
          title="Beyond the Screen."
        />

        <div className="mt-12 grid grid-cols-1 gap-px border border-[#C5D0DC]/12 bg-[#C5D0DC]/10 sm:grid-cols-2 lg:grid-cols-3">
          {BEYOND_THE_SCREEN_ITEMS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group relative flex flex-col justify-between bg-[#05080D] p-6 transition-colors hover:bg-[#0A1220]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#43D9FF]">
                  0{idx + 1} // {item.tag}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#1677FF] transition-colors group-hover:bg-[#43D9FF]" />
              </div>

              <div className="mt-6">
                <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#8D9AAA]">
                  {item.note}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
