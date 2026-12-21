import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { HOMEPAGE_INDUSTRIES } from '../data/companyData';
import { CORPORATE_EASE } from './MotionPrimitives';
import { revealOnPhone } from './revealOnPhone';

interface IndustrySwitchboardProps {
  getIcon: (id: string, className?: string) => React.ReactNode;
}

/**
 * Ten industries as slim photo strips; the chosen one opens wide.
 * Side by side on desktop, stacked rows on smaller screens.
 */
export const IndustrySwitchboard: React.FC<IndustrySwitchboardProps> = ({ getIcon }) => {
  const ref = useRef<HTMLUListElement>(null);
  const seen = useInView(ref, { once: true, amount: 'some', margin: '0px 0px -60px 0px' });
  const [active, setActive] = useState(0);
  const onScreen = useInView(ref, { amount: 'some' });
  const reduceMotion = useReducedMotion();
  const [touring, setTouring] = useState(true);
  const [hovering, setHovering] = useState(false);
  // Stacked rows would move under a reader's thumb, so phones and tablets are tap-only.
  const [sideBySide, setSideBySide] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const update = () => setSideBySide(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  const running = sideBySide && onScreen && touring && !hovering && !reduceMotion;

  // On desktop, opens the industries one by one. Pointing holds the current one; it carries on afterwards.
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % HOMEPAGE_INDUSTRIES.length), 3500);
    return () => window.clearTimeout(timer);
  }, [running, active]);

  return (
    <div>
    <ul
      ref={ref}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      className="flex flex-col lg:flex-row gap-2 lg:h-[27rem]"
    >
      {HOMEPAGE_INDUSTRIES.map((ind, idx) => {
        const open = idx === active;
        return (
          <motion.li
            key={ind.id}
            initial={{ opacity: 0, y: 24 }}
            animate={seen ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.45, delay: idx * 0.05, ease: CORPORATE_EASE }}
            className={`relative scroll-mt-[5.5rem] min-w-0 shrink-0 lg:shrink lg:basis-14 lg:h-auto max-lg:transition-none lg:transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              open ? 'h-80 lg:grow' : 'h-14 lg:grow-0'
            }`}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(idx)}
          >
            <div
              className={`absolute inset-0 overflow-hidden rounded-2xl bg-[#142D49] text-white ring-1 transition-shadow duration-500 ${
                open ? 'ring-[#22D3EE]/70 shadow-[0_18px_45px_-12px_rgba(37,99,166,0.65)]' : 'ring-black/5'
              }`}
            >
              <img
                src={ind.image}
                alt={ind.imageAlt || `${ind.name} industry technology environment`}
                loading="lazy"
                className={`absolute inset-0 w-full h-full object-cover transition-[transform,filter] duration-[1200ms] ease-out motion-reduce:transition-none ${
                  open ? 'scale-105 motion-reduce:scale-100' : 'scale-100 grayscale brightness-[0.55]'
                }`}
              />
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-t ${
                  open ? 'from-[#0B1C31] via-[#0B1C31]/75 to-transparent' : 'from-[#0B1C31]/85 to-[#142D49]/30'
                }`}
              />

              {/* Closed strip: icon and name */}
              <button
                type="button"
                aria-expanded={open}
                onClick={(e) => {
                  setActive(idx);
                  revealOnPhone(e.currentTarget.closest('li'));
                }}
                // Keyboard only: opening on a touch's focus would move the card before the tap lands.
                onFocus={(e) => e.currentTarget.matches(':focus-visible') && setActive(idx)}
                className={`absolute inset-0 z-10 flex items-center gap-3 px-4 lg:flex-col lg:justify-between lg:px-0 lg:py-4 transition-opacity duration-300 ${
                  open ? 'opacity-0 pointer-events-none' : 'opacity-100 cursor-pointer'
                }`}
              >
                <span className="w-9 h-9 shrink-0 rounded-lg bg-white/15 border border-white/20 flex items-center justify-center">
                  {getIcon(ind.id)}
                </span>
                <span className="text-sm font-bold whitespace-nowrap lg:[writing-mode:vertical-rl] lg:rotate-180">
                  {ind.name}
                </span>
              </button>

              {/* Open panel: fixed width so the text does not re-wrap while the strip grows */}
              <div
                className={`absolute left-0 bottom-0 w-full lg:w-[23.5rem] max-w-[30rem] p-5 transition-[opacity,transform,visibility] duration-500 motion-reduce:transition-none ${
                  open ? 'opacity-100 translate-y-0 delay-150' : 'invisible opacity-0 translate-y-3'
                }`}
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="w-9 h-9 shrink-0 rounded-lg bg-[#22D3EE] text-[#0B1C31] flex items-center justify-center">
                    {getIcon(ind.id)}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#90CDF4]">
                    {ind.sectorTag}
                  </span>
                </div>
                <h3 className="text-xl font-bold leading-snug">{ind.name}</h3>
                <p className="text-xs font-semibold text-[#67E8F9] mt-1 leading-snug">{ind.headline}</p>
                <p className="text-xs leading-relaxed text-white/85 mt-2">{ind.description}</p>
              </div>
            </div>
          </motion.li>
        );
      })}
    </ul>
    {!reduceMotion && (
      <div className="mt-3 hidden lg:flex justify-end">
        <button
          type="button"
          onClick={() => setTouring((t) => !t)}
          aria-label={touring ? 'Pause industry tour' : 'Play industry tour'}
          className="w-9 h-9 rounded-full border border-[#CBD5E1] bg-white text-[#142D49] hover:border-[#2563A6] flex items-center justify-center"
        >
          {touring ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
      </div>
    )}
    </div>
  );
};
