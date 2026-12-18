'use client';

import { ArrowRight, Check } from 'lucide-react';
import { useLanguage, tx } from '@/lib/i18n/context';
import MotionReveal from './MotionReveal';
import LanguageTransition from './LanguageTransition';

export default function ProcessSection() {
  const { lang, t } = useLanguage();
  const trade = t.process;

  return (
    <section
      id="process"
      className="scroll-mt-20 relative overflow-hidden bg-[#1C261B] py-12 text-[#FDF8F3] md:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-5 border-b border-white/10 pb-5 lg:grid-cols-12 lg:gap-8 lg:pb-6">
          <MotionReveal className="lg:col-span-7">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E67E22]">
              <LanguageTransition>{tx(trade.eyebrow, lang)}</LanguageTransition>
            </p>
            <h2 className="text-2xl font-semibold leading-tight tracking-tight text-[#FDF8F3] md:text-3xl">
              <LanguageTransition>{tx(trade.title, lang)}</LanguageTransition>
            </h2>
            <p className="mt-2 text-sm font-medium leading-5 text-[#E67E22] md:whitespace-nowrap">
              <LanguageTransition className="block">{tx(trade.subtitle, lang)}</LanguageTransition>
            </p>
          </MotionReveal>

          <MotionReveal delay={100} className="lg:col-span-5">
            <p className="max-w-[52ch] border-l border-[#E67E22] pl-4 text-sm leading-6 text-stone-300">
              <LanguageTransition className="block">{tx(trade.intro, lang)}</LanguageTransition>
            </p>
          </MotionReveal>
        </div>

        <div className="mt-5 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <MotionReveal className="mb-2">
              <h3 className="text-sm font-semibold text-stone-200">
                <LanguageTransition>{tx(trade.activitiesHeading, lang)}</LanguageTransition>
              </h3>
            </MotionReveal>

            <div className="grid grid-cols-1 gap-x-7 sm:grid-cols-2">
              {trade.activities.map((activity, index) => (
                <MotionReveal
                  key={activity.number}
                  delay={45 * index}
                  className={`border-t border-white/10 ${index === 4 ? 'sm:col-span-2' : ''}`}
                >
                  <article className="flex items-start gap-2.5 py-2.5">
                    <span className="min-w-5 pt-0.5 font-mono text-[11px] tracking-wide text-[#E67E22]">
                      {activity.number}
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold leading-5 text-[#FDF8F3]">
                        <LanguageTransition>{tx(activity.title, lang)}</LanguageTransition>
                      </h4>
                      <p className="mt-0.5 text-xs leading-4 text-stone-400">
                        <LanguageTransition className="block">{tx(activity.description, lang)}</LanguageTransition>
                      </p>
                    </div>
                  </article>
                </MotionReveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <MotionReveal delay={100}>
              <aside className="rounded-xl border border-white/10 bg-[#232F21] p-5 md:p-6">
                <h3 className="text-sm font-semibold text-stone-200">
                  <LanguageTransition>{tx(trade.benefitsHeading, lang)}</LanguageTransition>
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {trade.benefits.map((benefit) => (
                    <li key={benefit.vi} className="flex items-start gap-2.5">
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E67E22]"
                        strokeWidth={1.8}
                      />
                      <span className="text-[13px] leading-5 text-stone-300">
                        <LanguageTransition className="block">{tx(benefit, lang)}</LanguageTransition>
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#E67E22] px-4 py-2 text-sm font-semibold text-[#1C261B] transition-colors hover:bg-[#F39A3A] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E67E22]"
                >
                  <LanguageTransition>{tx(trade.cta, lang)}</LanguageTransition>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
                </a>
              </aside>
            </MotionReveal>
          </div>
        </div>

        <MotionReveal delay={100}>
          <p className="mt-4 border-t border-white/10 pt-3 text-[11px] font-medium leading-5 tracking-[0.08em] text-stone-400">
            <LanguageTransition>{tx(trade.slogan, lang)}</LanguageTransition>
          </p>
        </MotionReveal>
      </div>
    </section>
  );
}
