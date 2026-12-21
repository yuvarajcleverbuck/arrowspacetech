import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';

export const CORPORATE_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_TIMING = {
  micro: 0.18,
  card: 0.28,
  entrance: 0.46,
  hero: 0.52,
} as const;

const supportsIntersectionObserver = () =>
  typeof window !== 'undefined' && 'IntersectionObserver' in window;

interface HeroRevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Hero entrance motion: subtle fade-and-rise once on initial mount,
 * settling into a completely static, readable state.
 */
export const HeroReveal: React.FC<HeroRevealProps> = ({
  children,
  delay = 0,
  y = 12,
  className = '',
}) => {
  const canAnimate = typeof window !== 'undefined';

  return (
    <motion.div
      initial={canAnimate ? { opacity: 0, y } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: MOTION_TIMING.hero,
        delay,
        ease: CORPORATE_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface SectionRevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Scroll-triggered section/block reveal.
 * Uses `amount: 'some'` and `once: true` so tall mobile sections always trigger
 * and animations never replay when scrolling up and down.
 */
export const SectionReveal: React.FC<SectionRevealProps> = ({
  children,
  delay = 0,
  y = 12,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const hasIO = supportsIntersectionObserver();
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const [forceVisible, setForceVisible] = useState(!hasIO);

  useEffect(() => {
    if (!hasIO) {
      setForceVisible(true);
    }
  }, [hasIO]);

  const isVisible = forceVisible || isInView;

  return (
    <motion.div
      ref={ref}
      initial={hasIO ? { opacity: 0, y } : false}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{
        duration: MOTION_TIMING.entrance,
        delay,
        ease: CORPORATE_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

/**
 * Container coordinating small, crisp stagger entrances across grouped cards.
 */
export const StaggerGrid: React.FC<StaggerGridProps> = ({
  children,
  className = '',
  staggerDelay = 0.055,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const hasIO = supportsIntersectionObserver();
  const isInView = useInView(ref, { once: true, amount: 'some' });

  return (
    <motion.div
      ref={ref}
      initial={hasIO ? 'hidden' : false}
      animate={!hasIO || isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className = '',
  y = 12,
}) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: MOTION_TIMING.entrance,
            ease: CORPORATE_EASE,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface PageTransitionProps {
  pageKey: string;
  children: React.ReactNode;
}

/**
 * Subtle screen entrance when switching routes so all pages share consistent pacing.
 */
export const PageTransition: React.FC<PageTransitionProps> = ({ pageKey, children }) => {
  const canAnimate = typeof window !== 'undefined';

  return (
    <motion.div
      key={pageKey}
      initial={canAnimate ? { opacity: 0, y: 6 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.28,
        ease: CORPORATE_EASE,
      }}
    >
      {children}
    </motion.div>
  );
};
