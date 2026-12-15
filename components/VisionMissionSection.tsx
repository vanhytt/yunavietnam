'use client';

import { useLanguage, tx } from '@/lib/i18n/context';
import LanguageTransition from './LanguageTransition';
import MotionReveal from './MotionReveal';

export default function VisionMissionSection() {
  const { lang, t } = useLanguage();
  const section = t.visionMission;

  return (
    <section
      id="vision-mission"
      className="scroll-mt-16 bg-[#FDF8F3] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <p className="mb-10 text-xs font-semibold uppercase tracking-[0.16em] text-[#E67E22]">
            <LanguageTransition>{tx(section.eyebrow, lang)}</LanguageTransition>
          </p>
        </MotionReveal>

        <div className="grid grid-cols-1 items-start gap-y-14 lg:grid-cols-12 lg:gap-x-14">
          <MotionReveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h2 className="mb-7 text-3xl font-semibold leading-tight tracking-tight text-[#232E18] sm:text-4xl">
                <LanguageTransition>{tx(section.vision.title, lang)}</LanguageTransition>
              </h2>
              <div className="mb-7 h-0.5 w-12 bg-[#E67E22]" />
              <p className="max-w-[52ch] text-[15px] leading-7 text-[#5C554B] sm:text-base sm:leading-8">
                <LanguageTransition className="block">
                  {tx(section.vision.paragraph1, lang)}
                </LanguageTransition>
              </p>
              <p className="mt-5 max-w-[52ch] text-[15px] leading-7 text-[#5C554B] sm:text-base sm:leading-8">
                <LanguageTransition className="block">
                  {tx(section.vision.paragraph2, lang)}
                </LanguageTransition>
              </p>
            </div>
          </MotionReveal>

          <div className="lg:col-span-7">
            <MotionReveal delay={100}>
              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#232E18] sm:text-4xl">
                <LanguageTransition>{tx(section.mission.title, lang)}</LanguageTransition>
              </h2>
              <p className="mt-7 max-w-[62ch] text-base font-medium leading-7 text-[#3F4E2C] sm:text-lg sm:leading-8">
                <LanguageTransition className="block">
                  {tx(section.mission.intro, lang)}
                </LanguageTransition>
              </p>
              <p className="mt-6 text-sm font-semibold text-[#5C554B]">
                <LanguageTransition>{tx(section.mission.subheading, lang)}</LanguageTransition>
              </p>
            </MotionReveal>

            <div className="mt-5 border-y border-stone-200/80">
              {section.mission.items.map((item, index) => (
                <MotionReveal
                  key={item.number}
                  delay={70 * index}
                  className={index < section.mission.items.length - 1 ? 'border-b border-stone-200/80' : ''}
                >
                  <article className="grid grid-cols-[48px_minmax(0,1fr)] gap-x-4 py-5 sm:grid-cols-[56px_minmax(0,1fr)] sm:gap-x-5 sm:py-6">
                    <span className="pt-0.5 text-2xl font-light leading-none tracking-tight text-[#E67E22] sm:text-3xl">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="text-base font-bold leading-6 text-[#232E18] sm:text-lg">
                        <LanguageTransition>{tx(item.title, lang)}</LanguageTransition>
                      </h3>
                      <p className="mt-2 max-w-[58ch] text-sm leading-6 text-[#5C554B] sm:text-[15px] sm:leading-7">
                        <LanguageTransition className="block">
                          {tx(item.description, lang)}
                        </LanguageTransition>
                      </p>
                    </div>
                  </article>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
