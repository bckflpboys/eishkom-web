'use client';

import { useEffect, useRef, useState } from 'react';

export default function CountUp({ value, suffix = '', prefix = '', decimals = 0, duration = 1600, className = '' }) {
  const ref = useRef(null);
  const started = useRef(false);
  const [display, setDisplay] = useState(`${prefix}${(0).toFixed(decimals)}${suffix}`);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const finalText = `${prefix}${value.toFixed(decimals)}${suffix}`;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(finalText);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || started.current) return;
        started.current = true;
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(`${prefix}${(value * eased).toFixed(decimals)}${suffix}`);
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [value, decimals, duration, prefix, suffix]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
