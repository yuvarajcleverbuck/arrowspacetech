import React from 'react';
import { motion } from 'motion/react';
import { CORPORATE_EASE } from './MotionPrimitives';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  lead?: string;
  text: React.ReactNode;
  children?: React.ReactNode;
  /** Picture or graphic shown beside the words on wide screens. */
  aside?: React.ReactNode;
}

/** The dark opening panel shared by the inner pages. */
export const PageHero: React.FC<PageHeroProps> = ({ eyebrow, title, lead, text, children, aside }) => (
  <div className="relative overflow-hidden rounded-3xl bg-[#0B1C31] text-white p-6 sm:p-10 shadow-[0_30px_60px_-28px_rgba(11,28,49,0.75)]">
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-0 bg-[radial-gradient(600px_circle_at_90%_0%,rgba(37,99,166,0.55),transparent),radial-gradient(500px_circle_at_0%_100%,rgba(34,211,238,0.16),transparent)]" />
      <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(#90CDF4_1px,transparent_1px),linear-gradient(90deg,#90CDF4_1px,transparent_1px)] [background-size:36px_36px]" />
    </div>

    <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: CORPORATE_EASE }}
        className={`min-w-0 space-y-3 ${aside ? 'lg:col-span-7' : 'lg:col-span-12 max-w-3xl'}`}
      >
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#67E8F9]">{eyebrow}</div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">{title}</h1>
        {lead && <p className="text-base font-semibold text-[#90CDF4] leading-snug">{lead}</p>}
        <div className="text-sm sm:text-[15px] leading-relaxed text-white/80 space-y-3">{text}</div>
        {children}
      </motion.div>

      {aside && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: CORPORATE_EASE }}
          className="min-w-0 lg:col-span-5"
        >
          {aside}
        </motion.div>
      )}
    </div>
  </div>
);
