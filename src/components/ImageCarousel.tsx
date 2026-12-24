import { isScrolling } from '../performance';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { PageLink } from './PageLink';
import { AnimatePresence, motion } from 'motion/react';
import { CarouselSlide, PageId } from '../types';
import { CORPORATE_EASE } from './MotionPrimitives';
import { ChevronLeft, ChevronRight, Pause, Play, ArrowRight, Image as ImageIcon } from 'lucide-react';

interface ImageCarouselProps {
  slides: CarouselSlide[];
  onNavigate: (page: PageId) => void;
}

export const ImageCarousel: React.FC<ImageCarouselProps> = ({ slides, onNavigate }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isUserInteracting, setIsUserInteracting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const touchStartX = useRef<number | null>(null);
  // Fetch a slide's picture only when it is shown, plus the next one once the page has loaded
  const [pageLoaded, setPageLoaded] = useState(() => document.readyState === 'complete');
  const fetched = useRef(new Set<number>());
  fetched.current.add(currentIndex);
  if (pageLoaded) fetched.current.add((currentIndex + 1) % slides.length);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (pageLoaded) return;
    const done = () => setPageLoaded(true);
    window.addEventListener('load', done, { once: true });
    return () => window.removeEventListener('load', done);
  }, [pageLoaded]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsUserInteracting(true);
  };

  // Automatic sliding (paused on hover, focus, user interaction, or reduced motion)
  useEffect(() => {
    if (isPaused || isUserInteracting || prefersReducedMotion || slides.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      if (isScrolling()) return;
      goToNext();
    }, 3000);

    return () => window.clearInterval(timer);
  }, [isPaused, isUserInteracting, prefersReducedMotion, slides.length, goToNext]);

  useEffect(() => {
    if (!isUserInteracting) return;
    const resumeTimer = window.setTimeout(() => {
      setIsUserInteracting(false);
    }, 8000);
    return () => window.clearTimeout(resumeTimer);
  }, [isUserInteracting, currentIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = null;
    setIsUserInteracting(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const delta = touchStartX.current - touchEndX.current;
    if (Math.abs(delta) > 45) {
      if (delta > 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setIsUserInteracting(true);
      goToPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setIsUserInteracting(true);
      goToNext();
    }
  };

  const activeSlide = slides[currentIndex];

  return (
    <div
      className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-[#0F2035] h-[410px] sm:h-[440px] lg:h-[460px] select-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Arrowspace Technology Capabilities Showcase"
      onMouseEnter={() => setIsUserInteracting(true)}
      onMouseLeave={() => setIsUserInteracting(false)}
      onFocus={() => setIsUserInteracting(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setIsUserInteracting(false);
        }
      }}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Sliding Image Track */}
      <div
        className={`flex h-full w-full ${
          prefersReducedMotion ? '' : 'transition-transform duration-500 ease-out'
        }`}
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide, idx) => {
          const isFailed = failedImages[slide.id];
          return (
            <div
              key={slide.id}
              className="w-full h-full shrink-0 relative"
              aria-hidden={idx !== currentIndex}
            >
              {!isFailed ? (
                <img
                  src={fetched.current.has(idx) || Math.abs(idx - currentIndex) === slides.length - 1 && pageLoaded ? slide.image : undefined}
                  alt={slide.alt}
                  referrerPolicy="no-referrer"
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className="w-full h-full object-cover"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                  }
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#142D49] to-[#1B3B60] text-white">
                  <ImageIcon className="w-10 h-10 text-[#90CDF4] mb-3" />
                  <span className="text-base font-bold">{slide.title}</span>
                  <span className="text-xs text-white/75 mt-1 max-w-xs">
                    {slide.caption}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Dark Gradient Scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#142D49]/90 via-[#142D49]/20 to-transparent pointer-events-none" />

      {/* Top Controls: Slide Counter & Pause/Play */}
      <div className="absolute top-3.5 right-3.5 flex items-center gap-2 z-10">
        <span className="px-2.5 py-1 rounded-md bg-[#142D49]/95 text-white text-[11px] font-mono tabular-nums border border-white/15">
          {String(currentIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </span>
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? 'Play automatic slide rotation' : 'Pause automatic slide rotation'}
          className="w-8 h-8 rounded-md bg-[#142D49]/95 hover:bg-[#2563A6] text-white border border-white/15 flex items-center justify-center transition-colors"
          title={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
        >
          {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Manual Previous / Next Controls */}
      <button
        type="button"
        onClick={() => {
          setIsUserInteracting(true);
          goToPrev();
        }}
        aria-label="Previous slide"
        className="corp-btn absolute left-3 top-[35%] -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#142D49] border border-[#E2E8F0] shadow-md flex items-center justify-center z-10"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={() => {
          setIsUserInteracting(true);
          goToNext();
        }}
        aria-label="Next slide"
        className="corp-btn absolute right-3 top-[35%] -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#142D49] border border-[#E2E8F0] shadow-md flex items-center justify-center z-10"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Solid Overlay Caption Card (no backdrop blur) */}
      <div
        className="absolute bottom-3.5 left-3.5 right-3.5 p-4 bg-[#142D49] rounded-xl border border-white/15 text-xs text-white z-10"
        aria-live="polite"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeSlide.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: CORPORATE_EASE }}
          >
            <div className="space-y-1">
              <span className="block text-[#90CDF4] text-[11px] font-mono tracking-wide">
                {activeSlide.category}
              </span>
              <h3 className="font-semibold text-white text-sm sm:text-[15px] leading-snug">
                {activeSlide.title}
              </h3>
            </div>

            <p className="mt-1.5 text-white/75 text-xs line-clamp-2 leading-relaxed">
              {activeSlide.caption}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Indicator Dots & Action Link */}
        <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1" role="tablist" aria-label="Choose a slide">
            {slides.map((slide, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide ${idx + 1}: ${slide.title}`}
                  onClick={() => goToSlide(idx)}
                  className="py-1.5 px-1 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#90CDF4] group"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-5 bg-[#90CDF4]'
                        : 'w-2 bg-white/30 group-hover:bg-white/60'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <PageLink page={activeSlide.targetPage}
            onFollow={() => onNavigate(activeSlide.targetPage)}
            className="text-[11px] font-semibold text-[#90CDF4] hover:text-white inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors group"
          >
            <span>{activeSlide.ctaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 corp-arrow corp-arrow-right" />
          </PageLink>
        </div>
      </div>
    </div>
  );
};
