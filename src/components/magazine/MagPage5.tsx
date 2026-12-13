import React from 'react';
import {
  MAGAZINE_PHOTOS,
  MagazineFooter,
  MagazineHeader,
  UPLOADED_CROPS,
  UPLOADED_PRODUCT_SHEET,
} from './MagazineChrome';

const experiments = [
  {
    num: '01',
    frameA: '01A · Benefit Messaging',
    frameB: '01B · Wholesale Value',
    labelA: 'Product benefit messaging',
    labelB: 'Wholesale value messaging',
    measure: 'Qualified enquiry rate',
    timeline: 'Days 31 to 45',
    team: 'Marketing Team',
    photoA: { type: 'crop' as const, crop: UPLOADED_CROPS.legsStudio },
    photoB: { type: 'photo' as const, src: MAGAZINE_PHOTOS.b2bDiscussion, obj: 'object-[20%_40%]' },
  },
  {
    num: '02',
    frameA: '02A · Studio Still',
    frameB: '02B · Application View',
    labelA: 'Static product photography',
    labelB: 'Product application videos',
    measure: 'Engagement and relevant enquiries',
    timeline: 'Days 31 to 60',
    team: 'Marketing Team',
    photoA: { type: 'crop' as const, crop: UPLOADED_CROPS.bracketsStudio },
    photoB: { type: 'crop' as const, crop: UPLOADED_CROPS.bracketsInstalled },
  },
  {
    num: '03',
    frameA: '03A · Standard Form',
    frameB: '03B · B2B Qualification',
    labelA: 'Standard enquiry form',
    labelB: 'Business qualification form',
    measure: 'Qualified lead rate and form completion rate',
    timeline: 'Days 31 to 60',
    team: 'Website and Sales Team',
    photoA: { type: 'photo' as const, src: MAGAZINE_PHOTOS.catalogueShoot, obj: 'object-[85%_60%]' },
    photoB: { type: 'photo' as const, src: MAGAZINE_PHOTOS.b2bDiscussion, obj: 'object-[60%_50%]' },
  },
  {
    num: '04',
    frameA: '04A · Existing Follow-Up',
    frameB: '04B · Structured Follow-Up',
    labelA: 'Existing customer follow-up',
    labelB: 'Structured follow-up',
    measure: 'Customer response and quotation conversion',
    timeline: 'Days 61 to 90',
    team: 'Customer Relationship Team',
    photoA: { type: 'photo' as const, src: MAGAZINE_PHOTOS.wholesaleMarket, obj: 'object-center' },
    photoB: { type: 'photo' as const, src: MAGAZINE_PHOTOS.packedInventory, obj: 'object-[55%_28%]' },
  },
];

