import React from 'react';
import { PageShell } from '../PageShell';

const phases = [
  {
    phase: 'PHASE 01',
    days: 'DAYS 1 TO 30',
    milestone: 'DAY 30',
    milestoneTitle: 'Foundation Ready',
    title: 'BUILD THE FOUNDATION',
    accent: '#38BDF8',
    cardBg: 'bg-white',
    actions: [
      'Review website and SEO performance.',
      'Improve product descriptions.',
      'Prepare a digital wholesale catalogue.',
      'Establish customer and lead tracking.',
      'Define baseline performance metrics.',
    ],
    deliverables: [
      'Updated product information',
      'Digital catalogue',
      'Customer database',
      'Lead qualification framework',
    ],
  },
  {
    phase: 'PHASE 02',
    days: 'DAYS 31 TO 60',
    milestone: 'DAY 60',
    milestoneTitle: 'Testing Validated',
    title: 'TEST AND IMPROVE',
    accent: '#F58220',
    cardBg: 'bg-white',
    actions: [
      'Publish product application content.',
      'Test wholesale communication messages.',
      'Evaluate enquiry quality.',
      'Improve quotation response processes.',
      'Introduce structured customer follow-ups.',
    ],
    deliverables: [
      'Marketing experiment results',
      'Qualified enquiry records',
      'Improved quotation process',
      'Customer follow-up system',
    ],
  },
  {
    phase: 'PHASE 03',
    days: 'DAYS 61 TO 90',
    milestone: 'DAY 90',
    milestoneTitle: 'Growth Optimised',
    title: 'OPTIMISE AND GROW',
    accent: '#F58220',
    cardBg: 'bg-white',
    actions: [
      'Improve successful content strategies.',
      'Evaluate lead-to-order conversion.',
      'Strengthen customer relationships.',
      'Develop repeat-order communication.',
      'Review performance against targets.',
    ],
    deliverables: [
      'Optimised growth strategy',
      'Customer retention records',
      'Final performance review',
      'Next-quarter action plan',
    ],
  },
];

export const Page4Journey: React.FC = () => {
  return (
    <PageShell
      pageNumber="04"
      sectionKicker="04 · Connected 90-Day Roadmap"
      pageTitle="The 90-Day Growth Journey"
      pageSubtitle="Three connected strategic phases moving Aggarwal Trading from foundation setup to systematic market testing and wholesale growth."
      theme="navy"
    >
      <div id="page-4" className="flex flex-col justify-between h-full relative">
        {/* Top Row: Phase Action Panels */}
        <div className="grid grid-cols-3 gap-6 relative z-10">
          {phases.map((p, index) => (
            <div key={p.phase} className="flex flex-col">
              <div className="bg-white text-[#10243E] p-5 flex-1 flex flex-col justify-between border border-white/20">
                <div>
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
                    <span className="font-mono-num text-[11px] font-bold tracking-[0.14em] text-[#F58220]">
                      {p.phase}
                    </span>
                    <span className="font-mono-num text-[11px] font-semibold text-slate-500">
                      {p.days}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-[19px] font-extrabold tracking-tight text-[#10243E]">
                    {p.title}
                  </h3>
                  <ul className="mt-3 space-y-1.5">
                    {p.actions.map((act) => (
                      <li
                        key={act}
                        className="flex items-start gap-2 text-[12px] leading-snug text-slate-700"
                      >
                        <span className="text-[#F58220] font-bold mt-0.5">›</span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Vertical Connector Stem down to Horizontal Pathway */}
              <div className="h-6 flex justify-center items-center" aria-hidden="true">
                <div
                  className="w-[2px] h-full"
                  style={{ backgroundColor: index === 0 ? '#60A5FA' : '#F58220' }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Center Monumental Connected Horizontal Milestone Spine */}
        <div className="relative h-20 flex items-center justify-between px-4 my-1">
          {/* Continuous Directional Pathway Line */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 1000 80"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="roadmapLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#60A5FA" />
                <stop offset="50%" stopColor="#F58220" />
                <stop offset="100%" stopColor="#F58220" />
              </linearGradient>
            </defs>
            {/* Base track */}
            <line
              x1="40"
              y1="40"
              x2="965"
              y2="40"
              stroke="url(#roadmapLineGrad)"
              strokeWidth="4"
            />
            {/* Forward directional chevrons */}
            <path d="M325 33L335 40L325 47" stroke="#F58220" strokeWidth="2.5" fill="none" />
            <path d="M665 33L675 40L665 47" stroke="#F58220" strokeWidth="2.5" fill="none" />
            <path d="M960 33L972 40L960 47" stroke="#F58220" strokeWidth="3" fill="none" />
          </svg>

          {/* Three Large Milestone Markers aligned beneath the 3 columns */}
          <div className="grid grid-cols-3 gap-6 w-full relative z-10">
            {phases.map((p, idx) => (
              <div key={p.milestone} className="flex items-center justify-center">
                <div className="flex items-center gap-3.5 bg-[#10243E] px-4 py-1.5 border border-white/30 shadow-[0_6px_18px_rgba(0,0,0,0.28)]">
                  <div
                    className={`w-13 h-13 rounded-full flex flex-col items-center justify-center font-mono-num font-bold leading-none border-2 ring-4 ${
                      idx === 0
                        ? 'bg-[#17355B] border-[#60A5FA] ring-[#60A5FA]/20 text-white'
                        : 'bg-[#F58220] border-white ring-[#F58220]/30 text-white'
                    }`}
                  >
                    <span className="text-[9px] uppercase tracking-wider opacity-90">
                      DAY
                    </span>
                    <span className="text-[18px] mt-0.5">
                      {p.milestone.replace('DAY ', '')}
                    </span>
                  </div>
                  <div className="text-left">
                    <div className="text-[10px] uppercase tracking-[0.14em] text-[#F58220] font-semibold">
                      Milestone Checkpoint
                    </div>
                    <div className="font-display text-[14px] font-bold text-white">
                      {p.milestoneTitle}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row: Expected Deliverables Connected to Milestones */}
        <div className="grid grid-cols-3 gap-6 relative z-10">
          {phases.map((p, index) => (
            <div key={`${p.phase}-deliv`} className="flex flex-col">
              {/* Vertical Connector Stem up to Milestone */}
              <div className="h-5 flex justify-center items-center" aria-hidden="true">
                <div
                  className="w-[2px] h-full"
                  style={{ backgroundColor: index === 0 ? '#60A5FA' : '#F58220' }}
                />
              </div>

              <div className="bg-[#173254] border border-white/15 px-5 py-4">
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#F58220] mb-2">
                  Expected Deliverables
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  {p.deliverables.map((deliv) => (
                    <div
                      key={deliv}
                      className="flex items-center gap-2 text-[12px] font-medium text-slate-100"
                    >
                      <span className="w-1.5 h-1.5 bg-[#F58220] shrink-0" />
                      <span>{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
};
