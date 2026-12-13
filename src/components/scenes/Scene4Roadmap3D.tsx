import React from 'react';
import { motion } from 'motion/react';
import { Monitor, FlaskConical, Repeat } from 'lucide-react';
import { SlideShell } from './SlideShell';

interface SceneProps {
  isStatic?: boolean;
}

const roadPhases = [
  {
    days: 'DAYS 1 TO 30',
    name: 'BUILD',
    checkpoint: 'Day 30',
    icon: Monitor,
    accent: '#38BDF8',
    visualCaption: 'Website Screens · Product Catalogues · Customer Database',
    activities: [
      'Website and SEO review',
      'Product information improvement',
      'Digital catalogue development',
      'Lead tracking setup',
      'Baseline KPI measurement',
    ],
    milestone: 'Growth foundations established.',
  },
  {
    days: 'DAYS 31 TO 60',
    name: 'TEST',
    checkpoint: 'Day 60',
    icon: FlaskConical,
    accent: '#F58220',
    visualCaption: 'Content Experiments · Enquiry Forms · Customer Communication',
    activities: [
      'Publish product content',
      'Test marketing messages',
      'Evaluate lead quality',
      'Improve quotation processes',
      'Introduce customer follow-ups',
    ],
    milestone: 'Effective growth strategies identified.',
  },
  {
    days: 'DAYS 61 TO 90',
    name: 'GROW',
    checkpoint: 'Day 90',
    icon: Repeat,
    accent: '#F58220',
    visualCaption: 'Business Relationships · Performance Indicators · Repeat Orders',
    activities: [
      'Optimise successful content',
      'Evaluate quotation conversion',
      'Improve customer communication',
      'Develop repeat-order strategies',
      'Conduct final performance review',
    ],
    milestone: 'Measurable and repeatable growth processes.',
  },
];

export const Scene4Roadmap3D: React.FC<SceneProps> = ({ isStatic = false }) => {
  return (
    <SlideShell
      sceneNumber="04"
      sceneLabel="The Animated 90-Day Roadmap"
      title="The 3D Winding Road From Day 1 to Day 90"
      subtitle="A progressive 90-day implementation journey. Planned milestones below represent future targets not yet achieved."
    >
      <div className="flex flex-col justify-between h-full relative">
        {/* 3D Winding Perspective Road SVG Across the Stage */}
        <div className="relative h-28 w-full shrink-0" aria-hidden="true">
          <svg
            viewBox="0 0 1180 120"
            className="w-full h-full overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="roadSurface" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1E3A5F" />
                <stop offset="50%" stopColor="#264975" />
                <stop offset="100%" stopColor="#F58220" stopOpacity="0.45" />
              </linearGradient>
              <filter id="glowOrange" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Winding 3D Perspective Asphalt Highway */}
            <path
              d="M 40 92 C 200 92, 230 30, 390 30 C 550 30, 580 92, 740 92 C 900 92, 950 32, 1140 32"
              stroke="url(#roadSurface)"
              strokeWidth="34"
              strokeLinecap="round"
              fill="none"
            />
            {/* Glowing Center Lane Pathway */}
            <motion.path
              d="M 40 92 C 200 92, 230 30, 390 30 C 550 30, 580 92, 740 92 C 900 92, 950 32, 1140 32"
              stroke="#F58220"
              strokeWidth="3"
              strokeDasharray="12 10"
              fill="none"
              filter="url(#glowOrange)"
              initial={isStatic ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.5, ease: 'easeInOut' }}
            />

            {/* Day 1 Beacon */}
            <g transform="translate(40, 92)">
              <circle r="16" fill="#0B192C" stroke="#38BDF8" strokeWidth="2.5" />
              <text
                y="4"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="JetBrains Mono"
              >
                D1
              </text>
            </g>

            {/* Day 30 Glowing Checkpoint */}
            <g transform="translate(390, 30)">
              <circle r="21" fill="#0B192C" stroke="#38BDF8" strokeWidth="3" />
              <text
                y="4"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="JetBrains Mono"
              >
                D30
              </text>
            </g>

            {/* Day 60 Glowing Checkpoint */}
            <g transform="translate(740, 92)">
              <circle r="21" fill="#0B192C" stroke="#F58220" strokeWidth="3" />
              <text
                y="4"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="JetBrains Mono"
              >
                D60
              </text>
            </g>

            {/* Day 90 Summit Beacon */}
            <g transform="translate(1140, 32)">
              <circle r="24" fill="#F58220" stroke="#FFFFFF" strokeWidth="3" />
              <text
                y="4"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="11"
                fontWeight="800"
                fontFamily="JetBrains Mono"
              >
                D90
              </text>
            </g>
          </svg>
        </div>

        {/* Three 3D Isometric Phase Stations Along the Winding Road */}
        <div className="grid grid-cols-3 gap-6 flex-1 min-h-0 mt-2">
          {roadPhases.map((phase, idx) => {
            const Icon = phase.icon;
            return (
              <motion.div
                key={phase.name}
                initial={isStatic ? false : { opacity: 0, y: 26, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.75, delay: 0.4 + idx * 0.45 }}
                className="bg-gradient-to-b from-[#132B49] to-[#0B192C] border border-white/20 p-5 flex flex-col justify-between shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
              >
                {/* Isometric Header */}
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-white/15">
                    <div>
                      <div
                        className="font-mono-num text-[11px] font-bold tracking-[0.16em]"
                        style={{ color: phase.accent }}
                      >
                        {phase.days} · {phase.checkpoint}
                      </div>
                      <h3 className="font-display text-[26px] font-extrabold text-white leading-none mt-1">
                        {phase.name}
                      </h3>
                    </div>

                    {/* 3D Isometric Illustration Emblem */}
                    <div
                      className="w-12 h-12 flex items-center justify-center border shadow-[0_0_24px_rgba(245,130,32,0.25)]"
                      style={{
                        borderColor: phase.accent,
                        backgroundColor: `${phase.accent}20`,
                        transform: 'perspective(400px) rotateY(-12deg) rotateX(6deg)',
                      }}
                    >
                      <Icon className="w-6 h-6" style={{ color: phase.accent }} />
                    </div>
                  </div>

                  {/* Isometric Visual Elements Tagline */}
                  <div className="mt-2.5 text-[11px] font-medium text-sky-300">
                    {phase.visualCaption}
                  </div>

                  {/* Activities */}
                  <ul className="mt-3 space-y-1.5">
                    {phase.activities.map((act) => (
                      <li
                        key={act}
                        className="flex items-center gap-2.5 text-[12.5px] text-slate-100"
                      >
                        <span
                          className="w-1.5 h-1.5 shrink-0"
                          style={{ backgroundColor: phase.accent }}
                        />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Planned Milestone Box */}
                <div className="mt-3 pt-3 border-t border-white/15">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F58220]">
                    Planned Milestone (Target)
                  </div>
                  <div className="mt-0.5 font-display text-[14px] font-bold text-white">
                    {phase.milestone}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SlideShell>
  );
};
