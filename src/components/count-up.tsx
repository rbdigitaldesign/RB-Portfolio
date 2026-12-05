'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * Animated year counter.
 *
 * The real value is rendered on the server and on first paint, so the number
 * is correct without JavaScript, in reader mode and for crawlers. The count-up
 * from zero only runs on the client, once `active` becomes true, and only when
 * the visitor has not asked for reduced motion.
 *
 * The figure is rendered exactly once. An earlier version paired a visually
 * hidden copy with an aria-hidden animated copy, which read as "5+5+" in
 * text-only views and in page-text extraction.
 */
export function CountUp({
  startYear,
  suffix = '+',
  duration = 900,
  active = false,
}: {
  startYear: number;
  suffix?: string;
  duration?: number;
  active?: boolean;
}) {
  const target = new Date().getFullYear() - startYear;
  const [count, setCount] = useState(target);
  const started = useRef(false);

  useEffect(() => {
    if (!active || started.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    started.current = true;
    const startTime = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, target, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}
