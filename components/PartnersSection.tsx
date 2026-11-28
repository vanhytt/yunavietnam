'use client';

import { motion } from 'framer-motion';
import { useLanguage, tx } from '@/lib/i18n/context';
import MotionReveal from './MotionReveal';
import LanguageTransition from './LanguageTransition';

interface Partner {
  name: string;
  src: string;
  sizeClass?: string;
}

const partners: Partner[] = [
  { name: 'EZVIZ', src: '/anh/ezviz.png' },
  { name: 'Bảo Việt', src: '/anh/baoviet.png' },
  { name: 'EPVINA', src: '/anh/epvina.png' },
  { name: 'Hatuba', src: '/anh/hatuba.png' },
  { name: 'Mộc Châu Milk', src: '/anh/mocchau.png', sizeClass: 'max-h-24 md:max-h-28' },
];

export default function PartnersSection() {
  const { lang, t } = useLanguage();
  const p = t.partners;

  return (
    <section id="doi-tac" className="py-20 md:py-24 bg-[#F9EFE6]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="text-center mb-14 md:mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E67E22]/10 border border-[#E67E22]/20 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22]" />
              <span className="text-[#E67E22] text-xs font-bold tracking-widest uppercase"><LanguageTransition>{tx(p.eyebrow, lang)}</LanguageTransition></span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#232E18] mb-4"><LanguageTransition>{tx(p.title, lang)}</LanguageTransition></h2>
            <p className="text-base md:text-lg text-[#5C554B]"><LanguageTransition>{tx(p.subtitle, lang)}</LanguageTransition></p>
          </div>
        </MotionReveal>

        <MotionReveal stagger>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {partners.map((partner, index) => (
              <motion.div 
                key={index}
                className="bg-[#FFFDFB] border border-[#EADCCF] rounded-2xl h-32 md:h-36 p-4 flex items-center justify-center hover:shadow-lg hover:shadow-[#E67E22]/10 hover:border-[#E67E22]/50 hover:-translate-y-1 transition-all duration-300"
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
                }}
              >
                <img src={partner.src} alt={partner.name} className={`${partner.sizeClass || 'max-h-20 md:max-h-24'} w-auto object-contain mix-blend-multiply contrast-110 transition-transform duration-300 hover:scale-105`} />
              </motion.div>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

