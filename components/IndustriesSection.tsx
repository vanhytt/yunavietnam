'use client';

import { Home, Gift, Bot, Scissors, Lightbulb, Droplets, Battery, Plus, ArrowRight } from 'lucide-react';
import { useLanguage, tx } from '@/lib/i18n/context';
import MotionReveal from './MotionReveal';
import LanguageTransition from './LanguageTransition';

const ICONS = [Home, Gift, Bot, Scissors, Lightbulb, Droplets, Battery];

export default function IndustriesSection() {
  const { lang, t } = useLanguage();
  const ind = t.industries;

  const categories = ind.items.map((item, i) => ({
    icon: ICONS[i],
    title: tx(item.title, lang),
    description: tx(item.desc, lang),
    badge: tx(item.badge, lang),
  }));

  return (
    <section id="nganh-hang" className="py-20 md:py-24 bg-[#F9EFE6] border-y border-[#EADCCF]/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E67E22]/10 border border-[#E67E22]/20 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]" />
              <span className="text-[#E67E22] text-xs font-bold tracking-widest uppercase"><LanguageTransition>{tx(ind.eyebrow, lang)}</LanguageTransition></span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#232E18] mb-4"><LanguageTransition>{tx(ind.title, lang)}</LanguageTransition></h2>
            <p className="text-base md:text-lg text-[#5C554B] max-w-3xl mx-auto leading-relaxed"><LanguageTransition className="block">{tx(ind.subtitle, lang)}</LanguageTransition></p>
          </div>
        </MotionReveal>
        <MotionReveal stagger>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <a key={index} href="#lien-he" className="group bg-[#FFFDFB] border border-[#EADCCF] rounded-2xl p-6 md:p-7 shadow-sm hover:shadow-xl hover:shadow-[#E67E22]/10 hover:border-[#E67E22]/50 hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#E67E22]/10 border border-[#E67E22]/20 flex items-center justify-center text-[#E67E22] group-hover:bg-[#E67E22] group-hover:text-white transition-all duration-300">
                    <category.icon className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <span className="bg-[#3F4E2C]/10 text-[#3F4E2C] text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap"><LanguageTransition>{category.badge}</LanguageTransition></span>
                </div>
                <div className="mb-5">
                  <h3 className="text-lg font-bold text-[#232E18] mb-2 group-hover:text-[#E67E22] transition-colors"><LanguageTransition>{category.title}</LanguageTransition></h3>
                  <p className="text-sm text-[#5C554B] leading-relaxed"><LanguageTransition className="block">{category.description}</LanguageTransition></p>
                </div>
                <div className="pt-4 mt-5 border-t border-[#EADCCF]/60">
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3F4E2C] group-hover:text-[#E67E22] transition-colors">
                    <LanguageTransition>{tx(ind.requestLink, lang)}</LanguageTransition>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
                  </span>
                </div>
              </a>
            ))}

            {/* Custom request card */}
            <a href="#lien-he" className="group bg-gradient-to-br from-[#E67E22] to-[#D97706] rounded-2xl p-6 md:p-7 shadow-lg hover:shadow-2xl hover:shadow-[#E67E22]/30 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col items-center justify-center text-center min-h-[280px]">
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Plus className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2"><LanguageTransition>{tx(ind.customTitle, lang)}</LanguageTransition></h3>
              <p className="text-sm text-white/90 mb-4"><LanguageTransition>{tx(ind.customDesc, lang)}</LanguageTransition></p>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-white group-hover:gap-2.5 transition-all">
                <LanguageTransition>{tx(ind.customCta, lang)}</LanguageTransition>
                <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
              </span>
            </a>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

