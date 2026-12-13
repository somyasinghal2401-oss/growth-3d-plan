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
    week: 'Week 5',
    text: 'Publish product application content.',
  },
  {
    week: 'Week 6',
    text: 'Test product benefits against wholesale value messaging.',
  },
  {
    week: 'Week 7',
    text: 'Evaluate business enquiry quality.',
  },
  {
    week: 'Week 8',
    text: 'Improve quotation response and customer follow-ups.',
  },
];

export const MagPage3: React.FC = () => {
  return (
    <section className="a4-landscape-sheet bg-[#F5F7FA] flex flex-col justify-between">
      {/* Top Panoramic Edge-to-Edge Photographic Story (52% height) */}
      <div className="h-[410px] relative overflow-hidden bg-[#10243E] shrink-0">
        <img
          src={MAGAZINE_PHOTOS.b2bDiscussion}
          alt="Wholesale representative demonstrating hardware samples to hardware shop owner and furniture manufacturer"
          className="w-full h-full object-cover object-[50%_30%]"
        />

        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0A182B]/85 via-[#0A182B]/25 to-[#0A182B]/80"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0A182B]/75 via-transparent to-[#0A182B]/55"
          aria-hidden="true"
        />

        {/* Overlaid Top Magazine Header */}
        <div className="absolute top-6 inset-x-10">
          <MagazineHeader
            kicker="Phase 02 · Days 31 to 60"
            title="Turn Visibility into Opportunities"
            variant="dark"
          />
        </div>

        {/* Bottom-Left Photo Narrative Caption */}
        <div className="absolute bottom-5 left-10 max-w-md text-white">
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#F58220]">
            In-Shop Product Demonstration &amp; Quotation
          </div>
          <p className="mt-1 text-xs text-slate-200 leading-snug">
            Hardware shop owners and furniture manufacturers evaluating product samples and wholesale quotation terms.
          </p>
        </div>

        {/* Bottom-Right Installed Application Inset from Uploaded Asset */}
        <div className="absolute bottom-5 right-10 bg-white p-2 shadow-lg flex items-center gap-2.5">
          <div className="w-24 h-16 relative overflow-hidden bg-white">
            <img
              src={UPLOADED_PRODUCT_SHEET}
              alt="Adjustable leg installed under kitchen cabinet"
              className="absolute max-w-none"
              style={UPLOADED_CROPS.legsInstalled}
            />
          </div>
          <div className="w-24 h-16 relative overflow-hidden bg-white">
            <img
              src={UPLOADED_PRODUCT_SHEET}
              alt="Plastic fixing bracket installed in wooden cabinet"
              className="absolute max-w-none"
              style={UPLOADED_CROPS.bracketsInstalled}
            />
          </div>
          <div className="pr-2 text-[10.5px] font-semibold text-[#10243E] leading-tight w-24">
            Real Furniture Applications
          </div>
        </div>
      </div>

      {/* Bottom Asymmetrical Editorial Columns (48% height) */}
      <div className="flex-1 px-10 pt-5 pb-5 flex flex-col justify-between bg-[#F5F7FA]">
        <div className="grid grid-cols-12 gap-8 flex-1 items-center">
          {/* Action Plan 2x2 Editorial Grid (8 cols) */}
          <div className="col-span-8">
            <div className="flex items-center justify-between mb-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              <span>Weeks 5 to 8 Action Plan</span>
              <span className="text-[#10243E]">
                Responsible Teams: Marketing and Sales
              </span>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-3 bg-white border border-[#D8E0EA] px-6 py-4">
              {weeks.map((item) => (
                <div key={item.week} className="border-b border-[#EEF2F6] pb-2.5">
                  <div className="font-mono-num text-[11px] font-bold uppercase tracking-wider text-[#F58220]">
                    {item.week}
                  </div>
                  <div className="mt-1 font-display text-[14.5px] font-semibold text-[#10243E] leading-snug">
                    {item.text}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Day 60 Milestone Column (4 cols) */}
          <div className="col-span-4 bg-[#10243E] text-white p-5 h-full flex flex-col justify-between">
            <div>
              <div className="text-[10.5px] font-mono-num font-bold uppercase tracking-[0.18em] text-[#F58220]">
                Day 60 Milestone
              </div>
              <h3 className="mt-2 font-display text-[19px] font-bold text-white leading-snug">
                Better understanding of relevant B2B customers and effective marketing communication.
              </h3>
            </div>
            <div className="pt-3 border-t border-white/15 text-[11px] text-slate-300">
              Connecting live product demonstrations with verified wholesale enquiries.
            </div>
          </div>
        </div>

        <MagazineFooter
          pageNumber="03"
          sectionTitle="Days 31 to 60 : Turn Visibility into Opportunities"
          variant="light"
        />
      </div>
    </section>
  );
};
