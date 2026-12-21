import React from 'react';

/**
 * Full-bleed subtle SVG backdrop for the Homepage Hero section.
 * Features the Arrowspace Technology cloud-circuit-arrow emblem integrated
 * with circuit traces, triangulated constellation lines, and moving dashed
 * route animations consistent with the Global Presence Map SVG.
 */
export const HeroAIBackdrop: React.FC = () => {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Subtle Radial Ambient Lighting */}
      <div
        className="absolute -top-24 left-[38%] w-[560px] h-[560px] rounded-full opacity-40 hero-ambient-drift"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.24) 0%, rgba(37, 99, 166, 0.14) 45%, rgba(20, 45, 73, 0) 72%)',
        }}
      />
      <div
        className="absolute -bottom-32 left-1/4 w-[460px] h-[460px] rounded-full opacity-25 hero-ambient-drift"
        style={{
          animationDelay: '6s',
          background:
            'radial-gradient(circle, rgba(144, 205, 244, 0.2) 0%, rgba(20, 45, 73, 0) 70%)',
        }}
      />

      {/* Connected Circuit, Constellation & Arrowspace Emblem SVG */}
      <svg
        className="w-full h-full opacity-35 sm:opacity-65"
        viewBox="0 0 1440 640"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="heroLogoGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
            <stop offset="55%" stopColor="#2563A6" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#142D49" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="heroTraceGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#90CDF4" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="heroGoldTrace" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#FDE68A" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#90CDF4" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {/* Secondary Faint PCB Circuit Traces Feeding Into Centered Hero Emblem */}
        <g stroke="#90CDF4" strokeWidth="1" strokeOpacity="0.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 140 265 H 390 L 425 230 H 590 L 625 265 H 706" />
          <path d="M 852 280 H 1165 L 1205 240 H 1390" />
          <path d="M 845 310 H 1185 L 1225 350 H 1365" />
          <path d="M 780 202 V 110 L 815 75 V 30" />
          <path d="M 780 322 V 435 L 745 470 V 565" />
        </g>

        {/* Primary PCB Circuit Rails Connected to Arrowspace Emblem */}
        <g stroke="url(#heroTraceGrad)" strokeWidth="1.3" strokeOpacity="0.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 150 150 H 460 L 540 230 H 712" />
          <path d="M 120 405 H 440 L 540 305 H 710" />
          <path d="M 1350 165 H 1055 L 960 260 H 856" />
          <path d="M 1355 405 H 1070 L 970 305 H 852" />
        </g>

        {/* Gold Diagonal Accent Circuit Line Aligned with Arrow Tip */}
        <g stroke="url(#heroGoldTrace)" strokeWidth="1.25" strokeOpacity="0.46" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 850 215 L 945 120 H 1135 L 1205 50 H 1345" />
          <path d="M 185 480 H 385 L 475 390" />
        </g>

        {/* Map-Style Moving Dashed Circuit Flows */}
        <g
          stroke="#90CDF4"
          strokeWidth="1.75"
          strokeDasharray="6 10"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="ai-route-flow"
          opacity="0.78"
        >
          <path d="M 150 150 H 460 L 540 230 H 712" />
          <path d="M 120 405 H 440 L 540 305 H 710" />
          <path d="M 1350 165 H 1055 L 960 260 H 856" />
          <path d="M 1355 405 H 1070 L 970 305 H 852" />
        </g>

        {/* Reverse Map-Style Gold Moving Route Along Arrow Trajectory */}
        <g
          stroke="#FDE68A"
          strokeWidth="1.5"
          strokeDasharray="4 12"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="ai-route-flow-slow"
          opacity="0.68"
        >
          <path d="M 1345 50 H 1205 L 1135 120 H 945 L 850 215" />
          <path d="M 140 265 H 390 L 425 230 H 590 L 625 265 H 706" />
        </g>

        {/* Subtle Central Arrowspace Cloud-Circuit-Arrow Emblem (Luminous Cyan Palette) */}
        <g>
          <circle cx="780" cy="260" r="145" fill="url(#heroLogoGlow)" />

          <g transform="translate(780, 260) scale(1.06)">
            {/* Soft Cyan Glow Halo Behind Cloud Outline */}
            <path
              d="M -40 56
                 A 34 34 0 0 1 -68 22
                 A 33 33 0 0 1 -35 -12
                 A 43 43 0 0 1 37 -37"
              stroke="#38BDF8"
              strokeWidth="10"
              strokeOpacity="0.18"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 58 -10
                 A 36 36 0 0 1 46 56
                 L -12 56"
              stroke="#38BDF8"
              strokeWidth="10"
              strokeOpacity="0.18"
              strokeLinecap="round"
              fill="none"
            />

            {/* Left & Top Cloud Arch */}
            <path
              d="M -40 56
                 A 34 34 0 0 1 -68 22
                 A 33 33 0 0 1 -35 -12
                 A 43 43 0 0 1 37 -37"
              stroke="#7DD3FC"
              strokeWidth="4.6"
              strokeOpacity="0.72"
              strokeLinecap="round"
              fill="none"
            />

            {/* Right & Bottom-Right Cloud Lobe */}
            <path
              d="M 58 -10
                 A 36 36 0 0 1 46 56
                 L -12 56"
              stroke="#7DD3FC"
              strokeWidth="4.6"
              strokeOpacity="0.72"
              strokeLinecap="round"
              fill="none"
            />

            {/* Internal Circuit Traces */}
            <g stroke="#7DD3FC" strokeWidth="2.1" strokeOpacity="0.62" strokeLinecap="round" strokeLinejoin="round" fill="none">
              <path d="M -38 30 L 8 -16" />
              <path d="M -54 14 L -32 14 L -8 -10" />
              <path d="M -42 -4 L -26 -4 L -18 -12 L -18 -28 L -6 -38" />
              <path d="M 2 54 L 28 28" />
              <path d="M 24 54 L 40 38" />
              <path d="M 30 12 L 40 2 L 54 16" />
              <path d="M 30 12 L 56 38" />
            </g>

            {/* Cyan Luminous Nodes */}
            <g fill="#38BDF8" fillOpacity="0.38">
              <circle cx="-38" cy="30" r="5.5" />
              <circle cx="-54" cy="14" r="5.5" />
              <circle cx="-42" cy="-4" r="5.5" />
              <circle cx="54" cy="16" r="5.5" />
            </g>
            <g fill="#BAE6FD" fillOpacity="0.88">
              <circle cx="-38" cy="30" r="2.8" />
              <circle cx="-54" cy="14" r="2.8" />
              <circle cx="-42" cy="-4" r="2.8" />
              <circle cx="-6" cy="-38" r="2.6" />
              <circle cx="-8" cy="-10" r="2.6" />
              <circle cx="8" cy="-16" r="2.6" />
              <circle cx="54" cy="16" r="2.8" />
              <circle cx="28" cy="28" r="2.6" />
              <circle cx="40" cy="38" r="2.6" />
              <circle cx="56" cy="38" r="2.4" />
            </g>

            {/* Aligned 45° Collinear Diagonal Upward Arrow: (-32, 56) -> (66, -42) */}
            <path
              d="M -32 56 L 51.9 -27.9"
              stroke="#38BDF8"
              strokeWidth="10"
              strokeOpacity="0.22"
              strokeLinecap="round"
            />
            <path
              d="M -32 56 L 51.9 -27.9"
              stroke="#BAE6FD"
              strokeWidth="5"
              strokeOpacity="0.78"
              strokeLinecap="round"
            />
            <path
              d="M -32 56 L 51.9 -27.9"
              stroke="#E0F2FE"
              strokeWidth="2.1"
              strokeDasharray="4 12"
              strokeLinecap="round"
              className="ai-route-flow"
            />
            <polygon
              points="66,-42 39.8,-34.2 58.2,-15.8"
              fill="#BAE6FD"
              fillOpacity="0.88"
              stroke="#E0F2FE"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* Circuit Terminal Nodes */}
        <g>
          <circle cx="945" cy="120" r="9" fill="none" stroke="#FDE68A" strokeWidth="1.3" className="ai-node-ring" />
          <circle cx="945" cy="120" r="4.5" fill="#FDE68A" className="ai-node-pulse" style={{ animationDelay: '0.3s' }} />

          <circle cx="150" cy="150" r="2.5" fill="#90CDF4" fillOpacity="0.55" />
          <circle cx="120" cy="405" r="2.5" fill="#FDE68A" fillOpacity="0.55" />
          <circle cx="1350" cy="165" r="2.5" fill="#90CDF4" fillOpacity="0.55" />
          <circle cx="1355" cy="405" r="2.5" fill="#90CDF4" fillOpacity="0.55" />
          <circle cx="745" cy="470" r="2.5" fill="#FDE68A" fillOpacity="0.6" className="ai-node-pulse" style={{ animationDelay: '1.1s' }} />
        </g>
      </svg>

      {/* Soft Left Readability Scrim so Hero Text Remains Crisp Over Moving SVG Lines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#142D49]/80 via-[#142D49]/40 to-transparent"
      />
    </div>
  );
};
