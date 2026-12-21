import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowRight, CheckCircle, Cpu, FileCheck2, Layers, Pause, Play } from 'lucide-react';
import { PageId } from '../types';
import { IMAGES, SERVICES_DATA } from '../data/companyData';
import { PageLink } from './PageLink';
import { revealOnPhone } from './revealOnPhone';
import { CORPORATE_EASE } from './MotionPrimitives';

const DOORS: {
  page: PageId;
  Icon: typeof Cpu;
  kicker: string;
  title: string;
  tagline: string;
  text: string;
  points: string[];
  audience: string;
  cta: string;
  video: string;
  poster: string;
}[] = [
  {
    page: 'ai-development',
    Icon: Cpu,
    kicker: 'Technology & AI Division',
    title: 'AI & Software Consulting Services',
    tagline: 'Intelligence Into Action. Technology Into Results.',
    text: 'Applied AI, custom software engineering, and technology strategy—helping businesses modernize core systems, reimagine manual workflows with AI, and deploy scalable web, mobile, and cloud platforms.',
    points: [
      'AI Development, Agentic AI & Digital Workflow Automation',
      'Web, Mobile, Cloud Architecture & User-Centric Platforms',
      'Strategy Consulting, Embedded Systems & System Modernization',
    ],
    audience: 'Technology Teams',
    cta: 'Explore AI & Software Consulting Services',
    video: '/assets/aistudio/396017_medium_beeb505a.mp4',
    poster: SERVICES_DATA['ai-development']?.heroImage || IMAGES.aiDevelopment,
  },
  {
    page: 'rebar-estimation',
    Icon: Layers,
    kicker: 'Construction Steel Services',
    title: 'Construction – Rebar Detailing & Estimation',
    tagline: 'Precision That Shapes Every Structure.',
    text: 'Construction-focused Rebar Detailing and Estimation for general contractors and fabricators—covering slabs, columns, beams, 2D shop drawings, and fabrication schedules.',
    points: [
      '2D Shop Drawings for Slabs, Columns & Beams',
      'Quantity Take-Offs in Excel, aSa & PlanSwift',
      'Bar Bending & Pending Schedules',
    ],
    audience: 'Contractors & Fabricators',
    cta: 'Explore Construction – Rebar Detailing & Estimation',
    video: '/assets/aistudio/214661_tiny_59a3e157.mp4',
    poster: IMAGES.heroEngineering,
  },
  {
    page: 'title-abstracting',
    Icon: FileCheck2,
    kicker: 'Real Estate Due Diligence',
    title: 'Property Title Services',
    tagline: 'Clarity Behind Every Property Record',
    text: 'Thorough public records searches and title examination supporting title insurance agencies, underwriters, and real estate attorneys across US jurisdictions.',
    points: [
      'Title Abstracting & Chain of Title Indexing',
      'Title Examination & Defect Detection',
      'Schedule A & Schedule B Commitment Support',
    ],
    audience: 'Title Agents & Attorneys',
    cta: 'Explore Property Title Services',
    video: '/assets/aistudio/10822-226624975_medium_0cd5f40a.mp4',
    poster: IMAGES.titleAbstract,
  },
];

interface ServiceDoorsProps {
  onNavigate: (page: PageId) => void;
}

