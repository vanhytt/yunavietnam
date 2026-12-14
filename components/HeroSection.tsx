'use client';

import { Phone, ArrowRight } from 'lucide-react';
import HeroSlider from './HeroSlider';
import { useLanguage, tx } from '@/lib/i18n/context';
import MotionReveal from './MotionReveal';
import LanguageTransition from './LanguageTransition';

export default function HeroSection() {
  const { lang, t } = useLanguage();
  const h = t.hero;

  return (
    <section className="relative overflow-hidden bg-[#3F4E2C] pt-14 md:pt-20 pb-16 md:pb-24">
      {/* Deep olive base gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#465725] via-[#3F4E2C] to-[#33401F] pointer-events-none" />

      {/* Aurora / Mesh Gradient */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden isolate aurora-sweep">
        <div className="aurora-orb-1 absolute -top-16 -right-10 sm:right-[3%] w-[420px] sm:w-[580px] h-[420px] sm:h-[580px] rounded-full blur-[80px] sm:blur-[110px] opacity-30 mix-blend-screen pointer-events-none" style={{ background: 'radial-gradient(circle, #FF6B00 0%, #F59E0B 45%, transparent 70%)' }} />
        <div className="aurora-orb-2 absolute top-[30%] right-[8%] sm:right-[18%] w-[450px] sm:w-[600px] h-[380px] sm:h-[500px] rounded-full blur-[90px] sm:blur-[120px] opacity-25 mix-blend-screen pointer-events-none" style={{ background: 'radial-gradient(circle, #10B981 0%, #059669 45%, transparent 70%)' }} />
        <div className="aurora-orb-3 absolute top-[8%] -left-16 sm:left-[2%] w-[400px] sm:w-[520px] h-[400px] sm:h-[520px] rounded-full blur-[85px] sm:blur-[115px] opacity-25 mix-blend-screen pointer-events-none" style={{ background: 'radial-gradient(circle, #3B82F6 0%, #06B6D4 50%, transparent 70%)' }} />
        <div className="aurora-orb-4 absolute top-[42%] left-[12%] sm:left-[24%] w-[380px] sm:w-[480px] h-[380px] sm:h-[480px] rounded-full blur-[85px] sm:blur-[110px] opacity-25 mix-blend-screen pointer-events-none" style={{ background: 'radial-gradient(circle, #EC4899 0%, #8B5CF6 50%, transparent 70%)' }} />
        <div className="absolute inset-0 pointer-events-none opacity-50" style={{ background: 'radial-gradient(ellipse at 50% 35%, transparent 35%, rgba(28, 36, 17, 0.6) 100%)' }} />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Badge */}
          <MotionReveal>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E67E22] mb-6 shadow-sm shadow-black/15">
              <span className="w-1.5 h-1.5 rounded-full bg-white/90 shrink-0" />
              <span className="text-white text-[11px] font-bold tracking-[0.15em] uppercase">
                <LanguageTransition>{tx(h.badge, lang)}</LanguageTransition>
              </span>
            </div>
          </MotionReveal>

          {/* H1 */}
          <MotionReveal delay={100}>
            <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-bold leading-[1.12] tracking-tight text-white drop-shadow-sm">
              <LanguageTransition>{tx(h.h1Line1, lang)}</LanguageTransition>
              <br />
              <LanguageTransition>{tx(h.h1Line2, lang)}</LanguageTransition><span className="font-playfair italic font-normal text-[#F39C12]"><LanguageTransition>{tx(h.h1Accent, lang)}</LanguageTransition></span>
            </h1>
          </MotionReveal>

          {/* Description */}
          <MotionReveal delay={200}>
            <p className="mt-6 max-w-3xl mx-auto text-base sm:text-lg text-white/90 leading-relaxed">
              <LanguageTransition className="block">{tx(h.description, lang)}</LanguageTransition>
            </p>
          </MotionReveal>

          {/* Company stats */}
          <MotionReveal delay={250}>
            <div className="mt-7 grid w-full max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
              {h.stats.map((stat) => (
                <div key={stat.en} className="flex min-h-14 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-center text-xs sm:text-sm text-white/85">
                  <LanguageTransition>{tx(stat, lang)}</LanguageTransition>
                </div>
              ))}
            </div>
          </MotionReveal>

          {/* CTAs */}
          <MotionReveal delay={300}>
            <div className="mt-8 flex flex-col items-center gap-3">
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a href="#lien-he" className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#E67E22] hover:bg-[#D97706] text-white text-[15px] font-bold rounded-xl transition-all shadow-lg shadow-black/20 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0">
                  <LanguageTransition>{tx(h.ctaPrimary, lang)}</LanguageTransition>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a href="tel:0981551439" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/20 border border-white/30 text-white text-[15px] font-semibold rounded-xl transition-all hover:-translate-y-0.5 active:translate-y-0 backdrop-blur-sm">
                  <Phone className="w-4 h-4 shrink-0" />
                  <LanguageTransition>{tx(h.ctaSecondary, lang)}</LanguageTransition>
                </a>
              </div>
              <p className="text-xs text-white/65 mt-1"><LanguageTransition>{tx(h.microcopy, lang)}</LanguageTransition></p>
            </div>
          </MotionReveal>
        </div>

        {/* Slider */}
        <MotionReveal delay={400}>
          <div className="mt-14 w-full max-w-5xl mx-auto">
            <div className="rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
              <HeroSlider />
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}


