import { type RefObject, useEffect } from 'react';

/**
 * Observes elements marked with `[data-reveal]` inside `containerRef` and adds
 * `.is-visible` when they enter (or are already above/within) the viewport.
 */
export function useReveal(
  containerRef: RefObject<HTMLElement | null>,
  key: string,
  enabled: boolean,
  reducedMotion: boolean,
): void {
  useEffect(() => {
    if (!enabled) return;
    const container = containerRef.current;
    if (!container) return;

    const items = [...container.querySelectorAll<HTMLElement>('[data-reveal]')];
    if (!items.length) return;

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      for (const el of items) el.classList.add('is-visible');
      return;
    }

    const pending = new Set<HTMLElement>(items);
    for (const el of items) el.classList.remove('is-visible');

    const revealElement = (el: HTMLElement, delayMs: number) => {
      if (!pending.has(el)) return;
      pending.delete(el);
      el.style.setProperty('--delay', `${Math.min(delayMs, 180)}ms`);
      el.classList.add('is-visible');
      observer.unobserve(el);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        let batchDelay = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          revealElement(entry.target as HTMLElement, batchDelay);
          batchDelay += 60;
        }
      },
      { threshold: 0, rootMargin: '140px 0px' },
    );

    const sweepVisible = () => {
      if (!pending.size) return;
      const vh = window.innerHeight || 900;
      let batchDelay = 0;
      for (const el of [...pending]) {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 140) {
          revealElement(el, batchDelay);
          batchDelay += 60;
        }
      }
    };

    for (const el of items) observer.observe(el);

    let scrollRaf = 0;
    const onScroll = () => {
      if (!pending.size || scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        sweepVisible();
      });
    };

    const initRaf = requestAnimationFrame(sweepVisible);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(initRaf);
      cancelAnimationFrame(scrollRaf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      observer.disconnect();
    };
  }, [containerRef, key, enabled, reducedMotion]);
}
