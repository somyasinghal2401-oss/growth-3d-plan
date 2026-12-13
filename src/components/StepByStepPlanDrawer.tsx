import { useState } from 'react';
import { ArrowRight, CheckSquare, X } from 'lucide-react';
import {
  FACTORY_SCENES,
  type SceneId,
  type StationPoint,
} from '../factory/factoryData';

interface StepByStepPlanDrawerProps {
  onClose: () => void;
  onJumpToStation: (sceneId: SceneId, stationId: string) => void;
}

type PhaseTab = 'ALL' | 2 | 3 | 4;

interface PhaseStationEntry {
  sceneId: SceneId;
  phaseTitle: string;
  timeframe: string;
  station: StationPoint;
}

export function StepByStepPlanDrawer({
  onClose,
  onJumpToStation,
}: StepByStepPlanDrawerProps) {
  const [phaseTab, setPhaseTab] = useState<PhaseTab>('ALL');

  const phaseScenes = FACTORY_SCENES.filter((s) => s.id === 2 || s.id === 3 || s.id === 4);
  const allEntries: PhaseStationEntry[] = phaseScenes.flatMap((sc) =>
    sc.stations.map((station) => ({
      sceneId: sc.id,
      phaseTitle: sc.title,
      timeframe: sc.timeframe,
      station,
    }))
  );

  const visibleEntries =
    phaseTab === 'ALL'
      ? allEntries
      : allEntries.filter((entry) => entry.sceneId === phaseTab);

  return (
    <aside className="pointer-events-auto absolute top-14 right-4 bottom-20 z-30 w-[560px] max-w-[calc(100vw-2rem)] bg-[#0F141B] border border-[#38BDF8]/70 shadow-[0_24px_60px_rgba(0,0,0,0.85)] flex flex-col">
      {/* Drawer Header */}
      <div className="px-5 py-3.5 bg-[#161D26] border-b border-[#2B333E] flex items-center justify-between gap-3">
        <div>
          <p className="font-mono-num text-[10px] font-bold uppercase tracking-[0.15em] text-[#38BDF8]">
            Aggarwal Trading · Complete 90-Day Roadmap
          </p>
          <h2 className="font-display text-2xl font-extrabold uppercase tracking-wide text-[#F1F5F9] leading-none mt-1">
            Step-by-Step 90-Day Growth Plan
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold bg-[#0F141B] border border-[#2B333E] hover:border-[#FACC15] text-[#CBD5E1] hover:text-white cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
          <span>Close</span>
        </button>
      </div>

      {/* Phase Filter Tabs */}
      <div className="px-5 py-2.5 bg-[#121821] border-b border-[#2B333E] flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-num text-[10px] uppercase tracking-wider text-[#94A3B8]">
          15 Sequential Steps (Day 1 to Day 90)
        </span>
        <div className="flex items-center gap-1">
          {(
            [
              { id: 'ALL', label: 'All 15 Steps' },
              { id: 2, label: 'Days 1–30' },
              { id: 3, label: 'Days 31–60' },
              { id: 4, label: 'Days 61–90' },
            ] as Array<{ id: PhaseTab; label: string }>
          ).map((tab) => {
            const active = phaseTab === tab.id;
            return (
              <button
                key={String(tab.id)}
                type="button"
                onClick={() => setPhaseTab(tab.id)}
                className={`px-2.5 py-1 font-mono-num text-[10px] font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#FACC15] text-[#0F141B] border-[#FACC15]'
                    : 'bg-[#161D26] text-[#CBD5E1] border-[#2B333E] hover:border-[#38BDF8]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Step-by-Step Cards */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {visibleEntries.map(({ sceneId, timeframe, station }) => (
          <div
            key={station.id}
            className="bg-[#161D26] border border-[#2B333E] p-4 flex flex-col gap-2.5"
          >
            {/* Step Header */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono-num text-[10px] font-bold px-2 py-0.5 bg-[#FACC15] text-[#0F141B]">
                    STEP {String(station.stepNumber).padStart(2, '0')}
                  </span>
                  <span className="font-mono-num text-[10px] font-bold text-[#38BDF8]">
                    {station.dayRange} · {timeframe}
                  </span>
                  <span className="font-mono-num text-[10px] text-[#94A3B8]">
                    Station {station.code}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-[#F1F5F9] mt-1.5">
                  {station.label}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onJumpToStation(sceneId, station.id)}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[10.5px] font-semibold bg-[#2563EB] hover:bg-[#1D4ED8] text-white cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>View in 3D</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* Objective */}
            <p className="text-xs text-[#E2E8F0] leading-relaxed">{station.objective}</p>

            {/* Numbered Action Steps */}
            <div className="bg-[#0F141B] border border-[#2B333E] p-3 space-y-1.5">
              <p className="font-mono-num text-[9.5px] font-bold uppercase tracking-wider text-[#94A3B8]">
                Execution Actions
              </p>
              {station.actionSteps.map((act, idx) => (
                <div key={idx} className="flex items-start gap-2 text-[11.5px] text-[#CBD5E1]">
                  <span className="font-mono-num text-[10px] font-bold text-[#FACC15] mt-0.5 shrink-0">
                    {idx + 1}.
                  </span>
                  <span className="leading-snug">{act}</span>
                </div>
              ))}
            </div>

            {/* Deliverable & Owner */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
              <div className="flex items-center gap-1.5 text-[#38BDF8]">
                <CheckSquare className="w-3.5 h-3.5 shrink-0" />
                <span className="font-medium text-[#E2E8F0]">
                  <strong className="text-[#38BDF8]">Output:</strong> {station.deliverable}
                </span>
              </div>
              <span className="font-mono-num text-[10px] px-2 py-0.5 bg-[#0F141B] border border-[#2B333E] text-[#94A3B8]">
                {station.owner}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Note */}
      <div className="px-5 py-2.5 bg-[#0B1017] border-t border-[#2B333E] text-[10.5px] text-[#94A3B8] flex items-center justify-between gap-2">
        <span>Click any &ldquo;View in 3D&rdquo; button to inspect that station on the conveyor line</span>
        <span className="font-mono-num text-[#FACC15]">Proposed 90-Day Plan</span>
      </div>
    </aside>
  );
}
