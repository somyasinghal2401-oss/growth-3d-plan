import React from 'react';
import {
  MAGAZINE_PHOTOS,
  UPLOADED_CROPS,
  UPLOADED_PRODUCT_SHEET,
} from './magazine/MagazineChrome';

const openingProducts = [
  { label: 'Adjustable Furniture Legs', crop: UPLOADED_CROPS.legsStudio },
  { label: 'Plastic Fixing Brackets', crop: UPLOADED_CROPS.bracketsStudio },
  { label: 'Nail Cable Clips', crop: UPLOADED_CROPS.clipsStudio },
];

const targets = [
  { value: '24', label: 'Organic social media posts' },
  { value: '6', label: 'Product application videos' },
  { value: '60%', label: 'Qualified lead rate' },
  { value: '100%', label: 'Lead tracking coverage' },
  { value: '24 HOURS', label: 'Enquiry response target' },
  { value: '13', label: 'Weekly performance reviews' },
];

export const PanoramicArtwork: React.FC = () => {
  return (
    <article
      className="panoramic-canvas flex flex-col justify-between select-none"
      aria-label="Aggarwal Trading The Next 90 Days Panoramic Growth Strategy"
    >
      {/* 1. OPENING COMPOSITION HEADER (#12372A Deep Forest Green) */}
      <header className="relative z-20 h-[250px] bg-[#12372A] px-14 pt-7 pb-5 flex items-center justify-between gap-10 border-b border-[#C6A76C]/30">
        {/* Upper-Left Original Unchanged Aggarwal Trading Logo */}
        <div className="flex items-center gap-9">
          <div className="w-[152px] h-[112px] bg-[#F5F0E6] border border-[#C6A76C]/70 relative overflow-hidden shrink-0 shadow-[0_12px_28px_rgba(0,0,0,0.3)]">
            <img
              src={UPLOADED_PRODUCT_SHEET}
              alt="Aggarwal Trading Where Trust Begins Original Logo"
              className="absolute max-w-none"
              style={{
                width: '490%',
                height: '710%',
                left: '-36%',
                top: '-6%',
              }}
            />
          </div>

          {/* Large Artistic Serif 90 + Main Title */}
          <div className="flex items-center gap-7">
            <div
              className="font-editorial text-[142px] font-bold leading-[0.82] tracking-tight text-[#C6A76C] shrink-0"
              aria-hidden="true"
            >
              90
            </div>

            <div>
              <h1 className="font-editorial text-[46px] font-bold tracking-tight text-[#F5F0E6] leading-[1.02]">
                THE NEXT 90 DAYS
              </h1>
              <p className="mt-1.5 font-editorial italic text-[20px] text-[#C6A76C] leading-snug">
                A Journey from Visibility to Lasting Business Relationships
              </p>

              <div className="mt-3.5 text-[12.5px] font-body font-bold uppercase tracking-[0.22em] text-[#F5F0E6]">
                90 DAYS. THREE MOVES. ONE VISION.
              </div>
              <p className="mt-1 text-[13.5px] text-[#F5F0E6]/85 max-w-[680px] leading-snug">
                A strategic roadmap for strengthening digital visibility and generating relevant wholesale business enquiries while building lasting customer relationships.
              </p>
            </div>
          </div>
        </div>

        {/* Upper-Right Integrated Actual Plastic Hardware Products */}
        <div className="shrink-0 flex flex-col items-end">
          <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6A76C] mb-2">
            Actual Hardware Product Portfolio
          </div>
          <div className="flex items-center gap-3.5">
            {openingProducts.map((prod) => (
              <div key={prod.label} className="flex flex-col items-center w-[112px]">
                <div className="w-[112px] h-[88px] bg-[#F5F0E6] border border-[#C6A76C]/60 relative overflow-hidden shadow-md">
                  <img
                    src={UPLOADED_PRODUCT_SHEET}
                    alt={prod.label}
                    className="absolute max-w-none"
                    style={prod.crop}
                  />
                </div>
                <span className="mt-1.5 text-[10.5px] font-medium text-[#F5F0E6]/90 text-center leading-tight">
                  {prod.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* 2. CONTINUOUS BLENDED PANORAMIC PHOTOGRAPHIC CANVAS (3 Seamless Scenes) */}
      <div className="relative flex-1 min-h-0 bg-[#202420] overflow-hidden">
        {/* Three Seamless Overlapping Live-Action Indian Business Photographs */}
        {/* Scene 1: Morning Sunlight (Left 0% to 43%) */}
        <div className="absolute inset-y-0 left-0 w-[43%] feather-left overflow-hidden">
          <img
            src={MAGAZINE_PHOTOS.catalogueShoot}
            alt="Illustrative Scene One showing Indian marketing professional photographing furniture fittings with laptop customer records"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 20% 25%, rgba(255,246,224,0.22) 0%, rgba(18,55,42,0.18) 70%)',
            }}
          />
        </div>

        {/* Scene 2: Warm Afternoon Light (Center 27% to 73%) */}
        <div className="absolute inset-y-0 left-[27%] w-[46%] feather-center overflow-hidden">
          <img
            src={MAGAZINE_PHOTOS.b2bDiscussion}
            alt="Illustrative Scene Two showing Indian hardware shop owner examining furniture fitting samples with wholesale supplier"
            className="w-full h-full object-cover object-[50%_26%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 20%, rgba(255,219,165,0.2) 0%, rgba(32,36,32,0.18) 75%)',
            }}
          />
        </div>

        {/* Scene 3: Warm Golden-Hour Light (Right 57% to 100%) */}
        <div className="absolute inset-y-0 right-0 w-[43%] feather-right overflow-hidden">
          <img
            src={MAGAZINE_PHOTOS.packedInventory}
            alt="Illustrative Scene Three showing organised hardware inventory and retailer follow-up relationship"
            className="w-full h-full object-cover object-[52%_30%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 82% 24%, rgba(198,167,108,0.28) 0%, rgba(18,55,42,0.24) 75%)',
            }}
          />
        </div>

        {/* Unified Editorial Scrim (transparent over subjects, rich charcoal/forest green under bottom copy) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(18,55,42,0.58) 0%, rgba(32,36,32,0.08) 26%, rgba(32,36,32,0.18) 46%, rgba(18,55,42,0.92) 74%, rgba(20,28,24,0.97) 100%)',
          }}
        />

        {/* Top Subtle Lighting & Illustrative Context Labels */}
        <div className="relative z-10 grid grid-cols-3 px-14 pt-4 text-[10.5px] font-medium tracking-[0.16em] uppercase text-[#F5F0E6]/90">
          <div>Morning Sunlight · Illustrative Scene</div>
          <div className="text-center">Warm Afternoon Light · Illustrative Scene</div>
          <div className="text-right text-[#C6A76C]">
            Golden Hour · Illustrative Future Scenario
          </div>
        </div>

        {/* Flowing Champagne Gold Editorial Pathway (DAY 01 -> DAY 30 -> DAY 60 -> DAY 90) */}
        <div className="absolute top-[282px] inset-x-0 h-[92px] z-20 pointer-events-none">
          <svg
            viewBox="0 0 1920 92"
            className="w-full h-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Graceful Champagne Gold Curve */}
            <path
              d="M 56 46 C 280 18, 440 72, 640 46 C 860 18, 1060 72, 1280 46 C 1490 22, 1680 68, 1864 46"
              stroke="#C6A76C"
              strokeWidth="2.2"
              fill="none"
            />

            {/* Milestone Markers */}
            {[
              { x: 66, y: 46, label: 'DAY 01', sub: 'Start' },
              { x: 640, y: 46, label: 'DAY 30', sub: 'Proposed' },
              { x: 1280, y: 46, label: 'DAY 60', sub: 'Proposed' },
              { x: 1854, y: 46, label: 'DAY 90', sub: 'Proposed' },
            ].map((m) => (
              <g key={m.label} transform={`translate(${m.x}, ${m.y})`}>
                <circle r="13" fill="#12372A" stroke="#C6A76C" strokeWidth="2" />
                <circle r="4.5" fill="#F5F0E6" />
              </g>
            ))}
          </svg>

          {/* Crisp Typographic Labels Above Milestone Nodes */}
          <div className="absolute top-0 left-[42px] text-[11px] font-mono-num font-bold tracking-[0.14em] text-[#F5F0E6]">
            DAY 01
          </div>
          <div className="absolute top-0 left-[608px] text-[11px] font-mono-num font-bold tracking-[0.14em] text-[#C6A76C]">
            DAY 30
          </div>
          <div className="absolute top-0 left-[1248px] text-[11px] font-mono-num font-bold tracking-[0.14em] text-[#C6A76C]">
            DAY 60
          </div>
          <div className="absolute top-0 right-[42px] text-[11px] font-mono-num font-bold tracking-[0.14em] text-[#F5F0E6]">
            DAY 90
          </div>
        </div>

        {/* Seamless Unboxed Editorial Copy for the Three Interconnected Stages */}
        <div className="absolute bottom-5 inset-x-14 z-20 grid grid-cols-3 gap-14 items-end">
          {/* Scene One: Days 1 to 30 */}
          <div>
            <div className="text-[11px] font-mono-num font-semibold uppercase tracking-[0.16em] text-[#C6A76C]">
              Scene One · Days 1 to 30
            </div>
            <h2 className="mt-1 font-editorial text-[28px] font-bold text-[#F5F0E6] leading-tight">
              BUILD THE FOUNDATION
            </h2>
            <p className="mt-2 text-[13px] text-[#F5F0E6]/90 leading-relaxed">
              Website and SEO improvements · Digital wholesale catalogue · Product information development · Customer database setup · Lead tracking system
            </p>
            <div className="mt-3 pt-2.5 border-t border-[#C6A76C]/35 flex items-baseline justify-between gap-4 text-[12px]">
              <span className="text-[#F5F0E6]/75">
                Team: Marketing and Website Team
              </span>
              <span className="font-editorial italic text-[14px] text-[#C6A76C] font-semibold text-right">
                Proposed Day 30 Milestone: A stronger digital foundation.
              </span>
            </div>
          </div>

          {/* Scene Two: Days 31 to 60 */}
          <div>
            <div className="text-[11px] font-mono-num font-semibold uppercase tracking-[0.16em] text-[#C6A76C]">
              Scene Two · Days 31 to 60
            </div>
            <h2 className="mt-1 font-editorial text-[28px] font-bold text-[#F5F0E6] leading-tight">
              CREATE BUSINESS OPPORTUNITIES
            </h2>
            <p className="mt-2 text-[13px] text-[#F5F0E6]/90 leading-relaxed">
              Test wholesale-focused communication · Publish product application content · Qualify business enquiries · Improve quotation management · Establish structured follow-ups
            </p>
            <div className="mt-3 pt-2.5 border-t border-[#C6A76C]/35 flex items-baseline justify-between gap-4 text-[12px]">
              <span className="text-[#F5F0E6]/75">
                Team: Marketing and Sales Team
              </span>
              <span className="font-editorial italic text-[14px] text-[#C6A76C] font-semibold text-right">
                Proposed Day 60 Milestone: More relevant business opportunities.
              </span>
            </div>
          </div>

          {/* Scene Three: Days 61 to 90 */}
          <div>
            <div className="text-[11px] font-mono-num font-semibold uppercase tracking-[0.16em] text-[#C6A76C]">
              Scene Three · Days 61 to 90
            </div>
            <h2 className="mt-1 font-editorial text-[28px] font-bold text-[#F5F0E6] leading-tight">
              BUILD LASTING RELATIONSHIPS
            </h2>
            <p className="mt-2 text-[13px] text-[#F5F0E6]/90 leading-relaxed">
              Optimise successful marketing strategies · Review quotation conversion · Strengthen customer communication · Develop repeat-order opportunities · Evaluate overall growth performance
            </p>
            <div className="mt-3 pt-2.5 border-t border-[#C6A76C]/35 flex items-baseline justify-between gap-4 text-[12px]">
              <span className="text-[#F5F0E6]/75">
                Team: Sales and Customer Relationship Team
              </span>
              <span className="font-editorial italic text-[14px] text-[#C6A76C] font-semibold text-right">
                Proposed Day 90 Milestone: A measurable and sustainable growth process.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. SOPHISTICATED WARM IVORY TARGETS STRIP (#F5F0E6) + FINAL STATEMENT */}
      <footer className="relative z-20 h-[186px] bg-[#F5F0E6] text-[#202420] flex items-stretch border-t-2 border-[#C6A76C]">
        {/* Left & Center: Proposed 90-Day Targets */}
        <div className="flex-1 px-14 py-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-4">
              <h3 className="font-editorial text-[19px] font-bold tracking-wide text-[#12372A]">
                PROPOSED 90-DAY TARGETS
              </h3>
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#202420]/70">
                Proposed Future KPI Objectives · Not Achieved Performance
              </span>
            </div>
          </div>

          <div className="grid grid-cols-6 divide-x divide-[#C6A76C]/55">
            {targets.map((item) => (
              <div key={item.label} className="px-5 first:pl-0 last:pr-0">
                <div className="font-editorial text-[36px] font-bold text-[#12372A] leading-none tracking-tight">
                  {item.value}
                </div>
                <div className="mt-1.5 text-[12px] font-medium text-[#202420] leading-snug">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Anchor: Final Visual Statement */}
        <div className="w-[430px] bg-[#12372A] text-[#F5F0E6] px-10 py-5 flex flex-col justify-center border-l border-[#C6A76C]">
          <div className="font-editorial text-[26px] font-bold tracking-[0.04em] text-[#C6A76C] leading-tight">
            DISCOVER. CONVERT. RETAIN.
          </div>
          <div className="mt-3 pt-3 border-t border-[#C6A76C]/35 flex items-baseline justify-between">
            <span className="font-editorial text-[17px] font-semibold text-[#F5F0E6]">
              Aggarwal Trading
            </span>
            <span className="font-editorial italic text-[14px] text-[#F5F0E6]/85">
              Where Trust Begins.
            </span>
          </div>
        </div>
      </footer>
    </article>
  );
};
