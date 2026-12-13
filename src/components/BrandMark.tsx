import React from 'react';

interface BrandMarkProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'light',
  size = 'md',
  showTagline = true,
}) => {
  const isDarkBg = variant === 'dark';
  const primaryColor = isDarkBg ? '#FFFFFF' : '#10243E';
  const accentColor = '#F58220';
  const subColor = isDarkBg ? '#CBD5E1' : '#10243E';

  const markWidths = {
    sm: 'w-9 h-7',
    md: 'w-12 h-9',
    lg: 'w-16 h-12',
  };

  const titleSizes = {
    sm: 'text-[11px] tracking-[0.12em]',
    md: 'text-[14px] tracking-[0.12em]',
    lg: 'text-[20px] tracking-[0.12em]',
  };

  const tradingSizes = {
    sm: 'text-[8px] tracking-[0.26em]',
    md: 'text-[9.5px] tracking-[0.28em]',
    lg: 'text-[12px] tracking-[0.3em]',
  };

  const taglineSizes = {
    sm: 'text-[7px] tracking-[0.18em]',
    md: 'text-[8px] tracking-[0.2em]',
    lg: 'text-[9.5px] tracking-[0.22em]',
  };

  return (
    <div className="inline-flex flex-col items-center select-none">
      {/* Authentic Aggarwal Trading 'A' + Sweeping Upward Orange Arrow Mark */}
      <svg
        viewBox="0 0 120 76"
        className={`${markWidths[size]} shrink-0`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Aggarwal Trading Logo Mark"
      >
        {/* Left leg and apex of geometric A */}
        <path
          d="M24 68L52 10H64L42 56H28L24 68Z"
          fill={primaryColor}
        />
        {/* Right leg of geometric A */}
        <path
          d="M61 28L76 68H94L69 14L61 28Z"
          fill={primaryColor}
        />
        {/* Sweeping dynamic orange upward arrow intersecting the A */}
        <path
          d="M16 68C36 62 63 45 81 22L73 16L99 8L95 34L87 28C67 52 38 67 16 68Z"
          fill={accentColor}
        />
      </svg>

      {/* Stacked Brand Wordmark Lockup */}
      <div className="flex flex-col items-center leading-none mt-1">
        <span
          className={`font-display font-extrabold uppercase ${titleSizes[size]}`}
          style={{ color: primaryColor }}
        >
          AGGARWAL
        </span>

        <div className="flex items-center gap-1.5 mt-0.5 w-full justify-center">
          <span
            className="h-[1px] flex-1 max-w-[18px]"
            style={{ backgroundColor: accentColor }}
          />
          <span
            className={`font-display font-bold uppercase ${tradingSizes[size]}`}
            style={{ color: accentColor }}
          >
            TRADING
          </span>
          <span
            className="h-[1px] flex-1 max-w-[18px]"
            style={{ backgroundColor: accentColor }}
          />
        </div>

        {showTagline && (
          <span
            className={`font-body font-semibold uppercase mt-1 ${taglineSizes[size]}`}
            style={{ color: subColor }}
          >
            WHERE TRUST BEGINS
          </span>
        )}
      </div>
    </div>
  );
};
