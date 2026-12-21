import { runWhenStill } from '../performance';
import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { Check, FileSignature, Landmark, Pause, Play, Repeat, ScanSearch, Stamp } from 'lucide-react';
import { IMAGES } from '../data/companyData';
import { CORPORATE_EASE } from './MotionPrimitives';

// The records a search walks through. An example only, with no real property data.
const RECORDS = [
  {
    Icon: FileSignature,
    title: 'Warranty & quitclaim deeds',
    text: 'Recorded deeds are retrieved and indexed to set out the chain of ownership from grantor to grantee.',
  },
  {
    Icon: Landmark,
    title: 'Mortgages & deeds of trust',
    text: 'Open mortgages and deeds of trust are identified against the property.',
  },
  {
    Icon: Repeat,
    title: 'Assignments & releases',
    text: 'Assignments and releases are tracked so that unreleased instruments are flagged early.',
  },
  {
    Icon: ScanSearch,
    title: 'Tax certificates & judgment dockets',
    text: 'Tax liens, municipal assessments, judgments and lis pendens are searched.',
  },
  {
    Icon: Stamp,
    title: 'Examination & commitment notes',
    text: 'Vesting and legal descriptions are reviewed, with Schedule A details and Schedule B requirements and exceptions.',
  },
];

export const TitleScanner: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 'some', margin: '0px 0px -80px 0px' });
  const onScreen = useInView(ref, { amount: 'some' });
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [touring, setTouring] = useState(true);
  const running = onScreen && touring && !reduceMotion;

  // Tours the chain. A click jumps there and restarts the countdown; only the button pauses.
  useEffect(() => {
    if (!running) return;
    return runWhenStill(() => setActive((i) => (i + 1) % RECORDS.length), 3000);
  }, [running, active]);

  const complete = active === RECORDS.length - 1;

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-2xl bg-[#0B1C31] text-white border border-[#1B3B60] shadow-[0_30px_60px_-25px_rgba(11,28,49,0.7)] p-4 sm:p-5"
    >
      <img
        src={IMAGES.titleAbstract}
        alt="Property title abstracting folder and recorded legal deeds on corporate desk"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-15"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#0B1C31]/80 to-[#12365E]/70" />

      {/* Scanner light sweeping the whole record */}
      {!reduceMotion && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none animate-[scan_4s_linear_infinite]"
          style={{ animationPlayState: running ? 'running' : 'paused' }}
        >
          <div className="absolute inset-x-0 -top-16 h-16 bg-gradient-to-b from-transparent to-[#22D3EE]/25 border-b border-[#67E8F9]/70" />
        </div>
      )}

      <div className="relative">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div>
            <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#90CDF4]">
              Chain-of-title scan
            </div>
            <div className="text-[11px] text-white/50">Illustrative example</div>
          </div>
          {!reduceMotion && (
            <button
              type="button"
              onClick={() => setTouring((t) => !t)}
              aria-label={touring ? 'Pause title scan' : 'Play title scan'}
              className="w-8 h-8 rounded-lg border border-white/20 hover:bg-white/10 flex items-center justify-center"
            >
              {touring ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>

        <ol>
          {RECORDS.map(({ Icon, title }, idx) => {
            const on = idx === active;
            const done = idx < active;
            return (
              <motion.li
                key={title}
                initial={{ opacity: 0, x: 24 }}
                animate={seen ? { opacity: 1, x: 0 } : undefined}
                transition={{ duration: 0.45, delay: idx * 0.1, ease: CORPORATE_EASE }}
                className="relative pb-0.5 last:pb-0"
              >
                {/* Link to the next record */}
                {idx < RECORDS.length - 1 && (
                  <span aria-hidden="true" className="absolute left-[1.6rem] top-10 -bottom-1 w-0.5 bg-white/15">
                    <span
                      className={`block w-full bg-[#67E8F9] transition-[height] duration-500 ${done ? 'h-full' : 'h-0'}`}
                    />
                  </span>
                )}
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(idx)}
                  className={`relative w-full flex items-center gap-3 rounded-xl px-2.5 py-1.5 text-left border transition-colors ${
                    on ? 'bg-[#2563A6]/40 border-[#67E8F9]/60' : 'border-transparent hover:bg-white/[0.06]'
                  }`}
                >
                  <span
                    className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center transition-colors ${
                      on ? 'bg-[#22D3EE] text-[#0B1C31]' : done ? 'bg-[#2563A6] text-white' : 'bg-white/10 text-[#90CDF4]'
                    }`}
                  >
                    {done ? <Check className="w-4 h-4" aria-hidden="true" /> : <Icon className="w-4 h-4" aria-hidden="true" />}
                  </span>
                  <span className="min-w-0 flex-1 text-xs sm:text-sm font-semibold leading-snug">{title}</span>
                  <span className="hidden sm:block text-[10px] font-mono uppercase tracking-wider text-white/50">
                    {on ? 'Scanning' : done ? 'Reviewed' : 'Queued'}
                  </span>
                </button>
              </motion.li>
            );
          })}
        </ol>

        {/* Stacked in one cell so the height never jumps */}
        <div className="grid mt-3 pt-3 border-t border-white/10">
          {RECORDS.map(({ title, text }, idx) => (
            <p
              key={title}
              className={`[grid-area:1/1] text-[13px] leading-relaxed text-white/80 pr-24 ${idx === active ? '' : 'invisible'}`}
            >
              {text}
            </p>
          ))}
        </div>

        <AnimatePresence>
          {complete && (
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, scale: 2, rotate: -24 }}
              animate={{ opacity: 1, scale: 1, rotate: -10 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: CORPORATE_EASE }}
              className="absolute right-0 bottom-1 rounded-lg border-2 border-[#67E8F9] px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#67E8F9] text-center leading-tight"
            >
              Ready for
              <br />
              review
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
