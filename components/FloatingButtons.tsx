'use client';

import { useEffect, useState } from 'react';
import { useLanguage, tx } from '@/lib/i18n/context';
import LanguageTransition from './LanguageTransition';

export default function FloatingButtons() {
  const { lang, t } = useLanguage();
  const f = t.floating;
  const [shouldHideButtons, setShouldHideButtons] = useState(false);

  useEffect(() => {
    const processSection = document.getElementById('process');
    const ecommerceSection = document.getElementById('dich-vu');

    if (!processSection && !ecommerceSection) {
      return;
    }

    const isMobile = window.matchMedia('(max-width: 767px)');
    const isVisible = (section: HTMLElement | null) => {
      if (!section) {
        return false;
      }

      const bounds = section.getBoundingClientRect();
      return bounds.bottom > 0 && bounds.top < window.innerHeight;
    };
    const updateVisibility = () => {
      setShouldHideButtons(
        isVisible(ecommerceSection) || (isMobile.matches && isVisible(processSection)),
      );
    };
    const observer = new IntersectionObserver(updateVisibility);

    if (processSection) {
      observer.observe(processSection);
    }

    if (ecommerceSection) {
      observer.observe(ecommerceSection);
    }

    window.addEventListener('resize', updateVisibility);
    updateVisibility();

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  return (
    <div hidden={shouldHideButtons} className="fixed bottom-6 right-5 z-50 flex flex-col items-end gap-3 pointer-events-auto">
      {/* Facebook */}
      <a
        href="https://www.facebook.com/yunavietnamfanpage/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white text-sm font-semibold shadow-lg shadow-black/20 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap"
        aria-label="Facebook YUNA Việt Nam"
      >
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6v2.1h-3v3.2h3V21h3.9z" />
        </svg>
        Facebook
      </a>

      {/* Zalo */}
      <a
        href="https://zalo.me/0981551439"
        target="_blank"
        rel="noopener noreferrer"
        className="px-5 py-2.5 rounded-full bg-[#E67E22] hover:bg-[#D97706] text-white text-sm font-semibold shadow-lg shadow-black/20 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap"
        aria-label="Chat Zalo"
      >
        <LanguageTransition>{tx(f.zalo, lang)}</LanguageTransition>
      </a>

      {/* Hotline */}
      <a
        href="tel:0981551439"
        className="px-5 py-2.5 rounded-full bg-[#D92D20] hover:bg-[#B91C1C] text-white text-sm font-semibold shadow-lg shadow-black/20 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap"
        aria-label="Hotline 0981 551 439"
      >
        <LanguageTransition>{tx(f.hotline, lang)}</LanguageTransition>
      </a>
    </div>
  );
}


