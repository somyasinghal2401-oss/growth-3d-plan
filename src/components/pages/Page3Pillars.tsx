import React from 'react';
import { Globe, Briefcase, Users, Target } from 'lucide-react';
import { PageShell } from '../PageShell';

const pillars = [
  {
    num: '01',
    name: 'DISCOVER',
    subtitle: 'Digital Visibility and Brand Awareness',
    color: '#10243E',
    icon: Globe,
    objective:
      'Make Aggarwal Trading easier to discover for hardware and furniture businesses.',
    actions: [
      'Improve website SEO.',
      'Develop a digital wholesale catalogue.',
      'Optimise product descriptions.',
      'Improve business listings.',
      'Publish product application content.',
    ],
    owner: 'Marketing and Website Team',
    measures: [
      'Organic website traffic',
      'Product catalogue coverage',
      'Content publishing consistency',
    ],
  },
  {
    num: '02',
    name: 'CONVERT',
    subtitle: 'B2B Enquiry Quality and Conversion',
    color: '#F58220',
    icon: Briefcase,
    objective:
      'Generate relevant wholesale enquiries and improve the quotation process.',
    actions: [
      'Improve business-focused communication.',
      'Introduce enquiry qualification questions.',
      'Simplify the quotation journey.',
      'Track qualified business enquiries.',
      'Monitor quotation-to-order conversion.',
    ],
    owner: 'Marketing and Sales Team',
    measures: [
      'Qualified lead rate',
      'Enquiry response time',
      'Quotation conversion rate',
    ],
  },
  {
    num: '03',
    name: 'RETAIN',
    subtitle: 'Customer Relationships and Measurement',
    color: '#2B5B84',
    icon: Users,
    objective:
      'Develop repeat business and improve customer performance measurement.',
    actions: [
      'Establish a customer database.',
      'Introduce structured customer follow-ups.',
      'Track quotations and orders.',
      'Monitor repeat purchases.',
      'Conduct weekly performance reviews.',
    ],
    owner: 'Sales and Customer Relationship Team',
    measures: [
      'Customer tracking coverage',
      'Repeat purchase rate',
      'Follow-up completion rate',
    ],
  },
];

export const Page3Pillars: React.FC = () => {
  return (
    <PageShell
      pageNumber="03"
      sectionKicker="03 · Strategic Architecture"
      pageTitle="The Three Growth Pillars"
      pageSubtitle="Three priority growth initiatives connecting digital discovery with B2B lead conversion and long-term wholesale retention."
      theme="grey"
    >
      <div id="page-3" className="flex flex-col h-full justify-between">
        {/* Three Interconnected Pillar Columns */}
        <div className="grid grid-cols-3 gap-6 flex-1 min-h-0">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.num}
                className="bg-white border border-[#D8E0EA] flex flex-col justify-between"
              >
                {/* Top Pillar Header Band */}
                <div>
                  <div
                    className="px-5 py-3.5 text-white flex items-center justify-between"
                    style={{ backgroundColor: pillar.color }}
                  >
                    <div>
                      <div className="font-mono-num text-[10.5px] uppercase tracking-[0.16em] text-white/80">
                        Pillar {pillar.num}
                      </div>
                      <h3 className="font-display text-[22px] font-extrabold tracking-[0.05em] leading-none mt-0.5">
                        {pillar.name}
                      </h3>
                    </div>
                    <div className="w-9 h-9 bg-white/15 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" strokeWidth={1.75} />
                    </div>
                  </div>

                  {/* Subtitle & Objective */}
                  <div className="px-5 py-3.5 border-b border-[#E5EAF1]">
                    <div className="text-xs font-semibold text-[#10243E]">
                      {pillar.subtitle}
                    </div>
                    <p className="mt-1.5 text-[12.5px] leading-snug text-slate-600">
                      {pillar.objective}
                    </p>
                  </div>

                  {/* Priority Actions */}
                  <div className="px-5 py-3">
                    <div className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-400 mb-2">
                      Priority Actions
                    </div>
                    <ul className="space-y-1.5">
                      {pillar.actions.map((action, idx) => (
                        <li
                          key={action}
                          className="flex items-start gap-2.5 text-[12.5px] text-[#10243E] leading-snug"
                        >
                          <span
                            className="font-mono-num text-[10.5px] font-bold mt-0.5 shrink-0"
                            style={{ color: pillar.color }}
                          >
                            0{idx + 1}
                          </span>
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Owner and Key Measures Footer */}
                <div className="px-5 py-3 bg-[#F8FAFC] border-t border-[#E5EAF1]">
                  <div className="flex items-center justify-between text-[11px] pb-2 border-b border-[#E5EAF1]">
                    <span className="uppercase tracking-[0.1em] text-slate-400 font-semibold">
                      Suggested Owner
                    </span>
                    <span className="font-semibold text-[#10243E]">
                      {pillar.owner}
                    </span>
                  </div>
                  <div className="pt-2">
                    <span className="block text-[10px] uppercase tracking-[0.12em] text-slate-400 font-semibold mb-1">
                      Key Measures
                    </span>
                    <p className="text-[11.5px] font-medium text-slate-700 leading-snug">
                      {pillar.measures.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Converging Connector SVG Wiring All 3 Pillars to Central Objective */}
        <div className="h-9 w-full relative shrink-0" aria-hidden="true">
          <svg
            viewBox="0 0 1020 36"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            {/* Left pillar stem */}
            <path d="M165 0 V18 H510 V36" stroke="#10243E" strokeWidth="1.75" fill="none" />
            {/* Center pillar stem */}
            <path d="M510 0 V36" stroke="#F58220" strokeWidth="2" fill="none" />
            {/* Right pillar stem */}
            <path d="M855 0 V18 H510 V36" stroke="#2B5B84" strokeWidth="1.75" fill="none" />
            {/* Connection nodes */}
            <circle cx="165" cy="4" r="3.5" fill="#10243E" />
            <circle cx="510" cy="4" r="3.5" fill="#F58220" />
            <circle cx="855" cy="4" r="3.5" fill="#2B5B84" />
            <circle cx="510" cy="31" r="4" fill="#F58220" />
          </svg>
        </div>

        {/* Central Converging Objective Capstone */}
        <div className="bg-[#10243E] text-white px-7 py-3.5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3.5">
            <div className="w-8 h-8 bg-[#F58220] flex items-center justify-center shrink-0">
              <Target className="w-4 h-4 text-white" strokeWidth={2} />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.16em] text-[#F58220] font-semibold">
                Central Converging Objective
              </div>
              <div className="font-display text-lg font-bold tracking-wide text-white leading-tight">
                Sustainable B2B Growth
              </div>
            </div>
          </div>

          <div className="text-right text-[11.5px] text-slate-300">
            <span>Hardware Shop Owners</span>
            <span className="mx-2 text-[#F58220]" aria-hidden="true">·</span>
            <span>Furniture Market Dealers</span>
            <span className="mx-2 text-[#F58220]" aria-hidden="true">·</span>
            <span>Furniture Manufacturers</span>
            <span className="mx-2 text-[#F58220]" aria-hidden="true">·</span>
            <span>Wholesalers</span>
          </div>
        </div>
      </div>
    </PageShell>
  );
};
