'use client';

import { motion, useInView, type Variants } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** If true, applies staggered animation to direct children */
  stagger?: boolean;
  /** Animation direction: 'up' (default), 'down', 'left', 'right', 'fade' */
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade';
  /** Custom viewport settings */
  viewport?: { once?: boolean; amount?: number; margin?: string };
  /** Custom duration */
  duration?: number;
}

const defaultVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
    x: 0,
  },
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1], // Smooth acceleration curve (cubic-bezier)
    },
  },
};

const directionVariants: Record<string, Variants> = {
  up: {
    hidden: { opacity: 0, y: 24, x: 0 },
    visible: { 
      opacity: 1, 
      y: 0, 
      x: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
    }
  },
  down: {
    hidden: { opacity: 0, y: -24, x: 0 },
    visible: { 
      opacity: 1, 
      y: 0, 
      x: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
    }
  },
  left: {
    hidden: { opacity: 0, x: 24, y: 0 },
    visible: { 
      opacity: 1, 
      x: 0, 
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
    }
  },
  right: {
    hidden: { opacity: 0, x: -24, y: 0 },
    visible: { 
      opacity: 1, 
      x: 0, 
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
    }
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0,
    },
  },
};

export default function MotionReveal({
  children,
  className = '',
  delay = 0,
  stagger = false,
  direction = 'up',
  viewport = { once: true, amount: 0.15 },
  duration,
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once: viewport?.once ?? true,
    amount: viewport?.amount ?? 0.15,
    margin: viewport?.margin as any ?? undefined,
  });

  const variants = stagger
    ? staggerContainer
    : directionVariants[direction] || directionVariants.up;

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants}
      className={className}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </motion.div>
  );
}

// Re-export for staggered children
export { staggerContainer, directionVariants };