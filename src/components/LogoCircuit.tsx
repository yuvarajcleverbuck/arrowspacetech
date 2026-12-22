import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { SplashEmblem } from './SplashEmblem';
import { CORPORATE_EASE } from './MotionPrimitives';

export interface CircuitBadge {
  /** Centre of the badge on a 480 x 340 board. */
  x: number;
  y: number;
  label: string;
  icon: React.ReactNode;
  /** Opens a link when set; plain badges are not clickable. */
  href?: string;
  external?: boolean;
  onFollow?: () => void;
  /** Where the line meets the logo. Defaults to the left or right of the cloud. */
  from?: 'cloud' | 'tip';
  /** Small second line, such as the number or address. */
  detail?: string;
}

const BOARD = { w: 480, h: 340 };
const CLOUD_PORTS = { left: [172, 168], leftLow: [172, 214], right: [312, 226], tip: [329, 103] } as const;

/** A line from the badge that bends at 45 degrees like a circuit board trace. */
const trace = (b: CircuitBadge) => {
  const [tx, ty] = b.from === 'tip' ? CLOUD_PORTS.tip : b.x < 240 ? (b.y < 170 ? CLOUD_PORTS.left : CLOUD_PORTS.leftLow) : CLOUD_PORTS.right;
  const dir = b.x < 240 ? 1 : -1;
  const start = b.x + dir * 28;
  const dy = ty - b.y;
  const bend = tx - dir * Math.abs(dy);
  return `M${start} ${b.y}H${bend}L${tx} ${ty}`;
};

interface LogoCircuitProps {
  badges: CircuitBadge[];
  caption?: React.ReactNode;
}

/** The logo with its circuit lines running out to the things that matter. */
export const LogoCircuit: React.FC<LogoCircuitProps> = ({ badges, caption }) => {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  const onScreen = useInView(ref, { amount: 'some' });
  const playState = { animationPlayState: onScreen ? 'running' : 'paused' } as const;

  return (
    <div className="w-full">
      <div ref={ref} className="relative mx-auto w-full max-w-[30rem]" style={{ aspectRatio: `${BOARD.w} / ${BOARD.h}` }}>
        <svg aria-hidden="true" viewBox={`0 0 ${BOARD.w} ${BOARD.h}`} className="absolute inset-0 w-full h-full overflow-visible">
          {badges.map((badge, idx) => {
            const d = trace(badge);
            return (
              <g key={badge.label} fill="none" strokeLinecap="round" strokeLinejoin="round">
                <motion.path
                  d={d}
                  stroke="#67E8F9"
                  strokeOpacity="0.45"
                  strokeWidth="1.6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: seen ? 1 : 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + idx * 0.12 }}
                />
                <path
                  d={d}
                  pathLength={100}
                  stroke="#BAE6FD"
                  strokeWidth="3"
                  strokeDasharray="4 96"
                  className="motion-safe:animate-[beam_3s_linear_infinite] motion-reduce:hidden"
                  style={{ ...playState, animationDelay: `${idx * -0.8}s` }}
                />
              </g>
            );
          })}
        </svg>

        {/* The logo in the loading screen's bright blues, glowing softly in its own colour */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: '50%', top: '50%', width: `${(190 / BOARD.w) * 100}%` }}
        >
          <span aria-hidden="true" className="absolute -inset-[22%] rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.38),rgba(37,99,166,0.16)_62%,transparent)]" />
          <SplashEmblem onDark className="relative w-full h-auto overflow-visible" />
        </div>

        {badges.map((badge, idx) => {
          const content = (
            <>
              <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#071526] border border-[#67E8F9]/60 text-[#E0F2FE] shadow-[0_0_22px_rgba(34,211,238,0.35)] flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:border-[#67E8F9]">
                {badge.icon}
              </span>
              <span className="mt-1.5 block text-center text-[10px] sm:text-[11px] font-semibold leading-tight text-white">{badge.label}</span>
              {badge.detail && <span className="block text-center text-[9px] sm:text-[10px] leading-tight text-white/60">{badge.detail}</span>}
            </>
          );
          const common = {
            className: 'group absolute -translate-x-1/2 -translate-y-[1.4rem] flex flex-col items-center w-24',
            style: { left: `${(badge.x / BOARD.w) * 100}%`, top: `${(badge.y / BOARD.h) * 100}%` },
          };
          return (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={seen ? { opacity: 1, scale: 1 } : undefined}
              transition={{ duration: 0.45, delay: 0.15 + idx * 0.12, ease: CORPORATE_EASE }}
              className="contents"
            >
              {badge.href ? (
                <a
                  {...common}
                  href={badge.href}
                  {...(badge.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  onClick={(e) => {
                    if (!badge.onFollow || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    badge.onFollow();
                  }}
                >
                  {content}
                </a>
              ) : (
                <div {...common}>{content}</div>
              )}
            </motion.div>
          );
        })}
      </div>
      {caption && <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-[11px] text-white/80">{caption}</div>}
    </div>
  );
};
