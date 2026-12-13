import React from 'react';
import { motion } from 'motion/react';
import { Globe, Briefcase, Users, Cpu } from 'lucide-react';
import { SlideShell } from './SlideShell';

interface SceneProps {
  isStatic?: boolean;
}

const pillars = [
  {
    name: 'DISCOVER',
    subtitle: 'Digital Visibility',
    accent: '#38BDF8',
    icon: Globe,
    owner: 'Marketing and Website Team',
    items: [
      'Website SEO improvements',
      'Digital wholesale catalogue',
      'Product application content',
      'Organic social media growth',
      'Business listing improvements',
    ],
  },
  {
    name: 'CONVERT',
    subtitle: 'B2B Lead Quality and Conversion',
    accent: '#F58220',
    icon: Briefcase,
    owner: 'Marketing and Sales Team',
    items: [
      'Wholesale-focused communication',
      'Business enquiry qualification',
      'Simplified quotation process',
      'Lead tracking',
      'Quotation conversion measurement',
    ],
  },
  {
    name: 'RETAIN',
    subtitle: 'Customer Relationships',
    accent: '#60A5FA',
    icon: Users,
    owner: 'Sales and Customer Relationship Team',
    items: [
      'Customer database',
      'Structured follow-ups',
      'Quotation and order tracking',
      'Repeat purchase measurement',
      'Weekly performance reviews',
    ],
  },
];

export const Scene3GrowthEngines: React.FC<SceneProps> = ({ isStatic = false }) => {
  return (
    <SlideShell
      sceneNumber="03"
      sceneLabel="The Three Growth Engines"
      title="Three Interconnected Strategic Pillars"
      subtitle="Three priority growth initiatives powering one central engine for Sustainable B2B Growth."
    >
      <div className="flex flex-col justify-between h-full">
        {/* Three Isometric Floating Pillar Columns */}
        <div className="grid grid-cols-3 gap-7 flex-1 min-h-0">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.name}
                initial={isStatic ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: idx * 0.25 }}
                className="bg-gradient-to-b from-[#132C4A] to-[#0B1A2E] border border-white/15 flex flex-col justify-between shadow-[0_18px_40px_rgba(0,0,0,0.4)] relative"
              >
                {/* Top Isometric Accent Cap */}
                <div
                  className="px-6 py-4 flex items-center justify-between border-b border-white/15"
                  style={{
                    background: `linear-gradient(90deg, ${pillar.accent}22 0%, transparent 100%)`,
                  }}
                >
                  <div>
                    <div
                      className="font-mono-num text-[11px] font-bold tracking-[0.16em]"
                      style={{ color: pillar.accent }}
                    >
                      PILLAR 0{idx + 1}
                    </div>
                    <h3 className="font-display text-[26px] font-extrabold tracking-[0.06em] text-white leading-none mt-1">
                      {pillar.name}
                    </h3>
                    <div className="mt-1 text-xs font-medium text-slate-300">
                      {pillar.subtitle}
                    </div>
                  </div>
                  <div
                    className="w-11 h-11 flex items-center justify-center border"
                    style={{
                      borderColor: `${pillar.accent}80`,
                      backgroundColor: `${pillar.accent}20`,
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: pillar.accent }} />
                  </div>
                </div>

                {/* Action List */}
                <div className="px-6 py-4 flex-1 flex flex-col justify-center">
                  <ul className="space-y-2.5">
                    {pillar.items.map((item, i) => (
                      <motion.li
                        key={item}
                        initial={isStatic ? false : { opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.45, delay: 0.5 + idx * 0.2 + i * 0.08 }}
                        className="flex items-center gap-3 text-[13.5px] text-slate-100"
                      >
                        <span
                          className="font-mono-num text-[11px] font-bold shrink-0"
                          style={{ color: pillar.accent }}
                        >
                          0{i + 1}
                        </span>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Owner Strip */}
                <div className="px-6 py-3 bg-[#081322]/80 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="uppercase tracking-[0.12em] text-slate-400 font-semibold">
                    Owner
                  </span>
                  <span className="font-semibold text-white">{pillar.owner}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Animated Conduit Lines Connecting Into Central Engine */}
        <div className="h-12 w-full relative shrink-0" aria-hidden="true">
          <svg viewBox="0 0 1180 48" className="w-full h-full" preserveAspectRatio="none">
            <motion.path
              d="M190 0 V24 H590 V48"
              stroke="#38BDF8"
              strokeWidth="2.5"
              fill="none"
              initial={isStatic ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.8 }}
            />
            <motion.path
              d="M590 0 V48"
              stroke="#F58220"
              strokeWidth="3"
              fill="none"
              initial={isStatic ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.0, delay: 0.9 }}
            />
            <motion.path
              d="M990 0 V24 H590 V48"
              stroke="#60A5FA"
              strokeWidth="2.5"
              fill="none"
              initial={isStatic ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.8 }}
            />
            <circle cx="190" cy="4" r="4" fill="#38BDF8" />
            <circle cx="590" cy="4" r="4" fill="#F58220" />
            <circle cx="990" cy="4" r="4" fill="#60A5FA" />
            <circle cx="590" cy="43" r="5" fill="#F58220" />
          </svg>
        </div>

        {/* Central Growth Engine Node */}
        <motion.div
          initial={isStatic ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 1.3 }}
          className="bg-gradient-to-r from-[#10243E] via-[#1B3A63] to-[#10243E] border border-[#F58220]/70 px-8 py-3.5 flex items-center justify-between shadow-[0_0_36px_rgba(245,130,32,0.22)] shrink-0"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-[#F58220] flex items-center justify-center shadow-[0_0_20px_rgba(245,130,32,0.6)]">
              <Cpu className="w-5 h-5 text-white" strokeWidth={2} />
            </div>
            <div>
              <div className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F58220]">
                Central Converging Growth Engine
              </div>
              <div className="font-display text-[22px] font-extrabold text-white leading-tight">
                Sustainable B2B Growth
              </div>
            </div>
          </div>

          <div className="text-xs text-slate-200 font-medium">
            Discover › Convert › Retain · Three Priority Initiatives Only
          </div>
        </motion.div>
      </div>
    </SlideShell>
  );
};
