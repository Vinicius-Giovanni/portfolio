import { useState, useEffect } from 'react';

export function useCountUp(target, duration = 2100, delay = 900) {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [count, setCount] = useState(() => (reducedMotion ? target : 0));

  useEffect(() => {
    if (reducedMotion) return undefined;

    let rafId;
    const delayTimer = setTimeout(() => {
      const startTime = performance.now();

      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Curva easeOutExpo: arrancada rápida e freio longo nos dígitos finais
        const eased =
          progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

        setCount(Math.round(eased * target));

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
    }, delay);

    return () => {
      clearTimeout(delayTimer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, duration, delay, reducedMotion]);

  return count;
}
