'use client';

import { Search, Factory, Truck, Users, Network, Check, ArrowRight, ArrowUpRight, type LucideIcon } from 'lucide-react';
import { useLanguage, tx } from '@/lib/i18n/context';
import MotionReveal from './MotionReveal';
import LanguageTransition from './LanguageTransition';

const ACTIVITY_ICONS: LucideIcon[] = [Search, Factory, Truck, Users, Network];

export default function ProcessSection() {
  const { lang, t } = useLanguage();
  const trade = t.process;

  return (
    <section id="process" className="scroll-mt-20 relative overflow-hidden bg-[#1C261B] py-20 text-[#FDF8F3] md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(230,126,34,0.10),transparent_38%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-8 border-b border-white/10 pb-10 md:grid-cols-12 md:gap-10 md:pb-12">
          <MotionReveal className="md:col-span-7">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#E67E22]">
              <LanguageTransition>{tx(trade.eyebrow, lang)}</LanguageTransition>
            </p>
            <h2 className="max-w-[18ch] text-4xl font-semibold leading-[1.08] tracking-tight text-[#FDF8F3] sm:text-5xl lg:text-6xl">
              <LanguageTransition>{tx(trade.title, lang)}</LanguageTransition>
            </h2>
            <p className="mt-6 max-w-[60ch] text-base font-semibold leading-7 text-[#E67E22] sm:text-lg sm:leading-8">
              <LanguageTransition className="block">{tx(trade.subtitle, lang)}</LanguageTransition>
            </p>
          </MotionReveal>

          <MotionReveal delay={120} className="md:col-span-5">
            <p className="border-l-2 border-[#E67E22] pl-5 text-[15px] leading-7 text-stone-300 sm:text-base sm:leading-8">
              <LanguageTransition className="block">{tx(trade.intro, lang)}</LanguageTransition>
            </p>
          </MotionReveal>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <MotionReveal>
              <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-stone-400">
                <LanguageTransition>{tx(trade.activitiesHeading, lang)}</LanguageTransition>
              </h3>
            </MotionReveal>

            <div className="border-y border-white/10">
              {trade.activities.map((activity, index) => {
                const ActivityIcon = ACTIVITY_ICONS[index];

                if (!ActivityIcon) {
                  throw new Error(`Missing trade activity icon for item ${activity.number}`);
                }

                return (
                  <MotionReveal
                    key={activity.number}
                    delay={60 * index}
                    className={index < trade.activities.length - 1 ? 'border-b border-white/10' : ''}
                  >
                    <article className="group -mx-3 grid grid-cols-[48px_minmax(0,1fr)_20px] items-start gap-x-4 rounded-lg px-3 py-5 transition-colors duration-200 hover:bg-white/[0.04] sm:grid-cols-[56px_minmax(0,1fr)_24px] sm:gap-x-5 sm:py-6">
                      <span className="pt-0.5 text-2xl font-light leading-none tracking-tight text-[#E67E22] transition-transform duration-200 group-hover:translate-x-1 sm:text-3xl">
                        {activity.number}
                      </span>
                      <div>
                        <div className="flex items-center gap-2.5">
                          <h4 className="text-base font-semibold leading-6 text-[#FDF8F3] sm:text-lg">
                            <LanguageTransition>{tx(activity.title, lang)}</LanguageTransition>
                          </h4>
                          <ActivityIcon aria-hidden="true" className="h-4 w-4 shrink-0 text-[#E67E22]/80" strokeWidth={1.7} />
                        </div>
                        <p className="mt-2 text-sm leading-6 text-stone-400 sm:text-[15px] sm:leading-7">
                          <LanguageTransition className="block">{tx(activity.description, lang)}</LanguageTransition>
                        </p>
                      </div>
                      <ArrowUpRight aria-hidden="true" className="mt-1 h-4 w-4 text-stone-500 transition-colors duration-200 group-hover:text-[#E67E22]" strokeWidth={1.8} />
                    </article>
                  </MotionReveal>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <MotionReveal delay={100}>
              <div className="rounded-2xl border border-[#E67E22]/30 bg-[#232F21] p-6 sm:p-8">
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#E67E22]">
                  <LanguageTransition>{tx(trade.benefitsHeading, lang)}</LanguageTransition>
                </h3>
                <ul className="mt-7 space-y-5">
                  {trade.benefits.map((benefit) => (
                    <li key={benefit.vi} className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#E67E22]/40 text-[#E67E22]">
                        <Check aria-hidden="true" className="h-3 w-3" strokeWidth={2.5} />
                      </span>
                      <span className="text-sm leading-6 text-stone-200 sm:text-[15px] sm:leading-7">
                        <LanguageTransition className="block">{tx(benefit, lang)}</LanguageTransition>
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#E67E22] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D97706] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E67E22]"
                >
                  <LanguageTransition>{tx(trade.cta, lang)}</LanguageTransition>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
                </a>
              </div>
            </MotionReveal>
          </div>
        </div>

        <MotionReveal delay={120}>
          <p className="mt-12 border-t border-white/10 pt-7 text-sm font-semibold leading-7 tracking-[0.04em] text-stone-200 sm:mt-16 sm:text-base sm:leading-8">
            <LanguageTransition>{tx(trade.slogan, lang)}</LanguageTransition>
          </p>
        </MotionReveal>
      </div>
    </section>
  );
}
