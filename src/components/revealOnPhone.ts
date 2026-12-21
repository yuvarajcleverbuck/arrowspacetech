/**
 * In a stacked accordion, closing a panel above pulls the newly opened one off the top of the
 * screen. Once the layout has settled, bring its top back to just under the header.
 */
export const revealOnPhone = (panel: Element | null) => {
  if (!panel || !window.matchMedia('(max-width: 1023px)').matches) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.requestAnimationFrame(() =>
    panel.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'auto' : 'smooth' }),
  );
};
