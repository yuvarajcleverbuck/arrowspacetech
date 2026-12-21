import { useEffect } from 'react';

const SETTLE_MS = 180;
let lastScroll = -Infinity;

export const isScrolling = () => performance.now() - lastScroll < SETTLE_MS;

/** Like setTimeout, but waits for the page to stop scrolling before running. Returns a cancel function. */
export const runWhenStill = (task: () => void, delay: number) => {
  let timer = window.setTimeout(function attempt() {
    if (isScrolling()) timer = window.setTimeout(attempt, SETTLE_MS);
    else task();
  }, delay);
  return () => window.clearTimeout(timer);
};

/**
 * Keeps scrolling smooth: sections that are off screen have their animations rested,
 * and videos wait while the page is moving.
 */
export const useCalmScrolling = () => {
  useEffect(() => {
    const main = document.getElementById('main-content');
    if (!main) return;

    const visibility = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => entry.target.classList.toggle('is-offscreen', !entry.isIntersecting)),
      { rootMargin: '100px' },
    );
    // Pages load lazily, so pick up sections as they appear.
    const watched = new WeakSet<Element>();
    const watch = () =>
      main.querySelectorAll('section').forEach((section) => {
        if (watched.has(section)) return;
        watched.add(section);
        visibility.observe(section);
      });
    watch();
    const additions = new MutationObserver(watch);
    additions.observe(main, { childList: true, subtree: true });

    const held = new Set<HTMLVideoElement>();
    let resume = 0;
    const onScroll = () => {
      lastScroll = performance.now();
      if (!held.size) {
        document.querySelectorAll('video').forEach((video) => {
          if (video.paused) return;
          video.pause();
          held.add(video);
        });
      }
      window.clearTimeout(resume);
      resume = window.setTimeout(() => {
        held.forEach((video) => {
          const box = video.getBoundingClientRect();
          if (video.isConnected && box.bottom > 0 && box.top < window.innerHeight) video.play().catch(() => {});
        });
        held.clear();
      }, SETTLE_MS);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      visibility.disconnect();
      additions.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(resume);
    };
  }, []);
};
