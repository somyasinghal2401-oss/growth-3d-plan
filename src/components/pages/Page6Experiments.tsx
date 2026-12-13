import React from 'react';
import { RefreshCw, ArrowRight } from 'lucide-react';
import { PageShell } from '../PageShell';

const experiments = [
  {
    num: '01',
    title: 'Communication Strategy',
    timeline: 'Days 31 to 45',
    test: 'Product benefit messaging versus wholesale value messaging.',
    hypothesis:
      'Wholesale-focused messaging may generate more relevant B2B enquiries.',
    metric: 'Qualified enquiry rate',
    rule: 'Continue the message that generates a higher qualified enquiry rate when sufficient observations are available.',
  },
  {
    num: '02',
    title: 'Content Format',
    timeline: 'Days 31 to 60',
    test: 'Static product photographs versus product application videos.',
    hypothesis: 'Product application videos may improve customer understanding.',
    metric: 'Engagement rate and relevant business enquiries',
    rule: 'Prioritise the format that produces stronger relevant customer engagement.',
  },
  {
    num: '03',
    title: 'Enquiry Qualification',
    timeline: 'Days 31 to 60',
    test: 'Standard enquiry form versus business-specific enquiry form.',
    hypothesis:
      'Business qualification questions may improve enquiry quality.',
    metric: 'Qualified lead percentage and form completion rate',
    rule: 'Adopt the form that improves lead quality without creating excessive enquiry friction.',
  },
  {
    num: '04',
    title: 'Customer Follow-up',
    timeline: 'Days 61 to 90',
    test: 'Existing follow-up approach versus structured follow-up.',
    hypothesis: 'Consistent follow-ups may improve quotation conversion.',
    metric: 'Customer response rate and quotation-to-order conversion rate',
    rule: 'Continue the follow-up process if customer response and conversion improve.',
  },
];

const cycleSteps = ['HYPOTHESIS', 'TEST', 'MEASURE', 'LEARN', 'OPTIMISE'];

export const Page6Experiments: React.FC = () => {
  return (
    <PageShell
      pageNumber="06"
      sectionKicker="06 · Scientific Testing Framework"
      pageTitle="The Growth Experiment Lab"
      pageSubtitle="Four structured marketing and sales experiments designed to validate B2B messaging and conversion processes before scaling."
      theme="grey"
    >
      <div id="page-6" className="flex flex-col justify-between h-full gap-4">
        {/* Top Central Experiment Cycle Pathway */}
        <div className="bg-[#10243E] text-white px-7 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#F58220] flex items-center justify-center shrink-0">
              <RefreshCw className="w-4 h-4 text-white" strokeWidth={2} />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.16em] text-[#F58220] font-semibold">
                Central Experiment Cycle
              </div>
              <div className="text-xs text-slate-300">
                Continuous Learning Loop Across Days 31 to 90
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {cycleSteps.map((step, i) => (
              <React.Fragment key={step}>
                <div className="px-3 py-1.5 border border-white/25 bg-[#173254] font-display text-xs font-bold tracking-[0.12em] text-white">
                  {step}
                </div>
                {i < cycleSteps.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-[#F58220]" strokeWidth={2.25} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* 2x2 Scientific Experiment Matrix */}
        <div className="grid grid-cols-2 gap-4 flex-1 min-h-0">
          {experiments.map((exp) => (
            <div
              key={exp.num}
              className="bg-white border border-[#D8E0EA] p-4 flex flex-col justify-between"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-2.5 border-b border-[#E5EAF1]">
                <div className="flex items-center gap-3">
                  <span className="font-mono-num text-sm font-bold bg-[#10243E] text-white px-2.5 py-1">
                    {exp.num}
                  </span>
                  <h3 className="font-display text-[17px] font-bold text-[#10243E]">
                    Experiment {exp.num}: {exp.title}
                  </h3>
                </div>
                <span className="font-mono-num text-[11px] font-semibold text-[#F58220]">
                  {exp.timeline}
                </span>
              </div>

              {/* Scientific Parameters */}
              <div className="grid grid-cols-2 gap-x-5 gap-y-2.5 my-2.5 text-[12px]">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                    Test Design
                  </div>
                  <p className="mt-0.5 font-medium text-[#10243E] leading-snug">
                    {exp.test}
                  </p>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                    Hypothesis
                  </div>
                  <p className="mt-0.5 text-slate-600 leading-snug">
                    {exp.hypothesis}
                  </p>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                    Success Metric
                  </div>
                  <p className="mt-0.5 font-semibold text-[#10243E] leading-snug">
                    {exp.metric}
                  </p>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F58220]">
                    Decision Rule
                  </div>
                  <p className="mt-0.5 text-slate-700 leading-snug">
                    {exp.rule}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Scientific Evidence Governance Footer */}
        <div className="bg-white border border-[#D8E0EA] px-6 py-3 flex items-center justify-between text-[12px]">
          <div className="flex items-center gap-3">
            <span className="font-display text-xs font-bold uppercase tracking-[0.12em] text-[#F58220]">
              Evidence Standard
            </span>
            <span className="text-slate-300" aria-hidden="true">|</span>
            <span className="font-medium text-[#10243E]">
              No experiment results are invented or projected in advance. If the sample size is insufficient then extend the observation period.
            </span>
          </div>
        </div>
      </div>
    </PageShell>
  );
};
