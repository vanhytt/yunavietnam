'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useLanguage, tx } from '@/lib/i18n/context';
import MotionReveal from './MotionReveal';
import LanguageTransition from './LanguageTransition';

interface Partner {
  name: string;
  src: string;
  sizeClass?: string;
}

const partners: Partner[] = [
  { name: 'EZVIZ', src: '/anh/ezviz.png' },
  { name: 'Bảo Việt', src: '/anh/baoviet.png' },
  { name: 'EPVINA', src: '/anh/epvina.png' },
  { name: 'Hatuba', src: '/anh/hatuba.png' },
  { name: 'Mộc Châu Milk', src: '/anh/mocchau.png', sizeClass: 'max-h-24 md:max-h-28' },
];

export default function PartnersSection() {
  const { lang, t } = useLanguage();
  const p = t.partners;

  return (
    <section id="partners" className="scroll-mt-20 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12 md:gap-10">
          <MotionReveal className="md:col-span-5">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#E67E22]">
              <LanguageTransition>{tx(p.eyebrow, lang)}</LanguageTransition>
            </p>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#232E18] sm:text-4xl">
              <LanguageTransition>{tx(p.title, lang)}</LanguageTransition>
            </h2>
            <p className="mt-5 text-base font-semibold leading-7 text-[#E67E22] sm:text-lg">
              <LanguageTransition className="block">{tx(p.subtitle, lang)}</LanguageTransition>
            </p>
          </MotionReveal>

          <MotionReveal delay={100} className="md:col-span-7">
            <p className="max-w-[66ch] border-l-2 border-[#E67E22] pl-5 text-[15px] leading-7 text-[#5C554B] sm:text-base sm:leading-8">
              <LanguageTransition className="block">{tx(p.intro, lang)}</LanguageTransition>
            </p>
          </MotionReveal>
        </div>

        <MotionReveal stagger>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:mt-14 lg:grid-cols-5 lg:gap-5">
            {partners.map((partner) => (
              <motion.div
                key={partner.name}
                className="flex h-28 items-center justify-center rounded-xl border border-stone-200/80 bg-[#FFFDFB] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#E67E22]/40 hover:shadow-lg hover:shadow-[#E67E22]/[0.07] md:h-32"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
                }}
              >
                <img
                  src={partner.src}
                  alt={partner.name}
                  className={`${partner.sizeClass || 'max-h-20 md:max-h-24'} w-auto object-contain mix-blend-multiply contrast-110 transition-transform duration-300 hover:scale-105`}
                />
              </motion.div>
            ))}
          </div>
        </MotionReveal>

        <div className="mt-16 grid grid-cols-1 items-start gap-y-8 border-t border-stone-200/80 pt-10 md:mt-20 md:grid-cols-12 md:gap-x-12 md:pt-12">
          <MotionReveal className="md:col-span-4">
            <h3 className="text-xl font-bold tracking-tight text-[#232E18] sm:text-2xl">
              <LanguageTransition>{tx(p.ecosystemHeading, lang)}</LanguageTransition>
            </h3>
            <p className="mt-6 border-l-2 border-[#E67E22] pl-5 text-sm font-bold leading-7 text-[#3F4E2C] sm:text-base sm:leading-8">
              <LanguageTransition>{tx(p.declaration, lang)}</LanguageTransition>
            </p>
          </MotionReveal>

          <div className="md:col-span-8">
            <div className="border-y border-stone-200/80">
              {p.ecosystem.map((partnerType, index) => (
                <MotionReveal
                  key={partnerType.vi}
                  delay={60 * index}
                  className={index < p.ecosystem.length - 1 ? 'border-b border-stone-200/80' : ''}
                >
                  <div className="flex items-start gap-3.5 py-4 sm:py-5">
                    <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#E67E22]" strokeWidth={2} />
                    <p className="text-sm leading-6 text-[#4D4A43] sm:text-base sm:leading-7">
                      <LanguageTransition className="block">{tx(partnerType, lang)}</LanguageTransition>
                    </p>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 rounded-3xl bg-[#1C261B] px-6 py-8 text-[#FDF8F3] sm:px-9 sm:py-10 lg:mt-20 lg:px-12 lg:py-12">
          <div className="grid grid-cols-1 items-start gap-y-10 lg:grid-cols-12 lg:gap-x-12">
            <MotionReveal className="lg:col-span-5">
              <h3 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                <LanguageTransition>{tx(p.developmentTitle, lang)}</LanguageTransition>
              </h3>
              <p className="mt-5 text-base font-semibold leading-7 text-[#E67E22] sm:text-lg sm:leading-8">
                <LanguageTransition className="block">{tx(p.developmentSubtitle, lang)}</LanguageTransition>
              </p>
              <p className="mt-5 text-sm leading-7 text-stone-300 sm:text-[15px] sm:leading-8">
                <LanguageTransition className="block">{tx(p.developmentIntro, lang)}</LanguageTransition>
              </p>
            </MotionReveal>

            <div className="lg:col-span-7">
              <MotionReveal>
                <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-stone-400">
                  <LanguageTransition>{tx(p.strategiesHeading, lang)}</LanguageTransition>
                </h4>
              </MotionReveal>
              <div className="border-y border-white/10">
                {p.strategies.map((strategy, index) => (
                  <MotionReveal
                    key={strategy.number}
                    delay={60 * index}
                    className={index < p.strategies.length - 1 ? 'border-b border-white/10' : ''}
                  >
                    <div className="grid grid-cols-[40px_minmax(0,1fr)] gap-x-4 py-4 sm:grid-cols-[48px_minmax(0,1fr)] sm:py-5">
                      <span className="text-xl font-light leading-6 text-[#E67E22] sm:text-2xl">
                        {strategy.number}
                      </span>
                      <p className="text-sm leading-6 text-stone-200 sm:text-[15px] sm:leading-7">
                        <LanguageTransition className="block">{tx(strategy.text, lang)}</LanguageTransition>
                      </p>
                    </div>
                  </MotionReveal>
                ))}
              </div>
            </div>
          </div>

          <MotionReveal delay={100}>
            <p className="mt-8 border-t border-white/10 pt-6 text-sm font-semibold leading-7 text-[#FDF8F3] sm:mt-10 sm:text-base sm:leading-8">
              <LanguageTransition>{tx(p.goal, lang)}</LanguageTransition>
            </p>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
