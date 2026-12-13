import React from 'react';
import { motion } from 'motion/react';
import { SlideShell } from './SlideShell';

interface SceneProps {
  isStatic?: boolean;
}

const activities = [
  { name: 'Website and SEO review', weeks: 'Weeks 1 to 2', start: 1, end: 2, owner: 'Website Team', color: '#38BDF8' },
  { name: 'Product information improvement', weeks: 'Weeks 1 to 3', start: 1, end: 3, owner: 'Marketing Team', color: '#38BDF8' },
  { name: 'Digital catalogue', weeks: 'Weeks 2 to 4', start: 2, end: 4, owner: 'Marketing Team', color: '#38BDF8' },
  { name: 'Business listings', weeks: 'Weeks 2 to 4', start: 2, end: 4, owner: 'Marketing Team', color: '#38BDF8' },
  { name: 'Customer database', weeks: 'Weeks 1 to 4', start: 1, end: 4, owner: 'Sales Team', color: '#60A5FA' },
  { name: 'Organic content publishing', weeks: 'Weeks 3 to 13', start: 3, end: 13, owner: 'Marketing Team', color: '#38BDF8' },
  { name: 'Marketing experiments', weeks: 'Weeks 5 to 8', start: 5, end: 8, owner: 'Marketing Team', color: '#F58220' },
  { name: 'Lead qualification', weeks: 'Weeks 5 to 13', start: 5, end: 13, owner: 'Sales Team', color: '#F58220' },
  { name: 'Quotation tracking', weeks: 'Weeks 5 to 13', start: 5, end: 13, owner: 'Sales Team', color: '#F58220' },
  { name: 'Customer follow-ups', weeks: 'Weeks 5 to 13', start: 5, end: 13, owner: 'Customer Relationship Team', color: '#60A5FA' },
  { name: 'Repeat-order strategy', weeks: 'Weeks 9 to 12', start: 9, end: 12, owner: 'Sales Team', color: '#60A5FA' },
  { name: 'Performance optimisation', weeks: 'Weeks 9 to 13', start: 9, end: 13, owner: 'Marketing Team', color: '#F58220' },
  { name: 'Final review', weeks: 'Week 13', start: 13, end: 13, owner: 'Business Owner', color: '#F58220' },
];

const weeks = Array.from({ length: 13 }, (_, i) => i + 1);

export const Scene5Timeline: React.FC<SceneProps> = ({ isStatic = false }) => {
  return (
    <SlideShell
      sceneNumber="05"
      sceneLabel="The Execution Timeline"
      title="13-Week Execution Gantt Schedule"
      subtitle="Sequential activity rollout across Weeks 1 to 13 ending precisely on Day 90 with responsible team ownership."
    >
      <div className="flex flex-col justify-between h-full">
        {/* Legend */}
        <div className="flex items-center justify-between mb-2 text-[11px]">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 text-sky-300 font-semibold">
              <span className="w-3 h-3 bg-[#38BDF8] inline-block" /> Discover Initiative
            </span>
            <span className="flex items-center gap-2 text-[#F58220] font-semibold">
              <span className="w-3 h-3 bg-[#F58220] inline-block" /> Convert Initiative
            </span>
            <span className="flex items-center gap-2 text-blue-300 font-semibold">
              <span className="w-3 h-3 bg-[#60A5FA] inline-block" /> Retain Initiative
            </span>
          </div>
          <span className="font-mono-num text-slate-300">
            Timeline Ends Precisely on Day 90 (Week 13)
          </span>
        </div>

        {/* Dark Navy Gantt Matrix */}
        <div className="border border-white/15 bg-[#0C1D33] flex-1 flex flex-col justify-between overflow-hidden">
          {/* Header Row */}
          <div className="grid grid-cols-[240px_175px_repeat(13,1fr)] bg-[#132A47] border-b border-white/15 text-[10.5px] font-semibold uppercase tracking-[0.12em]">
            <div className="px-4 py-2 border-r border-white/15 text-white">
              Activity
            </div>
            <div className="px-3 py-2 border-r border-white/15 text-slate-300">
              Responsible Team
            </div>
            {weeks.map((w) => {
              const isDayMark = w === 4 || w === 8 || w === 13;
              return (
                <div
                  key={w}
                  className={`py-2 text-center border-r last:border-r-0 border-white/10 font-mono-num ${
                    isDayMark ? 'text-[#F58220] bg-[#F58220]/10 font-bold' : 'text-slate-300'
                  }`}
                >
                  W{w}
                </div>
              );
            })}
          </div>

          {/* 13 Sequential Animated Activity Rows */}
          <div className="flex-1 flex flex-col divide-y divide-white/8">
            {activities.map((row, idx) => (
              <div
                key={row.name}
                className={`grid grid-cols-[240px_175px_repeat(13,1fr)] items-center flex-1 ${
                  idx % 2 === 1 ? 'bg-white/[0.02]' : ''
                }`}
              >
                <div className="px-4 py-1 border-r border-white/10 h-full flex items-center justify-between gap-2">
                  <span className="text-[12px] font-semibold text-white leading-tight">
                    {row.name}
                  </span>
                </div>

                <div className="px-3 py-1 border-r border-white/10 h-full flex items-center">
                  <span className="text-[11px] font-medium text-slate-300 leading-tight">
                    {row.owner}
                  </span>
                </div>

                <div className="col-span-13 grid grid-cols-13 h-full relative items-center">
                  {weeks.map((w) => {
                    const isDayMark = w === 4 || w === 8 || w === 13;
                    return (
                      <div
                        key={w}
                        className={`h-full border-r last:border-r-0 ${
                          isDayMark ? 'border-r-[#F58220]/50' : 'border-r-white/8'
                        }`}
                      />
                    );
                  })}

                  <motion.div
                    initial={isStatic ? false : { scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.15 + idx * 0.11,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="absolute h-[60%] flex items-center justify-center text-[9.5px] font-mono-num font-bold text-[#081322] px-1.5 shadow-[0_0_12px_rgba(245,130,32,0.2)]"
                    style={{
                      transformOrigin: 'left center',
                      left: `calc(${((row.start - 1) / 13) * 100}% + 3px)`,
                      width: `calc(${((row.end - row.start + 1) / 13) * 100}% - 6px)`,
                      backgroundColor: row.color,
                    }}
                  >
                    {row.end - row.start >= 1 ? row.weeks : 'W13'}
                  </motion.div>
                </div>
              </div>
            ))}
          </div>

          {/* Day 30 / Day 60 / Day 90 Footer */}
          <div className="grid grid-cols-[240px_175px_repeat(13,1fr)] bg-[#132A47] border-t border-white/15 text-[10px] font-mono-num">
            <div className="px-4 py-1.5 border-r border-white/15 text-slate-300 uppercase">
              Phase Milestones
            </div>
            <div className="px-3 py-1.5 border-r border-white/15 text-slate-400">
              End Day 90
            </div>
            <div className="col-span-4 py-1.5 px-2 border-r border-[#F58220]/60 text-right text-sky-300 font-semibold">
              Day 30 ›
            </div>
            <div className="col-span-4 py-1.5 px-2 border-r border-[#F58220]/60 text-right text-[#F58220] font-semibold">
              Day 60 ›
            </div>
            <div className="col-span-5 py-1.5 px-2 text-right text-[#F58220] font-bold">
              Day 90 Complete ›
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
};