export const MagPage5: React.FC = () => {
  return (
    <section className="a4-landscape-sheet bg-[#0D1B2E] text-white px-10 pt-6 pb-5 flex flex-col justify-between">
      <MagazineHeader
        kicker="Phase 02 & 03 · Experiment Studio"
        title="The Growth Experiment Studio"
        variant="dark"
      />

      {/* Contact Sheet Grid: Top Row (Experiments 1 & 2) */}
      <div className="grid grid-cols-2 gap-6 mt-3 flex-1 min-h-0">
        {experiments.slice(0, 2).map((exp) => (
          <div
            key={exp.num}
            className="bg-[#132640] border border-white/15 p-3.5 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-[10.5px] font-mono-num pb-2 border-b border-white/10">
              <span className="text-[#F58220] font-bold">
                EXPERIMENT {exp.num} · {exp.timeline}
              </span>
              <span className="text-slate-300">{exp.team}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 my-2.5 flex-1 min-h-0">
              {/* Contact Frame A */}
              <div className="flex flex-col">
                <div className="flex-1 min-h-0 relative overflow-hidden bg-white border border-white/20">
                  {exp.photoA.type === 'crop' ? (
                    <img
                      src={UPLOADED_PRODUCT_SHEET}
                      alt={exp.labelA}
                      className="absolute max-w-none"
                      style={exp.photoA.crop}
                    />
                  ) : (
                    <img
                      src={exp.photoA.src}
                      alt={exp.labelA}
                      className={`w-full h-full object-cover ${exp.photoA.obj}`}
                    />
                  )}
                  <span className="absolute top-1.5 left-1.5 bg-[#0D1B2E]/90 text-[9px] font-mono-num text-white px-1.5 py-0.5">
                    {exp.frameA}
                  </span>
                </div>
                <div className="mt-1.5 text-[11.5px] font-semibold text-slate-200 leading-tight">
                  {exp.labelA}
                </div>
              </div>

              {/* Contact Frame B */}
              <div className="flex flex-col">
                <div className="flex-1 min-h-0 relative overflow-hidden bg-white border border-[#F58220]/70">
                  {exp.photoB.type === 'crop' ? (
                    <img
                      src={UPLOADED_PRODUCT_SHEET}
                      alt={exp.labelB}
                      className="absolute max-w-none"
                      style={exp.photoB.crop}
                    />
                  ) : (
                    <img
                      src={exp.photoB.src}
                      alt={exp.labelB}
                      className={`w-full h-full object-cover ${exp.photoB.obj}`}
                    />
                  )}
                  <span className="absolute top-1.5 left-1.5 bg-[#F58220] text-[9px] font-mono-num text-white px-1.5 py-0.5 font-bold">
                    {exp.frameB}
                  </span>
                </div>
                <div className="mt-1.5 text-[11.5px] font-semibold text-white leading-tight">
                  {exp.labelB}
                </div>
              </div>
            </div>

            <div className="pt-1.5 border-t border-white/10 flex items-center justify-between text-[11px]">
              <span className="text-slate-400 uppercase tracking-wider font-semibold">
                Measure
              </span>
              <span className="font-semibold text-[#F58220]">{exp.measure}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Central Visual Statement Film Strip */}
      <div className="my-2.5 bg-[#F58220] text-white py-2 px-6 flex items-center justify-between shrink-0">
        <span className="font-display text-[20px] font-extrabold tracking-[0.14em]">
          TEST. LEARN. IMPROVE. REPEAT.
        </span>
        <span className="text-[11px] font-mono-num font-semibold uppercase tracking-[0.12em]">
          Photographic Contact Sheet · No Fictional Results Shown
        </span>
      </div>

      {/* Contact Sheet Grid: Bottom Row (Experiments 3 & 4) */}
      <div className="grid grid-cols-2 gap-6 mb-3 flex-1 min-h-0">
        {experiments.slice(2, 4).map((exp) => (
          <div
            key={exp.num}
            className="bg-[#132640] border border-white/15 p-3.5 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-[10.5px] font-mono-num pb-2 border-b border-white/10">
              <span className="text-[#F58220] font-bold">
                EXPERIMENT {exp.num} · {exp.timeline}
              </span>
              <span className="text-slate-300">{exp.team}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 my-2.5 flex-1 min-h-0">
              <div className="flex flex-col">
                <div className="flex-1 min-h-0 relative overflow-hidden bg-white border border-white/20">
                  {exp.photoA.type === 'crop' ? (
                    <img
                      src={UPLOADED_PRODUCT_SHEET}
                      alt={exp.labelA}
                      className="absolute max-w-none"
                      style={exp.photoA.crop}
                    />
                  ) : (
                    <img
                      src={exp.photoA.src}
                      alt={exp.labelA}
                      className={`w-full h-full object-cover ${exp.photoA.obj}`}
                    />
                  )}
                  <span className="absolute top-1.5 left-1.5 bg-[#0D1B2E]/90 text-[9px] font-mono-num text-white px-1.5 py-0.5">
                    {exp.frameA}
                  </span>
                </div>
                <div className="mt-1.5 text-[11.5px] font-semibold text-slate-200 leading-tight">
                  {exp.labelA}
                </div>
              </div>

              <div className="flex flex-col">
                <div className="flex-1 min-h-0 relative overflow-hidden bg-white border border-[#F58220]/70">
                  {exp.photoB.type === 'crop' ? (
                    <img
                      src={UPLOADED_PRODUCT_SHEET}
                      alt={exp.labelB}
                      className="absolute max-w-none"
                      style={exp.photoB.crop}
                    />
                  ) : (
                    <img
                      src={exp.photoB.src}
                      alt={exp.labelB}
                      className={`w-full h-full object-cover ${exp.photoB.obj}`}
                    />
                  )}
                  <span className="absolute top-1.5 left-1.5 bg-[#F58220] text-[9px] font-mono-num text-white px-1.5 py-0.5 font-bold">
                    {exp.frameB}
                  </span>
                </div>
                <div className="mt-1.5 text-[11.5px] font-semibold text-white leading-tight">
                  {exp.labelB}
                </div>
              </div>
            </div>

            <div className="pt-1.5 border-t border-white/10 flex items-center justify-between text-[11px]">
              <span className="text-slate-400 uppercase tracking-wider font-semibold">
                Measure
              </span>
              <span className="font-semibold text-[#F58220]">{exp.measure}</span>
            </div>
          </div>
        ))}
      </div>

      <MagazineFooter
        pageNumber="05"
        sectionTitle="The Growth Experiment Studio"
        variant="dark"
      />
    </section>
  );
};
