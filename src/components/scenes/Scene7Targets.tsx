import React from 'react';
import { motion } from 'motion/react';
import { SlideShell } from './SlideShell';
import { AnimatedCounter } from './AnimatedCounter';

interface SceneProps {
  isStatic?: boolean;
}

interface TargetItem {
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  ringPercent: number;
  accent: string;
  detail: string;
}

const kpiTargets: TargetItem[] = [
  {
    label: 'Product catalogue coverage',
    value: 100,
    suffix: '%',
    ringPercent: 100,
    accent: '#38BDF8',
    detail: 'Proposed Target',
  },
  {
    label: 'Organic social media posts',
    value: 24,
    suffix: '',
    ringPercent: 80,
    accent: '#38BDF8',
    detail: 'Proposed Target',
  },
  {
    label: 'Product application videos',
    value: 6,
    suffix: '',
    ringPercent: 70,
    accent: '#38BDF8',
    detail: 'Proposed Target',
  },
  {
    label: 'Lead tracking coverage',
    value: 100,
    suffix: '%',
    ringPercent: 100,
    accent: '#F58220',
    detail: 'Proposed Target',
  },
  {
    label: 'Qualified lead rate',
    value: 60,
    suffix: '%',
    ringPercent: 60,
    accent: '#F58220',
    detail: 'Proposed Target',
  },
  {
    label: 'Enquiry response time',
    value: 24,
    suffix: 'h',
    prefix: '≤',
    ringPercent: 90,
    accent: '#F58220',
    detail: 'Within 24 business hours',
  },
  {
    label: 'Quotation tracking coverage',
    value: 100,
    suffix: '%',
    ringPercent: 100,
    accent: '#60A5FA',
    detail: 'Proposed Target',
  },
  {
    label: 'Repeat-order tracking coverage',
    value: 100,
    suffix: '%',
    ringPercent: 100,
    accent: '#60A5FA',
    detail: 'Proposed Target',
  },
  {
    label: 'Weekly performance reviews',
    value: 13,
    suffix: '',
    ringPercent: 100,
    accent: '#60A5FA',
    detail: 'Proposed Target',
  },
];

export const Scene7Targets: React.FC<SceneProps> = ({ isStatic = false }) => {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;

  return (
    <SlideShell
      sceneNumber="07"
      sceneLabel="Growth Targets"
      title="PROPOSED TARGETS"
      subtitle="90-day measurable KPI targets. These targets are proposed objectives and not achieved performance."
    >
      <div className="flex flex-col justify-between h-full gap-4">
        {/* 3x3 Animated Progress Ring Scorecard */}
        <div className="grid grid-cols-3 gap-4 flex-1 min-h-0">
          {kpiTargets.map((item, idx) => {
            const targetOffset =
              circumference - (item.ringPercent / 100) * circumference;

            return (
              <motion.div
                key={item.label}
                initial={isStatic ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="bg-gradient-to-br from-[#132B49] to-[#0B192C] border border-white/15 px-5 py-3.5 flex items-center gap-4 shadow-[0_12px_26px_rgba(0,0,0,0.3)]"
              >
                {/* Animated SVG Progress Ring */}
                <div className="relative w-18 h-18 shrink-0 flex items-center justify-center">
                  <svg className="w-18 h-18 -rotate-90" viewBox="0 0 72 72">
                    <circle
                      cx="36"
                      cy="36"
                      r={radius}
                      fill="none"
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="5"
                    />
                    <motion.circle
                      cx="36"
                      cy="36"
                      r={radius}
                      fill="none"
                      stroke={item.accent}
                      strokeWidth="5"
                      strokeLinecap="butt"
                      strokeDasharray={circumference}
                      initial={
                        isStatic
                          ? { strokeDashoffset: targetOffset }
                          : { strokeDashoffset: circumference }
                      }
                      animate={{ strokeDashoffset: targetOffset }}
                      transition={{ duration: 1.4, delay: 0.25 + idx * 0.1 }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center font-mono-num text-[15px] font-bold text-white">
                    <AnimatedCounter
                      target={item.value}
                      prefix={item.prefix ?? ''}
                      suffix={item.suffix}
                      durationMs={1400}
                      isStatic={isStatic}
                    />
                  </div>
                </div>

                {/* Label & Target Status */}
                <div className="min-w-0">
                  <div
                    className="text-[10px] font-semibold uppercase tracking-[0.14em]"
                    style={{ color: item.accent }}
                  >
                    {item.detail}
                  </div>
                  <div className="mt-1 font-display text-[15.5px] font-bold text-white leading-snug">
                    {item.label}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Baseline Establishment Statement */}
        <div className="bg-[#10243E] border border-[#F58220]/50 px-6 py-3 flex items-center justify-between text-xs">
          <span className="font-semibold text-[#F58220] uppercase tracking-[0.14em]">
            Baseline Note
          </span>
          <span className="text-slate-100 font-medium">
            Where historical baselines are unavailable the baseline will be established during the first 30 days.
          </span>
        </div>
      </div>
    </SlideShell>
  );
};
