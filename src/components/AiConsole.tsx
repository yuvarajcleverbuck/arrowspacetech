import { runWhenStill } from '../performance';
import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { PageId } from '../types';
import { AI_SOFTWARE_HIGHLIGHTS } from '../data/companyData';
import { CapabilityDetail, CapabilityRoadmap } from './CapabilityRoadmap';
import { PageLink } from './PageLink';
import { ToolRow } from './ToolRow';
import { CORPORATE_EASE } from './MotionPrimitives';

interface Diagram {
  /** Device or window outlines. */
  frames: string;
  /** Connections that data travels along. */
  links: string[];
  /** [x, y, label, radius] */
  nodes: [number, number, string, number?][];
}

const layer = (x: number, ys: number[]) => ys.map((y) => [x, y, '', 9] as [number, number, string, number]);
const mesh = (x1: number, a: number[], x2: number, b: number[]) =>
  a.flatMap((y1) => b.map((y2) => `M${x1} ${y1}L${x2} ${y2}`));

// One simple picture per service: what goes in, what happens, what comes out.
const DIAGRAMS: Record<string, Diagram> = {
  'ai-development': {
    frames: '',
    links: [
      ...mesh(60, [70, 130, 190], 160, [50, 105, 160, 215]),
      ...mesh(160, [50, 105, 160, 215], 260, [85, 175]),
      'M260 85L345 130',
      'M260 175L345 130',
    ],
    nodes: [
      ...layer(60, [70, 130, 190]),
      ...layer(160, [50, 105, 160, 215]),
      ...layer(260, [85, 175]),
      [345, 130, 'DECISION', 20],
      [60, 228, 'DATA', 0],
    ],
  },
  'agentic-ai': {
    frames: '',
    links: ['M55 130H145', 'M165 120C200 60 220 60 250 65', 'M165 140C200 200 220 200 250 195', 'M270 70C310 80 320 100 335 120', 'M270 190C310 180 320 160 335 140'],
    nodes: [
      [45, 130, 'INGEST', 16],
      [155, 130, 'AGENT', 24],
      [260, 65, 'TOOLS', 17],
      [260, 195, 'HUMAN CHECK', 17],
      [345, 130, 'DONE', 16],
    ],
  },
  'mobile-app-development': {
    frames: 'M50 30h100a12 12 0 0 1 12 12v176a12 12 0 0 1-12 12H50a12 12 0 0 1-12-12V42a12 12 0 0 1 12-12zM82 42h36M55 68h90v36H55zM55 118h90v14H55zM55 144h90v14H55zM55 176h90v24H55z',
    links: ['M162 86C220 60 250 70 298 100', 'M298 160C250 195 220 200 162 186'],
    nodes: [
      [320, 130, 'CORE SYSTEM', 32],
      [230, 130, 'SYNC', 0],
    ],
  },
  'web-app-development': {
    frames: 'M30 35h340v190H30zM30 62h340M44 49h.1M56 49h.1M68 49h.1M100 62v163M46 84h38M46 102h38M46 120h38M118 80h70v36h-70zM200 80h70v36h-70zM282 80h70v36h-70zM118 210h234M128 170h14v40h-14zM163 145h14v65h-14zM198 160h14v50h-14zM233 130h14v80h-14zM268 150h14v60h-14zM303 128h14v82h-14zM331 140h14v70h-14z',
    links: ['M135 210V170', 'M170 210V145', 'M205 210V160', 'M240 210V130', 'M275 210V150', 'M310 210V128', 'M338 210V140'],
    nodes: [],
  },
  'software-consulting': {
    frames: '',
    links: ['M45 195C100 195 90 130 145 130', 'M145 130C200 130 195 165 250 165', 'M250 165C310 165 300 60 355 60'],
    nodes: [
      [45, 195, 'ASSESS', 14],
      [145, 130, 'STRATEGY', 14],
      [250, 165, 'ARCHITECT', 14],
      [355, 60, 'MODERNIZE', 20],
    ],
  },
};

