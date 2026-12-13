import React from 'react';
import { motion } from 'motion/react';
import { Store, Building2, Factory, Wrench, Boxes } from 'lucide-react';
import { BrandMark } from '../BrandMark';
import { UPLOADED_PRODUCT_SHEET } from './SlideShell';

interface SceneProps {
  isStatic?: boolean;
}

const floatingProducts = [
  {
    name: 'Adjustable Furniture Leg',
    cropStyle: { width: '475%', height: '475%', left: '-12%', top: '-85%' },
    delay: 0.35,
    floatY: -7,
  },
  {
    name: 'Plastic Fixing Bracket',
    cropStyle: { width: '455%', height: '455%', left: '-7%', top: '-196%' },
    delay: 0.55,
    floatY: -9,
  },
  {
    name: 'Nail Cable Clip',
    cropStyle: { width: '455%', height: '455%', left: '-7%', top: '-306%' },
    delay: 0.75,
    floatY: -6,
  },
];

const customerSegments = [
  { label: 'Hardware shop owners', icon: Wrench },
  { label: 'Furniture market shop owners', icon: Store },
  { label: 'Furniture manufacturers', icon: Factory },
  { label: 'Hardware dealers', icon: Building2 },
  { label: 'Wholesalers', icon: Boxes },
];

export const Scene1Intro: React.FC<SceneProps> = ({ isStatic = false }) => {
  const anim = (delay: number) =>
    isStatic
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <div className="widescreen-slide text-white flex flex-col justify-between px-12 pt-9 pb-7 relative overflow-hidden">
      {/* Ambient Radial Lighting */}
      <div
        className="absolute -top-32 right-24 w-[620px] h-[620px] rounded-full pointer-events-none opacity-30"
        style={{
          background:
            'radial-gradient(circle, rgba(245,130,32,0.35) 0%, rgba(8,19,34,0) 68%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-36 -left-20 w-[560px] h-[560px] rounded-full pointer-events-none opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(8,19,34,0) 70%)',
        }}
        aria-hidden="true"
      />

      {/* Top Bar: Original Logo Reveal + Scene Index */}
      <div className="relative z-10 flex items-start justify-between">
        <motion.div
          {...(isStatic
            ? {}
            : {
                initial: { opacity: 0, scale: 0.92 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
              })}
          className="bg-white/5 border border-white/15 px-6 py-3.5 backdrop-blur-sm shadow-[0_12px_36px_rgba(0,0,0,0.35)]"
        >
          <BrandMark variant="dark" size="lg" showTagline={true} />
        </motion.div>

        <div className="text-right font-mono-num text-xs text-slate-400">
          <div className="text-[#F58220] font-semibold tracking-[0.18em] uppercase">
            Scene 01 / 09
          </div>
          <div className="mt-1 text-slate-300">Corporate Growth Strategy Film</div>
        </div>
      </div>

      {/* Main Split Stage */}
      <div className="relative z-10 grid grid-cols-12 gap-8 items-center my-auto">
        {/* Left: Cinematic Typography (7 cols) */}
        <div className="col-span-7">
          <motion.div {...anim(0.2)}>
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F58220]">
              AGGARWAL TRADING · 90-Day Growth Strategy
            </div>
            <h1 className="mt-2 font-display text-[58px] font-extrabold tracking-tight leading-[1.0] text-white">
              THE ROAD TO GROWTH
            </h1>
          </motion.div>

          {/* Monumental Strategic Lockup */}
          <motion.div
            {...anim(0.45)}
            className="mt-6 flex items-center gap-6 border-y border-white/15 py-4"
          >
            <div>
              <div className="font-mono-num text-[28px] font-bold text-[#F58220] leading-none">
                90 DAYS
              </div>
            </div>
            <div className="h-7 w-[1px] bg-white/20" />
            <div>
              <div className="font-display text-[20px] font-bold tracking-wide text-white leading-none">
                3 STRATEGIC PRIORITIES
              </div>
            </div>
            <div className="h-7 w-[1px] bg-white/20" />
            <div>
              <div className="font-display text-[20px] font-bold tracking-wide text-sky-300 leading-none">
                1 GROWTH DIRECTION
              </div>
            </div>
          </motion.div>

          <motion.p
            {...anim(0.65)}
            className="mt-5 text-[16px] text-slate-200 leading-relaxed max-w-2xl"
          >
            Manufacturer and wholesale supplier of plastic hardware and furniture fittings. Building stronger digital visibility and long-term B2B trade relationships.
          </motion.p>
        </div>

        {/* Right: Floating 3D Isometric Product Display (5 cols) */}
        <div className="col-span-5 relative flex flex-col items-center justify-center">
          {/* Isometric Pedestal Glow */}
          <div
            className="w-full h-72 relative flex items-center justify-center"
            style={{ perspective: '1000px' }}
          >
            <div className="grid grid-cols-3 gap-3.5 w-full">
              {floatingProducts.map((prod) => (
                <motion.div
                  key={prod.name}
                  initial={isStatic ? false : { opacity: 0, y: 36 }}
                  animate={
                    isStatic
                      ? { opacity: 1, y: 0 }
                      : {
                          opacity: 1,
                          y: [0, prod.floatY, 0],
                        }
                  }
                  transition={
                    isStatic
                      ? undefined
                      : {
                          opacity: { duration: 0.7, delay: prod.delay },
                          y: {
                            duration: 4.2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: prod.delay,
                          },
                        }
                  }
                  className="bg-gradient-to-b from-white/12 to-white/4 border border-white/20 p-2.5 shadow-[0_20px_40px_rgba(0,0,0,0.45)] flex flex-col items-center"
                >
                  <div className="w-full h-36 relative overflow-hidden bg-white">
                    <img
                      src={UPLOADED_PRODUCT_SHEET}
                      alt={prod.name}
                      className="absolute max-w-none"
                      style={prod.cropStyle}
                    />
                  </div>
                  <span className="mt-2.5 text-[11px] font-semibold text-white text-center leading-tight">
                    {prod.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Primary Customer Segments Strip */}
      <motion.div {...anim(0.85)} className="relative z-10">
        <div className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F58220] mb-2.5">
          Primary B2B Customer Segments
        </div>
        <div className="grid grid-cols-5 gap-3">
          {customerSegments.map((seg) => {
            const Icon = seg.icon;
            return (
              <div
                key={seg.label}
                className="bg-white/6 border border-white/15 px-3.5 py-2.5 flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-[#F58220]/20 border border-[#F58220]/50 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-[#F58220]" strokeWidth={1.75} />
                </div>
                <span className="text-[12px] font-medium text-slate-100 leading-tight">
                  {seg.label}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};
