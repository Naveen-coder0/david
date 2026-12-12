import { type RefObject, useEffect } from 'react';

/**
 * Observes elements marked with `[data-reveal]` inside `containerRef` and adds
 * `.is-visible` when they enter (or are already within) the viewport.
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

    for (const el of items) el.classList.remove('is-visible');

    const observer = new IntersectionObserver(
      (entries) => {
        let batchDelay = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.style.setProperty('--delay', `${Math.min(batchDelay, 180)}ms`);
          el.classList.add('is-visible');
          observer.unobserve(el);
          batchDelay += 60;
        }
      },
      { threshold: 0.06, rootMargin: '60px 0px' },
    );

    const vh = window.innerHeight || 900;
    let initialBatch = 0;
    let rafId = 0;
    const initialItems: HTMLElement[] = [];

    for (const el of items) {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 40) {
        el.style.setProperty('--delay', `${Math.min(initialBatch * 60, 180)}ms`);
        initialItems.push(el);
        initialBatch++;
      } else {
        observer.observe(el);
      }
    }

    if (initialItems.length) {
      rafId = requestAnimationFrame(() => {
        for (const el of initialItems) el.classList.add('is-visible');
      });
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [containerRef, key, enabled, reducedMotion]);
}
