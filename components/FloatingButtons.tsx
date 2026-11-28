'use client';

import { useLanguage, tx } from '@/lib/i18n/context';
import LanguageTransition from './LanguageTransition';

export default function FloatingButtons() {
  const { lang, t } = useLanguage();
  const f = t.floating;

  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col items-end gap-3 pointer-events-auto">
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


