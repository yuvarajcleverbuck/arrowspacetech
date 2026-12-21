import React from 'react';
import { motion } from 'motion/react';
import { CORPORATE_EASE } from './MotionPrimitives';

const once = { once: true } as const;
const draw = {
  initial: { pathLength: 0 },
  whileInView: { pathLength: 1 },
  viewport: once,
  transition: { duration: 1.4, ease: CORPORATE_EASE },
};
const rise = { ...draw, transition: { duration: 0.9, delay: 0.7, ease: CORPORATE_EASE } };
const tip = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: once,
  transition: { duration: 0.3, delay: 1.5 },
};

/** The cloud-circuit-arrow emblem from the loading screen, in darker blues for a light background. */
export const SplashEmblem: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="-80 -61 161 123" fill="none" role="img" aria-label="Arrowspace Technology" className={className}>
    <defs>
      <linearGradient id="emblemStroke" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#142D49" />
        <stop offset="52%" stopColor="#2563A6" />
        <stop offset="100%" stopColor="#0EA5E9" />
      </linearGradient>
      <linearGradient id="emblemArrow" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#142D49" />
        <stop offset="55%" stopColor="#2563A6" />
        <stop offset="100%" stopColor="#0EA5E9" />
      </linearGradient>
    </defs>

    {/* Subtle Ambient Cloud-Silhouette Glow Halo */}
    <motion.path
      d="M -40 56
         A 34 34 0 0 1 -68 22
         A 33 33 0 0 1 -35 -12
         A 43 43 0 0 1 37 -37"
      stroke="#38BDF8"
      strokeWidth="11"
      strokeOpacity="0.22"
      strokeLinecap="round"
      fill="none"
    />
    <motion.path
      d="M 58 -10
         A 36 36 0 0 1 46 56
         L -12 56"
      stroke="#38BDF8"
      strokeWidth="11"
      strokeOpacity="0.22"
      strokeLinecap="round"
      fill="none"
    />

    {/* Faint Blueprint Guide Underlay */}
    <path
      d="M -40 56 A 34 34 0 0 1 -68 22 A 33 33 0 0 1 -35 -12 A 43 43 0 0 1 37 -37"
      stroke="#38BDF8"
      strokeWidth="3.5"
      strokeOpacity="0.18"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M 58 -10 A 36 36 0 0 1 46 56 L -12 56"
      stroke="#38BDF8"
      strokeWidth="3.5"
      strokeOpacity="0.18"
      strokeLinecap="round"
      fill="none"
    />

    {/* Left & Top Cloud Arch Drawn by Converging Trace Energy */}
    <motion.path
      d="M -40 56
         A 34 34 0 0 1 -68 22
         A 33 33 0 0 1 -35 -12
         A 43 43 0 0 1 37 -37"
      stroke="url(#emblemStroke)"
      strokeWidth="4.8"
      strokeLinecap="round"
      fill="none"
      {...draw}
    />

    {/* Right & Bottom-Right Cloud Lobe Drawn by Converging Trace Energy */}
    <motion.path
      d="M 58 -10
         A 36 36 0 0 1 46 56
         L -12 56"
      stroke="url(#emblemStroke)"
      strokeWidth="4.8"
      strokeLinecap="round"
      fill="none"
      {...draw}
    />

    {/* Moving Cyan Signal Pulse Along Cloud Perimeter */}
    <path
      d="M -40 56 A 34 34 0 0 1 -68 22 A 33 33 0 0 1 -35 -12 A 43 43 0 0 1 37 -37"
      stroke="#38BDF8"
      strokeWidth="2"
      strokeDasharray="6 10"
      strokeLinecap="round"
      className="ai-route-flow"
      opacity="0.85"
    />

    {/* Upper-Left Internal Neural-Circuit Traces */}
    <motion.g
      stroke="#2563A6"
      strokeWidth="2.2"
      strokeOpacity="0.92"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <motion.path d="M -38 30 L 8 -16" {...draw} />
      <motion.path d="M -54 14 L -32 14 L -8 -10" {...draw} />
      <motion.path d="M -42 -4 L -26 -4 L -18 -12 L -18 -28 L -6 -38" {...draw} />
    </motion.g>
    {/* Cyan Luminous Halos + Bright Ice-White Node Cores */}
    <g fill="#38BDF8" fillOpacity="0.45">
      <circle cx="-38" cy="30" r="6" />
      <circle cx="-54" cy="14" r="6" />
      <circle cx="-42" cy="-4" r="6" />
      <circle cx="-6" cy="-38" r="5.5" />
      <circle cx="-8" cy="-10" r="5.5" />
      <circle cx="8" cy="-16" r="5.5" />
    </g>
    <g fill="#142D49">
      <circle cx="-38" cy="30" r="3" className="ai-node-pulse" />
      <circle cx="-54" cy="14" r="3" className="ai-node-pulse" style={{ animationDelay: '0.4s' }} />
      <circle cx="-42" cy="-4" r="3" className="ai-node-pulse" style={{ animationDelay: '0.8s' }} />
      <circle cx="-6" cy="-38" r="2.8" fill="#142D49" />
      <circle cx="-8" cy="-10" r="2.8" fill="#142D49" />
      <circle cx="8" cy="-16" r="2.8" fill="#142D49" />
    </g>

    {/* Lower-Right Internal Neural-Circuit Traces */}
    <motion.g
      stroke="#2563A6"
      strokeWidth="2.2"
      strokeOpacity="0.92"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <motion.path d="M 2 54 L 28 28" {...draw} />
      <motion.path d="M 24 54 L 40 38" {...draw} />
      <motion.path d="M 30 12 L 40 2 L 54 16" {...draw} />
      <motion.path d="M 30 12 L 56 38" {...draw} />
    </motion.g>
    <g fill="#38BDF8" fillOpacity="0.45">
      <circle cx="28" cy="28" r="5.5" />
      <circle cx="40" cy="38" r="5.2" />
      <circle cx="54" cy="16" r="6" />
      <circle cx="56" cy="38" r="5.2" />
    </g>
    <g fill="#142D49">
      <circle cx="28" cy="28" r="2.8" fill="#142D49" />
      <circle cx="40" cy="38" r="2.6" fill="#142D49" />
      <circle cx="54" cy="16" r="3.2" fill="#142D49" className="ai-node-pulse" style={{ animationDelay: '0.6s' }} />
      <circle cx="56" cy="38" r="2.6" />
    </g>

    {/* Aligned 45° Collinear Diagonal Upward Arrow: (-32, 56) -> (66, -42) */}
    <motion.path
      d="M -32 56 L 60 -39.5"
      stroke="#38BDF8"
      strokeWidth="12"
      strokeOpacity="0.24"
      strokeLinecap="round"
      {...rise}
    />
    <motion.path
      d="M -32 56 L 60 -39.5"
      stroke="url(#emblemArrow)"
      strokeWidth="5.4"
      strokeLinecap="round"
      {...rise}
    />
    <path
      d="M -32 56 L 60 -39.5"
      stroke="#E0F2FE"
      strokeWidth="2.2"
      strokeDasharray="4 12"
      strokeLinecap="round"
      className="ai-route-flow"
    />
    <motion.polygon
      points="76,-56 45.7,-46.9 55.2,-41.9 63,-36 67.8,-26.7"
      fill="#0EA5E9"
      stroke="#2563A6"
      strokeWidth="0.8"
      strokeLinejoin="miter"
      {...tip}
    />

    {/* Perimeter Connection Port Rings */}
    <circle cx="-68" cy="22" r="5.5" fill="none" stroke="#2563A6" strokeWidth="1.3" className="ai-node-ring" />
    <circle cx="0" cy="-52" r="5.5" fill="none" stroke="#2563A6" strokeWidth="1.3" className="ai-node-ring" style={{ animationDelay: '0.5s' }} />
    <circle cx="74" cy="20" r="5.5" fill="none" stroke="#2563A6" strokeWidth="1.3" className="ai-node-ring" style={{ animationDelay: '0.9s' }} />
  </svg>
);
