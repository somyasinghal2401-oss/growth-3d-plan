import React from 'react';
import { ArrowRight, Compass, Filter, Database } from 'lucide-react';
import { PageShell } from '../PageShell';

const baselineMetrics = [
  { value: '₹423.72', label: 'Actual Advertising Expenditure' },
  { value: '3,100', label: 'People Reached' },
  { value: '3,688', label: 'Impressions' },
  { value: '32', label: 'Link Clicks' },
  { value: '4', label: 'Leads Generated' },
  { value: '₹105.93', label: 'Cost Per Lead' },
];

const challengeBridges = [
  {
    num: '01',
    icon: Compass,
    challenge: 'Limited documented digital visibility.',
    opportunity: 'Improve organic search discoverability and product communication.',
    pillar: 'Connects to Pillar 01: Discover',
  },
  {
    num: '02',
    icon: Filter,
    challenge: 'Unverified B2B lead quality.',
    opportunity: 'Establish a structured enquiry qualification and quotation process.',
    pillar: 'Connects to Pillar 02: Convert',
  },
  {
    num: '03',
    icon: Database,
    challenge: 'Limited customer retention measurement.',
    opportunity: 'Introduce customer records and systematic follow-ups.',
    pillar: 'Connects to Pillar 03: Retain',
  },
];

export const Page2Baseline: React.FC = () => {
  return (
    <PageShell
      pageNumber="02"
      sectionKicker="02 · Business Situation Analysis"
      pageTitle="Where We Stand Today"
      pageSubtitle="Reviewing historical campaign baseline metrics and converting operational gaps into structured B2B growth opportunities."
      theme="light"
    >
      <div id="page-2" className="flex flex-col gap-5 h-full justify-between">
        {/* Compact Historical Campaign Snapshot */}
        <div className="bg-[#10243E] text-white px-7 py-5">
          <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/15">
            <div className="flex items-center gap-3">
              <span className="font-display text-sm font-semibold tracking-wide text-white">
                Historical Campaign Snapshot
              </span>
              <span className="text-white/40" aria-hidden="true">·</span>
              <span className="text-xs text-slate-300">
                Campaign Period: 8 to 13 December 2026
              </span>
            </div>
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#F58220]">
              Historical Baseline Information Only
            </span>
          </div>

          <div className="grid grid-cols-6 divide-x divide-white/15">
            {baselineMetrics.map((metric) => (
              <div key={metric.label} className="px-4 first:pl-0 last:pr-0">
                <div className="font-mono-num text-[26px] font-bold tracking-tight text-white leading-none">
                  {metric.value}
                </div>
                <div className="mt-2 text-[11.5px] leading-snug text-slate-300">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-300">
            <span>Baseline Conversion Funnel: 3,688 Impressions › 32 Link Clicks › 4 Leads Generated</span>
            <span className="font-mono-num text-[#F58220]">Observed Spend: ₹423.72</span>
          </div>
        </div>

        {/* Problem-to-Opportunity Visual Framework */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              Identified Growth Challenges
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F58220]">
              Strategic Growth Opportunities
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {challengeBridges.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="grid grid-cols-12 items-center bg-[#F4F6F9] border border-[#D8E0EA]"
                >
                  {/* Challenge Side (5 cols) */}
                  <div className="col-span-5 px-5 py-4 bg-white flex items-center gap-4 h-full">
                    <span className="font-mono-num text-xl font-bold text-[#10243E]/30 shrink-0">
                      {item.num}
                    </span>
                    <div>
                      <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                        Challenge {item.num}
                      </div>
                      <div className="mt-0.5 font-display text-[15px] font-semibold text-[#10243E] leading-snug">
                        {item.challenge}
                      </div>
                    </div>
                  </div>

                  {/* Connected Visual Pathway Bridge (2 cols) */}
                  <div className="col-span-2 flex flex-col items-center justify-center px-2 py-2">
                    <div className="w-8 h-8 flex items-center justify-center bg-[#F58220] text-white">
                      <Icon className="w-4 h-4" strokeWidth={1.75} />
                    </div>
                    <div className="mt-1.5 flex items-center gap-1 text-[#F58220]">
                      <div className="w-8 h-[1.5px] bg-[#F58220]" />
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.25} />
                    </div>
                  </div>

                  {/* Opportunity Side (5 cols) */}
                  <div className="col-span-5 px-5 py-4 flex flex-col justify-center h-full">
                    <div className="flex items-center justify-between">
                      <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#F58220]">
                        Growth Opportunity
                      </span>
                      <span className="text-[10.5px] font-medium text-slate-500">
                        {item.pillar}
                      </span>
                    </div>
                    <div className="mt-0.5 font-display text-[15px] font-semibold text-[#10243E] leading-snug">
                      {item.opportunity}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Strategic Insight Band */}
        <div className="border border-[#10243E]/20 bg-[#F4F6F9] px-6 py-4 flex items-center gap-6">
          <div className="shrink-0 bg-[#F58220] text-white px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em]">
            Strategic Insight
          </div>
          <p className="font-display text-[15.5px] font-medium text-[#10243E] leading-snug">
            The next stage of growth should focus on building a measurable customer acquisition and retention process rather than simply increasing advertising expenditure.
          </p>
        </div>
      </div>
    </PageShell>
  );
};
