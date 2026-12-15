'use client';

import { useLanguage, tx } from '@/lib/i18n/context';
import LanguageTransition from './LanguageTransition';
import MotionReveal from './MotionReveal';

export default function AboutSection() {
  const { lang, t } = useLanguage();
  const about = t.about;

  return (
    <section id="about" className="scroll-mt-16 bg-[#FFFDFB] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-y-8 md:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] md:gap-x-12 lg:gap-x-20">
          <MotionReveal>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E67E22]">
              <LanguageTransition>{tx(about.eyebrow, lang)}</LanguageTransition>
            </p>
            <h2 className="max-w-[16ch] text-3xl font-semibold leading-[1.12] tracking-tight text-[#232E18] sm:text-4xl lg:text-[3.25rem]">
              <LanguageTransition>{tx(about.title, lang)}</LanguageTransition>
            </h2>
            <div className="mt-7 inline-flex border-l-2 border-[#E67E22] pl-4">
              <p className="text-sm font-semibold text-[#3F4E2C]">
                <LanguageTransition>{tx(about.founded, lang)}</LanguageTransition>
              </p>
            </div>
          </MotionReveal>

          <div>
            <MotionReveal delay={100}>
              <p className="max-w-[68ch] text-[15px] leading-7 text-[#5C554B] sm:text-base sm:leading-8">
                <LanguageTransition className="block">{tx(about.intro1, lang)}</LanguageTransition>
              </p>
            </MotionReveal>
            <MotionReveal delay={180}>
              <p className="mt-5 max-w-[68ch] text-[15px] leading-7 text-[#5C554B] sm:text-base sm:leading-8">
                <LanguageTransition className="block">{tx(about.intro2, lang)}</LanguageTransition>
              </p>
            </MotionReveal>
          </div>
        </div>

        <div className="mt-16 border-t border-stone-200/80 pt-10 md:mt-20 md:pt-12">
          <MotionReveal>
            <p className="max-w-[52ch] text-lg font-semibold leading-7 text-[#3F4E2C] md:text-xl">
              <LanguageTransition>{tx(about.pillarsHeading, lang)}</LanguageTransition>
            </p>
          </MotionReveal>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2">
            {about.pillars.map((pillar, index) => (
              <MotionReveal
                key={pillar.number}
                delay={80 * index}
                className={`${index % 2 === 0 ? 'md:border-r' : ''} ${index < 2 ? 'border-b' : ''} border-stone-200/80`}
              >
                <article className={`grid min-h-[210px] grid-cols-[64px_minmax(0,1fr)] gap-x-5 py-8 md:min-h-[230px] ${index % 2 === 0 ? 'md:pr-8 lg:pr-12' : 'md:pl-8 lg:pl-12'} ${index % 2 === 0 ? 'pr-0' : 'md:pr-0'} ${index >= 2 ? 'md:pb-0' : ''}`}>
                  <div className="text-4xl font-light leading-none tracking-tight text-[#E67E22] md:text-5xl">
                    {pillar.number}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold leading-7 text-[#232E18] md:text-xl">
                      <LanguageTransition>{tx(pillar.title, lang)}</LanguageTransition>
                    </h3>
                    <p className="mt-3 max-w-[44ch] text-sm leading-6 text-[#5C554B] md:text-[15px] md:leading-7">
                      <LanguageTransition>{tx(pillar.description, lang)}</LanguageTransition>
                    </p>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>

        <div className="mt-16 md:mt-20">
          <MotionReveal>
            <div className="border-y border-stone-200/80 py-8 md:grid md:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.55fr)] md:items-center md:gap-10 md:py-10">
              <p className="max-w-[62ch] text-base leading-8 text-[#4D4A43] md:text-lg">
                <LanguageTransition>{tx(about.coreValues, lang)}</LanguageTransition>
              </p>
              <blockquote className="mt-7 border-l-2 border-[#E67E22] pl-5 md:mt-0 md:pl-6">
                <p className="text-sm font-bold leading-7 tracking-[0.08em] text-[#3F4E2C] md:text-base">
                  <LanguageTransition>{tx(about.slogan, lang)}</LanguageTransition>
                </p>
              </blockquote>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
