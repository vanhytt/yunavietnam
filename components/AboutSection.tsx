'use client';

import { useLanguage, tx } from '@/lib/i18n/context';
import LanguageTransition from './LanguageTransition';
import MotionReveal from './MotionReveal';

export default function AboutSection() {
  const { lang, t } = useLanguage();
  const about = t.about;

  return (
    <section id="about" className="scroll-mt-16 bg-[#FFFDFB] py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-y-10 px-4 sm:px-6 md:grid-cols-12 md:gap-x-14 lg:gap-x-20 lg:px-8">
        <MotionReveal className="md:col-span-5">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E67E22]">
              <LanguageTransition>{tx(about.eyebrow, lang)}</LanguageTransition>
            </p>
            <h2 className="max-w-[17ch] text-3xl font-semibold leading-[1.12] tracking-tight text-[#232E18] sm:text-4xl lg:text-[2.75rem]">
              <LanguageTransition>{tx(about.title, lang)}</LanguageTransition>
            </h2>
          </div>
        </MotionReveal>

        <div className="md:col-span-7">
          <MotionReveal delay={100}>
            <p className="max-w-[68ch] text-base leading-8 text-[#5C554B]">
              <LanguageTransition className="block">{tx(about.description, lang)}</LanguageTransition>
            </p>
          </MotionReveal>

          <MotionReveal delay={180}>
            <dl className="mt-9 grid grid-cols-1 border-y border-stone-200/80 sm:grid-cols-3">
              {about.highlights.map((highlight, index) => (
                <div
                  key={highlight.value.en}
                  className={`py-5 sm:py-6 ${index > 0 ? 'border-t border-stone-200/80 sm:border-l sm:border-t-0 sm:pl-5' : ''} ${index < about.highlights.length - 1 ? 'sm:pr-5' : ''}`}
                >
                  <dt className="text-xl font-semibold tracking-tight text-[#3F4E2C] sm:text-2xl">
                    <LanguageTransition>{tx(highlight.value, lang)}</LanguageTransition>
                  </dt>
                  <dd className="mt-2 text-sm leading-6 text-[#5C554B]">
                    <LanguageTransition className="block">{tx(highlight.description, lang)}</LanguageTransition>
                  </dd>
                </div>
              ))}
            </dl>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
