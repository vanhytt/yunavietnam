'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/lib/i18n/context';
import type { ReactNode } from 'react';

interface LanguageTransitionProps {
  children: ReactNode;
  className?: string;
}

export default function LanguageTransition({
  children,
  className = 'inline-block',
}: LanguageTransitionProps) {
  const { lang } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={lang}
        initial={reduceMotion ? false : { opacity: 0.35, y: 6, filter: 'blur(4px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={reduceMotion ? undefined : { opacity: 0, y: -2, filter: 'blur(2px)' }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
        }
        className={className}
      >
        {children}
      </motion.span>
    </AnimatePresence>
  );
}
