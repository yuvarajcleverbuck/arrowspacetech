import { isScrolling } from '../performance';
import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { Globe2, Pause, Play, ScanSearch, ShieldCheck, Workflow } from 'lucide-react';
import { CORPORATE_EASE } from './MotionPrimitives';

// `place` sets each card's corner on desktop; `beam` is the path from the core to that corner.
const PILLARS = [
  {
    Icon: Workflow,
    keyword: 'Modernize',
    title: 'Modernization & connected AI',
    text: 'Practical AI solutions and scalable software engineered to integrate with your existing systems and accelerate daily operations.',
    place: 'lg:col-start-1 lg:row-start-1',
    beam: 'M150 200 C80 200 90 100 0 100',
  },
  {
    Icon: ScanSearch,
    keyword: 'Verify',
    title: 'Multi-tier quality review',
    text: 'Senior software architects, AI engineers, rebar detailers, and title examiners verify every deliverable before release.',
    place: 'lg:col-start-3 lg:row-start-1',
    beam: 'M150 200 C220 200 210 100 300 100',
  },
  {
    Icon: ShieldCheck,
    keyword: 'Govern',
    title: 'Standards & governance',
    text: 'Disciplined software architecture, human-in-the-loop AI checkpoints, ACI/CRSI detailing standards, and title guidelines.',
    place: 'lg:col-start-1 lg:row-start-2',
    beam: 'M150 200 C80 200 90 300 0 300',
  },
  {
    Icon: Globe2,
    keyword: 'Coordinate',
    title: 'US & India coordination',
    text: 'Responsive US account support paired with dedicated delivery capacity under strict data confidentiality.',
    place: 'lg:col-start-3 lg:row-start-2',
    beam: 'M150 200 C220 200 210 300 300 300',
  },
];

/** Tilts the card towards the pointer and moves its spotlight with it. */
const tilt = (e: React.PointerEvent<HTMLElement>) => {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const box = el.getBoundingClientRect();
  const x = e.clientX - box.left;
  const y = e.clientY - box.top;
  el.style.setProperty('--x', `${x}px`);
  el.style.setProperty('--y', `${y}px`);
  el.style.setProperty('--ry', `${(x / box.width - 0.5) * 10}deg`);
  el.style.setProperty('--rx', `${(0.5 - y / box.height) * 10}deg`);
};

const level = (e: React.PointerEvent<HTMLElement>) => {
  e.currentTarget.style.setProperty('--rx', '0deg');
  e.currentTarget.style.setProperty('--ry', '0deg');
};

