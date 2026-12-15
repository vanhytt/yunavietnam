'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage, tx } from '@/lib/i18n/context';
import type { Lang } from '@/lib/i18n/translations';
import LanguageTransition from './LanguageTransition';

const LANGS: Lang[] = ['vi', 'zh', 'en'];
const LANG_LABELS: Record<Lang, string> = { vi: 'VI', zh: '中文', en: 'EN' };

function LangSwitcher({
  lang,
  setLang,
  mobile = false,
}: {
  lang: Lang;
  setLang: (lang: Lang) => void;
  mobile?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const layoutId = mobile ? 'active-lang-pill-mobile' : 'active-lang-pill';

  return (
    <div className="flex items-center rounded-full border border-[#EADCCF] bg-[#F5ECE1]/60 p-1 text-[11px] font-semibold">
      {LANGS.map((language, index) => (
        <button
          key={language}
          type="button"
          onClick={() => setLang(language)}
          aria-pressed={lang === language}
          className={`relative isolate rounded-lg px-3 py-1.5 transition-colors duration-150 ${lang === language ? 'text-white' : 'text-[#5C554B] hover:text-[#232E18]'} ${index > 0 ? 'border-l border-[#EADCCF]' : ''}`}
        >
          {lang === language && (
            <motion.span
              layoutId={layoutId}
              aria-hidden="true"
              className="absolute inset-0 -z-10 rounded-lg bg-[#3F4E2C]"
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 380, damping: 30 }
              }
            />
          )}
          <span className="relative z-10">{LANG_LABELS[language]}</span>
        </button>
      ))}
    </div>
  );
}

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const h = t.header;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: tx(h.nav.about, lang), href: '#about' },
    { label: tx(h.nav.industries, lang), href: '#industries' },
    { label: tx(h.nav.process, lang), href: '#process' },
    { label: tx(h.nav.services, lang), href: '#dich-vu' },
    { label: tx(h.nav.products, lang), href: '#san-pham' },
    { label: tx(h.nav.partners, lang), href: '#partners' },
    { label: tx(h.nav.contact, lang), href: '#contact' },
  ];

  return (
    <header className={`sticky top-0 z-50 w-full bg-[#FDF8F3]/95 backdrop-blur-md transition-all duration-300 ${scrolled ? 'shadow-[0_4px_20px_rgba(230,126,34,0.08)] border-b border-[#E67E22]/20' : 'border-b border-[#E67E22]/15'}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">

          {/* LOGO */}
          <a href="#" className="flex items-center shrink-0 py-1">
            <img
              src="/anh/logo.jpg"
              alt="YUNA Việt Nam"
              className="h-10 md:h-12 w-auto object-contain mix-blend-multiply"
              onError={(e) => {
                const img = e.currentTarget as HTMLImageElement;
                if (!img.src.endsWith('.svg')) img.src = '/anh/logo.svg';
              }}
            />
          </a>

          {/* NAV */}
          <nav className="hidden md:flex items-center gap-2 lg:gap-6">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}
                className="whitespace-nowrap text-xs font-medium text-[#3A472B] transition-colors duration-150 hover:text-[#E67E22] lg:text-[13.5px]">
                <LanguageTransition>{item.label}</LanguageTransition>
              </a>
            ))}
          </nav>

          {/* RIGHT */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <LangSwitcher lang={lang} setLang={setLang} />
            <a href="#contact"
              className="px-4 py-2 text-[13px] font-semibold text-white bg-[#E67E22] rounded-lg hover:bg-[#D97706] transition-colors shadow-sm whitespace-nowrap">
              <LanguageTransition>{tx(h.cta, lang)}</LanguageTransition>
            </a>
          </div>

          {/* MOBILE BUTTON */}
          <button onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-[#3A472B] hover:bg-[#F5ECE1]/80 transition-colors" aria-label="Toggle menu">
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E67E22]/15 bg-[#FDF8F3] px-4 pb-5 pt-2 space-y-0.5">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-[#3A472B] hover:text-[#E67E22] hover:bg-[#F5ECE1]/60 rounded-lg transition-colors">
              {item.label}
            </a>
          ))}
          <div className="pt-3 border-t border-[#E67E22]/15 flex items-center gap-3 mt-1">
            <LangSwitcher lang={lang} setLang={setLang} mobile />
            <a href="#contact" onClick={() => setMobileOpen(false)}
              className="flex-1 text-center px-4 py-2 text-sm font-semibold text-white bg-[#E67E22] rounded-lg hover:bg-[#D97706] transition-colors">
              <LanguageTransition>{tx(h.cta, lang)}</LanguageTransition>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

