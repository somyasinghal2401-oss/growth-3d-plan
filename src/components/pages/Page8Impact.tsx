import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageShell } from '../PageShell';

const UPLOADED_PRODUCT_SHEET =
  '/assets/aistudio/a_clean_modern_promotional_infographic_for_hardwa_613a8f04.png';

const journeyStages = [
  { stage: '01', name: 'Brand Discovery', pillar: 'DISCOVER', color: '#10243E' },
  { stage: '02', name: 'Product Evaluation', pillar: 'DISCOVER', color: '#10243E' },
  { stage: '03', name: 'Business Enquiry', pillar: 'CONVERT', color: '#F58220' },
  { stage: '04', name: 'Qualification', pillar: 'CONVERT', color: '#F58220' },
  { stage: '05', name: 'Quotation', pillar: 'CONVERT', color: '#F58220' },
  { stage: '06', name: 'First Order', pillar: 'RETAIN', color: '#2B5B84' },
  { stage: '07', name: 'Repeat Order', pillar: 'RETAIN', color: '#2B5B84' },
];

const outcomes = [
  {
    num: '01',
    title: 'Stronger Digital Presence',
    desc: 'Improved product discoverability among relevant hardware and furniture businesses.',
  },
  {
    num: '02',
    title: 'Better Business Enquiries',
    desc: 'Improved understanding of genuine wholesale customer requirements.',
  },
  {
    num: '03',
    title: 'Improved Sales Processes',
    desc: 'More organised quotation tracking and customer communication.',
  },
  {
    num: '04',
    title: 'Sustainable Customer Relationships',
    desc: 'Better customer follow-ups and repeat-order measurement.',
  },
];

const accountability = [
  {
    team: 'Marketing Team',
    scope: 'Digital visibility and content performance.',
  },
  {
    team: 'Website Team',
    scope: 'Website and SEO improvements.',
  },
  {
    team: 'Sales Team',
    scope: 'Lead qualification and quotation conversion.',
  },
  {
    team: 'Customer Relationship Team',
    scope: 'Follow-ups and retention.',
  },
  {
    team: 'Business Owner',
    scope: 'Weekly reviews and final growth evaluation.',
  },
];

const productSlices = [
  {
    label: 'Adjustable Furniture Leg',
    style: { width: '475%', height: '475%', left: '-12%', top: '-85%' },
  },
  {
    label: 'Plastic Fixing Bracket',
    style: { width: '455%', height: '455%', left: '-7%', top: '-196%' },
  },
  {
    label: 'Nail Cable Clip',
    style: { width: '455%', height: '455%', left: '-7%', top: '-306%' },
  },
];

