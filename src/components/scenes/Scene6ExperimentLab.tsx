import React from 'react';
import { motion } from 'motion/react';
import { RefreshCw, ArrowRight } from 'lucide-react';
import { SlideShell } from './SlideShell';

interface SceneProps {
  isStatic?: boolean;
}

const experiments = [
  {
    num: '01',
    variantA: 'Product benefits messaging',
    variantB: 'Wholesale value messaging',
    measure: 'Qualified enquiry rate',
    timeline: 'Days 31 to 45',
    owner: 'Marketing Team',
  },
  {
    num: '02',
    variantA: 'Product photographs',
    variantB: 'Application videos',
    measure: 'Engagement and relevant enquiries',
    timeline: 'Days 31 to 60',
    owner: 'Marketing Team',
  },
  {
    num: '03',
    variantA: 'Standard enquiry form',
    variantB: 'Business qualification form',
    measure: 'Qualified lead rate and form completion rate',
    timeline: 'Days 31 to 60',
    owner: 'Website and Sales Team',
  },
  {
    num: '04',
    variantA: 'Existing follow-up approach',
    variantB: 'Structured follow-up',
    measure: 'Customer response and quotation conversion',
    timeline: 'Days 61 to 90',
    owner: 'Customer Relationship Team',
  },
];

const loopSteps = ['HYPOTHESIS', 'TEST', 'MEASURE', 'LEARN', 'IMPROVE'];

export const Scene6ExperimentLab: React.FC<SceneProps> = ({ isStatic = false }) => {
  return (
    <SlideShell
      sceneNumber="06"
      sceneLabel="The Growth Experiment Lab"
      title="Controlled Split-Screen Testing Environment"
      subtitle="Four structured B2B experiments running across Days 31 to 90. No fictional results are projected."
    >
      <div className="flex flex-col justify-between h-full gap-4">
        {/* Animated Experiment Cycle Ribbon */}
        <div className="bg-[#10243E] border border-[#F58220]/40 px-7 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#F58220] flex items-center justify-center">
              <RefreshCw className="w-4 h-4 text-white" strokeWidth={2} />
            </div>
            <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
              Experiment Cycle
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {loopSteps.map((step, i) => (
              <React.Fragment key={step}>
                <motion.div
                  initial={isStatic ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, delay: i * 0.16 }}
                  className="px-3.5 py-1.5 bg-[#081322] border border-white/20 font-display text-xs font-bold tracking-[0.12em] text-white"
                >
                  {step}
                </motion.div>
                {i < loopSteps.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-[#F58220]" strokeWidth={2.25} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* 2x2 Split-Screen Experiment Chambers */}
        <div className="grid grid-cols-2 gap-5 flex-1 min-h-0">
          {experiments.map((exp, idx) => (
            <motion.div
              key={exp.num}
              initial={isStatic ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 + idx * 0.2 }}
              className="bg-gradient-to-b from-[#132B49] to-[#0B1A2E] border border-white/15 p-4 flex flex-col justify-between shadow-[0_14px_30px_rgba(0,0,0,0.35)]"
            >
              {/* Top Meta Row */}
              <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <span className="font-mono-num text-xs font-bold bg-[#F58220] text-white px-2.5 py-1">
                    EXP {exp.num}
                  </span>
                  <span className="font-mono-num text-xs font-semibold text-sky-300">
                    {exp.timeline}
                  </span>
                </div>
                <span className="text-xs font-semibold text-slate-300">
                  Owner: {exp.owner}
                </span>
              </div>

              {/* Split-Screen A/B Comparison */}
              <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-3 my-3 flex-1">
                <div className="bg-[#081322]/90 border border-white/15 p-3.5 flex flex-col justify-center">
                  <div className="text-[10px] font-mono-num uppercase tracking-[0.14em] text-slate-400">
                    Variant A (Control)
                  </div>
                  <div className="mt-1 font-display text-[15px] font-bold text-slate-100 leading-snug">
                    {exp.variantA}
                  </div>
                </div>

                <div className="flex items-center justify-center font-mono-num text-xs font-extrabold text-[#F58220] px-1">
                  VS
                </div>

                <div className="bg-[#163459] border border-[#F58220]/55 p-3.5 flex flex-col justify-center">
                  <div className="text-[10px] font-mono-num uppercase tracking-[0.14em] text-[#F58220]">
                    Variant B (Challenger)
                  </div>
                  <div className="mt-1 font-display text-[15px] font-bold text-white leading-snug">
                    {exp.variantB}
                  </div>
                </div>
              </div>

              {/* Primary Measure Footer */}
              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.12em] text-slate-400 font-semibold">
                  Success Measure
                </span>
                <span className="font-semibold text-white">{exp.measure}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Governance Disclaimer */}
        <div className="bg-[#0C1D33] border border-white/15 px-6 py-2.5 flex items-center justify-between text-xs">
          <span className="font-semibold text-[#F58220] uppercase tracking-[0.12em]">
            Experimental Protocol
          </span>
          <span className="text-slate-200">
            Testing evaluates real B2B market evidence. Extend observation if sample sizes remain insufficient.
          </span>
        </div>
      </div>
    </SlideShell>
  );
};
