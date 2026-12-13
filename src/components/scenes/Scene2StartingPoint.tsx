import React from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, EyeOff, Filter, Users } from 'lucide-react';
import { SlideShell } from './SlideShell';
import { AnimatedCounter } from './AnimatedCounter';

interface SceneProps {
  isStatic?: boolean;
}

const campaignMetrics = [
  { label: 'Actual Expenditure', target: 423.72, decimals: 2, prefix: '₹' },
  { label: 'People Reached', target: 3100, decimals: 0, prefix: '' },
  { label: 'Impressions', target: 3688, decimals: 0, prefix: '' },
  { label: 'Link Clicks', target: 32, decimals: 0, prefix: '' },
  { label: 'Leads Generated', target: 4, decimals: 0, prefix: '' },
  { label: 'Cost Per Lead', target: 105.93, decimals: 2, prefix: '₹' },
];

const obstacles = [
  {
    num: '01',
    icon: EyeOff,
    title: 'Limited documented digital visibility.',
    detail: 'Minimal organic search presence and structured digital product catalogue.',
  },
  {
    num: '02',
    icon: Filter,
    title: 'Unverified B2B lead quality.',
    detail: 'Enquiries arrive without wholesale qualification or structured tracking.',
  },
  {
    num: '03',
    icon: Users,
    title: 'Limited customer retention measurement.',
    detail: 'No unified database to track repeat orders and follow-up cycles.',
  },
];

export const Scene2StartingPoint: React.FC<SceneProps> = ({ isStatic = false }) => {
  return (
    <SlideShell
      sceneNumber="02"
      sceneLabel="The Starting Point"
      title="Historical Meta Campaign Baseline and Growth Obstacles"
      subtitle="Establishing where Aggarwal Trading stands today before launching the 90-day growth strategy."
    >
      <div className="flex flex-col justify-between h-full gap-5">
        {/* Historical Campaign Notice Banner */}
        <div className="flex items-center justify-between bg-[#10243E] border border-[#F58220]/40 px-6 py-2.5">
          <div className="flex items-center gap-3 text-xs font-semibold">
            <span className="text-[#F58220] uppercase tracking-[0.14em]">
              Historical Results Only
            </span>
            <span className="text-white/25" aria-hidden="true">|</span>
            <span className="text-white">
              Campaign Period: 8 to 13 December 2026
            </span>
          </div>
          <span className="text-[11px] font-medium text-sky-300 uppercase tracking-[0.12em]">
            Clearly Distinct From Future Targets
          </span>
        </div>

        {/* Animated KPI Counter Strip */}
        <div className="grid grid-cols-6 gap-4">
          {campaignMetrics.map((m, idx) => (
            <motion.div
              key={m.label}
              initial={isStatic ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="bg-gradient-to-b from-[#132945] to-[#0B1A2E] border border-white/15 px-5 py-5 flex flex-col justify-between shadow-[0_14px_30px_rgba(0,0,0,0.3)]"
            >
              <div className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate-300">
                {m.label}
              </div>
              <div className="mt-3 text-[30px] font-bold text-white leading-none">
                <AnimatedCounter
                  target={m.target}
                  decimals={m.decimals}
                  prefix={m.prefix}
                  durationMs={1700}
                  isStatic={isStatic}
                />
              </div>
              <div className="mt-3 h-[2px] w-10 bg-[#F58220]" />
            </motion.div>
          ))}
        </div>

        {/* Visual Business Pathway With 3 Obstacles */}
        <div className="relative flex-1 flex flex-col justify-center bg-[#0C1C32]/80 border border-white/10 px-8 py-5">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F58220]">
              Three Identified Obstacles Along the Business Pathway
            </span>
            <span className="text-xs text-slate-400">
              Baseline Observation To Strategic Action
            </span>
          </div>

          {/* Pathway Line Behind Obstacles */}
          <div className="relative">
            <svg
              className="absolute top-7 inset-x-10 h-4 w-[calc(100%-80px)] pointer-events-none"
              viewBox="0 0 1000 16"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <motion.line
                x1="0"
                y1="8"
                x2="1000"
                y2="8"
                stroke="#F58220"
                strokeWidth="3"
                strokeDasharray="10 8"
                initial={isStatic ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, delay: 0.4 }}
              />
            </svg>

            <div className="grid grid-cols-3 gap-7 relative z-10">
              {obstacles.map((obs, idx) => {
                const Icon = obs.icon;
                return (
                  <motion.div
                    key={obs.num}
                    initial={isStatic ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.6 + idx * 0.25 }}
                    className="flex flex-col items-start bg-[#10243E] border border-[#F58220]/45 p-5 shadow-[0_12px_28px_rgba(0,0,0,0.35)]"
                  >
                    <div className="flex items-center justify-between w-full mb-3">
                      <div className="w-11 h-11 bg-[#F58220] text-white flex items-center justify-center shadow-[0_0_20px_rgba(245,130,32,0.45)]">
                        <Icon className="w-5 h-5" strokeWidth={2} />
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-mono-num text-[#F58220]">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Obstacle {obs.num}</span>
                      </div>
                    </div>

                    <h3 className="font-display text-[18px] font-bold text-white leading-snug">
                      {obs.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] text-slate-300 leading-relaxed">
                      {obs.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
};
