import React from 'react';
import { BrandMark } from '../BrandMark';

const UPLOADED_PRODUCT_SHEET =
  '/assets/aistudio/a_clean_modern_promotional_infographic_for_hardwa_613a8f04.png';

export const Page1Cover: React.FC = () => {
  return (
    <section className="a4-landscape-sheet bg-white grid grid-cols-12 relative">
      {/* Left Deep Navy Column (5 cols) */}
      <div className="col-span-5 bg-[#10243E] text-white flex flex-col justify-between px-10 py-9 relative overflow-hidden">
        {/* Subtle geometric architectural motif inspired by the upward arrow logo */}
        <svg
          className="absolute -right-10 -bottom-10 w-80 h-80 opacity-[0.07] pointer-events-none"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
        >
          <path d="M40 165L95 35H118L165 165" stroke="#FFFFFF" strokeWidth="10" />
          <path
            d="M25 165C70 148 118 110 156 54L142 44L185 26L176 72L164 62C125 120 75 158 25 165Z"
            fill="#F58220"
          />
        </svg>

        {/* Top Authentic Brand Logo Lockup */}
        <div className="relative z-10 flex items-start justify-between">
          <div className="bg-white/5 border border-white/10 px-5 py-3.5">
            <BrandMark variant="dark" size="lg" showTagline={true} />
          </div>
          <div className="text-right text-[10px] font-mono-num uppercase tracking-[0.18em] text-slate-300 pt-1">
            <div>Edition 2026</div>
            <div className="text-[#F58220] font-semibold mt-0.5">01 / 08</div>
          </div>
        </div>

        {/* Center Main Editorial Cover Typography */}
        <div className="relative z-10 my-auto py-3">
          <div className="flex items-center gap-2.5 mb-3.5">
            <span className="h-[2px] w-7 bg-[#F58220]" />
            <p className="font-body text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#F58220]">
              PGDM Growth Marketing Team Project
            </p>
          </div>

          <h1 className="font-display font-extrabold tracking-tight text-white leading-[1.03]">
            <span className="block text-[22px] font-semibold tracking-[0.08em] text-slate-200 mb-1.5">
              AGGARWAL TRADING
            </span>
            <span className="block text-[42px]">
              90-DAY GROWTH BLUEPRINT
            </span>
          </h1>

          <div className="mt-5 pt-4 border-t border-white/15">
            <p className="font-display text-[18.5px] font-medium leading-[1.3] text-white max-w-sm">
              From Digital Visibility to Sustainable Business Growth
            </p>

            <p className="mt-3 font-body text-[13px] leading-relaxed text-slate-300 max-w-sm">
              A practical growth strategy for strengthening B2B market presence and customer relationships.
            </p>
          </div>
        </div>

        {/* Bottom Portfolio Summary Footer */}
        <div className="relative z-10 pt-4 border-t border-white/15 flex items-center justify-between text-[11px] text-slate-300">
          <span>Plastic Hardware and Furniture Fittings</span>
          <span className="font-mono-num text-[#F58220] font-semibold">
            B2B Wholesale Strategy
          </span>
        </div>
      </div>

      {/* Right Visual Stage Featuring Actual Uploaded Product Showcase (7 cols) */}
      <div className="col-span-7 bg-[#F4F6F9] flex flex-col justify-between p-8 relative">
        {/* Top subtle editorial index */}
        <div className="flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-slate-500">
          <span className="font-semibold text-[#10243E]">
            Core Product Portfolio and Applications
          </span>
          <span>Manufacturing and Wholesale Supply</span>
        </div>

        {/* Framed Showcase of the Actual Uploaded Product Infographic (cropped cleanly to the 3 product rows) */}
        <div className="my-4 flex-1 min-h-0 bg-white border border-[#D4DCE7] p-3 shadow-[0_8px_24px_rgba(16,36,62,0.06)] flex flex-col justify-between">
          <div className="relative flex-1 min-h-0 overflow-hidden bg-white">
            <img
              src={UPLOADED_PRODUCT_SHEET}
              alt="Aggarwal Trading plastic hardware solutions including Adjustable Furniture Leg Plastic Furniture Fixing Bracket and Nail Cable Clip"
              className="absolute max-w-none"
              style={{
                width: '103%',
                height: '136%',
                left: '-1.5%',
                top: '-22%',
              }}
            />
          </div>

          {/* Clean Product Portfolio Strip below photo */}
          <div className="mt-2.5 pt-2.5 border-t border-[#E5EAF1] flex items-center justify-between text-[10.5px] font-medium text-slate-600">
            <span>Adjustable Furniture Legs</span>
            <span className="text-[#F58220]" aria-hidden="true">·</span>
            <span>Plastic Fixing Brackets</span>
            <span className="text-[#F58220]" aria-hidden="true">·</span>
            <span>Nail Cable Clips</span>
            <span className="text-[#F58220]" aria-hidden="true">·</span>
            <span>Cable Grommets</span>
            <span className="text-[#F58220]" aria-hidden="true">·</span>
            <span>Wall Plugs</span>
          </div>
        </div>

        {/* Three Large Strategic Keywords Connected Band */}
        <div className="bg-[#10243E] text-white px-7 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-mono-num text-xs font-bold text-[#F58220]">01</span>
            <span className="font-display text-[23px] font-extrabold tracking-[0.07em] text-white">
              DISCOVER
            </span>
          </div>

          <svg width="36" height="12" viewBox="0 0 36 12" fill="none" aria-hidden="true">
            <path d="M0 6H33M33 6L28 1M33 6L28 11" stroke="#F58220" strokeWidth="2" />
          </svg>

          <div className="flex items-center gap-3">
            <span className="font-mono-num text-xs font-bold text-[#F58220]">02</span>
            <span className="font-display text-[23px] font-extrabold tracking-[0.07em] text-white">
              CONVERT
            </span>
          </div>

          <svg width="36" height="12" viewBox="0 0 36 12" fill="none" aria-hidden="true">
            <path d="M0 6H33M33 6L28 1M33 6L28 11" stroke="#F58220" strokeWidth="2" />
          </svg>

          <div className="flex items-center gap-3">
            <span className="font-mono-num text-xs font-bold text-[#F58220]">03</span>
            <span className="font-display text-[23px] font-extrabold tracking-[0.07em] text-white">
              RETAIN
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
