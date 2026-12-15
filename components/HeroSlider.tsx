'use client';

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage, tx } from '@/lib/i18n/context';

const DIRECTOR_SLIDE_SRC = '/anh/anhgiamdoc.jpg';
const SLIDE_SRCS = [DIRECTOR_SLIDE_SRC, '/anh/yuna1.jpg', '/anh/yuna2.jpg', '/anh/yuna3.jpg'];

export default function HeroSlider() {
  const { lang, t } = useLanguage();
  const slides = t.hero.slides;

  const [current, setCurrent] = useState(0);
  const goTo = useCallback((idx: number) => setCurrent(idx), []);
  const next = useCallback(() => setCurrent((p) => (p + 1) % SLIDE_SRCS.length), []);
  const prev = useCallback(() => setCurrent((p) => (p - 1 + SLIDE_SRCS.length) % SLIDE_SRCS.length), []);

  useEffect(() => {
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="w-full h-[420px] sm:h-[480px] md:h-[530px] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl relative select-none bg-black/40">
      {SLIDE_SRCS.map((src, index) => {
        const isActive = index === current;
        const isDirectorSlide = src === DIRECTOR_SLIDE_SRC;
        const caption = tx(slides[index], lang);
        return (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}
          >
            <img src={src} alt="" aria-hidden="true" className={`absolute inset-0 w-full h-full object-cover blur-xl scale-110 brightness-75 select-none pointer-events-none ${isDirectorSlide ? 'object-top' : ''}`} />
            <div className="relative z-10 w-full h-full flex items-center justify-center">
              <img src={src} alt={caption} className={`w-full h-full object-contain select-none ${isDirectorSlide ? 'object-top' : ''}`} />
            </div>
            <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
            <div className="absolute bottom-5 left-6 sm:bottom-7 sm:left-8 z-30 max-w-[70%] sm:max-w-[75%]">
              <p className="text-white font-medium text-base sm:text-lg md:text-xl drop-shadow-md leading-snug">{caption}</p>
            </div>
          </div>
        );
      })}

      <button onClick={prev} aria-label="Previous slide" className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#FFFDFB]/95 hover:bg-[#E67E22] hover:text-white text-[#232E18] shadow-xl flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer">
        <ChevronLeft className="w-6 h-6" strokeWidth={2.5} />
      </button>
      <button onClick={next} aria-label="Next slide" className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#FFFDFB]/95 hover:bg-[#E67E22] hover:text-white text-[#232E18] shadow-xl flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer">
        <ChevronRight className="w-6 h-6" strokeWidth={2.5} />
      </button>

      <div className="absolute bottom-5 right-6 sm:bottom-7 sm:right-8 z-30 flex items-center gap-2">
        {SLIDE_SRCS.map((_, index) => (
          <button key={index} onClick={() => goTo(index)} aria-label={`Slide ${index + 1}`}
            className={`transition-all duration-300 rounded-full cursor-pointer ${index === current ? 'w-6 h-2 bg-[#E67E22]' : 'w-2 h-2 bg-white/50 hover:bg-white/80'}`} />
        ))}
      </div>
    </div>
  );
}