export const WhyChoose: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 'some', margin: '0px 0px -80px 0px' });
  const onScreen = useInView(ref, { amount: 'some' });
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [paused, setPaused] = useState(false);

  const running = onScreen && !paused && !reduceMotion;

  // The core walks through the four strengths until someone takes over.
  useEffect(() => {
    if (!running || hovering) return;
    const timer = window.setInterval(() => !isScrolling() && setActive((i) => (i + 1) % PILLARS.length), 3000);
    return () => window.clearInterval(timer);
  }, [running, hovering]);

  const { Icon: ActiveIcon, keyword } = PILLARS[active];
  const spin = 'motion-safe:animate-[spin_var(--t)_linear_infinite]';
  const playState = { animationPlayState: running ? 'running' : 'paused' } as const;

  return (
    <section className="relative overflow-hidden bg-[#0B1C31] text-white py-12 sm:py-14">
      {/* Drifting aurora and a fading grid */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 left-1/4 w-[34rem] h-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(37,99,166,0.45),transparent)] scale-125 motion-safe:animate-[drift_14s_ease-in-out_infinite_alternate]" style={playState} />
        <div className="absolute -bottom-52 right-1/5 w-[30rem] h-[30rem] rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.22),transparent)] motion-safe:animate-[drift_18s_ease-in-out_infinite_alternate-reverse]" style={playState} />
        <div className="absolute inset-0 opacity-[0.09] bg-[linear-gradient(#90CDF4_1px,transparent_1px),linear-gradient(90deg,#90CDF4_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-8">
          <div className="text-xs font-semibold text-[#90CDF4] uppercase tracking-[0.2em]">
            Why Choose Arrowspace Technology
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight text-balance">
            Built for Business Outcomes,{' '}
            <span className="bg-gradient-to-r from-[#90CDF4] via-[#67E8F9] to-[#90CDF4] bg-clip-text text-transparent">
              System Modernization &amp; Coordinated Delivery
            </span>
          </h2>
          <p className="text-sm text-white/70 leading-relaxed">
            As AI builders and engineering specialists, we help businesses modernize existing systems, transform manual
            workflows into digital operations, and execute specialized rebar detailing and property title research.
          </p>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-x-0 lg:grid-cols-[minmax(0,1fr)_240px_minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_320px_minmax(0,1fr)] lg:auto-rows-fr"
          onPointerLeave={() => setHovering(false)}
        >
          {/* Central core with beams to each card */}
          <div className="relative sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:row-span-2 flex items-center justify-center h-56 lg:h-auto">
            <svg aria-hidden="true" viewBox="0 0 300 400" preserveAspectRatio="none" className="hidden lg:block absolute inset-0 w-full h-full overflow-visible">
              {PILLARS.map((pillar, idx) => (
                <g key={pillar.title} fill="none" strokeLinecap="round">
                  <motion.path
                    d={pillar.beam}
                    stroke="#90CDF4"
                    strokeWidth="1.5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: seen ? 1 : 0, opacity: idx === active ? 0.8 : 0.2 }}
                    transition={{ duration: 0.9, ease: CORPORATE_EASE }}
                  />
                  {idx === active && (
                    <path
                      d={pillar.beam}
                      pathLength={100}
                      stroke="#67E8F9"
                      strokeWidth="4"
                      strokeDasharray="14 86"
                      className="motion-safe:animate-[beam_1.5s_linear_infinite]"
                      style={playState}
                    />
                  )}
                </g>
              ))}
            </svg>

            <div className="relative w-48 h-48 xl:w-56 xl:h-56">
              <div aria-hidden="true" className={`absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent,#22D3EE,transparent_35%,transparent_50%,#2563A6,transparent_85%)] [mask-image:radial-gradient(farthest-side,transparent_calc(100%-3px),black_calc(100%-2px))] [--t:6s] ${spin}`} style={playState} />
              <div aria-hidden="true" className={`absolute inset-4 rounded-full border border-dashed border-[#90CDF4]/40 [--t:22s] [animation-direction:reverse] ${spin}`} style={playState}>
                <span className="absolute -top-1.5 left-1/2 w-3 h-3 rounded-full bg-[#67E8F9] shadow-[0_0_12px_#22D3EE]" />
                <span className="absolute -bottom-1 left-1/2 w-2 h-2 rounded-full bg-[#90CDF4]" />
              </div>
              <div className="absolute inset-9 rounded-full bg-gradient-to-br from-[#2563A6] to-[#12365E] border border-[#90CDF4]/50 shadow-[0_0_60px_rgba(34,211,238,0.45)] flex flex-col items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={keyword}
                    initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.6, rotate: 20 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col items-center gap-2"
                  >
                    <ActiveIcon className="w-10 h-10" strokeWidth={1.5} aria-hidden="true" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em]">{keyword}</span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {!reduceMotion && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Play animation' : 'Pause animation'}
                className="absolute bottom-0 right-0 lg:right-1/2 lg:translate-x-1/2 w-8 h-8 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 flex items-center justify-center"
              >
                {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>

          {PILLARS.map(({ Icon, title, text, place }, idx) => {
            const lit = idx === active;
            return (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: idx % 2 ? 40 : -40 }}
                animate={seen ? { opacity: 1, x: 0 } : undefined}
                transition={{ duration: 0.6, delay: idx * 0.12, ease: CORPORATE_EASE }}
                className={`min-w-0 [perspective:900px] ${place}`}
              >
                <article
                  onPointerEnter={() => {
                    setActive(idx);
                    setHovering(true);
                  }}
                  onPointerMove={tilt}
                  onPointerLeave={level}
                  className={`group relative h-full overflow-hidden rounded-2xl p-px transition-[transform,box-shadow] duration-200 ease-out motion-safe:[transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] ${
                    lit ? 'shadow-[0_0_45px_-8px_rgba(34,211,238,0.55)]' : ''
                  }`}
                >
                  {/* Light running around the edge of the active card */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-1/2 top-1/2 -ml-[400px] -mt-[400px] w-[800px] h-[800px] bg-[conic-gradient(transparent_65%,#22D3EE,#90CDF4,transparent)] transition-opacity duration-500 [--t:4s] ${spin} ${
                      lit ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={playState}
                  />
                  <span aria-hidden="true" className="absolute inset-0 rounded-2xl border border-white/15" />
                  <div className="relative h-full rounded-[15px] bg-[#102845]/95 p-5">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[15px] opacity-0 group-hover:opacity-100 transition-opacity bg-[radial-gradient(240px_circle_at_var(--x)_var(--y),rgba(103,232,249,0.18),transparent)]"
                    />
                    <div className="relative flex items-center gap-3 mb-2.5">
                      <span
                        className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center border transition-colors duration-300 ${
                          lit ? 'bg-[#22D3EE] border-[#67E8F9] text-[#0B1C31]' : 'bg-white/10 border-white/15 text-[#90CDF4]'
                        }`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-bold leading-snug">{title}</h3>
                    </div>
                    <p className="relative text-[13px] leading-relaxed text-white/75">{text}</p>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
