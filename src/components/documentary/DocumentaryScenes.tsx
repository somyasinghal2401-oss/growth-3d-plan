import React from 'react';
import { motion } from 'motion/react';
import { BrandMark } from '../BrandMark';

const UPLOADED_PRODUCT_SHEET =
  '/assets/aistudio/a_clean_modern_promotional_infographic_for_hardwa_613a8f04.png';

const DOC_IMAGES = {
  scene1: '/assets/images/doc_scene1_wholesale_market_1797189737894.jpg',
  scene2: '/assets/images/doc_scene2_catalogue_shoot_1797189740102.jpg',
  scene3: '/assets/images/doc_scene3_b2b_discussion_1797189739711.jpg',
  scene4: '/assets/images/doc_scene4_packed_inventory_1797189740478.jpg',
  scene5: '/assets/images/doc_scene5_owner_laptop_1797189739113.jpg',
  scene6: '/assets/images/doc_scene6_closing_handshake_1797189742090.jpg',
};

const uploadedProductCrops = [
  {
    name: 'Adjustable Furniture Legs',
    style: { width: '475%', height: '475%', left: '-12%', top: '-85%' },
  },
  {
    name: 'Plastic Brackets',
    style: { width: '455%', height: '455%', left: '-7%', top: '-196%' },
  },
  {
    name: 'Cable Clips',
    style: { width: '455%', height: '455%', left: '-7%', top: '-306%' },
  },
];

interface DocumentarySceneProps {
  isStatic?: boolean;
}

const kenBurns = (
  isStatic: boolean,
  fromScale: number,
  toScale: number,
  fromX = '0%',
  toX = '0%',
  fromY = '0%',
  toY = '0%'
) =>
  isStatic
    ? { scale: toScale, x: toX, y: toY }
    : {
        initial: { scale: fromScale, x: fromX, y: fromY },
        animate: { scale: toScale, x: toX, y: toY },
        transition: { duration: 15, ease: 'linear' as const },
      };

const fadeSlideUp = (isStatic: boolean, delay: number) =>
  isStatic
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] as const },
      };

