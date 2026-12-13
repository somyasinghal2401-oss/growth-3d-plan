import React from 'react';
import { PageShell } from '../PageShell';

interface KpiItem {
  label: string;
  target: string;
  status: 'Proposed Target' | 'Baseline To Be Established';
  barPercent?: number;
  note?: string;
}

const kpiGroups: {
  pillar: string;
  accent: string;
  items: KpiItem[];
}[] = [
  {
    pillar: 'Digital Visibility',
    accent: '#10243E',
    items: [
      {
        label: 'Product catalogue coverage',
        target: '100%',
        status: 'Proposed Target',
        barPercent: 100,
      },
      {
        label: 'Organic social media posts',
        target: '24',
        status: 'Proposed Target',
      },
      {
        label: 'Product application videos',
        target: '6',
        status: 'Proposed Target',
      },
      {
        label: 'Organic website traffic',
        target: '+20% by Day 90',
        status: 'Baseline To Be Established',
        note: 'Baseline to be established during the first 30 days',
      },
    ],
  },
  {
    pillar: 'B2B Conversion',
    accent: '#F58220',
    items: [
      {
        label: 'Lead tracking coverage',
        target: '100%',
        status: 'Proposed Target',
        barPercent: 100,
      },
      {
        label: 'Qualified lead rate',
        target: '60%',
        status: 'Proposed Target',
        barPercent: 60,
      },
      {
        label: 'Enquiry response time',
        target: 'Within 24 business hours',
        status: 'Proposed Target',
      },
      {
        label: 'Quotation tracking coverage',
        target: '100%',
        status: 'Proposed Target',
        barPercent: 100,
      },
      {
        label: 'Quotation conversion rate',
        target: 'Baseline to be established',
        status: 'Baseline To Be Established',
        note: 'Evaluate improvement by Day 90',
      },
    ],
  },
  {
    pillar: 'Customer Retention',
    accent: '#2B5B84',
    items: [
      {
        label: 'Customer follow-up tracking',
        target: '100%',
        status: 'Proposed Target',
        barPercent: 100,
      },
      {
        label: 'Repeat-order tracking coverage',
        target: '100%',
        status: 'Proposed Target',
        barPercent: 100,
      },
      {
        label: 'Weekly performance reviews',
        target: '13',
        status: 'Proposed Target',
      },
      {
        label: 'Repeat purchase rate',
        target: 'Baseline to be established',
        status: 'Baseline To Be Established',
        note: 'Establish baseline and monitor progress',
      },
    ],
  },
];

const formulas = [
  {
    name: 'Qualified Lead Rate',
    formula: 'Qualified Leads ÷ Total Leads × 100',
  },
  {
    name: 'Quotation Conversion Rate',
    formula: 'Orders Received ÷ Quotations Sent × 100',
  },
  {
    name: 'Repeat Purchase Rate',
    formula: 'Repeat Customers ÷ Total Purchasing Customers × 100',
  },
  {
    name: 'Lead Tracking Coverage',
    formula: 'Recorded Leads ÷ Total Leads × 100',
  },
];

export const Page7Scorecard: React.FC = () => {
  return (
    <PageShell
      pageNumber="07"
      sectionKicker="07 · Performance Measurement Framework"
      pageTitle="Measuring What Matters"
      pageSubtitle="Proposed 90-day target scorecard and standardized KPI measurement definitions across all three growth pillars."
      theme="light"
    >
      <div className="flex flex-col justify-between h-full gap-3.5">
        {/* Clarification Strip */}
        <div className="flex items-center justify-between bg-[#F4F6F9] border border-[#D8E0EA] px-5 py-2.5 text-[11.5px]">
          <span className="font-semibold text-[#10243E]">
            Measurement Governance: All future figures below are Proposed Targets and not achieved results.
          </span>
          <div className="flex items-center gap-5 font-mono-num text-[11px]">
            <span className="text-[#10243E] font-semibold">
              ■ Proposed Target
            </span>
            <span className="text-[#F58220] font-semibold">
              ■ Baseline To Be Established
            </span>
          </div>
        </div>

        {/* Three-Column KPI Scorecard */}
        <div className="grid grid-cols-3 gap-5 flex-1 min-h-0">
          {kpiGroups.map((group) => (
            <div
              key={group.pillar}
              className="border border-[#D8E0EA] bg-white flex flex-col"
            >
              <div
                className="px-5 py-3 text-white flex items-center justify-between"
                style={{ backgroundColor: group.accent }}
              >
                <h3 className="font-display text-[17px] font-bold tracking-wide">
                  {group.pillar}
                </h3>
                <span className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-white/85">
                  Proposed KPIs
                </span>
              </div>

              <div className="flex-1 divide-y divide-[#E8EDF3] px-5 py-1 flex flex-col justify-evenly">
                {group.items.map((item) => {
                  const isBaselinePending =
                    item.status === 'Baseline To Be Established';
                  return (
                    <div key={item.label} className="py-1.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[12px] font-medium text-slate-700 leading-snug">
                          {item.label}
                        </span>
                        <span
                          className={`text-[9.5px] font-semibold uppercase tracking-[0.08em] shrink-0 ${
                            isBaselinePending
                              ? 'text-[#F58220]'
                              : 'text-slate-400'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <div
                        className={`mt-0.5 font-mono-num font-bold leading-tight ${
                          item.target.length > 16
                            ? 'text-[14px]'
                            : 'text-[20px]'
                        } ${
                          isBaselinePending
                            ? 'text-[#D96B0C]'
                            : 'text-[#10243E]'
                        }`}
                      >
                        {item.target}
                      </div>
                      {item.barPercent !== undefined && (
                        <div className="mt-1.5 w-full h-1 bg-[#E8EDF3] overflow-hidden">
                          <div
                            className="h-full"
                            style={{
                              width: `${item.barPercent}%`,
                              backgroundColor: group.accent,
                            }}
                          />
                        </div>
                      )}
                      {item.note && (
                        <div className="mt-0.5 text-[10px] text-slate-500">
                          {item.note}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Compact Measurement Definitions Section */}
        <div className="bg-[#10243E] text-white px-6 py-3.5">
          <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F58220] mb-2">
            Measurement Definitions
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-1.5 text-[11.5px]">
            {formulas.map((f) => (
              <div
                key={f.name}
                className="flex items-center justify-between border-b border-white/10 pb-1"
              >
                <span className="font-semibold text-white">{f.name}</span>
                <span className="font-mono-num text-slate-200">{f.formula}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
};
