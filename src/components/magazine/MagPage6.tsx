import React from 'react';
import { BrandMark } from '../BrandMark';
import {
  MAGAZINE_PHOTOS,
  MagazineFooter,
  MagazineHeader,
  UPLOADED_CROPS,
  UPLOADED_PRODUCT_SHEET,
} from './MagazineChrome';

const proposedTargets = [
  { num: '100%', label: 'Product catalogue coverage' },
  { num: '24', label: 'Organic social media posts' },
  { num: '6', label: 'Product application videos' },
  { num: '60%', label: 'Qualified lead rate' },
  { num: '100%', label: 'Lead tracking coverage' },
  { num: '24 Hours', label: 'Maximum business enquiry response target' },
  { num: '100%', label: 'Quotation tracking coverage' },
  { num: '100%', label: 'Repeat-order tracking coverage' },
  { num: '13', label: 'Weekly performance reviews' },
];

const timelineRows = [
  { task: 'Website review & SEO', owner: 'Website Team', start: 1, end: 2, color: '#10243E' },
  { task: 'Catalogue & Product info', owner: 'Marketing Team', start: 2, end: 3, color: '#10243E' },
  { task: 'Customer database & Lead setup', owner: 'Sales Team', start: 3, end: 4, color: '#2B5B84' },
  { task: 'Content & Messaging tests', owner: 'Marketing Team', start: 5, end: 8, color: '#F58220' },
  { task: 'Enquiry & Quotation tracking', owner: 'Sales Team', start: 7, end: 10, color: '#F58220' },
  { task: 'Follow-ups & Repeat orders', owner: 'Sales & Marketing', start: 8, end: 12, color: '#2B5B84' },
  { task: 'Final growth review', owner: 'Business Owner', start: 13, end: 13, color: '#10243E' },
];

const weeks = Array.from({ length: 13 }, (_, i) => i + 1);

export const MagPage6: React.FC = () => {
  return (
    <section className="a4-landscape-sheet bg-white px-10 pt-6 pb-5 flex flex-col justify-between">
      <MagazineHeader
        kicker="Page 06 · Proposed 90-Day Outcomes"
        title="What Success Will Look Like"
        variant="light"
      />

      {/* Main Three-Zone Magazine Finale */}
      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0 my-3">
        {/* Left Photographic Portrait + Uploaded Product Strip (4 cols) */}
        <div className="col-span-4 flex flex-col gap-3 min-h-0">
          <div className="relative flex-1 min-h-0 overflow-hidden bg-[#10243E] border border-[#D8E0EA]">
            <img
              src={MAGAZINE_PHOTOS.ownerLaptop}
              alt="Business owner reviewing 90-day performance targets on laptop"
              className="w-full h-full object-cover object-left-bottom"
              style={{ transform: 'scale(1.16)', transformOrigin: 'bottom left' }}
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0A182B]/85 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-3.5 left-4 right-4 text-white">
              <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#F58220]">
                Weekly Owner Review
              </div>
              <div className="text-xs text-slate-100 mt-0.5 leading-snug">
                Monitoring digital catalogue progress and B2B enquiry quality.
              </div>
            </div>
          </div>

          {/* Product Strip */}
          <div className="grid grid-cols-3 gap-2 shrink-0 bg-[#F4F6F9] border border-[#D8E0EA] p-2">
            {[
              { label: 'Furniture Legs', crop: UPLOADED_CROPS.legsStudio },
              { label: 'Fixing Brackets', crop: UPLOADED_CROPS.bracketsStudio },
              { label: 'Cable Clips', crop: UPLOADED_CROPS.clipsStudio },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center">
                <div className="w-full h-12 relative overflow-hidden bg-white border border-[#E2E8F0]">
                  <img
                    src={UPLOADED_PRODUCT_SHEET}
                    alt={item.label}
                    className="absolute max-w-none"
                    style={item.crop}
                  />
                </div>
                <span className="mt-1 text-[9px] font-semibold text-[#10243E] text-center">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Targets Typography + Compact 13-Week Timeline (8 cols) */}
        <div className="col-span-8 flex flex-col justify-between gap-3 min-h-0">
          {/* Proposed Targets Typographic Grid */}
          <div className="bg-[#F5F7FA] border border-[#D8E0EA] px-5 py-3.5">
            <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-[#D8E0EA]">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F58220]">
                Proposed Targets (90-Day Plan)
              </span>
              <span className="text-[10.5px] font-medium text-slate-500">
                Labelled as proposed targets and not achieved performance
              </span>
            </div>

            <div className="grid grid-cols-3 gap-x-6 gap-y-2.5">
              {proposedTargets.map((item) => (
                <div key={item.label} className="border-b border-[#E2E8F0] pb-1.5">
                  <div className="font-mono-num text-[21px] font-extrabold text-[#10243E] leading-none">
                    {item.num}
                  </div>
                  <div className="mt-1 text-[11px] font-medium text-slate-600 leading-tight">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Compact 13-Week Execution Timeline with Owners */}
          <div className="border border-[#D8E0EA] bg-white flex-1 flex flex-col justify-between overflow-hidden">
            <div className="grid grid-cols-[175px_115px_repeat(13,1fr)] bg-[#10243E] text-white text-[9.5px] font-mono-num font-bold">
              <div className="px-3 py-1.5 border-r border-white/15 font-body uppercase tracking-wider">
                13-Week Execution Plan
              </div>
              <div className="px-2.5 py-1.5 border-r border-white/15 font-body uppercase tracking-wider">
                Owner
              </div>
              {weeks.map((w) => (
                <div
                  key={w}
                  className="py-1.5 text-center border-r last:border-r-0 border-white/10"
                >
                  W{w}
                </div>
              ))}
            </div>

            <div className="flex-1 flex flex-col divide-y divide-[#EEF2F6]">
              {timelineRows.map((row) => (
                <div
                  key={row.task}
                  className="grid grid-cols-[175px_115px_repeat(13,1fr)] items-center flex-1 text-[10.5px]"
                >
                  <div className="px-3 py-0.5 font-semibold text-[#10243E] border-r border-[#EEF2F6] truncate">
                    {row.task}
                  </div>
                  <div className="px-2.5 py-0.5 text-slate-600 border-r border-[#EEF2F6] truncate">
                    {row.owner}
                  </div>
                  <div className="col-span-13 grid grid-cols-13 h-full relative items-center">
                    {weeks.map((w) => (
                      <div
                        key={w}
                        className="h-full border-r last:border-r-0 border-[#EEF2F6]"
                      />
                    ))}
                    <div
                      className="absolute h-[58%]"
                      style={{
                        left: `calc(${((row.start - 1) / 13) * 100}% + 2px)`,
                        width: `calc(${((row.end - row.start + 1) / 13) * 100}% - 4px)`,
                        backgroundColor: row.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Closing Statement Band */}
          <div className="bg-[#10243E] text-white px-6 py-3 flex items-center justify-between shrink-0">
            <div>
              <div className="font-display text-[17px] font-extrabold tracking-[0.04em] text-white leading-tight">
                FROM PRODUCT VISIBILITY TO LASTING BUSINESS RELATIONSHIPS
              </div>
              <div className="mt-0.5 text-[11px] font-semibold text-[#F58220]">
                Aggarwal Trading : Where Trust Begins.
              </div>
            </div>
            <div className="shrink-0 pl-4 border-l border-white/20">
              <BrandMark variant="dark" size="sm" showTagline={false} />
            </div>
          </div>
        </div>
      </div>

      <MagazineFooter
        pageNumber="06"
        sectionTitle="What Success Will Look Like"
        variant="light"
      />
    </section>
  );
};
