import { useEffect, useState } from 'react';
import {
  EXECUTION_TIMELINE_13_WEEKS,
  PROPOSED_KPI_TARGETS,
  type TimelineWeekItem,
} from '../factory/factoryData';

type PhaseFilter = 'ALL' | 'Days 1-30' | 'Days 31-60' | 'Days 61-90';

export function ControlRoomPanel() {
  const [progress, setProgress] = useState(0);
  const [phaseFilter, setPhaseFilter] = useState<PhaseFilter>('ALL');

  // Smoothly animate KPI numbers from 0 to target on Scene 5 entry
  useEffect(() => {
    let rafId = 0;
    const start = performance.now();
    const duration = 1150;

    const animate = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased);
      if (t < 1) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    rafId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const filteredWeeks: TimelineWeekItem[] =
    phaseFilter === 'ALL'
      ? EXECUTION_TIMELINE_13_WEEKS
      : EXECUTION_TIMELINE_13_WEEKS.filter((w) => w.phase === phaseFilter);

  return (
    <aside className="pointer-events-auto absolute right-5 top-16 bottom-24 z-20 w-[500px] max-w-[calc(100vw-2.5rem)] bg-[#0F141B]/95 border border-[#2563EB]/65 flex flex-col shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#2B333E] bg-[#161D26] flex items-center justify-between gap-3">
        <div>
          <p className="font-mono-num text-[10px] font-semibold uppercase tracking-[0.14em] text-[#38BDF8]">
            Scene 5 Telemetry Console
          </p>
          <h3 className="font-display text-lg font-bold uppercase tracking-wide text-[#F1F5F9]">
            Proposed 90-Day Targets &amp; 13-Week Plan
          </h3>
        </div>
        <span className="font-mono-num text-[10px] font-semibold uppercase tracking-wider px-2 py-1 bg-[#FACC15]/15 text-[#FACC15] border border-[#FACC15]/40 whitespace-nowrap">
          Proposed Targets
        </span>
      </div>

      {/* 6 Proposed KPI Animated Counters */}
      <div className="p-3.5 border-b border-[#2B333E] grid grid-cols-3 gap-2.5">
        {PROPOSED_KPI_TARGETS.map((kpi) => {
          const val = Math.round(kpi.numericValue * progress);
          return (
            <div
              key={kpi.id}
              className="bg-[#161D26] border border-[#2B333E] p-2.5 flex flex-col justify-between"
            >
              <div className="flex items-baseline justify-between gap-1">
                <span className="font-mono-num text-2xl font-bold text-[#FACC15] leading-none">
                  {val}
                  {kpi.suffix}
                </span>
                <span className="font-mono-num text-[9px] uppercase text-[#38BDF8]">
                  {kpi.unitLabel}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] font-semibold text-[#F1F5F9] leading-tight">
                {kpi.title}
              </p>
            </div>
          );
        })}
      </div>

      {/* 13-Week Execution Timeline Filter & Table */}
      <div className="px-3.5 py-2.5 border-b border-[#2B333E] flex items-center justify-between gap-2 bg-[#121821]">
        <span className="font-mono-num text-[10px] uppercase tracking-wider text-[#94A3B8]">
          13-Week Execution Schedule
        </span>
        <div className="flex items-center gap-1">
          {(['ALL', 'Days 1-30', 'Days 31-60', 'Days 61-90'] as PhaseFilter[]).map((tab) => {
            const active = phaseFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setPhaseFilter(tab)}
                className={`px-2 py-0.5 text-[10px] font-mono-num font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#2563EB] text-white border-[#38BDF8]'
                    : 'bg-[#161D26] text-[#94A3B8] border-[#2B333E] hover:text-[#F1F5F9]'
                }`}
              >
                {tab === 'ALL' ? 'All 13W' : tab}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3.5 py-2.5 space-y-2">
        {filteredWeeks.map((item) => (
          <div
            key={item.week}
            className="bg-[#161D26] border-l-2 border-[#38BDF8] border-y border-r border-y-[#2B333E] border-r-[#2B333E] px-3 py-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono-num text-[11px] font-bold text-[#FACC15]">
                  W{String(item.week).padStart(2, '0')}
                </span>
                <span className="font-mono-num text-[10px] font-semibold text-[#38BDF8]">
                  {item.dayWindow} · {item.department}
                </span>
              </div>
              <span className="text-[10px] font-medium text-[#CBD5E1] whitespace-nowrap">
                {item.team}
              </span>
            </div>
            <p className="mt-1 text-[11.5px] font-semibold text-[#F1F5F9] leading-snug">
              {item.activity}
            </p>
            <div className="mt-1.5 space-y-0.5 pl-1">
              {item.steps.map((st, idx) => (
                <p key={idx} className="text-[10.5px] text-[#CBD5E1] leading-snug">
                  <span className="font-mono-num text-[#FACC15] mr-1">{idx + 1}.</span>
                  {st}
                </p>
              ))}
            </div>
            <p className="mt-1.5 font-mono-num text-[10px] text-[#38BDF8]">
              Deliverable: <span className="text-[#E2E8F0]">{item.deliverable}</span>
            </p>
          </div>
        ))}
      </div>

      {/* Disclosure Footnote */}
      <div className="px-4 py-2 border-t border-[#2B333E] bg-[#0B1017] text-[10px] text-[#94A3B8] flex items-center justify-between gap-2">
        <span>Conceptual 3D factory telemetry illustration</span>
        <span className="font-mono-num text-[#38BDF8]">All metrics are proposed targets</span>
      </div>
    </aside>
  );
}
