import React from 'react';
import { motion } from 'motion/react';
import { BrandMark } from '../BrandMark';

interface SceneProps {
  isStatic?: boolean;
}

const statements = [
  { text: 'BUILD VISIBILITY.', accent: false, delay: 0.25 },
  { text: 'CONVERT OPPORTUNITIES.', accent: true, delay: 0.85 },
  { text: 'CREATE LASTING RELATIONSHIPS.', accent: false, delay: 1.45 },
];

export const Scene9Closing: React.FC<SceneProps> = ({ isStatic = false }) => {
  return (
    <div className="widescreen-slide text-white flex flex-col justify-between px-14 pt-10 pb-8 relative overflow-hidden">
      {/* Ambient Depth Glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(245,130,32,0.22) 0%, rgba(16,36,62,0.4) 45%, rgba(8,19,34,0) 75%)',
        }}
        aria-hidden="true"
      />

      {/* Top Running Label */}
      <div className="relative z-10 flex items-center justify-between text-xs font-mono-num text-slate-400">
        <span className="text-[#F58220] font-semibold uppercase tracking-[0.18em]">
          Scene 09 / 09 · Strategic Vision
        </span>
        <span>AGGARWAL TRADING · THE ROAD TO GROWTH</span>
      </div>

      {/* Center Sequential Closing Statements */}
      <div className="relative z-10 my-auto flex flex-col items-center text-center">
        <div className="space-y-4">
          {statements.map((item) => (
            <motion.div
              key={item.text}
              initial={isStatic ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: item.delay }}
              className={`font-display text-[44px] font-extrabold tracking-[0.04em] leading-none ${
                item.accent ? 'text-[#F58220]' : 'text-white'
              }`}
            >
              {item.text}
            </motion.div>
          ))}
        </div>

        {/* Original Logo Finale */}
        <motion.div
          initial={isStatic ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 2.05 }}
          className="mt-10 bg-white/5 border border-white/15 px-10 py-5 backdrop-blur-sm shadow-[0_16px_44px_rgba(0,0,0,0.45)]"
        >
          <BrandMark variant="dark" size="lg" showTagline={true} />
        </motion.div>
      </div>

      {/* Completed Day 1 to Day 90 Horizon Line */}
      <div className="relative z-10 pt-4">
        <div className="relative h-9 w-full">
          <svg viewBox="0 0 1160 36" className="w-full h-full" preserveAspectRatio="none">
            <motion.line
              x1="30"
              y1="18"
              x2="1130"
              y2="18"
              stroke="#F58220"
              strokeWidth="2.5"
              initial={isStatic ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.4 }}
            />
            {[
              { x: 30, label: 'DAY 1' },
              { x: 396, label: 'DAY 30' },
              { x: 762, label: 'DAY 60' },
              { x: 1130, label: 'DAY 90' },
            ].map((pt) => (
              <g key={pt.label} transform={`translate(${pt.x}, 18)`}>
                <circle r="7" fill="#081322" stroke="#F58220" strokeWidth="2.5" />
              </g>
            ))}
          </svg>
        </div>
        <div className="flex items-center justify-between font-mono-num text-[11px] text-slate-300 px-1">
          <span>DAY 1 · START</span>
          <span>DAY 30 · BUILD</span>
          <span>DAY 60 · TEST</span>
          <span className="text-[#F58220] font-bold">DAY 90 · SUSTAINABLE B2B GROWTH</span>
        </div>
      </div>
    </div>
  );
};
