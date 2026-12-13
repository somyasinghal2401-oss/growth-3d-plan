import React from 'react';
import { BrandMark } from '../BrandMark';
import {
  MAGAZINE_PHOTOS,
  UPLOADED_CROPS,
  UPLOADED_PRODUCT_SHEET,
} from './MagazineChrome';

const priorities = [
  {
    code: '01',
    name: 'DISCOVER',
    detail: 'Digital Visibility',
  },
  {
    code: '02',
    name: 'CONVERT',
    detail: 'Business Enquiries',
  },
  {
    code: '03',
    name: 'RETAIN',
    detail: 'Customer Relationships',
  },
];

const foregroundProducts = [
  { label: 'Adjustable Furniture Legs', crop: UPLOADED_CROPS.legsStudio },
  { label: 'Plastic Fixing Brackets', crop: UPLOADED_CROPS.bracketsStudio },
  { label: 'Nail Cable Clips', crop: UPLOADED_CROPS.clipsStudio },
];

export const MagPage1: React.FC = () => {
  return (
    <section className="a4-landscape-sheet bg-white grid grid-cols-12 relative">
      {/* Left Edge-to-Edge Full-Bleed Authentic Indian Wholesale Photo (7 cols) */}
      <div className="col-span-7 relative overflow-hidden bg-[#10243E]">
        <img
          src={MAGAZINE_PHOTOS.wholesaleMarket}
          alt="Authentic Indian hardware wholesale shop showing furniture legs plastic brackets and cable clips in foreground"
          className="w-full h-full object-cover object-center"
        />

        {/* Editorial Scrims for Legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0A182B]/92 via-transparent to-[#0A182B]/65"
          aria-hidden="true"
        />

        {/* Top-Left Original Brand Logo Masthead */}
        <div className="absolute top-7 left-8 bg-white/95 px-5 py-3 shadow-[0_12px_30px_rgba(0,0,0,0.3)] border border-[#10243E]/15">
          <BrandMark variant="light" size="md" showTagline={true} />
        </div>

        {/* Top-Right Issue Tag */}
        <div className="absolute top-8 right-7 text-right text-[10.5px] font-mono-num uppercase tracking-[0.16em] text-white/90">
          <div className="text-[#F58220] font-bold">Strategy Magazine</div>
          <div className="mt-0.5">01 / 06</div>
        </div>

        {/* Bottom Foreground Actual Product Showcase Strip */}
        <div className="absolute bottom-7 inset-x-8">
          <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F58220] mb-2">
            Core Plastic Hardware &amp; Furniture Fittings
          </div>
          <div className="grid grid-cols-3 gap-3 bg-[#10243E]/90 backdrop-blur-sm border border-white/20 p-2.5">
            {foregroundProducts.map((prod) => (
              <div key={prod.label} className="flex items-center gap-2.5">
                <div className="w-14 h-12 relative overflow-hidden bg-white shrink-0">
                  <img
                    src={UPLOADED_PRODUCT_SHEET}
                    alt={prod.label}
                    className="absolute max-w-none"
                    style={prod.crop}
                  />
                </div>
                <span className="text-[11px] font-semibold text-white leading-tight">
                  {prod.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Asymmetrical Editorial Column (5 cols) */}
      <div className="col-span-5 bg-white flex flex-col justify-between px-9 py-8 border-l border-[#E2E8F0]">
        {/* Top Masthead Title */}
        <div>
          <div className="text-[10.5px] font-mono-num font-bold uppercase tracking-[0.18em] text-[#F58220]">
            Page 01 · The Beginning of Growth
          </div>
          <h1 className="mt-2 font-display text-[33px] font-extrabold tracking-tight text-[#10243E] leading-[1.03]">
            90 DAYS TO THE NEXT LEVEL
          </h1>
          <p className="mt-1.5 font-display text-[15px] font-semibold text-slate-600">
            A Growth Journey by Aggarwal Trading
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#F58220]">
            Where Trust Begins.
          </p>
        </div>

        {/* Bold Editorial Statement */}
        <div className="my-4 py-4 border-y border-[#E2E8F0]">
          <div className="font-display text-[25px] font-extrabold tracking-tight text-[#10243E] leading-[1.12]">
            <div>90 DAYS</div>
            <div className="text-[#F58220]">3 PRIORITIES</div>
            <div>ONE GROWTH JOURNEY</div>
          </div>
          <p className="mt-3 text-[12.5px] text-slate-600 leading-relaxed">
            Reaching hardware shop owners and furniture market shop owners to generate relevant wholesale business enquiries.
          </p>
        </div>

        {/* Three Strategic Priorities */}
        <div className="space-y-2.5">
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
            Three Strategic Priorities
          </div>
          {priorities.map((p) => (
            <div
              key={p.code}
              className="flex items-baseline justify-between border-b border-[#EEF2F6] pb-2"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono-num text-xs font-bold text-[#F58220]">
                  {p.code}
                </span>
                <span className="font-display text-[16px] font-extrabold tracking-wide text-[#10243E]">
                  {p.name}
                </span>
              </div>
              <span className="text-xs font-medium text-slate-600">
                {p.detail}
              </span>
            </div>
          ))}
        </div>

        {/* Small Historical Campaign Snapshot */}
        <div className="mt-4 bg-[#10243E] text-white px-4 py-3.5">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#F58220] font-semibold mb-2">
            <span>Historical Campaign Snapshot</span>
            <span className="font-mono-num text-slate-300">Baseline Only</span>
          </div>
          <div className="grid grid-cols-3 divide-x divide-white/15">
            <div className="pr-3">
              <div className="font-mono-num text-[17px] font-bold">₹423.72</div>
              <div className="text-[10px] text-slate-300 mt-0.5">Actual Spent</div>
            </div>
            <div className="px-3">
              <div className="font-mono-num text-[17px] font-bold">4</div>
              <div className="text-[10px] text-slate-300 mt-0.5">Leads Generated</div>
            </div>
            <div className="pl-3">
              <div className="font-mono-num text-[17px] font-bold">₹105.93</div>
              <div className="text-[10px] text-slate-300 mt-0.5">Per Lead</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
