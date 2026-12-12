import { type RefObject, useEffect } from 'react';

/**
 * Applies a subtle GPU-composited vertical parallax offset (`--parallax`) to
 * `.film-tile` elements inside `containerRef` based on viewport scroll position.
 */
export function useParallax(
  containerRef: RefObject<HTMLElement | null>,
  key: string,
  enabled: boolean,
  reducedMotion: boolean,
): void {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const tiles = [...container.querySelectorAll<HTMLElement>('.film-tile')];
    if (!tiles.length) return;

    if (!enabled || reducedMotion) {
      for (const tile of tiles) tile.style.removeProperty('--parallax');
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const vh = window.innerHeight || 900;
      const center = vh * 0.5;
      for (const tile of tiles) {
        if (tile.hasAttribute('data-no-zoom')) continue;
        const rect = tile.getBoundingClientRect();
        if (rect.bottom < -40 || rect.top > vh + 40) continue;
        const tileCenter = rect.top + rect.height * 0.5;
        const offset = Math.max(-1, Math.min(1, (tileCenter - center) / vh));
        tile.style.setProperty('--parallax', `${(offset * -10).toFixed(2)}px`);
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [containerRef, key, enabled, reducedMotion]);
}
