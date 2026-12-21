import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'motion/react';
import { CORPORATE_EASE } from './MotionPrimitives';

interface SvgSplashScreenProps {
  onComplete: () => void;
}

const SPLASH_DURATION_MS = 3800;
const REDUCED_MOTION_DURATION_MS = 950;
const CONVERGE_DURATION_MS = 2300;

export const SvgSplashScreen: React.FC<SvgSplashScreenProps> = ({ onComplete }) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [isCompactViewport, setIsCompactViewport] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768 || window.innerWidth / Math.max(window.innerHeight, 1) < 1.05;
  });
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const elapsedMsRef = useRef(0);
  const completedRef = useRef(false);
  const previousOverflowRef = useRef<string | null>(null);

  const restoreBodyOverflow = () => {
    if (previousOverflowRef.current !== null && typeof document !== 'undefined') {
      document.body.style.overflow = previousOverflowRef.current;
      previousOverflowRef.current = null;
    }
  };

  const progressMV = useMotionValue(0);
  const travelMV = useMotionValue(0);

  // Desktop / Landscape: 4 Logo-Matched Icons Gliding Along 1440x720 PCB Traces
  const desktopIcon1X = useTransform(travelMV, [0, 0.204, 0.575, 1], [340, 410, 500, 646]);
  const desktopIcon1Y = useTransform(travelMV, [0, 0.204, 0.575, 1], [185, 185, 275, 275]);

  const desktopIcon2X = useTransform(travelMV, [0, 0.173, 0.6, 1], [340, 400, 505, 644]);
  const desktopIcon2Y = useTransform(travelMV, [0, 0.173, 0.6, 1], [480, 480, 375, 375]);

  const desktopIcon3X = useTransform(travelMV, [0, 0.238, 0.681, 1], [1100, 1020, 915, 808]);
  const desktopIcon3Y = useTransform(travelMV, [0, 0.238, 0.681, 1], [210, 210, 315, 315]);

  const desktopIcon4X = useTransform(travelMV, [0, 0.176, 0.611, 1], [1100, 1040, 935, 802]);
  const desktopIcon4Y = useTransform(travelMV, [0, 0.176, 0.611, 1], [480, 480, 375, 375]);

  // Mobile / Portrait: 4 Logo-Matched Icons Gliding Along Safe 480x800 Inner PCB Traces
  const mobileIcon1X = useTransform(travelMV, [0, 0.162, 0.542, 0.93, 1], [95, 125, 175, 175, 188]);
  const mobileIcon1Y = useTransform(travelMV, [0, 0.162, 0.542, 0.93, 1], [200, 200, 250, 322, 322]);

  const mobileIcon2X = useTransform(travelMV, [0, 0.165, 0.554, 0.928, 1], [95, 125, 175, 175, 188]);
  const mobileIcon2Y = useTransform(travelMV, [0, 0.165, 0.554, 0.928, 1], [520, 520, 470, 402, 402]);

  const mobileIcon3X = useTransform(travelMV, [0, 0.155, 0.52, 0.943, 1], [385, 355, 305, 305, 294]);
  const mobileIcon3Y = useTransform(travelMV, [0, 0.155, 0.52, 0.943, 1], [200, 200, 250, 332, 332]);

  const mobileIcon4X = useTransform(travelMV, [0, 0.163, 0.548, 0.918, 1], [385, 355, 305, 305, 290]);
  const mobileIcon4Y = useTransform(travelMV, [0, 0.163, 0.548, 0.918, 1], [520, 520, 470, 402, 402]);

  const icon1X = isCompactViewport ? mobileIcon1X : desktopIcon1X;
  const icon1Y = isCompactViewport ? mobileIcon1Y : desktopIcon1Y;
  const icon2X = isCompactViewport ? mobileIcon2X : desktopIcon2X;
  const icon2Y = isCompactViewport ? mobileIcon2Y : desktopIcon2Y;
  const icon3X = isCompactViewport ? mobileIcon3X : desktopIcon3X;
  const icon3Y = isCompactViewport ? mobileIcon3Y : desktopIcon3Y;
  const icon4X = isCompactViewport ? mobileIcon4X : desktopIcon4X;
  const icon4Y = isCompactViewport ? mobileIcon4Y : desktopIcon4Y;

  const iconOpacityMV = useTransform(travelMV, [0, 0.06, 0.88, 1], [0.35, 1, 1, 0]);
  const iconScaleMV = useTransform(travelMV, [0, 0.08, 0.88, 1], [0.85, 1, 1, 0.4]);

  // Emblem Blueprint -> Full Ignition As All 4 Circuit Streams Converge
  const emblemPowerOpacity = useTransform(progressMV, [0, 0.42, 0.64, 1], [0.38, 0.62, 1, 1]);
  const emblemDrawMV = useTransform(progressMV, [0, 0.64, 1], [0.15, 1, 1]);
  const arrowDrawMV = useTransform(progressMV, [0.32, 0.7, 1], [0, 1, 1]);
  const arrowHeadOpacityMV = useTransform(progressMV, [0.58, 0.74, 1], [0, 1, 1]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const updateViewportMode = () => {
      setIsCompactViewport(
        window.innerWidth < 768 || window.innerWidth / Math.max(window.innerHeight, 1) < 1.05
      );
    };
    updateViewportMode();
    window.addEventListener('resize', updateViewportMode);
    return () => window.removeEventListener('resize', updateViewportMode);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    previousOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      restoreBodyOverflow();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'Escape' ||
        ((e.key === 'Enter' || e.key === ' ') && !(e.target instanceof HTMLButtonElement))
      ) {
        e.preventDefault();
        if (!completedRef.current) {
          completedRef.current = true;
          setIsExiting(true);
          restoreBodyOverflow();
          onCompleteRef.current();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isPaused || completedRef.current) return;

    const duration = prefersReducedMotion ? REDUCED_MOTION_DURATION_MS : SPLASH_DURATION_MS;
    const convergeMs = prefersReducedMotion ? REDUCED_MOTION_DURATION_MS * 0.55 : CONVERGE_DURATION_MS;
    const remainingMs = Math.max(0, duration - elapsedMsRef.current);

    let frameId = 0;
    let lastTime = performance.now();

    const finishSplash = () => {
      if (!completedRef.current) {
        completedRef.current = true;
        progressMV.set(1);
        travelMV.set(1);
        setIsExiting(true);
        restoreBodyOverflow();
        onCompleteRef.current();
      }
    };

    const fallbackTimer = window.setTimeout(finishSplash, remainingMs + 120);

    const tick = (now: number) => {
      const rawDelta = now - lastTime;
      const delta = Number.isFinite(rawDelta) && rawDelta > 0 ? Math.min(rawDelta, 120) : 16;
      lastTime = now;
      elapsedMsRef.current += delta;

      progressMV.set(Math.min(1, elapsedMsRef.current / duration));
      travelMV.set(Math.min(1, elapsedMsRef.current / convergeMs));

      if (elapsedMsRef.current >= duration) {
        finishSplash();
        return;
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => {
      window.clearTimeout(fallbackTimer);
      window.cancelAnimationFrame(frameId);
    };
  }, [isPaused, prefersReducedMotion, progressMV, travelMV]);

  const handleSkip = () => {
    if (!completedRef.current) {
      completedRef.current = true;
      setIsExiting(true);
      restoreBodyOverflow();
      onCompleteRef.current();
    }
  };

  const emblemCenterX = isCompactViewport ? 240 : 720;
  const emblemCenterY = isCompactViewport ? 360 : 325;
  const emblemScale = isCompactViewport ? 1.05 : 1.22;
  const badgeScale = isCompactViewport ? 0.92 : 1;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Loading Website"
      initial={prefersReducedMotion ? false : { opacity: 0.94 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: prefersReducedMotion ? 0.2 : 0.4, ease: CORPORATE_EASE },
      }}
      className={`fixed inset-0 z-[100] bg-gradient-to-br from-[#071526] via-[#0E243F] to-[#08172B] text-white overflow-hidden select-none flex flex-col justify-between${isPaused ? ' splash-paused' : ''}${isExiting ? ' pointer-events-none' : ''}`}
    >
      {/* Subtle Radial Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] sm:w-[620px] sm:h-[620px] rounded-full opacity-45"
          style={{
            background:
              'radial-gradient(circle, rgba(56, 189, 248, 0.24) 0%, rgba(37, 99, 166, 0.12) 48%, rgba(7, 21, 38, 0) 72%)',
          }}
        />
      </div>

      {/* Responsive Animated SVG: Desktop 1440x720 & Mobile/Portrait 480x800 PCB Circuit Traces */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-95 sm:opacity-100 pointer-events-none"
        viewBox={isCompactViewport ? '0 0 480 800' : '0 0 1440 720'}
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="splashLogoGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.46" />
            <stop offset="40%" stopColor="#38BDF8" stopOpacity="0.18" />
            <stop offset="70%" stopColor="#2563A6" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#08172B" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="splashEmblemStroke" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="52%" stopColor="#7DD3FC" />
            <stop offset="100%" stopColor="#E0F2FE" />
          </linearGradient>
          <linearGradient id="splashArrowStroke" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="55%" stopColor="#90CDF4" />
            <stop offset="100%" stopColor="#E0F2FE" />
          </linearGradient>
          <linearGradient id="splashTraceGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#90CDF4" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="splashGoldTrace" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.22" />
            <stop offset="50%" stopColor="#FDE68A" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#90CDF4" stopOpacity="0.38" />
          </linearGradient>
          <linearGradient id="splashBadgeFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#17385F" />
            <stop offset="100%" stopColor="#09192E" />
          </linearGradient>
        </defs>

        {isCompactViewport ? (
          <>
            {/* Mobile / Portrait Secondary PCB Traces */}
            <g stroke="#90CDF4" strokeWidth="1" strokeOpacity="0.22" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 20 360 H 115 L 145 330 H 180" />
              <path d="M 318 360 H 360 L 395 325 H 460" />
              <path d="M 240 305 V 175 L 265 150 V 55" />
              <path d="M 240 420 V 555 L 215 580 V 690" />
            </g>

            {/* Mobile / Portrait Gold Structural PCB Accent Track Aligned With Arrow Tip */}
            <g stroke="url(#splashGoldTrace)" strokeWidth="1.2" strokeOpacity="0.46" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 309 316 L 385 240 V 140 L 435 90" />
              <path d="M 45 565 H 145 L 195 515" />
            </g>

            {/* Mobile / Portrait 4 Primary PCB Rails Feeding Into the Emblem */}
            <g stroke="url(#splashTraceGrad)" strokeWidth="1.5" strokeOpacity="0.58" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 30 200 H 125 L 175 250 V 322 H 188" />
              <path d="M 30 520 H 125 L 175 470 V 402 H 188" />
              <path d="M 450 200 H 355 L 305 250 V 332 H 294" />
              <path d="M 450 520 H 355 L 305 470 V 402 H 290" />
            </g>

            {/* Map-Style Moving Dashed Data Streams Along Mobile Primary Traces */}
            <g
              stroke="#90CDF4"
              strokeWidth="2"
              strokeDasharray="6 10"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ai-route-flow"
              opacity="0.88"
            >
              <path d="M 30 200 H 125 L 175 250 V 322 H 188" />
              <path d="M 30 520 H 125 L 175 470 V 402 H 188" />
              <path d="M 450 200 H 355 L 305 250 V 332 H 294" />
              <path d="M 450 520 H 355 L 305 470 V 402 H 290" />
            </g>

            {/* Map-Style Gold Moving Flow Along Mobile Arrow & Secondary Buses */}
            <g
              stroke="#FDE68A"
              strokeWidth="1.5"
              strokeDasharray="4 12"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ai-route-flow-slow"
              opacity="0.78"
            >
              <path d="M 435 90 L 385 140 V 240 L 309 316" />
              <path d="M 20 360 H 115 L 145 330 H 180" />
            </g>

            {/* Mobile Circuit Terminal Pad Nodes */}
            <g>
              <circle cx="95" cy="200" r="2.8" fill="#90CDF4" fillOpacity="0.65" />
              <circle cx="95" cy="520" r="2.8" fill="#FDE68A" fillOpacity="0.65" />
              <circle cx="385" cy="200" r="2.8" fill="#90CDF4" fillOpacity="0.65" />
              <circle cx="385" cy="520" r="2.8" fill="#90CDF4" fillOpacity="0.65" />
              <circle cx="385" cy="140" r="4.5" fill="#FDE68A" className="ai-node-pulse" style={{ animationDelay: '0.3s' }} />
              <circle cx="385" cy="140" r="9.5" fill="none" stroke="#FDE68A" strokeOpacity="0.55" strokeWidth="1.3" className="ai-node-ring" />
            </g>
          </>
        ) : (
          <>
            {/* Desktop / Landscape Secondary Faint PCB Circuit Board Traces */}
            <g stroke="#90CDF4" strokeWidth="1.05" strokeOpacity="0.22" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 60 330 H 310 L 350 290 H 525 L 570 335 H 637" />
              <path d="M 110 245 H 320 L 365 290" />
              <path d="M 150 560 H 335 L 430 465 H 585 L 668 382" />
              <path d="M 810 349 H 1085 L 1130 304 H 1380" />
              <path d="M 795 375 H 1120 L 1165 420 H 1345" />
              <path d="M 720 261 V 145 L 755 110 V 45" />
              <path d="M 720 393 V 515 L 685 550 V 645" />
            </g>

            {/* Desktop Subtle Gold Structural PCB Accent Tracks */}
            <g stroke="url(#splashGoldTrace)" strokeWidth="1.2" strokeOpacity="0.46" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 801 274 L 921 154 H 1125 L 1190 89 H 1340" />
              <path d="M 150 560 H 335 L 430 465" />
              <path d="M 75 480 H 400 L 505 375" />
            </g>

            {/* Desktop 4 Primary PCB Highway Base Tracks Feeding Directly Into the Emblem */}
            <g stroke="url(#splashTraceGrad)" strokeWidth="1.5" strokeOpacity="0.58" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 85 185 H 410 L 500 275 H 646" />
              <path d="M 75 480 H 400 L 505 375 H 644" />
              <path d="M 1355 210 H 1020 L 915 315 H 808" />
              <path d="M 1365 480 H 1040 L 935 375 H 802" />
            </g>

            {/* Map-Style Moving Dashed Data Streams Along the 4 Primary PCB Traces */}
            <g
              stroke="#90CDF4"
              strokeWidth="2"
              strokeDasharray="6 10"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ai-route-flow"
              opacity="0.88"
            >
              <path d="M 85 185 H 410 L 500 275 H 646" />
              <path d="M 75 480 H 400 L 505 375 H 644" />
              <path d="M 1355 210 H 1020 L 915 315 H 808" />
              <path d="M 1365 480 H 1040 L 935 375 H 802" />
            </g>

            {/* Map-Style Gold Moving Flow Along Diagonal Arrow & Secondary Circuit Buses */}
            <g
              stroke="#FDE68A"
              strokeWidth="1.6"
              strokeDasharray="4 12"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ai-route-flow-slow"
              opacity="0.78"
            >
              <path d="M 1340 89 H 1190 L 1125 154 H 921 L 801 274" />
              <path d="M 60 330 H 310 L 350 290 H 525 L 570 335 H 637" />
            </g>

            {/* Desktop Circuit Terminal Pad Nodes */}
            <g>
              <circle cx="85" cy="185" r="3" fill="#90CDF4" fillOpacity="0.65" />
              <circle cx="75" cy="480" r="3" fill="#FDE68A" fillOpacity="0.65" />
              <circle cx="1355" cy="210" r="3" fill="#90CDF4" fillOpacity="0.65" />
              <circle cx="1365" cy="480" r="3" fill="#90CDF4" fillOpacity="0.65" />
              <circle cx="60" cy="330" r="2.5" fill="#90CDF4" fillOpacity="0.45" />
              <circle cx="1380" cy="304" r="2.5" fill="#90CDF4" fillOpacity="0.45" />
              <circle cx="921" cy="154" r="5" fill="#FDE68A" className="ai-node-pulse" style={{ animationDelay: '0.3s' }} />
              <circle cx="921" cy="154" r="10.5" fill="none" stroke="#FDE68A" strokeOpacity="0.55" strokeWidth="1.3" className="ai-node-ring" />
            </g>
          </>
        )}

        {/* Centered Pure SVG Cloud-Circuit-Arrow Emblem Ignited by Converging Streams */}
        <g>
          <motion.circle
            cx={emblemCenterX}
            cy={emblemCenterY}
            r={isCompactViewport ? 145 : 190}
            fill="url(#splashLogoGlow)"
            style={{ opacity: emblemPowerOpacity }}
          />

          <g transform={`translate(${emblemCenterX}, ${emblemCenterY}) scale(${emblemScale})`}>
            {/* Subtle Ambient Cloud-Silhouette Glow Halo */}
            <motion.path
              d="M -40 56
                 A 34 34 0 0 1 -68 22
                 A 33 33 0 0 1 -35 -12
                 A 43 43 0 0 1 37 -37"
              stroke="#38BDF8"
              strokeWidth="11"
              strokeOpacity="0.22"
              strokeLinecap="round"
              fill="none"
              style={{ opacity: emblemPowerOpacity }}
            />
            <motion.path
              d="M 58 -10
                 A 36 36 0 0 1 46 56
                 L -12 56"
              stroke="#38BDF8"
              strokeWidth="11"
              strokeOpacity="0.22"
              strokeLinecap="round"
              fill="none"
              style={{ opacity: emblemPowerOpacity }}
            />

            {/* Faint Blueprint Guide Underlay */}
            <path
              d="M -40 56 A 34 34 0 0 1 -68 22 A 33 33 0 0 1 -35 -12 A 43 43 0 0 1 37 -37"
              stroke="#38BDF8"
              strokeWidth="3.5"
              strokeOpacity="0.18"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 58 -10 A 36 36 0 0 1 46 56 L -12 56"
              stroke="#38BDF8"
              strokeWidth="3.5"
              strokeOpacity="0.18"
              strokeLinecap="round"
              fill="none"
            />

            {/* Left & Top Cloud Arch Drawn by Converging Trace Energy */}
            <motion.path
              d="M -40 56
                 A 34 34 0 0 1 -68 22
                 A 33 33 0 0 1 -35 -12
                 A 43 43 0 0 1 37 -37"
              stroke="url(#splashEmblemStroke)"
              strokeWidth="4.8"
              strokeLinecap="round"
              fill="none"
              style={{ pathLength: emblemDrawMV, opacity: emblemPowerOpacity }}
            />

            {/* Right & Bottom-Right Cloud Lobe Drawn by Converging Trace Energy */}
            <motion.path
              d="M 58 -10
                 A 36 36 0 0 1 46 56
                 L -12 56"
              stroke="url(#splashEmblemStroke)"
              strokeWidth="4.8"
              strokeLinecap="round"
              fill="none"
              style={{ pathLength: emblemDrawMV, opacity: emblemPowerOpacity }}
            />

            {/* Moving Cyan Signal Pulse Along Cloud Perimeter */}
            <path
              d="M -40 56 A 34 34 0 0 1 -68 22 A 33 33 0 0 1 -35 -12 A 43 43 0 0 1 37 -37"
              stroke="#BAE6FD"
              strokeWidth="2"
              strokeDasharray="6 10"
              strokeLinecap="round"
              className="ai-route-flow"
              opacity="0.85"
            />

            {/* Upper-Left Internal Neural-Circuit Traces */}
            <motion.g
              stroke="#7DD3FC"
              strokeWidth="2.2"
              strokeOpacity="0.92"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              style={{ opacity: emblemPowerOpacity }}
            >
              <motion.path d="M -38 30 L 8 -16" style={{ pathLength: emblemDrawMV }} />
              <motion.path d="M -54 14 L -32 14 L -8 -10" style={{ pathLength: emblemDrawMV }} />
              <motion.path d="M -42 -4 L -26 -4 L -18 -12 L -18 -28 L -6 -38" style={{ pathLength: emblemDrawMV }} />
            </motion.g>
            {/* Cyan Luminous Halos + Bright Ice-White Node Cores */}
            <g fill="#38BDF8" fillOpacity="0.45">
              <circle cx="-38" cy="30" r="6" />
              <circle cx="-54" cy="14" r="6" />
              <circle cx="-42" cy="-4" r="6" />
              <circle cx="-6" cy="-38" r="5.5" />
              <circle cx="-8" cy="-10" r="5.5" />
              <circle cx="8" cy="-16" r="5.5" />
            </g>
            <g fill="#BAE6FD">
              <circle cx="-38" cy="30" r="3" className="ai-node-pulse" />
              <circle cx="-54" cy="14" r="3" className="ai-node-pulse" style={{ animationDelay: '0.4s' }} />
              <circle cx="-42" cy="-4" r="3" className="ai-node-pulse" style={{ animationDelay: '0.8s' }} />
              <circle cx="-6" cy="-38" r="2.8" fill="#E0F2FE" />
              <circle cx="-8" cy="-10" r="2.8" fill="#E0F2FE" />
              <circle cx="8" cy="-16" r="2.8" fill="#E0F2FE" />
            </g>

            {/* Lower-Right Internal Neural-Circuit Traces */}
            <motion.g
              stroke="#7DD3FC"
              strokeWidth="2.2"
              strokeOpacity="0.92"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              style={{ opacity: emblemPowerOpacity }}
            >
              <motion.path d="M 2 54 L 28 28" style={{ pathLength: emblemDrawMV }} />
              <motion.path d="M 24 54 L 40 38" style={{ pathLength: emblemDrawMV }} />
              <motion.path d="M 30 12 L 40 2 L 54 16" style={{ pathLength: emblemDrawMV }} />
              <motion.path d="M 30 12 L 56 38" style={{ pathLength: emblemDrawMV }} />
            </motion.g>
            <g fill="#38BDF8" fillOpacity="0.45">
              <circle cx="28" cy="28" r="5.5" />
              <circle cx="40" cy="38" r="5.2" />
              <circle cx="54" cy="16" r="6" />
              <circle cx="56" cy="38" r="5.2" />
            </g>
            <g fill="#BAE6FD">
              <circle cx="28" cy="28" r="2.8" fill="#E0F2FE" />
              <circle cx="40" cy="38" r="2.6" fill="#E0F2FE" />
              <circle cx="54" cy="16" r="3.2" fill="#E0F2FE" className="ai-node-pulse" style={{ animationDelay: '0.6s' }} />
              <circle cx="56" cy="38" r="2.6" />
            </g>

            {/* Aligned 45° Collinear Diagonal Upward Arrow: (-32, 56) -> (66, -42) */}
            <motion.path
              d="M -32 56 L 51.9 -27.9"
              stroke="#38BDF8"
              strokeWidth="12"
              strokeOpacity="0.24"
              strokeLinecap="round"
              style={{ pathLength: arrowDrawMV }}
            />
            <motion.path
              d="M -32 56 L 51.9 -27.9"
              stroke="url(#splashArrowStroke)"
              strokeWidth="5.4"
              strokeLinecap="round"
              style={{ pathLength: arrowDrawMV }}
            />
            <path
              d="M -32 56 L 51.9 -27.9"
              stroke="#E0F2FE"
              strokeWidth="2.2"
              strokeDasharray="4 12"
              strokeLinecap="round"
              className="ai-route-flow"
            />
            <motion.polygon
              points="66,-42 39.8,-34.2 58.2,-15.8"
              fill="#BAE6FD"
              stroke="#E0F2FE"
              strokeWidth="1.2"
              strokeLinejoin="round"
              style={{ opacity: arrowHeadOpacityMV }}
            />

            {/* Perimeter Connection Port Rings */}
            <circle cx="-68" cy="22" r="5.5" fill="none" stroke="#7DD3FC" strokeWidth="1.3" className="ai-node-ring" />
            <circle cx="0" cy="-52" r="5.5" fill="none" stroke="#7DD3FC" strokeWidth="1.3" className="ai-node-ring" style={{ animationDelay: '0.5s' }} />
            <circle cx="74" cy="20" r="5.5" fill="none" stroke="#7DD3FC" strokeWidth="1.3" className="ai-node-ring" style={{ animationDelay: '0.9s' }} />
          </g>
        </g>

        {/* 4 Arrowspace Core Service Icons Gliding Along Circuit Traces to Ignite the Emblem */}
        <g key={isCompactViewport ? 'compact-icons' : 'wide-icons'}>
          {/* 1. AI Development & Agentic AI — AI Neural Microchip */}
          <motion.g
            style={{
              x: icon1X,
              y: icon1Y,
              scale: iconScaleMV,
              opacity: iconOpacityMV,
              transformOrigin: '0px 0px',
            }}
          >
            <g transform={`scale(${badgeScale})`}>
              <circle r="24.5" fill="#071526" fillOpacity="0.92" stroke="#38BDF8" strokeOpacity="0.34" strokeWidth="1" />
              <circle r="18" fill="url(#splashBadgeFill)" stroke="url(#splashEmblemStroke)" strokeWidth="1.5" />
              <g stroke="#E0F2FE" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" fill="none">
                <rect x="-5" y="-5" width="10" height="10" rx="2" />
                <path d="M -2.2 -5 V -8 M 2.2 -5 V -8 M -2.2 5 V 8 M 2.2 5 V 8" stroke="#7DD3FC" />
                <path d="M -5 -2.2 H -8 M -5 2.2 H -8 M 5 -2.2 H 8 M 5 2.2 H 8" stroke="#7DD3FC" />
                <path d="M 0 -2.9 L 0.85 -0.85 L 2.9 0 L 0.85 0.85 L 0 2.9 L -0.85 0.85 L -2.9 0 L -0.85 -0.85 Z" fill="#FDE68A" stroke="none" />
              </g>
            </g>
          </motion.g>

          {/* 2. Web, Mobile & Software Consulting — Application Code Window */}
          <motion.g
            style={{
              x: icon2X,
              y: icon2Y,
              scale: iconScaleMV,
              opacity: iconOpacityMV,
              transformOrigin: '0px 0px',
            }}
          >
            <g transform={`scale(${badgeScale})`}>
              <circle r="24.5" fill="#071526" fillOpacity="0.92" stroke="#38BDF8" strokeOpacity="0.34" strokeWidth="1" />
              <circle r="18" fill="url(#splashBadgeFill)" stroke="url(#splashEmblemStroke)" strokeWidth="1.5" />
              <g stroke="#E0F2FE" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" fill="none">
                <rect x="-8" y="-6.5" width="16" height="13" rx="2.2" stroke="#7DD3FC" />
                <path d="M -8 -2.8 H 8" stroke="#7DD3FC" strokeWidth="1.2" />
                <path d="M -2.9 0.5 L -5.1 2.6 L -2.9 4.7" />
                <path d="M 2.9 0.5 L 5.1 2.6 L 2.9 4.7" />
                <path d="M 0.9 0.1 L -0.9 5.1" stroke="#FDE68A" />
              </g>
            </g>
          </motion.g>

          {/* 3. Construction – Rebar Detailing & Estimation — Structural Rebar Mesh */}
          <motion.g
            style={{
              x: icon3X,
              y: icon3Y,
              scale: iconScaleMV,
              opacity: iconOpacityMV,
              transformOrigin: '0px 0px',
            }}
          >
            <g transform={`scale(${badgeScale})`}>
              <circle r="24.5" fill="#071526" fillOpacity="0.92" stroke="#38BDF8" strokeOpacity="0.34" strokeWidth="1" />
              <circle r="18" fill="url(#splashBadgeFill)" stroke="url(#splashEmblemStroke)" strokeWidth="1.5" />
              <g stroke="#E0F2FE" strokeWidth="1.65" strokeLinecap="round" fill="none">
                <path d="M -7.5 -3 H 7.5 M -7.5 3 H 7.5" />
                <path d="M -3 -7.5 V 7.5 M 3 -7.5 V 7.5" stroke="#7DD3FC" />
                <circle cx="-3" cy="-3" r="1.55" fill="#FDE68A" stroke="none" />
                <circle cx="3" cy="-3" r="1.55" fill="#FDE68A" stroke="none" />
                <circle cx="-3" cy="3" r="1.55" fill="#FDE68A" stroke="none" />
                <circle cx="3" cy="3" r="1.55" fill="#FDE68A" stroke="none" />
              </g>
            </g>
          </motion.g>

          {/* 4. Property Title Services — Verified Title Deed & Seal */}
          <motion.g
            style={{
              x: icon4X,
              y: icon4Y,
              scale: iconScaleMV,
              opacity: iconOpacityMV,
              transformOrigin: '0px 0px',
            }}
          >
            <g transform={`scale(${badgeScale})`}>
              <circle r="24.5" fill="#071526" fillOpacity="0.92" stroke="#38BDF8" strokeOpacity="0.34" strokeWidth="1" />
              <circle r="18" fill="url(#splashBadgeFill)" stroke="url(#splashEmblemStroke)" strokeWidth="1.5" />
              <g stroke="#E0F2FE" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" fill="none">
                <path d="M -5.8 -7.5 H 1.8 L 5.2 -4.1 V 7.5 H -5.8 Z" />
                <path d="M 1.8 -7.5 V -4.1 H 5.2" />
                <path d="M -3.2 -1.2 H 2.4 M -3.2 1.8 H 0.4" stroke="#7DD3FC" />
                <circle cx="3.6" cy="4.4" r="3" fill="#09192E" stroke="#FDE68A" strokeWidth="1.4" />
                <path d="M 2.3 4.4 L 3.25 5.35 L 5 3.45" stroke="#FDE68A" strokeWidth="1.35" />
              </g>
            </g>
          </motion.g>
        </g>
      </svg>

      {/* Top-Right Pause & Skip Controls */}
      <div className="relative z-10 w-full px-4 sm:px-8 pt-4 sm:pt-7 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-pressed={isPaused}
          className="corp-btn inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-md text-xs font-medium text-white/85 hover:text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-colors cursor-pointer"
        >
          {isPaused ? (
            <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M4.5 3.2a.6.6 0 0 1 .9-.5l7.4 4.8a.6.6 0 0 1 0 1l-7.4 4.8a.6.6 0 0 1-.9-.5V3.2Z" />
            </svg>
          ) : (
            <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <rect x="4" y="3" width="2.75" height="10" rx="0.75" />
              <rect x="9.25" y="3" width="2.75" height="10" rx="0.75" />
            </svg>
          )}
          <span>{isPaused ? 'Resume' : 'Pause'}</span>
        </button>

        <button
          type="button"
          onClick={handleSkip}
          className="corp-btn inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-md text-xs font-medium text-white/85 hover:text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-colors cursor-pointer"
        >
          <span>Skip</span>
          <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M3.2 3.3a.6.6 0 0 1 .9-.5l5.9 4.2a.6.6 0 0 1 0 1l-5.9 4.2a.6.6 0 0 1-.9-.5V3.3Z" />
            <rect x="11.3" y="3" width="1.8" height="10" rx="0.6" />
          </svg>
        </button>
      </div>

      {/* Bottom Website Motive Headline & Progress Indicator */}
      <div className="relative z-10 max-w-3xl w-full mx-auto px-5 sm:px-8 pb-6 sm:pb-10 flex flex-col items-center text-center">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.5, delay: 0.2, ease: CORPORATE_EASE }}
          className="mb-4 sm:mb-5 text-base sm:text-xl lg:text-2xl font-bold tracking-tight leading-snug text-balance bg-gradient-to-r from-[#E0F2FE] via-[#7DD3FC] to-[#FDE68A] bg-clip-text text-transparent drop-shadow-[0_2px_14px_rgba(56,189,248,0.28)]"
        >
          Engineering Real-World Business Impact Through Technology and Precision.
        </motion.p>

        <div className="w-full max-w-xs sm:max-w-lg h-[3px] bg-white/15 rounded-full overflow-hidden">
          <motion.div
            style={{ scaleX: progressMV, transformOrigin: 'left' }}
            className="w-full h-full bg-gradient-to-r from-[#60A5FA] via-[#90CDF4] to-[#FBBF24]"
          />
        </div>
      </div>
    </motion.div>
  );
};
