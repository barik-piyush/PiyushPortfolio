import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      <div
        className={`mb-4 flex items-center gap-3 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="font-mono-tech text-xs tracking-[0.22em] text-[#43D9FF]">
          {index}
        </span>
        <span className="h-[1px] w-8 bg-[#C5D0DC]/25" />
        <span className="font-mono-tech text-[11px] tracking-[0.24em] text-[#8D9AAA] uppercase">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl leading-[1.12] font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#8D9AAA] sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
