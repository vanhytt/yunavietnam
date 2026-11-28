'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis with premium smooth scroll parameters
    lenisRef.current = new Lenis({
      lerp: 0.08,
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
      infinite: false,
    });

    // Handle anchor links with smooth scroll offset for sticky header
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const target = document.querySelector(hash);
        if (target) {
          // Wait for DOM update
          setTimeout(() => {
            const headerHeight = 64; // Approximate header height
            const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
            lenisRef.current?.scrollTo(targetPosition, { immediate: true });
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
            const headerHeight = 64;
            const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;
            lenisRef.current?.scrollTo(targetPosition, { duration: 1.2 });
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
      lenisRef.current?.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    };
    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenisRef.current?.destroy();
      window.removeEventListener('hashchange', handleHashChange);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  return <>{children}</>;
}