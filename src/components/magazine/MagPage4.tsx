import React from 'react';
import {
  MAGAZINE_PHOTOS,
  MagazineFooter,
  MagazineHeader,
} from './MagazineChrome';

const weeks = [
  {
    week: 'Week 9',
    text: 'Improve successful content strategies.',
  },
  {
    week: 'Week 10',
    text: 'Review enquiries and quotation conversion.',
  },
  {
    week: 'Week 11',
    text: 'Develop repeat-order communication.',
  },
  {
    week: 'Week 12',
    text: 'Evaluate customer retention.',
  },
  {
    week: 'Week 13',
    text: 'Complete the growth review and next-quarter strategy.',
  },
];

export const MagPage4: React.FC = () => {
  return (
    <section className="a4-landscape-sheet bg-white grid grid-cols-12">
      {/* Left Editorial Strategy Spread (6 cols) */}
      <div className="col-span-6 px-10 pt-7 pb-6 flex flex-col justify-between bg-white">
        <MagazineHeader
          kicker="Phase 03 · Days 61 to 90"
          title="Build Sustainable Growth"
          variant="light"
        />

        {/* Weeks 9 to 13 Action Plan */}
        <div className="my-auto py-2 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-slate-500 font-semibold">
            <span>Weekly Action Plan</span>
            <span className="text-[#10243E]">
              Teams: Sales and Marketing and Business Owner
            </span>
          </div>

          <div className="divide-y divide-[#E5EAF1] border-y border-[#E5EAF1]">
            {weeks.map((item, idx) => (
              <div key={item.week} className="py-2.5 flex items-baseline gap-4">
                <div className="w-20 shrink-0">
                  <span className="font-mono-num text-xs font-bold uppercase tracking-wider text-[#F58220]">
                    {item.week}
                  </span>
                </div>
                <div className="font-display text-[15.5px] font-semibold text-[#10243E] leading-snug">
                  {item.text}
                </div>
                <div className="ml-auto font-mono-num text-xs text-slate-300 font-bold">
                  0{idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Day 90 Milestone */}
        <div className="space-y-3.5">
          <div className="bg-[#10243E] text-white px-6 py-4">
            <div className="text-[10px] font-mono-num font-bold uppercase tracking-[0.18em] text-[#F58220]">
              Day 90 Milestone
            </div>
            <p className="mt-1 font-display text-[17px] font-semibold text-white leading-snug">
              A structured customer acquisition and retention process.
            </p>
          </div>

          <MagazineFooter
            pageNumber="04"
            sectionTitle="Days 61 to 90 : Build Sustainable Growth"
            variant="light"
          />
        </div>
      </div>

      {/* Right Full-Bleed Future-Scenario Photographic Diptych (6 cols) */}
      <div className="col-span-6 flex flex-col bg-[#10243E] relative overflow-hidden">
        {/* Top Photo: Organised Hardware Inventory & Follow-Up (65%) */}
        <div className="relative flex-[1.7] overflow-hidden">
          <img
            src={MAGAZINE_PHOTOS.packedInventory}
            alt="Organised hardware wholesale inventory and sales representative maintaining retailer follow-ups"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0A182B]/80 via-transparent to-[#0A182B]/45"
            aria-hidden="true"
          />

          {/* Explicit Future Scenario Identification Banner */}
          <div className="absolute top-6 right-7 left-7 bg-[#10243E]/92 border border-[#F58220] px-4 py-2.5 flex items-center justify-between text-white">
            <span className="text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#F58220]">
              Illustrative Future Scenario
            </span>
            <span className="text-[11px] text-slate-200">
              Not actual achieved business results
            </span>
          </div>

          <div className="absolute bottom-4 left-7 right-7 text-xs text-slate-100 font-medium">
            Organised wholesale packaging and structured retailer follow-up calls
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="h-[3px] bg-[#F58220] shrink-0" />

        {/* Bottom Photo: Professional Dealer Relationship Handshake (35%) */}
        <div className="relative flex-1 overflow-hidden">
          <img
            src={MAGAZINE_PHOTOS.closingHandshake}
            alt="Professional dealer interaction and long-term wholesale customer relationship"
            className="w-full h-full object-cover object-bottom"
            style={{ transform: 'scale(1.18)', transformOrigin: 'bottom center' }}
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0A182B]/85 via-transparent to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-4 left-7 right-7 flex items-center justify-between text-xs text-white">
            <span className="font-semibold">
              Long-Term Hardware Retailer Partnerships (Proposed Scenario)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
