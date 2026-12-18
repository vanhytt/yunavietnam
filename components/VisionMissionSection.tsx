'use client';

import { useLanguage, tx } from '@/lib/i18n/context';
import LanguageTransition from './LanguageTransition';
import MotionReveal from './MotionReveal';

export default function VisionMissionSection() {
  const { lang, t } = useLanguage();
  const section = t.visionMission;

  return (
    <section
      id="tam-nhin-su-menh"
      className="scroll-mt-20 bg-[#FDF8F3] py-12 md:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal className="mb-8 md:mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#E67E22]">
            <LanguageTransition>{tx(section.eyebrow, lang)}</LanguageTransition>
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#232E18] sm:text-4xl">
            <LanguageTransition>{tx(section.title, lang)}</LanguageTransition>
          </h2>
        </MotionReveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <MotionReveal>
            <div className="flex items-baseline gap-3">
              <span className="text-sm font-semibold text-[#E67E22]">
                {section.vision.number}
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-[#232E18] sm:text-2xl">
                <LanguageTransition>{tx(section.vision.title, lang)}</LanguageTransition>
              </h3>
            </div>
            <div className="mb-4 mt-3 h-0.5 w-12 bg-[#E67E22]" />
            <p className="max-w-[58ch] text-[15px] leading-7 text-[#5C554B] sm:text-base">
              <LanguageTransition className="block">
                {tx(section.vision.description, lang)}
              </LanguageTransition>
            </p>
          </MotionReveal>

          <MotionReveal delay={100}>
            <div className="flex items-baseline gap-3">
              <span className="text-sm font-semibold text-[#E67E22]">
                {section.mission.number}
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-[#232E18] sm:text-2xl">
                <LanguageTransition>{tx(section.mission.title, lang)}</LanguageTransition>
              </h3>
            </div>
            <p className="mt-4 max-w-[62ch] text-[15px] leading-7 text-[#5C554B] sm:text-base">
              <LanguageTransition className="block">
                {tx(section.mission.description, lang)}
              </LanguageTransition>
            </p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label={tx(section.mission.title, lang)}>
              {section.mission.pillars.map((pillar) => (
                <li
                  key={pillar.vi}
                  className="rounded-full border border-stone-300/80 px-3 py-1.5 text-xs font-medium leading-5 text-[#3F4E2C] sm:text-sm"
                >
                  <LanguageTransition>{tx(pillar, lang)}</LanguageTransition>
                </li>
              ))}
            </ul>
          </MotionReveal>
        </div>

        <div className="mt-8 border-t border-stone-200/80 pt-6 md:mt-10 md:pt-7">
          <MotionReveal className="mb-5">
            <div className="flex items-baseline gap-3">
              <span className="text-sm font-semibold text-[#E67E22]">03</span>
              <h3 className="text-lg font-semibold tracking-tight text-[#232E18] sm:text-xl">
                <LanguageTransition>{tx(section.values.title, lang)}</LanguageTransition>
              </h3>
            </div>
          </MotionReveal>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {section.values.items.map((value, index) => (
              <MotionReveal key={value.number} delay={index * 60}>
                <article>
                  <span className="text-xs font-semibold tracking-wide text-[#E67E22]">
                    {value.number}
                  </span>
                  <h4 className="mt-1 text-sm font-bold tracking-wide text-[#232E18] sm:text-base">
                    <LanguageTransition>{tx(value.title, lang)}</LanguageTransition>
                  </h4>
                  <p className="mt-1 text-xs leading-5 text-[#5C554B] sm:text-sm">
                    <LanguageTransition className="block">
                      {tx(value.description, lang)}
                    </LanguageTransition>
                  </p>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
