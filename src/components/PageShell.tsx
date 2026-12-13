import React from 'react';
import { BrandMark } from './BrandMark';

interface PageShellProps {
  pageNumber: string;
  sectionKicker: string;
  pageTitle: string;
  pageSubtitle?: string;
  theme?: 'light' | 'navy' | 'grey';
  children: React.ReactNode;
}

export const PageShell: React.FC<PageShellProps> = ({
  pageNumber,
  sectionKicker,
  pageTitle,
  pageSubtitle,
  theme = 'light',
  children,
}) => {
  const isNavy = theme === 'navy';
  const bgClass = isNavy
    ? 'bg-[#10243E] text-white'
    : theme === 'grey'
      ? 'bg-[#F4F6F9] text-[#10243E]'
      : 'bg-white text-[#10243E]';

  const ruleClass = isNavy ? 'border-white/15' : 'border-[#D8E0EA]';
  const mutedClass = isNavy ? 'text-slate-300' : 'text-slate-500';

  return (
    <section
      className={`a4-landscape-sheet ${bgClass} flex flex-col justify-between px-12 pt-7 pb-6`}
    >
      {/* Top Running Editorial Header */}
      <header className="shrink-0">
        <div
          className={`flex items-center justify-between pb-2.5 border-b ${ruleClass}`}
        >
          <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.14em] uppercase">
            <span className="text-[#F58220] font-semibold">{sectionKicker}</span>
            <span className={mutedClass} aria-hidden="true">
              /
            </span>
            <span className={mutedClass}>Aggarwal Trading 90-Day Growth Blueprint</span>
          </div>
          <div className="text-[11px] font-medium tracking-[0.12em] uppercase">
            <span className={mutedClass}>PGDM Growth Marketing Project</span>
          </div>
        </div>

        {/* Page Display Title */}
        <div className="mt-3.5 flex items-center justify-between gap-8">
          <div>
            <h2
              className={`font-display text-[28px] font-bold tracking-tight leading-[1.1] ${
                isNavy ? 'text-white' : 'text-[#10243E]'
              }`}
              style={{ textWrap: 'balance' }}
            >
              {pageTitle}
            </h2>
            {pageSubtitle && (
              <p
                className={`mt-1 text-[13px] leading-snug max-w-3xl ${
                  isNavy ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {pageSubtitle}
              </p>
            )}
          </div>
          <div className="shrink-0">
            <BrandMark variant={isNavy ? 'dark' : 'light'} size="sm" showTagline={false} />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 min-h-0 flex flex-col justify-center py-3.5">
        {children}
      </main>

      {/* Bottom Running Editorial Footer */}
      <footer
        className={`shrink-0 pt-2.5 border-t ${ruleClass} flex items-center justify-between text-[11px]`}
      >
        <div className={`flex items-center gap-2.5 ${mutedClass}`}>
          <span className="font-semibold text-[#F58220]">Aggarwal Trading</span>
          <span aria-hidden="true">·</span>
          <span>Where Trust Begins</span>
          <span aria-hidden="true">·</span>
          <span>Plastic Hardware and Furniture Fittings</span>
        </div>
        <div className="flex items-center gap-2 font-mono-num">
          <span className={`text-[11px] ${mutedClass}`}>Page</span>
          <span
            className={`text-[13px] font-bold ${
              isNavy ? 'text-white' : 'text-[#10243E]'
            }`}
          >
            {pageNumber}
          </span>
          <span className={mutedClass}>/ 08</span>
        </div>
      </footer>
    </section>
  );
};
