import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Pause, Play } from 'lucide-react';
import { PageId } from '../types';
import { LEGACY_REBAR_OFFERINGS } from '../data/companyData';
import { StructureCards } from './StructureCards';
import { PageLink } from './PageLink';
import { CORPORATE_EASE } from './MotionPrimitives';

const SECONDS = 5;

// Short highlights drawn from each service description.
const HIGHLIGHTS: Record<string, string[]> = {
  slabs: ['One-way & two-way suspended slabs', 'Mat foundations', 'Post-tensioned slabs', 'Bar spacing & lap callouts'],
  columns: ['Vertical longitudinal bars', 'Confinement ties', 'Lap splices & dowels', 'Floor-by-floor elevations'],
  beams: ['Continuous beams', 'Transfer girders & grade beams', 'Top & bottom bar layering', 'Stirrup spacing'],
  'estimation-detailing': ['Take-offs by bar size #3 to #18', 'Excel, aSa & PlanSwift', '2D placing drawings', 'Erection drawings'],
  'pending-schedules': ['Bar bending schedules (BBS)', 'Pending release tracking', 'Pour sequence & shape code', 'Cutting length & weight'],
};

interface RebarShowcaseProps {
  onNavigate: (page: PageId) => void;
}

export const RebarShowcase: React.FC<RebarShowcaseProps> = ({ onNavigate }) => {
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useInView(ref, { amount: 'some' });
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [touring, setTouring] = useState(true);
  const running = onScreen && touring && !reduceMotion;

  // Tours the services. A click jumps there and restarts the countdown; only the button pauses.
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % LEGACY_REBAR_OFFERINGS.length), SECONDS * 1000);
    return () => window.clearTimeout(timer);
  }, [running, active]);

  return (
    <div ref={ref} className="space-y-3">
      {/* Large photo stage; every slide shares one cell so the height never jumps */}
      <div className="relative grid overflow-hidden rounded-3xl bg-[#0B1C31] text-white shadow-[0_30px_60px_-28px_rgba(11,28,49,0.75)]">
        {LEGACY_REBAR_OFFERINGS.map((offering, idx) => {
          const on = idx === active;
          return (
            <article
              key={offering.id}
              className={`[grid-area:1/1] relative min-w-0 flex flex-col justify-end lg:justify-center min-h-[27rem] ${
                on ? '' : 'invisible'
              }`}
            >
              {/* The photo wipes in from the right */}
              <motion.div
                className="absolute inset-x-0 top-0 h-56 lg:h-full overflow-hidden"
                initial={false}
                animate={{ clipPath: on ? 'inset(0 0 0 0%)' : 'inset(0 0 0 100%)' }}
                transition={{ duration: on ? 0.8 : 0, ease: CORPORATE_EASE }}
              >
                <img
                  src={offering.image}
                  alt={offering.imageAlt}
                  loading="lazy"
                  className={`w-full h-full object-cover transition-transform ease-out motion-reduce:transition-none ${
                    on ? 'scale-110 duration-[6000ms]' : 'scale-100 duration-0'
                  }`}
                />
              </motion.div>
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-56 lg:h-full bg-gradient-to-t from-[#0B1C31] to-transparent lg:bg-gradient-to-r lg:from-[#0B1C31] lg:via-[#0B1C31]/85 lg:to-[#0B1C31]/5"
              />

              <motion.div
                className="relative p-5 pt-52 lg:p-10 lg:max-w-[36rem]"
                initial={false}
                animate={{ opacity: on ? 1 : 0, y: on ? 0 : 18 }}
                transition={{ duration: 0.5, delay: on ? 0.2 : 0, ease: CORPORATE_EASE }}
              >
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#67E8F9]">
                  {offering.subtitle}
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold tracking-tight mt-1.5">{offering.title}</h3>
                {offering.headline && <p className="text-sm font-semibold text-[#90CDF4] mt-2">{offering.headline}</p>}
                <p className="text-sm leading-relaxed text-white/80 mt-3">{offering.description}</p>
                <ul className="flex flex-wrap gap-2 mt-4">
                  {HIGHLIGHTS[offering.id]?.map((point) => (
                    <li
                      key={point}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-3 py-1 text-xs"
                    >
                      <Check className="w-3.5 h-3.5 text-[#67E8F9]" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-4 mt-5">
                  <PageLink
                    page={offering.targetPage}
                    onFollow={() => onNavigate(offering.targetPage)}
                    className="corp-btn px-4 py-2.5 rounded-lg bg-[#2563A6] hover:bg-[#1D4E83] text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <span>View Service Details</span>
                    <ArrowRight className="w-3.5 h-3.5 corp-arrow corp-arrow-right" />
                  </PageLink>
                  <PageLink
                    page="contact"
                    onFollow={() => onNavigate('contact')}
                    className="text-xs font-semibold text-white/80 hover:text-white underline underline-offset-4"
                  >
                    Inquire
                  </PageLink>
                </div>
              </motion.div>
            </article>
          );
        })}
        {!reduceMotion && (
          <button
            type="button"
            onClick={() => setTouring((t) => !t)}
            aria-label={touring ? 'Pause rebar slides' : 'Play rebar slides'}
            className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-[#0B1C31]/70 hover:bg-[#2563A6] border border-white/25 flex items-center justify-center"
          >
            {touring ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      {/* Photo selector with a countdown bar on the current one */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
        {LEGACY_REBAR_OFFERINGS.map((offering, idx) => {
          const on = idx === active;
          return (
            <button
              key={offering.id}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(idx)}
              className={`relative overflow-hidden flex items-center gap-2.5 rounded-xl border p-2 text-left transition-all ${
                on
                  ? 'bg-[#142D49] border-[#142D49] text-white -translate-y-0.5 shadow-lg'
                  : 'bg-white border-[#E2E8F0] text-[#142D49] hover:border-[#2563A6]'
              }`}
            >
              <img src={offering.image} alt="" loading="lazy" className="w-11 h-11 shrink-0 rounded-lg object-cover" />
              <span className="text-xs sm:text-[13px] font-bold leading-snug">{offering.title}</span>
              {on && (
                <span
                  key={`${active}-${running}`}
                  aria-hidden="true"
                  className="absolute left-0 bottom-0 h-1 w-full origin-left bg-[#22D3EE]"
                  style={running ? { animation: `fill ${SECONDS}s linear forwards` } : undefined}
                />
              )}
            </button>
          );
        })}
      </div>

      <StructureCards onNavigate={onNavigate} />
    </div>
  );
};
