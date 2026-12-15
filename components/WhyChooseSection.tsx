'use client';

import { motion } from 'framer-motion';
import { BadgeCheck, Network, Gauge, Lightbulb, Sprout, type LucideIcon } from 'lucide-react';
import { useLanguage, tx } from '@/lib/i18n/context';
import MotionReveal from './MotionReveal';
import LanguageTransition from './LanguageTransition';

const VALUE_ICONS: LucideIcon[] = [BadgeCheck, Network, Gauge, Lightbulb, Sprout];

export default function WhyChooseSection() {
  const { lang, t } = useLanguage();
  const values = t.whyChoose.features.map((feature, index) => ({
    ...feature,
    icon: VALUE_ICONS[index],
    title: tx(feature.title, lang),
    description: tx(feature.description, lang),
  }));
  const w = t.whyChoose;

  return (
    <section id="gia-tri-cot-loi" className="bg-[#FDF8F3] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="mb-12 text-center md:mb-14">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-[#E67E22]">
              <LanguageTransition>{tx(w.eyebrow, lang)}</LanguageTransition>
            </p>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-[#232E18] sm:text-4xl lg:text-5xl">
              <LanguageTransition>{tx(w.title, lang)}</LanguageTransition>
            </h2>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#5C554B] md:text-lg">
              <LanguageTransition className="block">{tx(w.subtitle, lang)}</LanguageTransition>
            </p>
          </div>
        </MotionReveal>

        <MotionReveal stagger>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-5">
            {values.map((value, index) => (
              <ValueCard
                key={value.number}
                value={value}
                className={index < 2 ? 'md:col-span-3' : 'md:col-span-2'}
              />
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

function ValueCard({
  value,
  className = '',
}: {
  value: {
    number: string;
    title: string;
    description: string;
    icon: LucideIcon | undefined;
  };
  className?: string;
}) {
  const Icon = value.icon;

  if (!Icon) {
    throw new Error(`Missing core value icon for item ${value.number}`);
  }

  return (
    <motion.article
      className={`group relative min-h-[208px] overflow-hidden rounded-2xl border border-stone-200/70 bg-[#FFFDFB] p-6 transition-colors duration-300 hover:border-[#E67E22]/40 sm:p-8 ${className}`}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
      }}
    >
      <span
        aria-hidden="true"
        className="absolute right-6 top-5 text-5xl font-black leading-none tracking-tight text-[#3F4E2C]/10 transition-colors duration-300 group-hover:text-[#E67E22]/20 sm:right-8 sm:top-6 sm:text-6xl"
      >
        {value.number}
      </span>
      <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#E67E22]/20 bg-[#E67E22]/10 text-[#E67E22]">
        <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
      </div>
      <h3 className="mt-7 text-lg font-bold leading-snug tracking-wide text-[#232E18] sm:text-xl">
        <LanguageTransition>{value.title}</LanguageTransition>
      </h3>
      <p className="mt-2 max-w-[42ch] text-sm leading-6 text-[#5C554B] sm:text-base sm:leading-7">
        <LanguageTransition className="block">{value.description}</LanguageTransition>
      </p>
    </motion.article>
  );
}
