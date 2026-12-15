'use client';

import { ArrowUpRight } from 'lucide-react';
import { useLanguage, tx } from '@/lib/i18n/context';
import LanguageTransition from './LanguageTransition';
import MotionReveal from './MotionReveal';

export default function InvestmentSection() {
  const { lang, t } = useLanguage();
  const investment = t.investment;

  return (
    <section id="investment" className="bg-[#FAF6F0] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-y-10 lg:grid-cols-12 lg:gap-x-16">
          <MotionReveal className="lg:col-span-5">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#E67E22]">
              <LanguageTransition>{tx(investment.eyebrow, lang)}</LanguageTransition>
            </p>
            <h2 className="max-w-[17ch] text-3xl font-semibold leading-[1.12] tracking-tight text-[#232E18] sm:text-4xl lg:text-[3.25rem]">
              <LanguageTransition>{tx(investment.title, lang)}</LanguageTransition>
            </h2>
            <p className="mt-6 text-base font-semibold leading-7 text-[#E67E22] sm:text-lg sm:leading-8">
              <LanguageTransition className="block">{tx(investment.subtitle, lang)}</LanguageTransition>
            </p>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-7 text-[#5C554B] sm:text-base sm:leading-8">
              <LanguageTransition className="block">{tx(investment.intro, lang)}</LanguageTransition>
            </p>

            <blockquote className="mt-9 border-y border-[#E67E22]/20 py-6">
              <p className="border-l-2 border-[#E67E22] pl-5 text-sm font-bold leading-7 tracking-[0.04em] text-[#3F4E2C] sm:text-base sm:leading-8">
                <LanguageTransition>{tx(investment.slogan, lang)}</LanguageTransition>
              </p>
            </blockquote>
          </MotionReveal>

          <div className="lg:col-span-7">
            <MotionReveal>
              <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#5C554B]">
                <LanguageTransition>{tx(investment.activitiesHeading, lang)}</LanguageTransition>
              </h3>
            </MotionReveal>

            <div className="border-y border-stone-300/70">
              {investment.activities.map((activity, index) => (
                <MotionReveal
                  key={activity.number}
                  delay={70 * index}
                  className={index < investment.activities.length - 1 ? 'border-b border-stone-300/70' : ''}
                >
                  <article className="group grid grid-cols-[52px_minmax(0,1fr)_20px] items-center gap-x-4 py-5 sm:grid-cols-[64px_minmax(0,1fr)_24px] sm:gap-x-5 sm:py-6">
                    <span className="text-2xl font-light leading-none tracking-tight text-[#E67E22] sm:text-3xl">
                      {activity.number}
                    </span>
                    <p className="text-sm font-semibold leading-6 text-[#232E18] sm:text-base sm:leading-7">
                      <LanguageTransition className="block">{tx(activity.text, lang)}</LanguageTransition>
                    </p>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-stone-400 transition-colors duration-200 group-hover:text-[#E67E22]"
                      strokeWidth={1.8}
                    />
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
