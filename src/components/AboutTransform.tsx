import { runWhenStill } from '../performance';
import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Bot,
  Database,
  DraftingCompass,
  FileCheck2,
  FileStack,
  Layers,
  MousePointerClick,
  ServerCog,
} from 'lucide-react';
import { PageId } from '../types';
import { PageLink } from './PageLink';
import { SplashEmblem } from './SplashEmblem';
import { CORPORATE_EASE } from './MotionPrimitives';

// Each row is one thread: a tangled challenge goes in, a practical solution comes out.
const THREADS = [
  {
    Challenge: MousePointerClick,
    challenge: 'Manual workflows',
    Solution: Bot,
    solution: 'Intelligent digital operations',
    tangle: 'M0 38C150 30 40 270 130 250S90 20 200 172',
    tilt: -2.5,
  },
  {
    Challenge: ServerCog,
    challenge: 'Legacy technology systems',
    Solution: Database,
    solution: 'Connected AI & software',
    tangle: 'M0 112C120 130 150 -10 90 40S20 230 200 172',
    tilt: 2,
  },
  {
    Challenge: DraftingCompass,
    challenge: 'Complex structural plans',
    Solution: Layers,
    solution: 'Buildable rebar details',
    tangle: 'M0 188C130 170 160 320 80 265S60 40 200 172',
    tilt: -1.5,
  },
  {
    Challenge: FileStack,
    challenge: 'Scattered property records',
    Solution: FileCheck2,
    solution: 'Clear title findings',
    tangle: 'M0 262C160 280 30 60 140 55S120 260 200 172',
    tilt: 2.5,
  },
];
// Outgoing lines leave from the tip of the logo's arrow, 62px above the middle of the 304px board.
const clean = (idx: number) => {
  const y = 38 + idx * 76;
  return `M0 90C18 70 45 ${y} 70 ${y}H100`;
};

