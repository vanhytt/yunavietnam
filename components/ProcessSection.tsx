'use client';

import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { Send, Search, FileCheck, ShieldCheck, Truck, PackageCheck, type LucideIcon } from 'lucide-react';
import { useLanguage, tx } from '@/lib/i18n/context';
import MotionReveal from './MotionReveal';
import LanguageTransition from './LanguageTransition';

const ICONS: LucideIcon[] = [Send, Search, FileCheck, ShieldCheck, Truck, PackageCheck];

export default function ProcessSection() {
  const { lang, t } = useLanguage();
  const p = t.process;

  const steps = p.steps.map((s, i) => ({
    number: String(i + 1).padStart(2, '0'),
    label: tx(s.label, lang),
    title: tx(s.title, lang),
    description: tx(s.desc, lang),
    deliverable: tx(s.deliverable, lang),
    icon: ICONS[i],
  }));

  const row1 = steps.slice(0, 3);
  const row2 = steps.slice(3, 6);

  return (
    <section id="quy-trinh" className="py-20 md:py-24 bg-[#FDF8F3]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="text-center mb-14 md:mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E67E22]/10 border border-[#E67E22]/20 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]" />
              <span className="text-[#E67E22] text-xs font-bold tracking-widest uppercase"><LanguageTransition>{tx(p.eyebrow, lang)}</LanguageTransition></span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#232E18] mb-4"><LanguageTransition>{tx(p.title, lang)}</LanguageTransition></h2>
            <p className="text-base md:text-lg text-[#5C554B] max-w-3xl mx-auto leading-relaxed"><LanguageTransition className="block">{tx(p.subtitle, lang)}</LanguageTransition></p>
          </div>
        </MotionReveal>

        {/* Row 1 */}
        <MotionReveal stagger>
          <div className="relative">
            <div className="hidden md:block absolute top-[3.25rem] left-[2.75rem] right-[2.75rem] h-0 border-t-2 border-dashed border-[#E67E22]/30 z-0 pointer-events-none" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {row1.map((step) => <StepCard key={step.number} step={step} />)}
            </div>
          </div>
        </MotionReveal>

        {/* Vertical Bridge */}
        <div className="hidden md:flex justify-end px-8 -my-1 relative z-0">
          <div className="w-0 h-10 border-l-2 border-dashed border-[#E67E22]/30 mr-[2.25rem]" />
        </div>

        {/* Row 2 */}
        <MotionReveal stagger>
          <div className="relative mt-8 md:mt-0">
            <div className="hidden md:block absolute top-[3.25rem] left-[2.75rem] right-[2.75rem] h-0 border-t-2 border-dashed border-[#E67E22]/30 z-0 pointer-events-none" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {row2.map((step) => <StepCard key={step.number} step={step} />)}
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

function StepCard({ step }: { step: { number: string; label: string; title: string; description: string; deliverable: string; icon: LucideIcon } }) {
  return (
    <motion.div 
      className="group relative h-full bg-[#FFFDFB] border border-[#EADCCF] rounded-2xl p-6 md:p-7 shadow-sm hover:shadow-xl hover:shadow-[#E67E22]/10 hover:border-[#E67E22]/50 hover:-translate-y-1 transition-all duration-300"
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
      }}
    >
      <div className="flex items-center gap-3.5 mb-5">
        <div className="relative z-10 w-11 h-11 rounded-full bg-[#3F4E2C] text-white font-bold text-sm flex items-center justify-center shadow-md ring-4 ring-[#FDF8F3] group-hover:bg-[#E67E22] transition-colors duration-300 shrink-0">
          {step.number}
        </div>
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className="text-[11px] font-bold tracking-wider text-[#E67E22] uppercase whitespace-nowrap"><LanguageTransition>{step.label}</LanguageTransition></span>
          <step.icon className="w-4 h-4 text-[#E67E22]/60 shrink-0" strokeWidth={2} />
        </div>
      </div>
      <h3 className="text-lg font-bold text-[#232E18] mb-2.5 leading-snug break-words">
        <LanguageTransition className="block">
          {step.title.split('/').map((part, index, parts) => (
            <Fragment key={index}>{part}{index < parts.length - 1 && <>/<wbr /></>}</Fragment>
          ))}
        </LanguageTransition>
      </h3>
      <p className="text-sm text-[#5C554B] leading-relaxed break-words"><LanguageTransition className="block">{step.description}</LanguageTransition></p>
      <div className="pt-3.5 mt-4 border-t border-[#EADCCF]/60">
        <span className="text-xs font-medium text-[#3F4E2C]"><LanguageTransition>{step.deliverable}</LanguageTransition></span>
      </div>
    </motion.div>
  );
}

