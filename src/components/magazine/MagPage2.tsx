import React from 'react';
import {
  MAGAZINE_PHOTOS,
  MagazineFooter,
  MagazineHeader,
  UPLOADED_CROPS,
  UPLOADED_PRODUCT_SHEET,
} from './MagazineChrome';

const weeks = [
  {
    week: 'Week 1',
    text: 'Website review and baseline measurement.',
  },
  {
    week: 'Week 2',
    text: 'SEO and product information improvements.',
  },
  {
    week: 'Week 3',
    text: 'Digital wholesale catalogue development.',
  },
  {
    week: 'Week 4',
    text: 'Customer database and lead tracking setup.',
  },
];

const closeups = [
  { label: 'Adjustable Furniture Legs', crop: UPLOADED_CROPS.legsStudio },
  { label: 'Plastic Brackets', crop: UPLOADED_CROPS.bracketsStudio },
  { label: 'Cable Clips', crop: UPLOADED_CROPS.clipsStudio },
];

export const MagPage2: React.FC = () => {
  return (
    <section className="a4-landscape-sheet bg-white grid grid-cols-12">
      {/* Left Full-Bleed Photographic Story (6 cols) */}
      <div className="col-span-6 relative overflow-hidden bg-[#10243E]">
        <img
          src={MAGAZINE_PHOTOS.catalogueShoot}
          alt="Marketing team photographing hardware products for digital catalogue while colleague organises customer records on laptop"
          className="w-full h-full object-cover object-center"
        />

        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/92 via-transparent to-[#0B192C]/35"
          aria-hidden="true"
        />

        {/* Top Photo Essay Label */}
        <div className="absolute top-6 left-7 bg-[#10243E]/90 text-white px-4 py-2 text-[10.5px] font-mono-num font-semibold uppercase tracking-[0.16em]">
          Catalogue Photography &amp; Data Preparation
        </div>

        {/* Bottom Inset Close-Up Shots of Uploaded Hardware Products */}
        <div className="absolute bottom-6 inset-x-7 bg-white/95 p-3 shadow-[0_14px_32px_rgba(0,0,0,0.35)]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#10243E]">
              Close-Up Studio Product Shots
            </span>
            <span className="text-[10px] font-mono-num text-[#F58220] font-semibold">
              Catalogue Assets
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {closeups.map((item) => (
              <div key={item.label} className="flex flex-col">
                <div className="w-full h-24 relative overflow-hidden bg-white border border-[#E2E8F0]">
                  <img
                    src={UPLOADED_PRODUCT_SHEET}
                    alt={item.label}
                    className="absolute max-w-none"
                    style={item.crop}
                  />
                </div>
                <span className="mt-1.5 text-[10.5px] font-semibold text-[#10243E] text-center leading-tight">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Editorial Strategy Spread (6 cols) */}
      <div className="col-span-6 px-10 pt-7 pb-6 flex flex-col justify-between bg-white">
        <MagazineHeader
          kicker="Phase 01 · Days 1 to 30"
          title="Build the Foundation"
          variant="light"
        />

        {/* Staggered Weekly Action Plan */}
        <div className="my-auto py-3 space-y-3.5">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-slate-500 font-semibold">
            <span>Weekly Action Plan</span>
            <span className="text-[#10243E]">
              Responsible Teams: Marketing and Website and Sales
            </span>
          </div>

          <div className="divide-y divide-[#E5EAF1] border-y border-[#E5EAF1]">
            {weeks.map((item, idx) => (
              <div
                key={item.week}
                className="py-3.5 flex items-baseline gap-5"
              >
                <div className="w-20 shrink-0">
                  <span className="font-mono-num text-xs font-bold uppercase tracking-wider text-[#F58220]">
                    {item.week}
                  </span>
                </div>
                <div className="font-display text-[17px] font-semibold text-[#10243E] leading-snug">
                  {item.text}
                </div>
                <div className="ml-auto font-mono-num text-xs text-slate-300 font-bold">
                  0{idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Day 30 Milestone Callout */}
        <div className="space-y-4">
          <div className="bg-[#10243E] text-white px-6 py-4">
            <div className="text-[10px] font-mono-num font-bold uppercase tracking-[0.18em] text-[#F58220]">
              Day 30 Milestone
            </div>
            <p className="mt-1 font-display text-[17px] font-semibold text-white leading-snug">
              A stronger digital foundation with an organised product catalogue and measurable enquiry process.
            </p>
          </div>

          <MagazineFooter
            pageNumber="02"
            sectionTitle="Days 1 to 30 : Build the Foundation"
            variant="light"
          />
        </div>
      </div>
    </section>
  );
};