/** Three tall video panels; the chosen one widens, plays, and shows its details. */
export const ServiceDoors: React.FC<ServiceDoorsProps> = ({ onNavigate }) => {
  const ref = useRef<HTMLUListElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const seen = useInView(ref, { once: true, amount: 'some', margin: '0px 0px -60px 0px' });
  const onScreen = useInView(ref, { amount: 'some' });
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  // `null` until the visitor presses the button, so reduced-motion preference decides by default.
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduceMotion;

  // Only the open panel's video runs, and only while it is on screen.
  useEffect(() => {
    videos.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === active && onScreen && playing) video.play().catch(() => {});
      else video.pause();
    });
  }, [active, onScreen, playing]);

  return (
    <ul ref={ref} className="flex flex-col lg:flex-row gap-3 lg:h-[33rem]">
      {DOORS.map((door, idx) => {
        const open = idx === active;
        const { Icon } = door;
        return (
          <motion.li
            key={door.page}
            initial={{ opacity: 0, y: 30 }}
            animate={seen ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.55, delay: idx * 0.12, ease: CORPORATE_EASE }}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(idx)}
            className={`relative scroll-mt-[5.5rem] min-w-0 overflow-hidden rounded-2xl bg-[#0B1C31] text-white ring-1 lg:basis-0 transition-[flex-grow,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              open
                ? 'lg:grow-[3.6] ring-[#22D3EE]/70 shadow-[0_24px_55px_-18px_rgba(37,99,166,0.75)]'
                : 'min-h-28 lg:grow ring-black/10'
            }`}
          >
            <video
              ref={(el) => {
                videos.current[idx] = el;
              }}
              src={seen && open ? door.video : undefined}
              poster={door.poster}
              loop
              muted
              playsInline
              preload="none"
              onLoadedData={(e) => playing && onScreen && e.currentTarget.play().catch(() => {})}
              aria-label={`${door.title} overview video`}
              className={`absolute inset-x-0 top-0 w-full object-cover transition-[filter] duration-700 ${
                open ? 'h-56 lg:h-full' : 'h-full grayscale brightness-[0.6]'
              }`}
            />
            <div
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 ${
                open
                  ? 'h-56 lg:h-full bg-gradient-to-t from-[#0B1C31] to-transparent lg:bg-gradient-to-r lg:from-[#0B1C31]/95 lg:via-[#0B1C31]/75 lg:to-transparent'
                  : 'h-full bg-gradient-to-t from-[#0B1C31]/90 to-[#142D49]/30'
              }`}
            />

            {/* Closed panel */}
            <button
              type="button"
              aria-expanded={open}
              onClick={(e) => {
                setActive(idx);
                revealOnPhone(e.currentTarget.closest('li'));
              }}
              // Keyboard only: opening on a touch's focus would move the card before the tap lands.
              onFocus={(e) => e.currentTarget.matches(':focus-visible') && setActive(idx)}
              className={`absolute inset-0 z-10 flex items-center gap-3 px-5 text-left lg:flex-col lg:items-start lg:justify-end lg:pb-6 transition-opacity duration-300 ${
                open ? 'opacity-0 pointer-events-none' : 'opacity-100 cursor-pointer'
              }`}
            >
              <span className="w-11 h-11 shrink-0 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="text-base font-bold leading-snug">{door.title}</span>
            </button>

            {/* Open panel: its width is fixed on desktop so text does not re-wrap while sliding */}
            <div
              className={`flex-col justify-end p-5 sm:p-7 lg:absolute lg:inset-y-0 lg:left-0 lg:w-[30rem] lg:max-w-full transition-[opacity,transform,visibility] duration-500 motion-reduce:transition-none ${
                open
                  ? 'relative flex pt-44 opacity-100 translate-y-0 lg:delay-200'
                  : 'hidden lg:flex invisible opacity-0 translate-y-4'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-11 h-11 shrink-0 rounded-xl bg-[#22D3EE] text-[#0B1C31] flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#90CDF4]">{door.kicker}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold leading-snug text-balance">{door.title}</h3>
              <p className="text-xs font-semibold text-[#67E8F9] mt-1.5">{door.tagline}</p>
              <p className="text-[13px] leading-relaxed text-white/85 mt-3">{door.text}</p>
              <ul className="mt-3 space-y-1.5">
                {door.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-xs sm:text-[13px]">
                    <CheckCircle className="w-4 h-4 text-[#67E8F9] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 text-[11px] text-white/60">{door.audience}</div>
              <PageLink
                page={door.page}
                onFollow={() => onNavigate(door.page)}
                className="self-start mt-1.5 px-4 py-2.5 rounded-lg bg-[#2563A6] hover:bg-[#1D4E83] text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <span>{door.cta}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 corp-arrow corp-arrow-right" />
              </PageLink>
            </div>

            {open && (
              <button
                type="button"
                onClick={() => setChoice(!playing)}
                aria-label={playing ? `Pause ${door.title} video` : `Play ${door.title} video`}
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-lg bg-[#142D49]/85 hover:bg-[#2563A6] border border-white/25 flex items-center justify-center"
              >
                {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
            )}
          </motion.li>
        );
      })}
    </ul>
  );
};
