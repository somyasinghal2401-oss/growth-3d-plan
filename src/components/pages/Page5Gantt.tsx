import React from 'react';
import { PageShell } from '../PageShell';

type PillarKey = 'discover' | 'convert' | 'retain';

interface GanttRow {
  activity: string;
  timeline: string;
  owner: string;
  startWeek: number;
  endWeek: number;
  pillar: PillarKey;
}

const pillarConfig: Record<
  PillarKey,
  { label: string; color: string; textColor: string }
> = {
  discover: { label: 'Pillar 01: Discover', color: '#10243E', textColor: '#FFFFFF' },
  convert: { label: 'Pillar 02: Convert', color: '#F58220', textColor: '#FFFFFF' },
  retain: { label: 'Pillar 03: Retain', color: '#2B5B84', textColor: '#FFFFFF' },
};

const ganttRows: GanttRow[] = [
  {
    activity: 'Website and SEO review',
    timeline: 'Week 1 to 2',
    owner: 'Website Team',
    startWeek: 1,
    endWeek: 2,
    pillar: 'discover',
  },
  {
    activity: 'Product information improvement',
    timeline: 'Week 1 to 3',
    owner: 'Marketing Team',
    startWeek: 1,
    endWeek: 3,
    pillar: 'discover',
  },
  {
    activity: 'Digital catalogue development',
    timeline: 'Week 2 to 4',
    owner: 'Marketing Team',
    startWeek: 2,
    endWeek: 4,
    pillar: 'discover',
  },
  {
    activity: 'Business listing improvements',
    timeline: 'Week 2 to 4',
    owner: 'Marketing Team',
    startWeek: 2,
    endWeek: 4,
    pillar: 'discover',
  },
  {
    activity: 'Customer database setup',
    timeline: 'Week 1 to 4',
    owner: 'Sales Team',
    startWeek: 1,
    endWeek: 4,
    pillar: 'retain',
  },
  {
    activity: 'Organic content publishing',
    timeline: 'Week 3 to 13',
    owner: 'Marketing Team',
    startWeek: 3,
    endWeek: 13,
    pillar: 'discover',
  },
  {
    activity: 'Product messaging experiments',
    timeline: 'Week 5 to 8',
    owner: 'Marketing Team',
    startWeek: 5,
    endWeek: 8,
    pillar: 'convert',
  },
  {
    activity: 'Enquiry qualification',
    timeline: 'Week 5 to 13',
    owner: 'Sales Team',
    startWeek: 5,
    endWeek: 13,
    pillar: 'convert',
  },
  {
    activity: 'Quotation tracking',
    timeline: 'Week 5 to 13',
    owner: 'Sales Team',
    startWeek: 5,
    endWeek: 13,
    pillar: 'convert',
  },
  {
    activity: 'Structured customer follow-ups',
    timeline: 'Week 5 to 13',
    owner: 'Customer Relationship Team',
    startWeek: 5,
    endWeek: 13,
    pillar: 'retain',
  },
  {
    activity: 'Repeat-order communication',
    timeline: 'Week 9 to 12',
    owner: 'Sales Team',
    startWeek: 9,
    endWeek: 12,
    pillar: 'retain',
  },
  {
    activity: 'Performance optimisation',
    timeline: 'Week 9 to 13',
    owner: 'Marketing Team',
    startWeek: 9,
    endWeek: 13,
    pillar: 'discover',
  },
  {
    activity: 'Final growth review',
    timeline: 'Week 13',
    owner: 'Business Owner',
    startWeek: 13,
    endWeek: 13,
    pillar: 'retain',
  },
];

const weeks = Array.from({ length: 13 }, (_, i) => i + 1);

