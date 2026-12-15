'use client';

import { motion } from 'framer-motion';
import {
  Store,
  Megaphone,
  UsersRound,
  Radio,
  Network,
  BadgeCheck,
  Globe2,
  Gauge,
  TrendingUp,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import { useLanguage, tx } from '@/lib/i18n/context';
import LanguageTransition from './LanguageTransition';
import MotionReveal from './MotionReveal';

const ACTIVITY_ICONS: LucideIcon[] = [Store, Megaphone, UsersRound, Radio, Network];
const BENEFIT_ICONS: LucideIcon[] = [BadgeCheck, Globe2, Gauge, TrendingUp];

export default function EcommerceSection() {
  const { lang, t } = useLanguage();
  const commerce = t.ecommerce;

  return (
    <section id="dich-vu" className="scroll-mt-20 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="mx-auto mb-12 max-w-4xl text-center md:mb-14">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#E67E22]">
              <LanguageTransition>{tx(commerce.eyebrow, lang)}</LanguageTransition>
            </p>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#232E18] sm:text-4xl lg:text-5xl">
              <LanguageTransition>{tx(commerce.title, lang)}</LanguageTransition>
            </h2>
            <p className="mt-5 text-base font-semibold leading-7 text-[#E67E22] sm:text-lg sm:leading-8">
              <LanguageTransition className="block">{tx(commerce.subtitle, lang)}</LanguageTransition>
            </p>
            <p className="mx-auto mt-5 max-w-[70ch] text-[15px] leading-7 text-[#5C554B] sm:text-base sm:leading-8">
              <LanguageTransition className="block">{tx(commerce.intro, lang)}</LanguageTransition>
            </p>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <MotionReveal className="lg:col-span-5">
            <aside className="rounded-2xl border border-[#E67E22]/15 bg-[#FAF6F0] p-6 sm:p-8">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#3F4E2C]">
                <LanguageTransition>{tx(commerce.benefitsHeading, lang)}</LanguageTransition>
              </h3>

              <div className="mt-6 flex flex-wrap gap-2">
                {commerce.platforms.map((platform) => (
                  <span
                    key={platform.en}
                    className="rounded-full border border-[#EADCCF] bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#3F4E2C]"
                  >
                    <LanguageTransition>{tx(platform, lang)}</LanguageTransition>
                  </span>
                ))}
              </div>

              <ul className="mt-7 space-y-4">
                {commerce.benefits.map((benefit, index) => {
                  const BenefitIcon = BENEFIT_ICONS[index];

                  if (!BenefitIcon) {
                    throw new Error(`Missing e-commerce benefit icon for item ${index + 1}`);
                  }

                  return (
                    <li key={benefit.vi} className="flex items-start gap-3">
                      <BenefitIcon
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#E67E22]"
                        strokeWidth={1.8}
                      />
                      <span className="text-sm leading-6 text-[#4D4A43] sm:text-[15px] sm:leading-7">
                        <LanguageTransition className="block">{tx(benefit, lang)}</LanguageTransition>
                      </span>
                    </li>
                  );
                })}
              </ul>

              <a
                href="#contact"
                className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#E67E22] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D97706] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E67E22]"
              >
                <LanguageTransition>{tx(commerce.cta, lang)}</LanguageTransition>
                <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
              </a>
            </aside>
          </MotionReveal>

          <div className="lg:col-span-7">
            <MotionReveal>
              <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#5C554B]">
                <LanguageTransition>{tx(commerce.activitiesHeading, lang)}</LanguageTransition>
              </h3>
            </MotionReveal>

            <MotionReveal stagger>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {commerce.activities.map((activity, index) => {
                  const ActivityIcon = ACTIVITY_ICONS[index];

                  if (!ActivityIcon) {
                    throw new Error(`Missing e-commerce activity icon for item ${activity.number}`);
                  }

                  return (
                    <motion.article
                      key={activity.number}
                      className={`group min-h-[205px] rounded-xl border border-stone-200/80 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#E67E22]/40 hover:shadow-lg hover:shadow-[#E67E22]/[0.07] sm:p-6 ${index === 4 ? 'sm:col-span-2' : ''}`}
                      variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                        },
                      }}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E67E22]/15 bg-[#E67E22]/[0.07] text-[#E67E22] transition-colors duration-200 group-hover:bg-[#E67E22] group-hover:text-white">
                          <ActivityIcon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
                        </div>
                        <span className="text-3xl font-light leading-none tracking-tight text-[#E67E22]/70">
                          {activity.number}
                        </span>
                      </div>
                      <h4 className="mt-6 text-base font-bold leading-6 text-[#232E18] sm:text-lg">
                        <LanguageTransition>{tx(activity.title, lang)}</LanguageTransition>
                      </h4>
                      <p className="mt-2 text-sm leading-6 text-[#5C554B]">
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
          <p className="mt-12 border-l-2 border-[#E67E22] py-1 pl-5 text-sm font-semibold leading-7 tracking-[0.03em] text-[#3F4E2C] sm:mt-16 sm:text-base sm:leading-8">
            <LanguageTransition>{tx(commerce.slogan, lang)}</LanguageTransition>
          </p>
        </MotionReveal>
      </div>
    </section>
  );
}
