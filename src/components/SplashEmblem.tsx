import React from 'react';

const LIGHT = {
  id: 'emblem',
  a: '#142D49', b: '#2563A6', c: '#0EA5E9', // gradient ramp
  trace: '#2563A6', core: '#142D49', head: '#0EA5E9', headLine: '#2563A6', dash: '#E0F2FE', pulse: '#38BDF8',
};
const DARK = {
  id: 'emblemDark',
  a: '#38BDF8', b: '#7DD3FC', c: '#E0F2FE',
  trace: '#7DD3FC', core: '#E0F2FE', head: '#BAE6FD', headLine: '#E0F2FE', dash: '#E0F2FE', pulse: '#BAE6FD',
};

/**
 * The cloud-circuit-arrow emblem from the loading screen.
 * Darker blues by default (light pages); `onDark` uses the loading screen's bright blues.
 */
export const SplashEmblem: React.FC<{ className?: string; onDark?: boolean }> = ({ className, onDark = false }) => {
  const P = onDark ? DARK : LIGHT;
  return (
  <svg viewBox="-80 -61 161 123" fill="none" role="img" aria-label="Arrowspace Technology" className={className}>
    <defs>
      <linearGradient id={`${P.id}Stroke`} x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor={P.a} />
        <stop offset="52%" stopColor={P.b} />
        <stop offset="100%" stopColor={P.c} />
      </linearGradient>
      <linearGradient id={`${P.id}Arrow`} x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor={onDark ? '#60A5FA' : P.a} />
        <stop offset="55%" stopColor={onDark ? '#90CDF4' : P.b} />
        <stop offset="100%" stopColor={P.c} />
      </linearGradient>
    </defs>

    {/* Subtle Ambient Cloud-Silhouette Glow Halo */}
    <path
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
    <path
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
    <path
      d="M -40 56
         A 34 34 0 0 1 -68 22
         A 33 33 0 0 1 -35 -12
         A 43 43 0 0 1 37 -37"
      stroke={`url(#${P.id}Stroke)`}
      strokeWidth="4.8"
      strokeLinecap="round"
      fill="none"
     
    />

    {/* Right & Bottom-Right Cloud Lobe Drawn by Converging Trace Energy */}
    <path
      d="M 58 -10
         A 36 36 0 0 1 46 56
         L -12 56"
      stroke={`url(#${P.id}Stroke)`}
      strokeWidth="4.8"
      strokeLinecap="round"
      fill="none"
     
    />

    {/* Moving Cyan Signal Pulse Along Cloud Perimeter */}
    <path
      d="M -40 56 A 34 34 0 0 1 -68 22 A 33 33 0 0 1 -35 -12 A 43 43 0 0 1 37 -37"
      stroke={P.pulse}
      strokeWidth="2"
      strokeDasharray="6 10"
      strokeLinecap="round"
      className="ai-route-flow"
      opacity="0.85"
    />

    {/* Upper-Left Internal Neural-Circuit Traces */}
    <g
      stroke={P.trace}
      strokeWidth="2.2"
      strokeOpacity="0.92"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <path d="M -38 30 L 8 -16" />
      <path d="M -54 14 L -32 14 L -8 -10" />
      <path d="M -42 -4 L -26 -4 L -18 -12 L -18 -28 L -6 -38" />
    </g>
    {/* Cyan Luminous Halos + Bright Ice-White Node Cores */}
    <g fill="#38BDF8" fillOpacity="0.45">
      <circle cx="-38" cy="30" r="6" />
      <circle cx="-54" cy="14" r="6" />
      <circle cx="-42" cy="-4" r="6" />
      <circle cx="-6" cy="-38" r="5.5" />
      <circle cx="-8" cy="-10" r="5.5" />
      <circle cx="8" cy="-16" r="5.5" />
    </g>
    <g fill={P.core}>
      <circle cx="-38" cy="30" r="3" className="ai-node-pulse" />
      <circle cx="-54" cy="14" r="3" className="ai-node-pulse" style={{ animationDelay: '0.4s' }} />
      <circle cx="-42" cy="-4" r="3" className="ai-node-pulse" style={{ animationDelay: '0.8s' }} />
      <circle cx="-6" cy="-38" r="2.8" fill={P.core} />
      <circle cx="-8" cy="-10" r="2.8" fill={P.core} />
      <circle cx="8" cy="-16" r="2.8" fill={P.core} />
    </g>

    {/* Lower-Right Internal Neural-Circuit Traces */}
    <g
      stroke={P.trace}
      strokeWidth="2.2"
      strokeOpacity="0.92"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <path d="M 2 54 L 28 28" />
      <path d="M 24 54 L 40 38" />
      <path d="M 30 12 L 40 2 L 54 16" />
      <path d="M 30 12 L 56 38" />
    </g>
    <g fill="#38BDF8" fillOpacity="0.45">
      <circle cx="28" cy="28" r="5.5" />
      <circle cx="40" cy="38" r="5.2" />
      <circle cx="54" cy="16" r="6" />
      <circle cx="56" cy="38" r="5.2" />
    </g>
    <g fill={P.core}>
      <circle cx="28" cy="28" r="2.8" fill={P.core} />
      <circle cx="40" cy="38" r="2.6" fill={P.core} />
      <circle cx="54" cy="16" r="3.2" fill={P.core} className="ai-node-pulse" style={{ animationDelay: '0.6s' }} />
      <circle cx="56" cy="38" r="2.6" />
    </g>

    {/* Aligned 45° Collinear Diagonal Upward Arrow: (-32, 56) -> (66, -42) */}
    <path
      d="M -32 56 L 60 -39.5"
      stroke="#38BDF8"
      strokeWidth="12"
      strokeOpacity="0.24"
      strokeLinecap="round"
     
    />
    <path
      d="M -32 56 L 60 -39.5"
      stroke={`url(#${P.id}Arrow)`}
      strokeWidth="5.4"
      strokeLinecap="round"
     
    />
    <path
      d="M -32 56 L 60 -39.5"
      stroke={P.dash}
      strokeWidth="2.2"
      strokeDasharray="4 12"
      strokeLinecap="round"
      className="ai-route-flow"
    />
    <polygon
      points="76,-56 45.7,-46.9 55.2,-41.9 63,-36 67.8,-26.7"
      fill={P.head}
      stroke={P.headLine}
      strokeWidth="0.8"
      strokeLinejoin="miter"
     
    />

    {/* Perimeter Connection Port Rings */}
    <circle cx="-68" cy="22" r="5.5" fill="none" stroke={P.trace} strokeWidth="1.3" className="ai-node-ring" />
    <circle cx="0" cy="-52" r="5.5" fill="none" stroke={P.trace} strokeWidth="1.3" className="ai-node-ring" style={{ animationDelay: '0.5s' }} />
    <circle cx="74" cy="20" r="5.5" fill="none" stroke={P.trace} strokeWidth="1.3" className="ai-node-ring" style={{ animationDelay: '0.9s' }} />
  </svg>
  );
};