export const Page5Gantt: React.FC = () => {
  return (
    <PageShell
      pageNumber="05"
      sectionKicker="05 · 13-Week Execution Schedule"
      pageTitle="From Strategy to Execution"
      pageSubtitle="A 13-week execution Gantt schedule ending on Day 90 with clear team ownership and 30-day phase checkpoints."
      theme="light"
    >
      <div id="page-5" className="flex flex-col justify-between h-full">
        {/* Legend Bar */}
        <div className="flex items-center justify-between mb-2.5 text-[11px]">
          <div className="flex items-center gap-6">
            {(['discover', 'convert', 'retain'] as PillarKey[]).map((key) => (
              <div key={key} className="flex items-center gap-2">
                <span
                  className="w-3.5 h-3.5 inline-block"
                  style={{ backgroundColor: pillarConfig[key].color }}
                />
                <span className="font-semibold text-[#10243E]">
                  {pillarConfig[key].label}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 text-slate-500 font-mono-num">
            <span>Checkpoints: Week 4 (Day 30) · Week 8 (Day 60) · Week 13 (Day 90)</span>
          </div>
        </div>

        {/* Precision 13-Week Gantt Table */}
        <div className="border border-[#CBD5E1] bg-white flex-1 flex flex-col justify-between overflow-hidden">
          {/* Phase Group Header Row */}
          <div className="grid grid-cols-[240px_135px_repeat(13,1fr)] bg-[#10243E] text-white text-[10.5px] font-semibold uppercase tracking-[0.12em]">
            <div className="px-3.5 py-2 border-r border-white/15 flex items-center">
              Strategic Activity
            </div>
            <div className="px-3 py-2 border-r border-white/15 flex items-center">
              Responsible Owner
            </div>
            <div className="col-span-4 py-2 text-center border-r border-white/25 bg-[#163153]">
              Phase 01 · Days 1 to 30
            </div>
            <div className="col-span-4 py-2 text-center border-r border-white/25 bg-[#1D3E66]">
              Phase 02 · Days 31 to 60
            </div>
            <div className="col-span-5 py-2 text-center bg-[#F58220] text-white">
              Phase 03 · Days 61 to 90
            </div>
          </div>

          {/* Week Column Headers */}
          <div className="grid grid-cols-[240px_135px_repeat(13,1fr)] bg-[#F4F6F9] border-b border-[#CBD5E1] text-[10.5px] font-mono-num font-bold text-[#10243E]">
            <div className="px-3.5 py-1.5 border-r border-[#CBD5E1] font-body font-semibold text-slate-500">
              13 Core Initiatives
            </div>
            <div className="px-3 py-1.5 border-r border-[#CBD5E1] font-body font-semibold text-slate-500">
              Team / Role
            </div>
            {weeks.map((w) => {
              const isCheckpoint = w === 4 || w === 8 || w === 13;
              return (
                <div
                  key={w}
                  className={`py-1.5 text-center border-r last:border-r-0 border-[#CBD5E1] ${
                    isCheckpoint ? 'bg-[#FFF3E8] text-[#D96B0C]' : ''
                  }`}
                >
                  W{w}
                </div>
              );
            })}
          </div>

          {/* Activity Rows */}
          <div className="flex-1 flex flex-col divide-y divide-[#E2E8F0]">
            {ganttRows.map((row, rowIdx) => {
              const cfg = pillarConfig[row.pillar];
              return (
                <div
                  key={row.activity}
                  className={`grid grid-cols-[240px_135px_repeat(13,1fr)] items-center flex-1 ${
                    rowIdx % 2 === 1 ? 'bg-[#FAFBFD]' : 'bg-white'
                  }`}
                >
                  {/* Activity Name + Timeline Label */}
                  <div className="px-3.5 py-1 border-r border-[#E2E8F0] h-full flex items-center justify-between gap-2">
                    <span className="text-[11.5px] font-semibold text-[#10243E] leading-tight">
                      {row.activity}
                    </span>
                    <span className="font-mono-num text-[9.5px] text-slate-400 shrink-0">
                      {row.timeline.replace('Week ', 'W')}
                    </span>
                  </div>

                  {/* Owner */}
                  <div className="px-3 py-1 border-r border-[#E2E8F0] h-full flex items-center">
                    <span className="text-[11px] font-medium text-slate-600 leading-tight">
                      {row.owner}
                    </span>
                  </div>

                  {/* 13 Weekly Grid Cells with Spanning Bar */}
                  <div className="col-span-13 grid grid-cols-13 h-full relative items-center">
                    {/* Background vertical grid lines & checkpoint highlight */}
                    {weeks.map((w) => {
                      const isCheckpoint = w === 4 || w === 8 || w === 13;
                      return (
                        <div
                          key={w}
                          className={`h-full border-r last:border-r-0 ${
                            isCheckpoint
                              ? 'border-r-[#F58220]/70 bg-[#FFF8F2]/50'
                              : 'border-r-[#E2E8F0]'
                          }`}
                        />
                      );
                    })}

                    {/* Gantt Bar Overlay */}
                    <div
                      className="absolute h-[62%] flex items-center justify-center px-1.5 text-[9.5px] font-mono-num font-semibold tracking-tight"
                      style={{
                        left: `calc(${((row.startWeek - 1) / 13) * 100}% + 3px)`,
                        width: `calc(${((row.endWeek - row.startWeek + 1) / 13) * 100}% - 6px)`,
                        backgroundColor: cfg.color,
                        color: cfg.textColor,
                      }}
                    >
                      {row.endWeek - row.startWeek >= 1 ? row.timeline : 'W13'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Milestone Checkpoint Footer Row */}
          <div className="grid grid-cols-[240px_135px_repeat(13,1fr)] bg-[#F4F6F9] border-t border-[#CBD5E1] text-[10px] font-semibold">
            <div className="px-3.5 py-2 border-r border-[#CBD5E1] text-[#10243E] uppercase tracking-wider">
              Phase Milestone Checkpoints
            </div>
            <div className="px-3 py-2 border-r border-[#CBD5E1] text-slate-500">
              Day 90 End
            </div>
            <div className="col-span-4 py-2 px-2 border-r border-[#F58220]/60 text-right text-[#10243E] font-mono-num">
              Day 30 Checkpoint ›
            </div>
            <div className="col-span-4 py-2 px-2 border-r border-[#F58220]/60 text-right text-[#10243E] font-mono-num">
              Day 60 Checkpoint ›
            </div>
            <div className="col-span-5 py-2 px-2 text-right text-[#F58220] font-mono-num font-bold">
              Day 90 Final Review ›
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
};