const SHORT_NAMES: Partial<Record<PageId, string>> = {
  'mobile-app-development': 'Mobile Apps',
  'web-app-development': 'Web Apps',
  'software-consulting': 'Software Consulting',
};

interface AiConsoleProps {
  onNavigate: (page: PageId) => void;
  getIcon: (id: PageId, className?: string) => React.ReactNode;
}

export const AiConsole: React.FC<AiConsoleProps> = ({ onNavigate, getIcon }) => {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 'some', margin: '0px 0px -80px 0px' });
  const onScreen = useInView(ref, { amount: 'some' });
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [touring, setTouring] = useState(true);
  const running = onScreen && touring && !reduceMotion;
  const [capability, setCapability] = useState('strategy-consulting');
  const playState = { animationPlayState: onScreen && touring ? 'running' : 'paused' } as const;

  // Tours the services. A click jumps there and restarts the countdown; only the button pauses.
  useEffect(() => {
    if (!running) return;
    return runWhenStill(() => setActive((i) => (i + 1) % AI_SOFTWARE_HIGHLIGHTS.length), 4500);
  }, [running, active]);

  return (
    <div ref={ref} className="space-y-4">
      <div className="rounded-2xl overflow-hidden bg-[#0B1C31] text-white border border-[#1B3B60] shadow-[0_30px_60px_-25px_rgba(11,28,49,0.7)]">
        {/* Window bar */}
        <div className="flex items-center gap-2 px-4 h-10 border-b border-white/10 bg-white/[0.04]">
          {['#F87171', '#FBBF24', '#34D399'].map((c) => (
            <span key={c} aria-hidden="true" className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
          ))}
          <span className="ml-2 text-[11px] font-mono text-white/50 truncate">arrowspace / ai-console</span>
          {!reduceMotion && (
            <button
              type="button"
              onClick={() => setTouring((t) => !t)}
              aria-label={touring ? 'Pause console tour' : 'Play console tour'}
              className="ml-auto w-7 h-7 rounded-md border border-white/20 hover:bg-white/10 flex items-center justify-center"
            >
              {touring ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[17rem_minmax(0,1fr)]">
          {/* Service rail */}
          <div className="grid grid-cols-2 lg:flex lg:flex-col gap-1.5 p-3 border-b lg:border-b-0 lg:border-r border-white/10">
            {AI_SOFTWARE_HIGHLIGHTS.map((item, idx) => {
              const on = idx === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(idx)}
                  className={`relative overflow-hidden flex items-center gap-2 lg:gap-3 text-left rounded-xl px-2 py-2 lg:px-3 lg:py-2.5 lg:flex-1 transition-colors max-lg:last:col-span-2 max-lg:last:justify-center ${
                    on ? 'bg-[#2563A6]/40 ring-1 ring-[#67E8F9]/60' : 'max-lg:bg-white/[0.05] hover:bg-white/[0.06]'
                  }`}
                >
                  <span
                    className={`flex w-8 h-8 lg:w-9 lg:h-9 shrink-0 rounded-lg items-center justify-center transition-colors ${
                      on ? 'bg-[#22D3EE] text-[#0B1C31]' : 'bg-white/10 text-[#90CDF4]'
                    }`}
                  >
                    {getIcon(item.id)}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs sm:text-sm font-semibold leading-snug">
                      {/* Shorter names keep the phone tabs to one or two lines */}
                      <span className="lg:hidden">{SHORT_NAMES[item.id] ?? item.title}</span>
                      <span className="hidden lg:inline">{item.title}</span>
                    </span>
                    <span className="hidden lg:block text-[11px] text-white/55 leading-snug">{item.categoryLabel}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Screens, stacked in one cell so the height never jumps */}
          <div className="grid min-w-0">
            {AI_SOFTWARE_HIGHLIGHTS.map((item, idx) => {
              const on = idx === active;
              const diagram = DIAGRAMS[item.id];
              return (
                <article
                  key={item.id}
                  className={`[grid-area:1/1] grid grid-cols-1 md:grid-cols-12 transition-opacity duration-500 ${
                    on ? 'opacity-100' : 'opacity-0 invisible'
                  }`}
                >
                  <div className="md:col-span-7 relative flex items-center min-h-52 p-3 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover opacity-25"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#0B1C31]/90 to-[#12365E]/60" />
                    <svg viewBox="0 0 400 260" aria-hidden="true" className="relative w-full h-auto">
                      <path d={diagram.frames} fill="none" stroke="#90CDF4" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
                      {diagram.links.map((d, i) => (
                        <g key={d} fill="none" strokeLinecap="round">
                          <motion.path
                            d={d}
                            stroke="#90CDF4"
                            strokeOpacity="0.3"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: seen && on ? 1 : 0 }}
                            transition={{ duration: 0.8, delay: on ? 0.15 : 0, ease: CORPORATE_EASE }}
                          />
                          {on && (
                            <path
                              d={d}
                              pathLength={100}
                              stroke="#67E8F9"
                              strokeWidth="2.5"
                              strokeDasharray="10 90"
                              className="motion-safe:animate-[beam_2s_linear_infinite]"
                              style={{ ...playState, animationDelay: `${(i % 6) * -0.33}s` }}
                            />
                          )}
                        </g>
                      ))}
                      {diagram.nodes.map(([x, y, label, r = 12]) => (
                        <g key={`${x}-${y}`}>
                          {r > 0 && <circle cx={x} cy={y} r={r} fill="#12365E" stroke="#67E8F9" strokeWidth="1.5" />}
                          {r > 0 && <circle cx={x} cy={y} r={r / 3} fill="#67E8F9" />}
                          {label && (
                            <text x={x} y={r > 0 ? y + r + 16 : y} textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="1.5" fill="#CFE8FB" className="font-mono">
                              {label}
                            </text>
                          )}
                        </g>
                      ))}
                    </svg>
                  </div>

                  <div className="md:col-span-5 p-5 lg:p-6 flex flex-col justify-center">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#90CDF4]">{item.categoryLabel}</div>
                    <h3 className="text-xl font-bold leading-snug mt-1">{item.title}</h3>
                    {item.headline && <p className="text-xs font-semibold text-[#67E8F9] mt-1.5 leading-snug">{item.headline}</p>}
                    <p className="text-[13px] text-white/75 leading-relaxed mt-2.5">{item.description}</p>
                    <ToolRow service={item.id} />
                    <PageLink
                      page={item.id}
                      onFollow={() => onNavigate(item.id)}
                      className="self-start mt-4 px-4 py-2 rounded-lg bg-[#2563A6] hover:bg-[#1D4E83] text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <span>Explore {item.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 corp-arrow corp-arrow-right" />
                    </PageLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Capability roadmap, plus the consultation prompt */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="min-w-0 lg:col-span-8">
          <CapabilityRoadmap selected={capability} onSelect={setCapability} />
        </div>

        <div className="min-w-0 lg:col-span-4 rounded-2xl bg-[#142D49] text-white p-5 flex flex-col justify-between gap-3">
          <div>
            <h3 className="text-base font-bold">Ready to Modernize Systems &amp; Reimagine Workflows?</h3>
            <p className="text-xs text-white/70 leading-relaxed mt-2">
              Partner with our Software Consulting Services and AI engineering team to turn manual processes into
              intelligent digital operations, connect AI to your existing software, and build for scale.
            </p>
          </div>
          <div aria-live="polite">
            <CapabilityDetail selected={capability} dark />
          </div>
          <PageLink
            page="quote"
            onFollow={() => onNavigate('quote')}
            className="corp-btn w-full py-2.5 px-4 text-xs font-semibold bg-[#2563A6] hover:bg-[#1D4E83] rounded-lg inline-flex items-center justify-center gap-2"
          >
            <span>Request AI &amp; Software Consultation</span>
            <ArrowRight className="w-3.5 h-3.5 corp-arrow corp-arrow-right" />
          </PageLink>
        </div>
      </div>
    </div>
  );
};