export const Page8Impact: React.FC = () => {
  return (
    <PageShell
      pageNumber="08"
      sectionKicker="08 · Expected Impact and Governance"
      pageTitle="The Expected Growth Impact"
      pageSubtitle="Connecting customer journey stages with expected operational outcomes and clear team accountability."
      theme="grey"
    >
      <div className="flex flex-col justify-between h-full gap-3.5">
        {/* Top Customer Growth Journey Diagram */}
        <div className="bg-white border border-[#D8E0EA] px-5 py-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              End-to-End B2B Customer Growth Journey
            </span>
            <div className="flex items-center gap-5 text-[10.5px] font-semibold">
              <span className="text-[#10243E]">■ Discover (Stages 1 to 2)</span>
              <span className="text-[#F58220]">■ Convert (Stages 3 to 5)</span>
              <span className="text-[#2B5B84]">■ Retain (Stages 6 to 7)</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-1.5">
            {journeyStages.map((step, i) => (
              <React.Fragment key={step.stage}>
                <div className="flex-1 border border-[#D8E0EA] bg-[#F8FAFC] flex flex-col overflow-hidden">
                  <div
                    className="px-2 py-1 text-[9px] font-mono-num font-bold uppercase tracking-wider text-white flex items-center justify-between"
                    style={{ backgroundColor: step.color }}
                  >
                    <span>{step.stage}</span>
                    <span>{step.pillar}</span>
                  </div>
                  <div className="px-2 py-1.5 font-display text-[11.5px] font-bold text-[#10243E] text-center leading-tight min-h-[38px] flex items-center justify-center">
                    {step.name}
                  </div>
                </div>
                {i < journeyStages.length - 1 && (
                  <ArrowRight
                    className="w-3.5 h-3.5 text-[#F58220] shrink-0"
                    strokeWidth={2.25}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Middle Asymmetric Split: Four Expected Outcomes + Accountability & Actual Product Strip */}
        <div className="grid grid-cols-12 gap-4 flex-1 min-h-0">
          {/* Left: 4 Expected Business Outcomes (7 cols) */}
          <div className="col-span-7 bg-white border border-[#D8E0EA] p-4 flex flex-col justify-between">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#F58220] mb-2">
              Four Expected Business Outcomes
            </div>
            <div className="grid grid-cols-2 gap-3.5 flex-1">
              {outcomes.map((out) => (
                <div
                  key={out.num}
                  className="bg-[#F4F6F9] border border-[#E2E8F0] p-3.5 flex flex-col justify-between"
                >
                  <div className="font-mono-num text-lg font-bold text-[#F58220]">
                    {out.num}
                  </div>
                  <div className="mt-1">
                    <h4 className="font-display text-[14px] font-bold text-[#10243E] leading-snug">
                      {out.title}
                    </h4>
                    <p className="mt-1 text-[11.5px] text-slate-600 leading-snug">
                      {out.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Accountability Framework + Actual Cropped Product Strip (5 cols) */}
          <div className="col-span-5 flex flex-col gap-3 min-h-0">
            <div className="bg-white border border-[#D8E0EA] px-5 py-3 flex-1 flex flex-col justify-between">
              <div className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#10243E] pb-1.5 border-b border-[#E5EAF1]">
                Accountability Framework
              </div>
              <div className="divide-y divide-[#EEF2F6] flex-1 flex flex-col justify-evenly">
                {accountability.map((row) => (
                  <div
                    key={row.team}
                    className="py-1 flex items-baseline justify-between gap-3 text-[11.5px]"
                  >
                    <span className="font-semibold text-[#10243E] shrink-0">
                      {row.team}
                    </span>
                    <span className="text-slate-600 text-right leading-tight">
                      {row.scope}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3 Core Product Studio Close-Ups from Uploaded Asset */}
            <div className="bg-white border border-[#D8E0EA] p-2 shrink-0">
              <div className="grid grid-cols-3 gap-2">
                {productSlices.map((item) => (
                  <div key={item.label} className="flex flex-col items-center">
                    <div className="w-full h-16 relative overflow-hidden bg-white border border-[#E5EAF1]">
                      <img
                        src={UPLOADED_PRODUCT_SHEET}
                        alt={item.label}
                        className="absolute max-w-none"
                        style={item.style}
                      />
                    </div>
                    <span className="mt-1 text-[9.5px] font-semibold text-[#10243E] text-center leading-tight">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Large Closing Statement Band */}
        <div className="bg-[#10243E] text-white px-7 py-3.5 flex items-center justify-between">
          <div>
            <div className="font-display text-[18.5px] font-extrabold tracking-[0.04em] leading-tight">
              <span className="text-white">BUILD VISIBILITY. </span>
              <span className="text-[#F58220]">CONVERT OPPORTUNITIES. </span>
              <span className="text-white">CREATE LASTING RELATIONSHIPS.</span>
            </div>
          </div>
          <div className="shrink-0 pl-6 border-l border-white/20 text-right">
            <div className="font-display text-sm font-extrabold tracking-[0.14em] text-white">
              AGGARWAL TRADING
            </div>
            <div className="text-[10.5px] font-medium text-[#F58220] tracking-[0.08em]">
              Where Trust Begins.
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
};
