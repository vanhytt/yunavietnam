'use client';

import { motion } from 'framer-motion';
import { Ship, ShoppingCart, Globe2, Landmark, ArrowRight, type LucideIcon } from 'lucide-react';
import { useLanguage, tx } from '@/lib/i18n/context';
import MotionReveal from './MotionReveal';
import LanguageTransition from './LanguageTransition';

const SECTOR_ICONS: LucideIcon[] = [Ship, ShoppingCart, Globe2, Landmark];

export default function IndustriesSection() {
  const { lang, t } = useLanguage();
  const ind = t.industries;

  return (
    <section
      id="industries"
      className="scroll-mt-20 border-y border-[#EADCCF]/70 bg-[#F9EFE6] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="mb-12 text-center md:mb-14">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-[#E67E22]">
              <LanguageTransition>{tx(ind.eyebrow, lang)}</LanguageTransition>
            </p>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-[#232E18] sm:text-4xl lg:text-5xl">
              <LanguageTransition>{tx(ind.title, lang)}</LanguageTransition>
            </h2>
            <p className="mx-auto max-w-3xl text-base leading-relaxed text-[#5C554B] md:text-lg">
              <LanguageTransition className="block">{tx(ind.subtitle, lang)}</LanguageTransition>
            </p>
          </div>
        </MotionReveal>

        <MotionReveal stagger>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-8">
            {ind.items.map((item, index) => {
              const SectorIcon = SECTOR_ICONS[index];

              if (!SectorIcon) {
                throw new Error(`Missing business area icon for item ${item.number}`);
              }

              return (
                <motion.a
                  key={item.number}
                  href="#contact"
                  aria-label={`${tx(item.title, lang)}: ${tx(item.ctaText, lang)}`}
                  className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-[#FFFDFB] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E67E22]/45 hover:shadow-xl hover:shadow-[#E67E22]/10 sm:p-8"
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute right-6 top-5 text-5xl font-black leading-none tracking-tight text-[#3F4E2C]/10 transition-colors duration-300 group-hover:text-[#E67E22]/20 sm:right-8 sm:top-6 sm:text-6xl"
                  >
                    {item.number}
                  </span>
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-[#E67E22]/20 bg-[#E67E22]/10 text-[#E67E22] transition-colors duration-300 group-hover:bg-[#E67E22] group-hover:text-white">
                    <SectorIcon aria-hidden="true" className="h-6 w-6" strokeWidth={1.8} />
                  </div>

                  <div className="mt-7">
                    <h3 className="max-w-[30ch] text-lg font-bold leading-7 text-[#232E18] transition-colors duration-200 group-hover:text-[#E67E22] sm:text-xl">
                      <LanguageTransition>{tx(item.title, lang)}</LanguageTransition>
                    </h3>
                    <p className="mt-3 max-w-[58ch] text-sm leading-6 text-[#5C554B] sm:text-base sm:leading-7">
                      <LanguageTransition className="block">{tx(item.description, lang)}</LanguageTransition>
                    </p>
                  </div>

                  <span className="mt-auto inline-flex items-center gap-2 border-t border-stone-200/80 pt-5 text-sm font-semibold text-[#3F4E2C] transition-colors duration-200 group-hover:text-[#E67E22]">
                    <LanguageTransition>{tx(item.ctaText, lang)}</LanguageTransition>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={2}
                    />
                  </span>
                </motion.a>
              );
            })}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
