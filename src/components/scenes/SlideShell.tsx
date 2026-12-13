import React from 'react';
import { BrandMark } from '../BrandMark';

export const UPLOADED_PRODUCT_SHEET =
  '/assets/aistudio/a_clean_modern_promotional_infographic_for_hardwa_613a8f04.png';

interface SlideShellProps {
  sceneNumber: string;
  sceneLabel: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const SlideShell: React.FC<SlideShellProps> = ({
  sceneNumber,
  sceneLabel,
  title,
  subtitle,
  children,
}) => {
  return (
    <div className="widescreen-slide text-white flex flex-col justify-between px-12 pt-7 pb-6 relative select-none">
      {/* Ambient Cinematic Depth Lighting */}
      <div
        className="absolute -top-40 -right-32 w-[540px] h-[540px] rounded-full pointer-events-none opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(245,130,32,0.28) 0%, rgba(16,36,62,0) 70%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-48 -left-24 w-[620px] h-[620px] rounded-full pointer-events-none opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(43,91,132,0.35) 0%, rgba(8,19,34,0) 70%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle Isometric Architectural Grid Backdrop */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.045] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id="isoGrid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#FFFFFF" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#isoGrid)" />
      </svg>

      {/* Top Cinematic Header */}
      <header className="relative z-10 shrink-0 flex items-start justify-between gap-8 pb-3 border-b border-white/10">
        <div>
          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em]">
            <span className="text-[#F58220] font-mono-num">Scene {sceneNumber}</span>
            <span className="text-white/25" aria-hidden="true">/</span>
            <span className="text-slate-300">{sceneLabel}</span>
          </div>
          <h2
            className="mt-1.5 font-display text-[32px] font-extrabold tracking-tight text-white leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-[13.5px] text-slate-300 max-w-3xl leading-snug">
              {subtitle}
            </p>
          )}
        </div>

        <div className="shrink-0 pt-0.5">
          <BrandMark variant="dark" size="sm" showTagline={false} />
        </div>
      </header>

      {/* Main Stage */}
      <main className="relative z-10 flex-1 min-h-0 flex flex-col justify-center py-3">
        {children}
      </main>

      {/* Bottom Cinematic Footer */}
      <footer className="relative z-10 shrink-0 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-[#F58220]">AGGARWAL TRADING</span>
          <span aria-hidden="true">·</span>
          <span>THE ROAD TO GROWTH</span>
          <span aria-hidden="true">·</span>
          <span>Where Trust Begins.</span>
        </div>
        <div className="font-mono-num">
          <span className="text-white font-bold">{sceneNumber}</span>
          <span className="text-slate-500"> / 09</span>
        </div>
      </footer>
    </div>
  );
};
