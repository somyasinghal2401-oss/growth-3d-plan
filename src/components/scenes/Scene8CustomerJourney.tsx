import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Store, Factory, CheckCircle2 } from 'lucide-react';
import { SlideShell } from './SlideShell';

interface SceneProps {
  isStatic?: boolean;
}

const journeySteps = [
  { num: '01', title: 'Brand Discovery', pillar: 'DISCOVER', color: '#38BDF8', elevation: 0 },
  { num: '02', title: 'Product Evaluation', pillar: 'DISCOVER', color: '#38BDF8', elevation: 8 },
  { num: '03', title: 'Business Enquiry', pillar: 'CONVERT', color: '#F58220', elevation: 16 },
  { num: '04', title: 'Lead Qualification', pillar: 'CONVERT', color: '#F58220', elevation: 24 },
  { num: '05', title: 'Quotation', pillar: 'CONVERT', color: '#F58220', elevation: 32 },
  { num: '06', title: 'First Order', pillar: 'RETAIN', color: '#60A5FA', elevation: 40 },
  { num: '07', title: 'Repeat Order', pillar: 'RETAIN', color: '#60A5FA', elevation: 48 },
];

const expectedImpacts = [
  'Stronger digital visibility',
  'More relevant wholesale enquiries',
  'Improved quotation processes',
  'Better customer relationships',
  'Improved retention measurement',
];

export const Scene8CustomerJourney: React.FC<SceneProps> = ({ isStatic = false }) => {
  return (
    <SlideShell
      sceneNumber="08"
      sceneLabel="The Customer Growth Journey"
      title="Ascending B2B Customer Journey and Expected Outcomes"
      subtitle="Connecting Discover and Convert and Retain pillars across every trade touchpoint for hardware retailers and furniture businesses."
    >
      <div className="flex flex-col justify-between h-full gap-5">
        {/* Top Trade Segment Illustration Context */}
        <div className="grid grid-cols-2 gap-5">
          <div className="bg-[#10243E] border border-white/15 px-5 py-3 flex items-center gap-4">
            <div className="w-10 h-10 bg-[#38BDF8]/15 border border-[#38BDF8]/50 flex items-center justify-center shrink-0">
              <Store className="w-5 h-5 text-[#38BDF8]" />
            </div>
            <div>
              <div className="font-display text-sm font-bold text-white">
                Hardware Retailers and Dealers
              </div>
              <div className="text-xs text-slate-300">
                Discovering cable clips and wall plugs and furniture brackets through stronger search and catalogues.
              </div>
            </div>
          </div>

          <div className="bg-[#10243E] border border-white/15 px-5 py-3 flex items-center gap-4">
            <div className="w-10 h-10 bg-[#F58220]/15 border border-[#F58220]/50 flex items-center justify-center shrink-0">
              <Factory className="w-5 h-5 text-[#F58220]" />
            </div>
            <div>
              <div className="font-display text-sm font-bold text-white">
                Furniture Manufacturers and Market Shops
              </div>
              <div className="text-xs text-slate-300">
                Evaluating adjustable furniture legs and wholesale supply terms through structured quotations.
              </div>
            </div>
          </div>
        </div>

        {/* 3D Stepped Ascending 7-Stage Customer Journey */}
        <div className="flex-1 flex flex-col justify-center bg-[#0C1D33]/80 border border-white/10 px-6 py-5">
          <div className="flex items-center justify-between mb-4 text-xs font-semibold">
            <span className="text-sky-300">Stages 01 to 02: DISCOVER</span>
            <span className="text-[#F58220]">Stages 03 to 05: CONVERT</span>
            <span className="text-blue-300">Stages 06 to 07: RETAIN</span>
          </div>

          <div className="flex items-end justify-between gap-2 h-40">
            {journeySteps.map((step, idx) => (
              <React.Fragment key={step.num}>
                <motion.div
                  initial={isStatic ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: idx * 0.14 }}
                  className="flex-1 bg-gradient-to-b from-[#163357] to-[#0E223D] border border-white/20 p-3 flex flex-col justify-between shadow-[0_14px_26px_rgba(0,0,0,0.4)]"
                  style={{
                    marginBottom: `${step.elevation}px`,
                    height: '92px',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono-num text-[11px] font-bold"
                      style={{ color: step.color }}
                    >
                      {step.num}
                    </span>
                    <span
                      className="text-[9px] font-bold uppercase tracking-[0.12em]"
                      style={{ color: step.color }}
                    >
                      {step.pillar}
                    </span>
                  </div>
                  <div className="font-display text-[13.5px] font-bold text-white leading-tight">
                    {step.title}
                  </div>
                </motion.div>

                {idx < journeySteps.length - 1 && (
                  <ArrowRight
                    className="w-4 h-4 text-[#F58220] shrink-0 mb-10"
                    strokeWidth={2.25}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Bottom Expected Business Impact (Not Guaranteed Outcomes) */}
        <div className="bg-[#10243E] border border-white/15 px-6 py-4">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F58220]">
              Expected Business Impact
            </span>
            <span className="text-[11px] text-slate-400">
              Presented as expected strategic outcomes rather than guaranteed achievements
            </span>
          </div>

          <div className="grid grid-cols-5 gap-3">
            {expectedImpacts.map((impact) => (
              <div
                key={impact}
                className="bg-[#081322] border border-white/10 px-3.5 py-2.5 flex items-center gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-[#F58220] shrink-0" />
                <span className="text-[12px] font-medium text-slate-100 leading-tight">
                  {impact}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideShell>
  );
};
