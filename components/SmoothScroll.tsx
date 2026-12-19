'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Initialize Lenis with premium smooth scroll parameters
    const lenis = new Lenis({
      lerp: 0.08,
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
      infinite: false,
    });
    const scrollOffset = 80;
    let resizeFrameId = 0;
    const resizeObserver = new ResizeObserver(() => {
      if (resizeFrameId) return;
      resizeFrameId = requestAnimationFrame(() => {
        lenis.resize();
        resizeFrameId = 0;
      });
    });
    resizeObserver.observe(document.body);
    const main = document.querySelector('main');
    if (main) resizeObserver.observe(main);

    // Handle anchor links with the same offset as scroll-mt-20.
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const target = document.querySelector(hash);
        if (target) {
          // Wait for DOM update
          setTimeout(() => {
            const targetPosition = target.getBoundingClientRect().top + window.scrollY - scrollOffset;
            lenis.scrollTo(targetPosition, { immediate: true });
          }, 100);
        }
      }
    };

    // Initial hash check
    if (window.location.hash) {
      handleHashChange();
    }

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);

    // Custom scroll to function for anchor links
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      if (anchor) {
        const hash = anchor.getAttribute('href');
        if (hash && hash.startsWith('#') && hash.length > 1) {
          const targetElement = document.querySelector(hash);
          if (targetElement) {
            e.preventDefault();
            const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - scrollOffset;
            lenis.scrollTo(targetPosition, { duration: 1.2 });
            // Update URL without triggering full page reload
            history.pushState(null, '', hash);
          }
        }
      }
    };

    document.addEventListener('click', handleClick);

    // Animation frame loop
    let animationFrameId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    };
    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      cancelAnimationFrame(resizeFrameId);
      resizeObserver.disconnect();
      lenis.destroy();
      window.removeEventListener('hashchange', handleHashChange);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  return <>{children}</>;
}