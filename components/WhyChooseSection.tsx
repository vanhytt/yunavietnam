'use client';

import { motion } from 'framer-motion';
import { Factory, Wrench, CreditCard, Truck, ShieldCheck, Users } from 'lucide-react';
import { useLanguage, tx } from '@/lib/i18n/context';
import MotionReveal from './MotionReveal';
import LanguageTransition from './LanguageTransition';

const ICONS = [Factory, Wrench, CreditCard, Truck, ShieldCheck, Users];

export default function WhyChooseSection() {
  const { lang, t } = useLanguage();
  const w = t.whyChoose;
  const features = w.features.map((f, i) => ({
    icon: ICONS[i],
    title: tx(f.title, lang),
    description: tx(f.desc, lang),
  }));

  return (
    <section id="dich-vu" className="py-20 md:py-24 bg-[#FDF8F3]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <MotionReveal>
          <div className="text-center mb-14 md:mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E67E22]/10 border border-[#E67E22]/20 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22] animate-pulse" />
              <span className="text-[#E67E22] text-xs font-bold tracking-widest uppercase"><LanguageTransition>{tx(w.eyebrow, lang)}</LanguageTransition></span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#232E18] mb-4"><LanguageTransition>{tx(w.title, lang)}</LanguageTransition></h2>
            <p className="text-base md:text-lg text-[#5C554B] max-w-2xl mx-auto leading-relaxed"><LanguageTransition className="block">{tx(w.subtitle, lang)}</LanguageTransition></p>
          </div>
        </MotionReveal>

        {/* Bento Grid */}
        <MotionReveal stagger>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 md:gap-6">
            {features.slice(0, 2).map((feature, index) => (
              <FeatureCard key={index} feature={feature} number={index + 1} className={index === 0 ? 'lg:col-span-7' : 'lg:col-span-5'} />
            ))}
            {features.slice(2, 5).map((feature, index) => (
              <FeatureCard key={index + 2} feature={feature} number={index + 3} className="lg:col-span-4" />
            ))}
            {/* Full-width dark card */}
            <div className="group relative bg-[#3F4E2C] border border-[#3F4E2C] rounded-2xl p-7 md:p-8 shadow-lg hover:shadow-2xl hover:shadow-[#3F4E2C]/25 hover:-translate-y-1 transition-all duration-300 lg:col-span-12">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="absolute top-6 right-6 text-white/15 text-5xl font-black leading-none">06</div>
                <div className="relative w-14 h-14 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-all duration-300">
                  <Users className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg md:text-xl font-bold text-white mb-2 leading-snug"><LanguageTransition>{features[5].title}</LanguageTransition></h3>
                  <p className="text-white/85 leading-relaxed"><LanguageTransition className="block">{features[5].description}</LanguageTransition></p>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

function FeatureCard({ feature, number, className = '' }: { feature: { icon: typeof Factory; title: string; description: string }; number: number; className?: string }) {
  return (
    <motion.div 
      className={`group relative bg-[#FFFDFB] border border-[#EADCCF] rounded-2xl p-7 md:p-8 shadow-sm hover:shadow-xl hover:shadow-[#E67E22]/10 hover:border-[#E67E22]/45 hover:-translate-y-1 transition-all duration-300 ${className}`}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
      }}
    >
      <div className="absolute top-6 right-6 text-[#3F4E2C]/12 group-hover:text-[#E67E22]/20 text-5xl font-black leading-none transition-colors">0{number}</div>
      <div className="relative w-14 h-14 rounded-xl bg-[#E67E22]/10 border border-[#E67E22]/20 flex items-center justify-center mb-5 group-hover:bg-[#E67E22] transition-all duration-300">
        <feature.icon className="w-6 h-6 text-[#E67E22] group-hover:text-white transition-colors duration-300" strokeWidth={2} />
      </div>
      <h3 className="text-lg md:text-xl font-bold text-[#232E18] mb-3 leading-snug"><LanguageTransition>{feature.title}</LanguageTransition></h3>
      <p className="text-[#5C554B] leading-relaxed"><LanguageTransition className="block">{feature.description}</LanguageTransition></p>
    </motion.div>
  );
}

