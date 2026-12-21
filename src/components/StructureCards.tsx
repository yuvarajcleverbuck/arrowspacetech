import { runWhenStill } from '../performance';
import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { PageId } from '../types';
import { STRUCTURAL_ELEMENTS } from '../data/companyData';
import { PageLink } from './PageLink';
import { CORPORATE_EASE } from './MotionPrimitives';

// A small sketch for each element, in the same order as STRUCTURAL_ELEMENTS: concrete outline, then steel.
const SKETCHES: [string, string][] = [
  ['M26 4h12v26H26zM12 30h40l4 12H8z', 'M30 4v32M34 4v32M14 37h36'],
  ['M16 6h10v36H16zM40 6h10v36H40zM8 42h48', 'M19 6v36M23 6v36M43 6v36M47 6v36M16 14h10M16 24h10M16 34h10M40 14h10M40 24h10M40 34h10'],
  ['M4 14h56v12H4zM10 26v16M54 26v16', 'M6 17h52M6 23h52M16 14v12M24 14v12M32 14v12M40 14v12M48 14v12'],
  ['M14 16h46L50 34H4zM4 34v5h46v-5M50 39l10-18v-5', 'M10 28h40M16 22h40M18 34l10-18M30 34l10-18M42 34l10-18'],
  ['M22 6h10v30h24v7H14v-7h8z', 'M26 8v32h28M26 16h6M26 24h6M26 32h6M36 36v7M46 36v7'],
  ['M4 14h56v7H4zM12 21v21M52 21v21M12 42c4-18 36-18 40 0', 'M8 17.5h48M20 21v8M32 21v6M44 21v8'],
  ['M10 12c0-9 44-9 44 0s-44 9-44 0v28c0 9 44 9 44 0V12', 'M10 28c5-4 10 4 15 0s10 4 15 0 10 4 14 0'],
  ['M20 6h18v36H20zM14 14h30v18H14z', 'M24 6v36M34 6v36M14 19h30M14 27h30M52 8v12M46 14h12'],
];

export const StructureCards: React.FC<{ onNavigate: (page: PageId) => void; hideViewAll?: boolean }> = ({
  onNavigate,
  hideViewAll = false,
}) => {
  const trackRef = useRef<HTMLUListElement>(null);
  const onScreen = useInView(trackRef, { amount: 'some' });
  const reduceMotion = useReducedMotion();
  const [touring, setTouring] = useState(true);
  const [hovering, setHovering] = useState(false);
  // Which card is leftmost, and how many positions the track can stop at.
  const [view, setView] = useState({ index: 0, stops: 1 });
  const running = onScreen && touring && !hovering && !reduceMotion;

  const measure = () => {
    const track = trackRef.current;
    const card = track?.children[0] as HTMLElement | undefined;
    if (!track || !card?.offsetWidth) return;
    const step = card.offsetWidth + parseFloat(getComputedStyle(track).columnGap || '0');
    const stops = Math.round((track.scrollWidth - track.clientWidth) / step) + 1;
    const index = Math.min(stops - 1, Math.round(track.scrollLeft / step));
    setView((v) => (v.index === index && v.stops === stops ? v : { index, stops }));
  };

  const goTo = (target: number) => {
    const track = trackRef.current;
    if (!track) return;
    const wrapped = (target + view.stops) % view.stops;
    const card = track.children[wrapped] as HTMLElement;
    track.scrollTo({ left: card.offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  // Slides on by itself and loops; arrows and swipes just restart the countdown.
  useEffect(() => {
    if (!running) return;
    return runWhenStill(() => goTo(view.index + 1), 3000);
  }, [running, view.index, view.stops]);

  const arrow =
    'w-9 h-9 rounded-full border border-[#CBD5E1] bg-white text-[#142D49] hover:bg-[#142D49] hover:text-white flex items-center justify-center transition-colors';

  return (
  <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-6">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-4">
      <div>
        <h3 className="text-lg font-bold text-[#142D49]">Supported Structural Elements</h3>
        <p className="text-xs text-[#667487] mt-1">
          From footings in the ground to retrofits on standing structures: the parts we detail and estimate.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-4 shrink-0">
        {!hideViewAll && (
        <PageLink
          page="structural-elements-industries"
          onFollow={() => onNavigate('structural-elements-industries')}
          className="text-xs font-semibold text-[#2563A6] hover:underline inline-flex items-center gap-1"
        >
          <span>View All Supported Structures</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </PageLink>
        )}
        <PageLink
          page="quote"
          onFollow={() => onNavigate('quote')}
          className="corp-btn px-5 py-2.5 text-xs font-semibold text-white bg-[#142D49] hover:bg-[#1B3B60] rounded-lg inline-flex items-center gap-1.5"
        >
          <span>Request Rebar Quote</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </PageLink>
      </div>
    </div>

    <ul
      ref={trackRef}
      onScroll={measure}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      aria-label="Supported structural elements"
      className="relative flex gap-3 overflow-x-auto snap-x snap-mandatory pt-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {STRUCTURAL_ELEMENTS.map((item, idx) => (
        <motion.li
          key={item.name}
          className="group snap-start shrink-0 basis-[78%] sm:basis-[calc((100%-0.75rem)/2)] lg:basis-[calc((100%-2.25rem)/4)] rounded-xl bg-white border border-[#E2E8F0] overflow-hidden hover:border-[#2563A6] hover:shadow-lg transition-[border-color,box-shadow]"
        >
          <div className="bg-[#142D49] group-hover:bg-[#0B1C31] transition-colors flex justify-center py-3 [background-image:linear-gradient(rgba(144,205,244,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(144,205,244,0.09)_1px,transparent_1px)] [background-size:14px_14px]">
            <svg aria-hidden="true" viewBox="0 0 64 48" className="w-20 h-14 sm:w-24 sm:h-[4.5rem]" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d={SKETCHES[idx][0]} stroke="#90CDF4" strokeWidth="1.4" />
              <motion.path
                d={SKETCHES[idx][1]}
                stroke="#67E8F9"
                strokeWidth="0.9"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.2, ease: CORPORATE_EASE }}
              />
            </svg>
          </div>
          <div className="p-2.5 sm:p-3">
            <h4 className="text-[13px] font-bold text-[#142D49] leading-snug">{item.name}</h4>
            <p className="text-[11px] text-[#667487] leading-relaxed mt-1">{item.description}</p>
          </div>
        </motion.li>
      ))}
    </ul>

    <div className="mt-3 flex items-center gap-3">
      {/* How far along the set you are */}
      <span aria-hidden="true" className="flex-1 h-1 rounded-full bg-[#E2E8F0] overflow-hidden">
        <span
          className="block h-full rounded-full bg-[#2563A6] transition-[width] duration-500"
          style={{ width: `${((view.index + 1) / view.stops) * 100}%` }}
        />
      </span>
      {!reduceMotion && (
        <button type="button" onClick={() => setTouring((t) => !t)} aria-label={touring ? 'Pause carousel' : 'Play carousel'} className={arrow}>
          {touring ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
      )}
      <button type="button" onClick={() => goTo(view.index - 1)} aria-label="Previous structures" className={arrow}>
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button type="button" onClick={() => goTo(view.index + 1)} aria-label="Next structures" className={arrow}>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  </div>
  );
};
