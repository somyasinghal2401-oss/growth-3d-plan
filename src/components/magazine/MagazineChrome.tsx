import React from 'react';
import { BrandMark } from '../BrandMark';

export const UPLOADED_PRODUCT_SHEET =
  '/assets/aistudio/a_clean_modern_promotional_infographic_for_hardwa_613a8f04.png';

export const MAGAZINE_PHOTOS = {
  wholesaleMarket: '/assets/images/doc_scene1_wholesale_market_1797189737894.jpg',
  catalogueShoot: '/assets/images/doc_scene2_catalogue_shoot_1797189740102.jpg',
  b2bDiscussion: '/assets/images/doc_scene3_b2b_discussion_1797189739711.jpg',
  packedInventory: '/assets/images/doc_scene4_packed_inventory_1797189740478.jpg',
  ownerLaptop: '/assets/images/doc_scene5_owner_laptop_1797189739113.jpg',
  closingHandshake: '/assets/images/doc_scene6_closing_handshake_1797189742090.jpg',
};

export const UPLOADED_CROPS = {
  legsStudio: { width: '475%', height: '475%', left: '-12%', top: '-85%' },
  bracketsStudio: { width: '455%', height: '455%', left: '-7%', top: '-196%' },
  clipsStudio: { width: '455%', height: '455%', left: '-7%', top: '-306%' },
  legsInstalled: { width: '275%', height: '460%', left: '-172%', top: '-82%' },
  bracketsInstalled: { width: '275%', height: '460%', left: '-172%', top: '-196%' },
  clipsInstalled: { width: '275%', height: '460%', left: '-172%', top: '-310%' },
};

interface MagazineFooterProps {
  pageNumber: string;
  sectionTitle: string;
  variant?: 'light' | 'dark';
}

export const MagazineFooter: React.FC<MagazineFooterProps> = ({
  pageNumber,
  sectionTitle,
  variant = 'light',
}) => {
  const isDark = variant === 'dark';
  return (
    <footer
      className={`shrink-0 pt-2.5 border-t flex items-center justify-between text-[10.5px] ${
        isDark ? 'border-white/15 text-slate-300' : 'border-[#D8E0EA] text-slate-500'
      }`}
    >
      <div className="flex items-center gap-2.5">
        <span className="font-semibold text-[#F58220]">90 DAYS TO THE NEXT LEVEL</span>
        <span aria-hidden="true">·</span>
        <span>A Growth Journey by Aggarwal Trading</span>
        <span aria-hidden="true">·</span>
        <span>{sectionTitle}</span>
      </div>
      <div className="flex items-center gap-2 font-mono-num">
        <span>Page</span>
        <span className={`font-bold text-xs ${isDark ? 'text-white' : 'text-[#10243E]'}`}>
          {pageNumber}
        </span>
        <span>/ 06</span>
      </div>
    </footer>
  );
};

interface MagazineHeaderProps {
  kicker: string;
  title: string;
  variant?: 'light' | 'dark';
}

export const MagazineHeader: React.FC<MagazineHeaderProps> = ({
  kicker,
  title,
  variant = 'light',
}) => {
  const isDark = variant === 'dark';
  return (
    <header
      className={`shrink-0 pb-3 border-b flex items-end justify-between gap-6 ${
        isDark ? 'border-white/15' : 'border-[#D8E0EA]'
      }`}
    >
      <div>
        <div className="text-[10.5px] font-mono-num font-bold uppercase tracking-[0.18em] text-[#F58220]">
          {kicker}
        </div>
        <h2
          className={`mt-1 font-display text-[28px] font-extrabold tracking-tight leading-[1.08] ${
            isDark ? 'text-white' : 'text-[#10243E]'
          }`}
        >
          {title}
        </h2>
      </div>
      <div className="shrink-0">
        <BrandMark variant={isDark ? 'dark' : 'light'} size="sm" showTagline={false} />
      </div>
    </header>
  );
};