export const AboutTransform: React.FC<{ onNavigate: (page: PageId) => void }> = ({ onNavigate }) => {
  const ref = useRef<HTMLDivElement>(null);
  // Starts a little before the section arrives, so the entrance is done by the time it is read.
  const seen = useInView(ref, { once: true, margin: '0px 0px 160px 0px' });
  const onScreen = useInView(ref, { amount: 'some' });
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  // The moving parts wait until the entrance has finished, so they never compete with it.
  const [settled, setSettled] = useState(false);
  const running = onScreen && settled && !reduceMotion;

  useEffect(() => {
    if (!seen) return;
    return runWhenStill(() => setSettled(true), 900);
  }, [seen]);
  const playState = { animationPlayState: onScreen ? 'running' : 'paused' } as const;
  // Keeps walking through the threads; pointing at a row moves it there.
  useEffect(() => {
    if (!running) return;
    return runWhenStill(() => setActive((i) => (i + 1) % THREADS.length), 2600);
  }, [running, active]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10">
        <div className="lg:col-span-5 space-y-2">
          <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">About Arrowspace Technology</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#142D49] tracking-tight leading-tight">
            Turning <span className="text-[#B45309]">Complex Challenges</span> Into{' '}
            <span className="text-[#2563A6]">Practical Solutions</span>
          </h2>
        </div>
        <div className="lg:col-span-7 space-y-2">
          <p className="text-sm text-[#263445] leading-relaxed">
            Headquartered in Land O&apos; Lakes, Florida, with an engineering and delivery center in Salem, Tamil Nadu
            (Cleverbuck Systems Pvt Ltd), Arrowspace Technology helps businesses modernize technology systems and turn
            manual workflows into intelligent digital operations through{' '}
            <strong>AI &amp; Software Consulting Services</strong>—alongside specialized{' '}
            <strong>Construction &ndash; Rebar Detailing &amp; Estimation</strong> and{' '}
            <strong>Property Title Services</strong>.
          </p>
          <p className="text-sm text-[#667487] leading-relaxed">
            Our AI, software consulting, and engineering teams design scalable applications and connected AI workflows
            that integrate cleanly into existing business platforms and improve operational efficiency under disciplined
            quality reviews.
          </p>
        </div>
      </div>

      {/* The title, acted out: tangled threads enter the core and leave as straight ones */}
      <div ref={ref} className="rounded-3xl border border-[#E2E8F0] bg-gradient-to-r from-[#FFF7ED] via-white to-[#EFF8FF] p-4 sm:p-6">
        <div className="grid grid-cols-2 lg:grid-cols-[15rem_minmax(0,1fr)_16rem] gap-x-2 lg:gap-x-0 mb-2 text-[11px] font-bold uppercase tracking-[0.18em]">
          <span className="text-[#B45309]">The challenge</span>
          <span className="hidden lg:block" />
          <span className="hidden lg:block text-[#2563A6] text-right">The solution</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-[15rem_minmax(0,1fr)_16rem] lg:grid-rows-4 gap-x-2 lg:gap-x-0 gap-y-2 lg:gap-y-0 lg:h-[19rem]">
          {/* On phones the solutions sit below the core, so their label does too */}
          <span className="order-3 col-span-2 lg:hidden text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563A6]">
            The solution
          </span>
          {THREADS.map(({ Challenge, challenge, Solution, solution, tilt }, idx) => {
            const on = idx === active;
            const rowClass = ['lg:row-start-1', 'lg:row-start-2', 'lg:row-start-3', 'lg:row-start-4'][idx];
            return (
              <React.Fragment key={challenge}>
                <motion.div
                  onPointerEnter={() => setActive(idx)}
                  initial={{ opacity: 0, x: -30, rotate: 0 }}
                  animate={seen ? { opacity: 1, x: 0, rotate: on ? 0 : tilt } : undefined}
                  transition={{ duration: 0.4, ease: CORPORATE_EASE }}
                  className={`col-span-2 lg:col-span-1 order-1 lg:order-none lg:col-start-1 ${rowClass} self-center flex items-center gap-2.5 rounded-xl border border-dashed px-2.5 py-2.5 lg:py-3 text-xs sm:text-[13px] font-semibold leading-snug transition-colors ${
                    on ? 'border-[#D97706] bg-[#FFEDD5] text-[#7C2D12]' : 'border-[#FDBA74] bg-white text-[#7C2D12]'
                  }`}
                >
                  <Challenge className="w-4 h-4 shrink-0 text-[#D97706]" aria-hidden="true" />
                  <span className="min-w-0">{challenge}</span>
                </motion.div>
                <motion.div
                  onPointerEnter={() => setActive(idx)}
                  initial={{ opacity: 0, x: 30 }}
                  animate={seen ? { opacity: 1, x: 0 } : undefined}
                  transition={{ duration: 0.4, delay: 0.5 + idx * 0.1, ease: CORPORATE_EASE }}
                  className={`col-span-2 lg:col-span-1 order-3 lg:order-none lg:col-start-3 ${rowClass} self-center flex items-center gap-2.5 rounded-xl border px-2.5 py-2.5 lg:py-3 text-xs sm:text-[13px] font-semibold leading-snug transition-all duration-300 ${
                    on
                      ? 'border-[#2563A6] bg-[#2563A6] text-white shadow-[0_10px_25px_-8px_rgba(37,99,166,0.7)]'
                      : 'border-[#BFDBFE] bg-white text-[#142D49]'
                  }`}
                >
                  <Solution className={`w-4 h-4 shrink-0 ${on ? 'text-white' : 'text-[#2563A6]'}`} aria-hidden="true" />
                  <span className="min-w-0">{solution}</span>
                </motion.div>
              </React.Fragment>
            );
          })}

          <div className="order-2 lg:order-none col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:row-span-4 relative flex items-center justify-center h-36 lg:h-auto">
            {/* Incoming lines stop at the logo's left side; outgoing ones start at its arrow tip */}
            {(
              [
                { box: '0 0 200 300', place: 'left-0 w-[calc(50%-5rem)]', base: '#FDBA74', glow: '#D97706' },
                { box: '0 0 100 304', place: 'right-0 w-[calc(50%-5.15rem)]', base: '#93C5FD', glow: '#2563A6' },
              ] as const
            ).map((half, side) => (
              <motion.svg
                key={half.box}
                initial={{ opacity: 0 }}
                animate={{ opacity: seen ? 1 : 0 }}
                transition={{ duration: 0.6, delay: 0.2 + side * 0.25 }}
                aria-hidden="true"
                viewBox={half.box}
                preserveAspectRatio="none"
                className={`hidden lg:block absolute inset-y-0 h-full overflow-visible transform-gpu ${half.place}`}
              >
                {THREADS.map((thread, idx) => {
                  const on = idx === active;
                  const d = side === 0 ? thread.tangle : clean(idx);
                  return (
                    <g key={thread.challenge} fill="none" strokeLinecap="round">
                      <path
                        d={d}
                        stroke={on ? half.glow : half.base}
                        strokeWidth={on ? 2 : 1.25}
                        strokeOpacity={on ? 0.9 : 0.7}
                      />
                      {/* Data that never stops moving through */}
                      {settled && (
                      <path
                        d={d}
                        pathLength={100}
                        stroke={half.glow}
                        strokeWidth={on ? 5 : 3.5}
                        strokeDasharray="3 97"
                        className="motion-safe:animate-[beam_3s_linear_infinite] motion-reduce:hidden"
                        style={{ ...playState, animationDelay: `${idx * -0.7 - side * 1.5}s` }}
                      />
                      )}
                    </g>
                  );
                })}
              </motion.svg>
            ))}

            {/* The logo where it gets worked out */}
            {/* A painted halo, far cheaper than a glow filter on a moving drawing */}
            <span aria-hidden="true" className="absolute w-64 h-52 bg-[radial-gradient(closest-side,rgba(56,189,248,0.22),transparent)]" />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: seen ? 1 : 0 }}
              transition={{ duration: 0.6 }}
              className={`relative transform-gpu ${settled ? '' : 'is-offscreen'}`}
            >
              <SplashEmblem className="w-44 h-auto overflow-visible" />
            </motion.div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-[#667487] leading-relaxed max-w-2xl">
          <strong className="block text-sm text-[#142D49]">From Manual Workflows to Intelligent Operations</strong>
          Modernize legacy systems, connect AI with existing software, and coordinate specialized engineering and title
          delivery across Florida and Tamil Nadu.
        </p>
        <div className="flex flex-wrap items-center gap-5 shrink-0">
          <a href="#global-presence-section" className="text-sm font-semibold text-[#2563A6] hover:underline">
            Two Countries · One Team — View Map
          </a>
          <PageLink
            page="about"
            onFollow={() => onNavigate('about')}
            className="corp-btn px-4 py-2.5 rounded-lg bg-[#142D49] hover:bg-[#1B3B60] text-white text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <span>Learn More About Our Company</span>
            <ArrowRight className="w-4 h-4 corp-arrow corp-arrow-right" />
          </PageLink>
        </div>
      </div>
    </div>
  );
};
