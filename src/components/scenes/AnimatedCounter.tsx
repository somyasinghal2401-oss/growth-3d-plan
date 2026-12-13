import React, { useEffect, useState } from 'react';

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  isStatic?: boolean;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
  durationMs = 1500,
  isStatic = false,
}) => {
  const [value, setValue] = useState<number>(isStatic ? target : 0);

  useEffect(() => {
    if (isStatic) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs, isStatic]);

  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toString();

  return (
    <span className="font-mono-num">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};
