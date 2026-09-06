import { useEffect, useRef } from 'react';
import { useReducedMotion } from './useReducedMotion';

export function useParallax(speed: number = 0.3) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reducedMotion) {
      el.style.transform = '';
      return;
    }

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) {
      el.style.transform = '';
      return;
    }

    let rafId = 0;

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const parent = el.parentElement;
        if (!parent) return;
        const parentRect = parent.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const parentCenter = parentRect.top + parentRect.height / 2;
        const viewportCenter = viewportHeight / 2;
        const distance = parentCenter - viewportCenter;
        el.style.transform = `translate3d(0, ${distance * speed}px, 0)`;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [speed, reducedMotion]);

  return ref;
}