/* SCENE 1: THE BUSINESS TODAY */
export const DocScene1: React.FC<DocumentarySceneProps> = ({ isStatic = false }) => {
  const kb = kenBurns(isStatic, 1.0, 1.07, '0%', '-1%', '0%', '-1%');
  return (
    <div className="widescreen-slide bg-[#081322] relative overflow-hidden">
      <motion.img
        src={DOC_IMAGES.scene1}
        alt="Authentic Indian hardware wholesale shop displaying furniture legs plastic brackets and nail cable clips"
        className="w-full h-full object-cover"
        {...(isStatic ? { style: { transform: 'scale(1.04)' } } : kb)}
      />

      {/* Measured Cinematic Gradient Scrims */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#07111F]/92 via-[#07111F]/35 to-[#07111F]/55"
        aria-hidden="true"
      />

      {/* Natural Shop Signboard Mounted on Upper Shopfront */}
      <motion.div
        {...fadeSlideUp(isStatic, 0.35)}
        className="absolute top-6 left-10 bg-white/95 border-2 border-[#10243E] px-6 py-3 shadow-[0_14px_32px_rgba(0,0,0,0.45)] flex items-center gap-5"
      >
        <BrandMark variant="light" size="sm" showTagline={true} />
        <div className="h-10 w-[1px] bg-[#10243E]/20" />
        <div className="text-[#10243E]">
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#F58220]">
            Wholesale Hardware &amp; Fittings
          </div>
          <div className="font-display text-sm font-bold">
            Manufacturer &amp; Wholesale Supplier
          </div>
        </div>
      </motion.div>

      {/* Top Right Documentary Tag */}
      <div className="absolute top-7 right-10 text-right text-xs font-mono-num text-white/90">
        <div className="text-[#F58220] font-bold uppercase tracking-[0.18em]">
          Scene 01 / 06 · The Business Today
        </div>
        <div className="mt-1 text-slate-200">
          AGGARWAL TRADING · 90 DAYS OF BUSINESS TRANSFORMATION
        </div>
      </div>

      {/* Bottom Documentary Lower-Third Title Overlay */}
      <div className="absolute bottom-8 inset-x-10 flex items-end justify-between gap-8">
        <motion.div {...fadeSlideUp(isStatic, 0.55)} className="max-w-3xl">
          <div className="inline-block bg-[#F58220] text-white px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.18em] mb-3">
            Authentic B2B Wholesale Foundation
          </div>
          <h1 className="font-display text-[38px] font-extrabold tracking-tight text-white leading-[1.08]">
            AGGARWAL TRADING · 90 DAYS OF BUSINESS TRANSFORMATION
          </h1>
          <p className="mt-2 text-[16px] text-slate-100 leading-snug">
            Manufacturer and wholesale supplier of plastic hardware and furniture fittings serving hardware retailers and furniture businesses.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

/* SCENE 2: DAYS 1 TO 30 — BUILD THE FOUNDATION */
export const DocScene2: React.FC<DocumentarySceneProps> = ({ isStatic = false }) => {
  const kb = kenBurns(isStatic, 1.04, 1.1, '0%', '1%', '0%', '0%');
  const overlays = [
    'Website and SEO improvements',
    'Digital product catalogue',
    'Customer database',
    'Lead tracking system',
  ];

  return (
    <div className="widescreen-slide bg-[#081322] relative overflow-hidden">
      <motion.img
        src={DOC_IMAGES.scene2}
        alt="Indian marketing team photographing plastic hardware products for digital catalogue while organising customer records"
        className="w-full h-full object-cover"
        {...(isStatic ? { style: { transform: 'scale(1.06)' } } : kb)}
      />

      <div
        className="absolute inset-0 bg-gradient-to-r from-[#07111F]/90 via-[#07111F]/35 to-[#07111F]/80"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#07111F]/90 via-transparent to-[#07111F]/55"
        aria-hidden="true"
      />

      {/* Top Header */}
      <div className="absolute top-7 inset-x-10 flex items-center justify-between">
        <div>
          <div className="text-xs font-mono-num font-bold uppercase tracking-[0.18em] text-[#F58220]">
            Scene 02 / 06 · Days 1 to 30
          </div>
          <h2 className="mt-1 font-display text-[34px] font-extrabold text-white leading-none">
            Build the Foundation
          </h2>
        </div>
        <BrandMark variant="dark" size="sm" showTagline={false} />
      </div>

      {/* Left Clean Cinematic Overlays */}
      <div className="absolute bottom-8 left-10 max-w-md space-y-2.5">
        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300 mb-1">
          Foundation Deliverables
        </div>
        {overlays.map((item, idx) => (
          <motion.div
            key={item}
            {...fadeSlideUp(isStatic, 0.3 + idx * 0.2)}
            className="bg-[#0B192C]/88 backdrop-blur-sm border border-white/15 px-4 py-2.5 flex items-center gap-3"
          >
            <span className="font-mono-num text-xs font-bold text-[#F58220]">
              0{idx + 1}
            </span>
            <span className="font-display text-[15px] font-semibold text-white">
              {item}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Right Close-Up Cutaway Shots of Actual Uploaded Products */}
      <motion.div
        {...fadeSlideUp(isStatic, 0.85)}
        className="absolute bottom-8 right-10 bg-[#0B192C]/92 backdrop-blur-sm border border-white/20 p-3.5 w-[440px]"
      >
        <div className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#F58220] mb-2.5">
          Actual Product Close-Up Reference
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {uploadedProductCrops.map((crop) => (
            <div key={crop.name} className="flex flex-col">
              <div className="w-full h-24 relative overflow-hidden bg-white border border-white/20">
                <img
                  src={UPLOADED_PRODUCT_SHEET}
                  alt={crop.name}
                  className="absolute max-w-none"
                  style={crop.style}
                />
              </div>
              <span className="mt-1.5 text-[10.5px] font-semibold text-white leading-tight text-center">
                {crop.name}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

/* SCENE 3: DAYS 31 TO 60 — TEST AND IMPROVE */
export const DocScene3: React.FC<DocumentarySceneProps> = ({ isStatic = false }) => {
  const kb = kenBurns(isStatic, 1.02, 1.09, '-1%', '0.5%', '0%', '0%');
  const overlays = [
    'Product communication experiments',
    'Qualified business enquiries',
    'Quotation management',
    'Customer follow-ups',
  ];

  return (
    <div className="widescreen-slide bg-[#081322] relative overflow-hidden">
      <motion.img
        src={DOC_IMAGES.scene3}
        alt="Wholesale representative explaining hardware samples to hardware shop owner and furniture manufacturer"
        className="w-full h-full object-cover"
        {...(isStatic ? { style: { transform: 'scale(1.05)' } } : kb)}
      />

      <div
        className="absolute inset-0 bg-gradient-to-t from-[#07111F]/92 via-[#07111F]/25 to-[#07111F]/65"
        aria-hidden="true"
      />

      <div className="absolute top-7 inset-x-10 flex items-center justify-between">
        <div>
          <div className="text-xs font-mono-num font-bold uppercase tracking-[0.18em] text-[#F58220]">
            Scene 03 / 06 · Days 31 to 60
          </div>
          <h2 className="mt-1 font-display text-[34px] font-extrabold text-white leading-none">
            Test and Improve
          </h2>
        </div>
        <BrandMark variant="dark" size="sm" showTagline={false} />
      </div>

      {/* Bottom 4-Column Documentary Overlay Band */}
      <div className="absolute bottom-8 inset-x-10">
        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300 mb-2.5">
          Customer Discovery and Quotation Process
        </div>
        <div className="grid grid-cols-4 gap-4">
          {overlays.map((item, idx) => (
            <motion.div
              key={item}
              {...fadeSlideUp(isStatic, 0.3 + idx * 0.2)}
              className="bg-[#0B192C]/90 backdrop-blur-sm border border-white/20 px-4 py-3.5"
            >
              <div className="font-mono-num text-xs font-bold text-[#F58220]">
                0{idx + 1}
              </div>
              <div className="mt-1 font-display text-[15.5px] font-bold text-white leading-snug">
                {item}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* SCENE 4: DAYS 61 TO 90 — OPTIMISE AND GROW (PROPOSED FUTURE SCENARIO) */
export const DocScene4: React.FC<DocumentarySceneProps> = ({ isStatic = false }) => {
  const kb = kenBurns(isStatic, 1.0, 1.08, '0%', '1%', '0%', '-1%');
  const overlays = [
    'Improve successful marketing strategies',
    'Strengthen customer relationships',
    'Track quotation conversion',
    'Develop repeat-order opportunities',
  ];

  return (
    <div className="widescreen-slide bg-[#081322] relative overflow-hidden">
      <motion.img
        src={DOC_IMAGES.scene4}
        alt="Organised Indian wholesale inventory and packed hardware cartons with sales representative on retailer call"
        className="w-full h-full object-cover"
        {...(isStatic ? { style: { transform: 'scale(1.04)' } } : kb)}
      />

      <div
        className="absolute inset-0 bg-gradient-to-r from-[#07111F]/90 via-[#07111F]/35 to-[#07111F]/70"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#07111F]/92 via-transparent to-[#07111F]/65"
        aria-hidden="true"
      />

      <div className="absolute top-7 inset-x-10 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono-num font-bold uppercase tracking-[0.18em] text-[#F58220]">
              Scene 04 / 06 · Days 61 to 90
            </span>
            <span className="bg-[#F58220] text-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em]">
              Proposed Future Growth Scenario
            </span>
          </div>
          <h2 className="mt-1.5 font-display text-[34px] font-extrabold text-white leading-none">
            Optimise and Grow
          </h2>
        </div>
        <BrandMark variant="dark" size="sm" showTagline={false} />
      </div>

      {/* Left Documentary Strategy List */}
      <div className="absolute bottom-8 left-10 max-w-lg space-y-2.5">
        {overlays.map((item, idx) => (
          <motion.div
            key={item}
            {...fadeSlideUp(isStatic, 0.35 + idx * 0.2)}
            className="bg-[#0B192C]/90 backdrop-blur-sm border border-white/20 px-4 py-2.5 flex items-center gap-3"
          >
            <span className="font-mono-num text-xs font-bold text-[#F58220]">
              0{idx + 1}
            </span>
            <span className="font-display text-[15px] font-semibold text-white">
              {item}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Bottom-Right Explicit Future Scenario Notice */}
      <div className="absolute bottom-8 right-10 bg-[#0B192C]/92 border border-[#F58220]/50 px-5 py-3 max-w-sm text-right">
        <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#F58220]">
          Scenario Disclaimer
        </div>
        <p className="mt-1 text-xs text-slate-200 leading-snug">
          Visualises a proposed future growth scenario. Not actual completed orders or achieved business results.
        </p>
      </div>
    </div>
  );
};

/* SCENE 5: MEASURING GROWTH */
export const DocScene5: React.FC<DocumentarySceneProps> = ({ isStatic = false }) => {
  const targets = [
    { metric: '24', label: 'organic social media posts' },
    { metric: '6', label: 'product application videos' },
    { metric: '100%', label: 'product catalogue coverage' },
    { metric: '100%', label: 'lead tracking coverage' },
    { metric: '60%', label: 'qualified lead rate' },
    { metric: '24h', label: 'enquiry response within 24 business hours' },
    { metric: '13', label: 'weekly performance reviews' },
  ];

  return (
    <div className="widescreen-slide bg-[#081322] relative overflow-hidden">
      {/* Slight bottom-left anchor crop cleanly keeps focus on owner & laptop while hiding distant wall sign */}
      <motion.img
        src={DOC_IMAGES.scene5}
        alt="Indian wholesale business owner reviewing growth strategy plan on laptop in daylight office"
        className="w-full h-full object-cover object-left-bottom"
        initial={isStatic ? false : { scale: 1.12, x: '0%', y: '0%' }}
        animate={{ scale: 1.18, x: '-1%', y: '1%' }}
        transition={{ duration: 15, ease: 'linear' }}
        style={isStatic ? { transform: 'scale(1.14)', transformOrigin: 'bottom left' } : { transformOrigin: 'bottom left' }}
      />

      <div
        className="absolute inset-0 bg-gradient-to-r from-[#07111F]/35 via-[#07111F]/40 to-[#07111F]/96"
        aria-hidden="true"
      />

      {/* Top-Left Title Overlay */}
      <div className="absolute top-7 left-10">
        <div className="text-xs font-mono-num font-bold uppercase tracking-[0.18em] text-[#F58220]">
          Scene 05 / 06 · Measuring Growth
        </div>
        <h2 className="mt-1 font-display text-[34px] font-extrabold text-white leading-none">
          Accountable 90-Day Review
        </h2>
      </div>

      {/* Right Full-Height Documentary Proposed Targets Panel */}
      <div className="absolute inset-y-6 right-8 w-[500px] bg-[#0B192C]/94 backdrop-blur-md border border-white/20 p-6 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
        <div className="flex items-center justify-between pb-3 border-b border-white/15">
          <div>
            <div className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#F58220]">
              PROPOSED TARGETS
            </div>
            <div className="font-display text-lg font-bold text-white">
              90-Day Performance Plan
            </div>
          </div>
          <BrandMark variant="dark" size="sm" showTagline={false} />
        </div>

        <div className="divide-y divide-white/10 my-auto">
          {targets.map((t, idx) => (
            <motion.div
              key={t.label}
              {...fadeSlideUp(isStatic, 0.25 + idx * 0.14)}
              className="py-2.5 flex items-baseline justify-between gap-4"
            >
              <span className="text-[13.5px] text-slate-200 font-medium leading-snug">
                {t.label}
              </span>
              <span className="font-mono-num text-[22px] font-bold text-[#F58220] shrink-0">
                {t.metric}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="pt-3 border-t border-white/15 text-[11px] text-slate-300">
          All numbers shown above are proposed targets and not achieved results.
        </div>
      </div>
    </div>
  );
};

/* SCENE 6: CLOSING MONTAGE */
export const DocScene6: React.FC<DocumentarySceneProps> = ({ isStatic = false }) => {
  const statements = [
    { text: 'BUILD VISIBILITY.', delay: 0.35, orange: false },
    { text: 'CONVERT OPPORTUNITIES.', delay: 1.05, orange: true },
    { text: 'CREATE LASTING RELATIONSHIPS.', delay: 1.75, orange: false },
  ];

  return (
    <div className="widescreen-slide bg-[#081322] relative overflow-hidden">
      {/* Bottom-centered zoom cleanly frames both businessmen, handshake, and hardware samples without top wall text */}
      <motion.img
        src={DOC_IMAGES.scene6}
        alt="Two Indian business professionals shaking hands warmly across a wholesale hardware counter"
        className="w-full h-full object-cover object-bottom"
        initial={isStatic ? false : { scale: 1.15, y: '0%' }}
        animate={{ scale: 1.22, y: '-1%' }}
        transition={{ duration: 15, ease: 'linear' }}
        style={isStatic ? { transform: 'scale(1.18)', transformOrigin: 'bottom center' } : { transformOrigin: 'bottom center' }}
      />

      <div
        className="absolute inset-0 bg-gradient-to-t from-[#07111F]/95 via-[#07111F]/60 to-[#07111F]/80"
        aria-hidden="true"
      />

      {/* Top Product Montage Strip (Actual Uploaded Products) */}
      <motion.div
        {...fadeSlideUp(isStatic, 0.2)}
        className="absolute top-6 inset-x-10 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          {uploadedProductCrops.map((crop) => (
            <div
              key={crop.name}
              className="w-16 h-16 relative overflow-hidden bg-white border border-white/30 shadow-lg"
            >
              <img
                src={UPLOADED_PRODUCT_SHEET}
                alt={crop.name}
                className="absolute max-w-none"
                style={crop.style}
              />
            </div>
          ))}
          <div className="pl-2 text-xs text-slate-200">
            <div className="text-[#F58220] font-mono-num font-bold uppercase tracking-[0.16em]">
              Scene 06 / 06 · Closing
            </div>
            <div className="mt-0.5 font-medium">
              Plastic Hardware &amp; Furniture Fittings
            </div>
          </div>
        </div>
      </motion.div>

      {/* Center Sequential Closing Statements + Original Brand Logo */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-12 pt-10">
        <div className="space-y-3">
          {statements.map((st) => (
            <motion.div
              key={st.text}
              {...fadeSlideUp(isStatic, st.delay)}
              className={`font-display text-[42px] font-extrabold tracking-[0.04em] leading-none drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)] ${
                st.orange ? 'text-[#F58220]' : 'text-white'
              }`}
            >
              {st.text}
            </motion.div>
          ))}
        </div>

        <motion.div
          {...fadeSlideUp(isStatic, 2.3)}
          className="mt-8 bg-[#081322]/90 backdrop-blur-md border border-white/20 px-10 py-5 shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
        >
          <BrandMark variant="dark" size="lg" showTagline={true} />
        </motion.div>
      </div>
    </div>
  );
};
