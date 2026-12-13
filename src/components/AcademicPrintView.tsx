import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import {
  CATALOG_PRODUCTS,
  EXECUTION_TIMELINE_13_WEEKS,
  FACTORY_SCENES,
  LOGO_CROP_STYLE,
  PROPOSED_KPI_TARGETS,
  UPLOADED_INFOGRAPHIC_SRC,
  type StationPoint,
} from '../factory/factoryData';

interface AcademicPrintViewProps {
  onBackTo3D: () => void;
}

const PAGE_W = 1123;
const PAGE_H = 794;

function computeScale(): number {
  if (typeof window === 'undefined') return 0.85;
  return Math.min(1, Math.max(0.32, (window.innerWidth - 48) / PAGE_W));
}

interface StepTableProps {
  stations: StationPoint[];
}

function StepBreakdownCards({ stations }: StepTableProps) {
  return (
    <div className="grid grid-cols-5 gap-2.5">
      {stations.map((st) => (
        <div
          key={st.id}
          className="bg-white border border-[#CBD5E1] p-2.5 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-1">
              <span className="font-mono-num text-[10px] font-bold px-1.5 py-0.5 bg-[#0F141B] text-[#FACC15]">
                STEP {String(st.stepNumber).padStart(2, '0')}
              </span>
              <span className="font-mono-num text-[9.5px] font-bold text-[#2563EB]">
                {st.dayRange}
              </span>
            </div>
            <h4 className="font-display text-base font-bold uppercase text-[#0F141B] leading-tight mt-1.5">
              {st.label}
            </h4>
            <p className="text-[9.5px] text-[#475569] leading-snug mt-1">{st.objective}</p>
            <div className="mt-2 space-y-1 border-t border-[#F1F5F9] pt-1.5">
              {st.actionSteps.map((act, idx) => (
                <p key={idx} className="text-[9.5px] text-[#0F141B] leading-snug">
                  <span className="font-mono-num font-bold text-[#2563EB] mr-1">{idx + 1}.</span>
                  {act}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-2 pt-1.5 border-t border-[#E2E8F0]">
            <p className="text-[9px] text-[#334155] leading-tight">
              <strong className="text-[#0F141B]">Output:</strong> {st.deliverable}
            </p>
            <p className="font-mono-num text-[8.5px] font-semibold text-[#2563EB] mt-1">
              {st.owner}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function AcademicPrintView({ onBackTo3D }: AcademicPrintViewProps) {
  const [scale, setScale] = useState<number>(computeScale);
  const [pdfStatus, setPdfStatus] = useState<string | null>(null);
  const pageRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const onResize = () => setScale(computeScale());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const scene2 = FACTORY_SCENES.find((s) => s.id === 2)!;
  const scene3 = FACTORY_SCENES.find((s) => s.id === 3)!;
  const scene4 = FACTORY_SCENES.find((s) => s.id === 4)!;

  const handleDownloadPdf = async () => {
    if (pdfStatus) return;
    try {
      setPdfStatus('Preparing A4 PDF...');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
        compress: true,
      });

      for (let i = 0; i < pageRefs.current.length; i++) {
        const node = pageRefs.current[i];
        if (!node) continue;
        setPdfStatus(`Rendering Sheet ${i + 1} of ${pageRefs.current.length}...`);
        const dataUrl = await toPng(node, {
          pixelRatio: 2,
          width: PAGE_W,
          height: PAGE_H,
          backgroundColor: '#F8FAFC',
          style: {
            transform: 'none',
            transformOrigin: 'top left',
          },
        });
        if (i > 0) pdf.addPage('a4', 'landscape');
        pdf.addImage(dataUrl, 'PNG', 0, 0, 297, 210, undefined, 'FAST');
      }

      pdf.save('Aggarwal_Trading_The_Growth_Factory_90_Day_Plan.pdf');
      setPdfStatus(null);
    } catch {
      setPdfStatus(null);
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-[#161D26] text-[#0F141B] flex flex-col">
      {/* Screen-Only Print Toolbar */}
      <header className="print:hidden sticky top-0 z-40 bg-[#0F141B] border-b border-[#2B333E] text-[#F1F5F9] px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBackTo3D}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold bg-[#1E293B] hover:bg-[#334155] border border-[#334155] text-[#F1F5F9] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to 3D Factory</span>
          </button>
          <div>
            <p className="font-display text-base font-bold uppercase tracking-wide text-[#F1F5F9]">
              THE GROWTH FACTORY · Print-Friendly Academic Document
            </p>
            <p className="text-[11px] text-[#94A3B8]">
              4 A4 Landscape Sheets · Step-by-Step 90-Day Growth Plan for Aggarwal Trading
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#1E293B] hover:bg-[#334155] border border-[#334155] text-[#F1F5F9] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Browser Print</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={Boolean(pdfStatus)}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold bg-[#FACC15] hover:bg-[#FDE047] text-[#0F141B] disabled:opacity-70 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{pdfStatus ?? 'Download Academic PDF'}</span>
          </button>
        </div>
      </header>

      {/* Multi-Page A4 Landscape Academic Booklet */}
      <main className="flex-1 py-8 px-6 print:p-0 flex flex-col items-center gap-8 print:gap-0">
        {/* SHEET 1: Executive Overview, Brand Identity & Product Portfolio */}
        <div
          className="shadow-[0_20px_60px_rgba(0,0,0,0.55)] print:shadow-none"
          style={{
            width: `${PAGE_W * scale}px`,
            height: `${PAGE_H * scale}px`,
          }}
        >
          <div
            ref={(el) => {
              pageRefs.current[0] = el;
            }}
            className="academic-page p-10 flex flex-col justify-between bg-[#F8FAFC]"
            style={{
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          >
            <div>
              <div className="flex items-start justify-between border-b-2 border-[#0F141B] pb-5">
                <div className="flex items-center gap-5">
                  <div className="w-28 h-20 bg-white border border-[#CBD5E1] overflow-hidden relative shrink-0">
                    <img
                      src={UPLOADED_INFOGRAPHIC_SRC}
                      alt="Aggarwal Trading Original Logo"
                      className="absolute max-w-none pointer-events-none"
                      style={LOGO_CROP_STYLE}
                    />
                  </div>
                  <div>
                    <p className="font-mono-num text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                      PGDM Growth Marketing Strategy Deliverable · Academic Print Edition
                    </p>
                    <h1 className="font-display text-5xl font-extrabold uppercase tracking-tight text-[#0F141B] leading-none mt-1">
                      THE GROWTH FACTORY
                    </h1>
                    <p className="text-sm font-semibold text-[#334155] mt-1">
                      Aggarwal Trading | 90-Day Growth Plan · Where Trust Begins
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-block font-mono-num text-[11px] font-bold uppercase tracking-wider px-3 py-1 bg-[#0F141B] text-[#FACC15]">
                    Sheet 01 / 04
                  </span>
                  <p className="font-mono-num text-[11px] text-[#475569] mt-2">
                    Concept: Industrial 3D Metaphor
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-12 gap-6">
                <div className="col-span-7 bg-[#0F141B] text-[#F1F5F9] p-6 border-l-4 border-[#FACC15]">
                  <p className="font-mono-num text-[10px] font-bold uppercase tracking-[0.14em] text-[#38BDF8]">
                    Strategic Premise
                  </p>
                  <h2 className="font-display text-3xl font-bold uppercase tracking-wide mt-1">
                    BUILD. TEST. GROW. · 90 DAYS. ONE GROWTH FACTORY.
                  </h2>
                  <p className="text-xs text-[#CBD5E1] leading-relaxed mt-3">
                    The Growth Factory translates Aggarwal Trading&apos;s 90-day B2B growth plan into
                    15 sequential execution steps organized across three operational departments.
                    Each six-day station moves hardware shop owners and furniture businesses from
                    initial online discovery through structured quotation handling into repeat wholesale
                    orders.
                  </p>
                  <div className="mt-5 grid grid-cols-3 gap-3">
                    <div className="bg-[#161D26] border border-[#2B333E] p-3">
                      <p className="font-mono-num text-[10px] font-bold text-[#FACC15]">
                        DAYS 1–30 · STEPS 01–05
                      </p>
                      <p className="font-display text-lg font-bold uppercase text-white mt-0.5">
                        Production
                      </p>
                      <p className="text-[11px] text-[#94A3B8] mt-1">
                        Website, SEO, digital catalogue, database, and lead tracking
                      </p>
                    </div>
                    <div className="bg-[#161D26] border border-[#2B333E] p-3">
                      <p className="font-mono-num text-[10px] font-bold text-[#38BDF8]">
                        DAYS 31–60 · STEPS 06–10
                      </p>
                      <p className="font-display text-lg font-bold uppercase text-white mt-0.5">
                        Quality Control
                      </p>
                      <p className="text-[11px] text-[#94A3B8] mt-1">
                        Messaging tests, content checks, qualification, and quotations
                      </p>
                    </div>
                    <div className="bg-[#161D26] border border-[#2B333E] p-3">
                      <p className="font-mono-num text-[10px] font-bold text-[#F58220]">
                        DAYS 61–90 · STEPS 11–15
                      </p>
                      <p className="font-display text-lg font-bold uppercase text-white mt-0.5">
                        Dispatch
                      </p>
                      <p className="text-[11px] text-[#94A3B8] mt-1">
                        Optimisation, conversion tracking, CRM, and repeat-order scale
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-span-5 bg-white border border-[#CBD5E1] p-5 flex flex-col justify-between">
                  <div>
                    <p className="font-mono-num text-[10px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                      Core Product Portfolio (Actual Photographs)
                    </p>
                    <div className="mt-3 space-y-2.5">
                      {CATALOG_PRODUCTS.map((prod) => (
                        <div
                          key={prod.id}
                          className="flex items-center gap-3.5 border border-[#E2E8F0] p-2 bg-[#F8FAFC]"
                        >
                          <div className="w-16 h-14 bg-white border border-[#CBD5E1] overflow-hidden relative shrink-0">
                            <img
                              src={UPLOADED_INFOGRAPHIC_SRC}
                              alt={prod.name}
                              className="absolute max-w-none pointer-events-none"
                              style={prod.cropStyle}
                            />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#0F141B]">{prod.name}</p>
                            <p className="text-[11px] text-[#475569]">{prod.application}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[#CBD5E1] pt-3 flex items-center justify-between gap-4 text-[11px] text-[#475569]">
              <p>
                <strong className="text-[#0F141B]">Methodological Note:</strong> The 3D industrial
                factory environment is a conceptual illustration created to explain the 90-day growth
                workflow rather than verified physical plant infrastructure.
              </p>
              <span className="font-mono-num font-semibold text-[#0F141B] whitespace-nowrap">
                Aggarwal Trading · PGDM Strategy
              </span>
            </div>
          </div>
        </div>

        {/* SHEET 2: Step-by-Step Playbook Part A — Days 1–30 (Steps 01–05) & Days 31–60 (Steps 06–10) */}
        <div
          className="shadow-[0_20px_60px_rgba(0,0,0,0.55)] print:shadow-none"
          style={{
            width: `${PAGE_W * scale}px`,
            height: `${PAGE_H * scale}px`,
          }}
        >
          <div
            ref={(el) => {
              pageRefs.current[1] = el;
            }}
            className="academic-page p-8 flex flex-col justify-between bg-[#F8FAFC]"
            style={{
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          >
            <div>
              <div className="flex items-center justify-between border-b-2 border-[#0F141B] pb-3">
                <div>
                  <p className="font-mono-num text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                    Step-by-Step Execution Playbook · Part 1 of 2
                  </p>
                  <h2 className="font-display text-3xl font-extrabold uppercase text-[#0F141B] leading-none mt-0.5">
                    Phase 1 (Days 1–30) &amp; Phase 2 (Days 31–60) Detailed Steps
                  </h2>
                </div>
                <span className="font-mono-num text-[11px] font-bold uppercase tracking-wider px-3 py-1 bg-[#0F141B] text-[#FACC15]">
                  Sheet 02 / 04
                </span>
              </div>

              {/* Phase 1 */}
              <div className="mt-3.5">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-display text-lg font-bold uppercase text-[#0F141B]">
                    Phase 1 · Production Department (Days 1–30): Digital Infrastructure Build
                  </span>
                  <span className="font-mono-num text-[10px] font-bold px-2 py-0.5 bg-[#FACC15] text-[#0F141B]">
                    STEPS 01 – 05
                  </span>
                </div>
                <StepBreakdownCards stations={scene2.stations} />
              </div>

              {/* Phase 2 */}
              <div className="mt-4">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-display text-lg font-bold uppercase text-[#0F141B]">
                    Phase 2 · Quality Control Department (Days 31–60): Testing &amp; Qualification
                  </span>
                  <span className="font-mono-num text-[10px] font-bold px-2 py-0.5 bg-[#2563EB] text-white">
                    STEPS 06 – 10
                  </span>
                </div>
                <StepBreakdownCards stations={scene3.stations} />
              </div>
            </div>

            <div className="border-t border-[#CBD5E1] pt-2.5 flex items-center justify-between text-[10.5px] text-[#475569]">
              <span>Each station spans a focused six-day execution sprint with a clear output and team owner</span>
              <span className="font-mono-num font-semibold text-[#0F141B]">
                Aggarwal Trading · Steps 01–10
              </span>
            </div>
          </div>
        </div>

        {/* SHEET 3: Step-by-Step Playbook Part B — Days 61–90 (Steps 11–15) & 6-Scene 3D Map */}
        <div
          className="shadow-[0_20px_60px_rgba(0,0,0,0.55)] print:shadow-none"
          style={{
            width: `${PAGE_W * scale}px`,
            height: `${PAGE_H * scale}px`,
          }}
        >
          <div
            ref={(el) => {
              pageRefs.current[2] = el;
            }}
            className="academic-page p-8 flex flex-col justify-between bg-[#F8FAFC]"
            style={{
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          >
            <div>
              <div className="flex items-center justify-between border-b-2 border-[#0F141B] pb-3">
                <div>
                  <p className="font-mono-num text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                    Step-by-Step Execution Playbook · Part 2 of 2
                  </p>
                  <h2 className="font-display text-3xl font-extrabold uppercase text-[#0F141B] leading-none mt-0.5">
                    Phase 3 (Days 61–90) Detailed Steps &amp; 3D Factory Walkthrough
                  </h2>
                </div>
                <span className="font-mono-num text-[11px] font-bold uppercase tracking-wider px-3 py-1 bg-[#0F141B] text-[#FACC15]">
                  Sheet 03 / 04
                </span>
              </div>

              {/* Phase 3 */}
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-display text-lg font-bold uppercase text-[#0F141B]">
                    Phase 3 · Packaging &amp; Dispatch Department (Days 61–90): Conversion &amp; Retention Scale
                  </span>
                  <span className="font-mono-num text-[10px] font-bold px-2 py-0.5 bg-[#F58220] text-white">
                    STEPS 11 – 15
                  </span>
                </div>
                <StepBreakdownCards stations={scene4.stations} />
              </div>

              {/* Six-Scene 3D Factory Architectural Summary */}
              <div className="mt-5">
                <p className="font-display text-lg font-bold uppercase text-[#0F141B] mb-2">
                  Conceptual 3D Factory Sequence (Scenes 01 – 06)
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {FACTORY_SCENES.map((sc) => (
                    <div key={sc.id} className="bg-white border border-[#CBD5E1] p-3">
                      <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-1.5">
                        <span className="font-mono-num text-[10px] font-bold text-[#2563EB]">
                          SCENE 0{sc.id}
                        </span>
                        <span className="font-mono-num text-[9.5px] font-bold px-1.5 py-0.5 bg-[#0F141B] text-[#FACC15]">
                          {sc.timeframe}
                        </span>
                      </div>
                      <p className="font-display text-base font-bold uppercase text-[#0F141B] mt-1.5">
                        {sc.title}
                      </p>
                      <p className="text-[10px] text-[#334155] leading-snug mt-1">{sc.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#CBD5E1] pt-2.5 flex items-center justify-between text-[10.5px] text-[#475569]">
              <span>Days 61–90 complete the growth loop from lead optimisation to repeat wholesale orders</span>
              <span className="font-mono-num font-semibold text-[#0F141B]">
                Aggarwal Trading · Steps 11–15
              </span>
            </div>
          </div>
        </div>

        {/* SHEET 4: Control Room Proposed Targets & 13-Week Step-by-Step Execution Schedule */}
        <div
          className="shadow-[0_20px_60px_rgba(0,0,0,0.55)] print:shadow-none"
          style={{
            width: `${PAGE_W * scale}px`,
            height: `${PAGE_H * scale}px`,
          }}
        >
          <div
            ref={(el) => {
              pageRefs.current[3] = el;
            }}
            className="academic-page p-8 flex flex-col justify-between bg-[#F8FAFC]"
            style={{
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          >
            <div>
              <div className="flex items-center justify-between border-b-2 border-[#0F141B] pb-3">
                <div>
                  <p className="font-mono-num text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                    Scene 5 Control Room Governance
                  </p>
                  <h2 className="font-display text-3xl font-extrabold uppercase text-[#0F141B] leading-none mt-0.5">
                    Proposed 90-Day Targets &amp; 13-Week Step-by-Step Schedule
                  </h2>
                </div>
                <span className="font-mono-num text-[11px] font-bold uppercase tracking-wider px-3 py-1 bg-[#0F141B] text-[#FACC15]">
                  Sheet 04 / 04
                </span>
              </div>

              {/* 6 Proposed Targets Row */}
              <div className="mt-3 grid grid-cols-6 gap-2.5">
                {PROPOSED_KPI_TARGETS.map((kpi) => (
                  <div key={kpi.id} className="bg-[#0F141B] text-white p-2.5 border-t-2 border-[#FACC15]">
                    <p className="font-mono-num text-xl font-bold text-[#FACC15] leading-none">
                      {kpi.numericValue}
                      {kpi.suffix}
                    </p>
                    <p className="text-[10.5px] font-bold text-white mt-1 leading-tight">
                      {kpi.title}
                    </p>
                    <p className="text-[9px] text-[#94A3B8] mt-0.5 leading-tight">{kpi.detail}</p>
                  </div>
                ))}
              </div>

              {/* 13-Week Step-by-Step Execution Table */}
              <div className="mt-3 border border-[#CBD5E1] bg-white">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0F141B] text-[#FACC15] font-mono-num text-[9.5px] uppercase">
                      <th className="py-1.5 px-2 w-12">Wk</th>
                      <th className="py-1.5 px-2 w-20">Days</th>
                      <th className="py-1.5 px-2 w-24">Dept</th>
                      <th className="py-1.5 px-2">Key Action Steps &amp; Execution Focus</th>
                      <th className="py-1.5 px-2 w-44">Weekly Deliverable</th>
                      <th className="py-1.5 px-2 w-36">Team</th>
                    </tr>
                  </thead>
                  <tbody className="text-[9.5px] divide-y divide-[#E2E8F0]">
                    {EXECUTION_TIMELINE_13_WEEKS.map((w) => (
                      <tr key={w.week} className={w.week % 2 === 0 ? 'bg-[#F8FAFC]' : 'bg-white'}>
                        <td className="py-1 px-2 font-mono-num font-bold text-[#0F141B]">
                          W{String(w.week).padStart(2, '0')}
                        </td>
                        <td className="py-1 px-2 font-mono-num text-[#2563EB] font-semibold whitespace-nowrap">
                          {w.dayWindow}
                        </td>
                        <td className="py-1 px-2 font-semibold text-[#334155] whitespace-nowrap">
                          {w.department}
                        </td>
                        <td className="py-1 px-2 text-[#0F141B] leading-tight">
                          <span className="font-semibold">{w.activity}:</span> {w.steps.join(' ')}
                        </td>
                        <td className="py-1 px-2 font-medium text-[#1E293B] leading-tight">
                          {w.deliverable}
                        </td>
                        <td className="py-1 px-2 font-medium text-[#475569]">{w.team}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="border-t border-[#CBD5E1] pt-2 flex items-center justify-between text-[10px] text-[#475569]">
              <p>
                <strong className="text-[#0F141B]">Target Disclosure:</strong> All numeric figures
                above represent proposed 90-day operational targets for academic evaluation and are
                not historical performance claims.
              </p>
              <span className="font-display text-sm font-bold uppercase tracking-wider text-[#0F141B] whitespace-nowrap">
                BUILD. TEST. GROW. · 90 DAYS. ONE GROWTH FACTORY.
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
