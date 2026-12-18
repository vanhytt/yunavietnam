'use client';

import { motion } from 'framer-motion';
import {
  Store,
  Megaphone,
  UsersRound,
  Radio,
  Network,
  Check,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import { useLanguage, tx } from '@/lib/i18n/context';
import LanguageTransition from './LanguageTransition';
import MotionReveal from './MotionReveal';

const ACTIVITY_ICONS: LucideIcon[] = [Store, Megaphone, UsersRound, Radio, Network];

export default function EcommerceSection() {
  const { lang, t } = useLanguage();
  const commerce = t.ecommerce;

  return (
    <section
      id="dich-vu"
      className="scroll-mt-20 bg-[#FDF8F3] py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-5 border-b border-[#EADCCF] pb-5 lg:grid-cols-12 lg:gap-8 lg:pb-6">
          <MotionReveal className="lg:col-span-7">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E67E22]">
              <LanguageTransition>{tx(commerce.eyebrow, lang)}</LanguageTransition>
            </p>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#232E18] md:text-4xl">
              <LanguageTransition>{tx(commerce.title, lang)}</LanguageTransition>
            </h2>
            <p className="mt-2 text-sm font-medium leading-5 text-[#C76817] md:whitespace-nowrap">
              <LanguageTransition className="block">{tx(commerce.subtitle, lang)}</LanguageTransition>
            </p>
          </MotionReveal>

          <MotionReveal delay={100} className="lg:col-span-5">
            <p className="max-w-[42ch] text-sm leading-6 text-[#5C554B]">
              <LanguageTransition className="block">{tx(commerce.intro, lang)}</LanguageTransition>
            </p>
          </MotionReveal>
        </div>

        <div className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          <MotionReveal className="lg:col-span-5">
            <aside className="h-full rounded-xl border border-[#EADCCF] bg-[#FAF6F0] p-5 md:p-6">
              <h3 className="text-sm font-semibold text-[#3F4E2C]">
                <LanguageTransition>{tx(commerce.benefitsHeading, lang)}</LanguageTransition>
              </h3>

              <div className="mt-4 flex flex-wrap gap-2 lg:gap-x-1">
                {commerce.platforms.map((platform) => (
                  <span
                    key={platform.en}
                    className="rounded-full border border-[#EADCCF] bg-white/80 px-3 py-1.5 text-sm font-medium text-[#3F4E2C] lg:px-1.5"
                  >
                    <LanguageTransition>{tx(platform, lang)}</LanguageTransition>
                  </span>
                ))}
              </div>

              <ul className="mt-5 space-y-2.5">
                {commerce.benefits.map((benefit) => (
                  <li key={benefit.vi} className="flex items-start gap-2.5">
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C76817]"
                      strokeWidth={1.8}
                    />
                    <span className="text-[13px] leading-5 text-[#4D4A43]">
                      <LanguageTransition className="block">{tx(benefit, lang)}</LanguageTransition>
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#E67E22] px-4 py-2 text-sm font-semibold text-[#1C261B] transition-colors hover:bg-[#F39A3A] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E67E22]"
              >
                <LanguageTransition>{tx(commerce.cta, lang)}</LanguageTransition>
                <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
              </a>
            </aside>
          </MotionReveal>

          <div className="lg:col-span-7">
            <MotionReveal className="mb-3">
              <h3 className="text-sm font-semibold text-[#232E18]">
                <LanguageTransition>{tx(commerce.activitiesHeading, lang)}</LanguageTransition>
              </h3>
            </MotionReveal>

            <MotionReveal stagger>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
                {commerce.activities.map((activity, index) => {
                  const ActivityIcon = ACTIVITY_ICONS[index];

                  if (!ActivityIcon) {
                    throw new Error(`Missing e-commerce activity icon for item ${activity.number}`);
                  }

                  const columnSpan = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
                  const mobileSpan = index === 4 ? 'sm:col-span-2' : '';

                  return (
                    <motion.article
                      key={activity.number}
                      className={`group flex h-full min-h-[154px] flex-col rounded-xl border border-stone-200/80 bg-white p-4 transition-colors duration-200 hover:border-[#E67E22]/40 sm:p-5 ${columnSpan} ${mobileSpan}`}
                      variants={{
                        hidden: { opacity: 0, y: 16 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                        },
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E67E22]/15 bg-[#E67E22]/[0.06] text-[#C76817]">
                          <ActivityIcon aria-hidden="true" className="h-4 w-4" strokeWidth={1.7} />
                        </div>
                        <span className="font-mono text-[11px] tracking-wide text-stone-400">
                          {activity.number}
                        </span>
                      </div>
                      <h4 className="mt-3 text-sm font-semibold leading-5 text-[#232E18]">
                        <LanguageTransition>{tx(activity.title, lang)}</LanguageTransition>
                      </h4>
                      <p className="mt-1 line-clamp-2 text-[13px] leading-5 text-[#5C554B]">
                        <LanguageTransition className="block">{tx(activity.description, lang)}</LanguageTransition>
                      </p>
                    </motion.article>
                  );
                })}
              </div>
            </MotionReveal>
          </div>
        </div>

        <MotionReveal delay={100}>
          <p className="mt-3 border-t border-[#EADCCF] pt-2 text-[11px] font-medium leading-5 tracking-[0.06em] text-[#766F65]">
            <LanguageTransition>{tx(commerce.slogan, lang)}</LanguageTransition>
          </p>
        </MotionReveal>
      </div>
    </section>
  );
}
