/** Moves keyboard focus to the first field with a problem, so it is never off screen. */
export const focusFirstError = (order: [key: string, id: string][], errors: Record<string, string>) => {
  const first = order.find(([key]) => errors[key]);
  if (!first) return;
  window.requestAnimationFrame(() => {
    const el = document.getElementById(first[1]);
    el?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    el?.focus({ preventScroll: true });
  });
};
