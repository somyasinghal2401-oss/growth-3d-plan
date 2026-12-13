import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  FileText,
  ListOrdered,
  Orbit,
  Package,
  Pause,
  Play,
  Video,
} from 'lucide-react';
import { FactoryCanvas } from './factory/FactoryCanvas';
import {
  CATALOG_PRODUCTS,
  FACTORY_SCENES,
  LOGO_CROP_STYLE,
  UPLOADED_INFOGRAPHIC_SRC,
  type SceneId,
} from './factory/factoryData';
import { ControlRoomPanel } from './components/ControlRoomPanel';
import { AcademicPrintView } from './components/AcademicPrintView';
import { StepByStepPlanDrawer } from './components/StepByStepPlanDrawer';

export default function App() {
  const [viewMode, setViewMode] = useState<'3d' | 'print'>('3d');
  const [activeSceneId, setActiveSceneId] = useState<SceneId>(1);
  const [selectedStationId, setSelectedStationId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [cameraMode, setCameraMode] = useState<'cinema' | 'orbit'>('cinema');
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [showCatalogTray, setShowCatalogTray] = useState<boolean>(false);
  const [showStepDrawer, setShowStepDrawer] = useState<boolean>(false);

  const activeScene = useMemo(
    () => FACTORY_SCENES.find((s) => s.id === activeSceneId) ?? FACTORY_SCENES[0],
    [activeSceneId]
  );

  // Sync selected station whenever scene changes
  useEffect(() => {
    if (activeScene.stations.length === 0) {
      setSelectedStationId(null);
    } else if (!activeScene.stations.some((st) => st.id === selectedStationId)) {
      setSelectedStationId(activeScene.stations[0].id);
    }
  }, [activeScene, selectedStationId]);

  const activeStation = useMemo(() => {
    if (activeScene.stations.length === 0) return null;
    return (
      activeScene.stations.find((st) => st.id === selectedStationId) ?? activeScene.stations[0]
    );
  }, [activeScene, selectedStationId]);

  // Automatic sequential tour across Scenes 1 -> 6 when playing in Cinema mode
  useEffect(() => {
    if (viewMode !== '3d' || !isPlaying || cameraMode !== 'cinema' || showStepDrawer) return;
    const timer = window.setTimeout(() => {
      setActiveSceneId((prev) => (prev >= 6 ? 1 : ((prev + 1) as SceneId)));
    }, activeScene.durationMs);
    return () => window.clearTimeout(timer);
  }, [viewMode, isPlaying, cameraMode, activeSceneId, activeScene.durationMs, showStepDrawer]);

  const handleStepNavigation = (delta: -1 | 1) => {
    if (activeScene.stations.length === 0 || !activeStation) return;
    const idx = activeScene.stations.findIndex((s) => s.id === activeStation.id);
    const nextIdx = (idx + delta + activeScene.stations.length) % activeScene.stations.length;
    setSelectedStationId(activeScene.stations[nextIdx].id);
  };

  if (viewMode === 'print') {
    return <AcademicPrintView onBackTo3D={() => setViewMode('3d')} />;
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0F141B] text-[#F1F5F9] select-none">
      {/* Full-Viewport Isolated Three.js 3D Factory Stage */}
      <FactoryCanvas
        activeSceneId={activeSceneId}
        isPlaying={isPlaying}
        cameraMode={cameraMode}
        selectedStationId={selectedStationId}
        onSelectStation={(stationId) => {
          setSelectedStationId(stationId);
          setIsPlaying(false);
        }}
        onUserOrbitStart={() => setCameraMode('orbit')}
      />

      {/* Minimal Solid-Graphite Top Bar (Zero backdrop-blur over WebGL) */}
      <header className="pointer-events-auto absolute top-0 inset-x-0 z-30 h-12 bg-[#0F141B] border-b border-[#2B333E] px-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-12 h-8 bg-white border border-[#2B333E] overflow-hidden relative shrink-0">
            <img
              src={UPLOADED_INFOGRAPHIC_SRC}
              alt="Aggarwal Trading Logo"
              className="absolute max-w-none pointer-events-none"
              style={LOGO_CROP_STYLE}
            />
          </div>
          <div className="flex items-baseline gap-2.5 truncate">
            <span className="font-display text-lg font-extrabold uppercase tracking-wider text-[#F1F5F9]">
              THE GROWTH FACTORY
            </span>
            <span className="hidden sm:inline text-xs font-medium text-[#94A3B8]">
              Aggarwal Trading | 90-Day Growth Plan
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <span className="hidden lg:inline-block font-mono-num text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#161D26] border border-[#2B333E] text-[#94A3B8]">
            Conceptual 3D Illustration
          </span>
          <button
            type="button"
            onClick={() => {
              setShowStepDrawer((v) => !v);
              setShowCatalogTray(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              showStepDrawer
                ? 'bg-[#2563EB] border-[#38BDF8] text-white'
                : 'bg-[#161D26] border-[#2B333E] text-[#F1F5F9] hover:border-[#38BDF8]'
            }`}
          >
            <ListOrdered className="w-3.5 h-3.5 text-[#FACC15]" />
            <span>90-Day Step-by-Step Plan</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setShowCatalogTray((v) => !v);
              setShowStepDrawer(false);
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              showCatalogTray
                ? 'bg-[#2563EB] border-[#38BDF8] text-white'
                : 'bg-[#161D26] border-[#2B333E] text-[#E2E8F0] hover:border-[#38BDF8]'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Real Products</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('print')}
            className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold bg-[#FACC15] hover:bg-[#FDE047] text-[#0F141B] transition-colors cursor-pointer whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Academic Print / PDF</span>
          </button>
        </div>
      </header>

      {/* Top-Left Non-Occluding Scene Narrative + Interactive Step-by-Step Panel */}
      <section className="pointer-events-auto absolute top-16 left-5 z-20 w-[370px] max-w-[calc(100vw-2.5rem)] max-h-[calc(100vh-7.5rem)] overflow-y-auto bg-[#0F141B]/95 border border-[#2B333E] p-4 shadow-[0_14px_36px_rgba(0,0,0,0.65)]">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-num text-[10px] font-bold uppercase tracking-[0.14em] text-[#38BDF8]">
            Scene 0{activeScene.id} / 06 · {activeScene.department}
          </span>
          <span className="font-mono-num text-[10px] font-bold uppercase px-2 py-0.5 bg-[#FACC15] text-[#0F141B]">
            {activeScene.timeframe}
          </span>
        </div>

        <h1 className="font-display text-2xl font-extrabold uppercase tracking-wide text-[#F1F5F9] mt-1.5 leading-none">
          {activeScene.title}
        </h1>

        <p className="text-xs text-[#CBD5E1] leading-relaxed mt-2">{activeScene.summary}</p>

        {/* Interactive Step Selector & Elaborated Step Breakdown for Scenes 2, 3, and 4 */}
        {activeScene.stations.length > 0 && activeStation && (
          <div className="mt-3 pt-3 border-t border-[#2B333E]">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono-num text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                Step-by-Step Stations
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleStepNavigation(-1)}
                  className="p-1 bg-[#161D26] border border-[#2B333E] hover:border-[#38BDF8] text-[#CBD5E1] cursor-pointer"
                  aria-label="Previous station step"
                >
                  <ChevronLeft className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStepNavigation(1)}
                  className="p-1 bg-[#161D26] border border-[#2B333E] hover:border-[#38BDF8] text-[#CBD5E1] cursor-pointer"
                  aria-label="Next station step"
                >
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-1">
              {activeScene.stations.map((st) => {
                const isSelected = st.id === activeStation.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSelectedStationId(st.id)}
                    className={`w-full text-left px-2.5 py-1.5 border transition-colors cursor-pointer flex items-center justify-between gap-2 text-[11px] ${
                      isSelected
                        ? 'bg-[#2563EB]/25 border-[#38BDF8] text-white'
                        : 'bg-[#161D26] border-[#2B333E] text-[#CBD5E1] hover:border-[#475569]'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono-num text-[10px] font-bold text-[#FACC15] shrink-0">
                        S{String(st.stepNumber).padStart(2, '0')}
                      </span>
                      <span className="font-medium truncate">{st.label}</span>
                    </div>
                    <span className="font-mono-num text-[9.5px] text-[#38BDF8] shrink-0">
                      {st.dayRange}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Step Detailed Execution Card */}
            <div className="mt-3 bg-[#161D26] border-l-2 border-[#FACC15] border-y border-r border-y-[#2B333E] border-r-[#2B333E] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-num text-[10px] font-bold uppercase text-[#FACC15]">
                  Step {String(activeStation.stepNumber).padStart(2, '0')} · {activeStation.dayRange}
                </span>
                <span className="font-mono-num text-[9.5px] text-[#94A3B8]">
                  {activeStation.owner}
                </span>
              </div>
              <p className="text-xs font-bold text-[#F1F5F9] mt-1">{activeStation.label}</p>
              <p className="text-[11px] text-[#CBD5E1] leading-snug mt-1">
                {activeStation.objective}
              </p>

              <div className="mt-2 space-y-1 border-t border-[#2B333E] pt-2">
                {activeStation.actionSteps.map((act, idx) => (
                  <p key={idx} className="text-[11px] text-[#E2E8F0] leading-snug">
                    <span className="font-mono-num font-bold text-[#FACC15] mr-1.5">
                      {idx + 1}.
                    </span>
                    {act}
                  </p>
                ))}
              </div>

              <p className="mt-2 pt-1.5 border-t border-[#2B333E] text-[10.5px] text-[#38BDF8]">
                <strong className="font-mono-num uppercase">Output:</strong>{' '}
                <span className="text-[#F1F5F9]">{activeStation.deliverable}</span>
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Scene 1 Brand & Title Reveal Banner (Non-blocking upper-right) */}
      {activeSceneId === 1 && !showStepDrawer && (
        <div className="pointer-events-none absolute top-16 right-5 z-20 bg-[#0F141B]/95 border border-[#FACC15]/60 px-5 py-4 shadow-[0_16px_40px_rgba(0,0,0,0.7)] max-w-sm">
          <div className="flex items-center gap-3.5">
            <div className="w-16 h-12 bg-white border border-[#2B333E] overflow-hidden relative shrink-0">
              <img
                src={UPLOADED_INFOGRAPHIC_SRC}
                alt="Aggarwal Trading Brand Logo"
                className="absolute max-w-none"
                style={LOGO_CROP_STYLE}
              />
            </div>
            <div>
              <p className="font-mono-num text-[10px] font-bold uppercase tracking-[0.16em] text-[#38BDF8]">
                Aggarwal Trading · Where Trust Begins
              </p>
              <p className="font-display text-2xl font-extrabold uppercase tracking-wide text-[#FACC15] leading-none mt-1">
                THE GROWTH FACTORY
              </p>
              <p className="text-[11px] text-[#CBD5E1] mt-1">
                90-Day Growth Plan · Doors Opening &amp; Line Startup
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Scene 5 Control Room Telemetry + 13-Week Timeline Overlay */}
      {activeSceneId === 5 && !showStepDrawer && <ControlRoomPanel />}

      {/* Scene 6 Final Reveal Hero Typographic Lockup (Framed cleanly above factory floor) */}
      {activeSceneId === 6 && !showStepDrawer && (
        <div className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 z-20 bg-[#0F141B]/92 border border-[#FACC15]/70 px-7 py-3.5 text-center shadow-[0_18px_48px_rgba(0,0,0,0.75)]">
          <p className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[0.08em] text-[#FACC15] leading-none">
            BUILD. TEST. GROW.
          </p>
          <p className="font-mono-num text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#F1F5F9] mt-1.5">
            90 DAYS. ONE GROWTH FACTORY.
          </p>
        </div>
      )}

      {/* Full Step-by-Step 90-Day Plan Drawer */}
      {showStepDrawer && (
        <StepByStepPlanDrawer
          onClose={() => setShowStepDrawer(false)}
          onJumpToStation={(sceneId, stationId) => {
            setActiveSceneId(sceneId);
            setSelectedStationId(stationId);
            setCameraMode('cinema');
            setIsPlaying(false);
            setShowStepDrawer(false);
          }}
        />
      )}

      {/* Optional Bottom-Right Real Catalog Product Reference Drawer */}
      {showCatalogTray && !showStepDrawer && (
        <aside className="pointer-events-auto absolute bottom-24 right-5 z-20 w-[330px] bg-[#0F141B]/95 border border-[#2B333E] p-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.7)]">
          <div className="flex items-center justify-between border-b border-[#2B333E] pb-2 mb-2.5">
            <span className="font-mono-num text-[10px] font-bold uppercase tracking-[0.14em] text-[#38BDF8]">
              Actual Product Photographs
            </span>
            <button
              type="button"
              onClick={() => setShowCatalogTray(false)}
              className="text-[11px] font-semibold text-[#94A3B8] hover:text-white cursor-pointer"
            >
              Close
            </button>
          </div>
          <div className="space-y-2">
            {CATALOG_PRODUCTS.map((prod) => (
              <div
                key={prod.id}
                className="flex items-center gap-3 bg-[#161D26] border border-[#2B333E] p-2"
              >
                <div className="w-14 h-12 bg-white border border-[#2B333E] overflow-hidden relative shrink-0">
                  <img
                    src={UPLOADED_INFOGRAPHIC_SRC}
                    alt={prod.name}
                    className="absolute max-w-none pointer-events-none"
                    style={prod.cropStyle}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#F1F5F9] truncate">{prod.name}</p>
                  <p className="text-[10.5px] text-[#94A3B8] leading-tight mt-0.5">
                    {prod.application}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </aside>
      )}

      {/* Single Compact Collapsible Bottom Control Dock (No backdrop-blur, no pulsing dots) */}
      <div className="pointer-events-auto fixed bottom-5 left-1/2 -translate-x-1/2 z-30 max-w-[calc(100vw-1.5rem)]">
        {dockCollapsed ? (
          <button
            type="button"
            onClick={() => setDockCollapsed(false)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#0F141B] border border-[#2B333E] hover:border-[#38BDF8] text-xs font-semibold text-[#F1F5F9] shadow-[0_10px_28px_rgba(0,0,0,0.75)] cursor-pointer whitespace-nowrap"
          >
            <Eye className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>
              Scene 0{activeScene.id}: {activeScene.title}
            </span>
            <ChevronUp className="w-3.5 h-3.5 text-[#FACC15]" />
          </button>
        ) : (
          <div className="bg-[#0F141B] border border-[#2B333E] px-2.5 py-2 shadow-[0_14px_36px_rgba(0,0,0,0.8)] flex flex-wrap items-center justify-center gap-1.5">
            {/* Play / Pause Tour */}
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold bg-[#2563EB] hover:bg-[#1D4ED8] text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <span className="h-5 w-px bg-[#2B333E] mx-0.5" aria-hidden="true" />

            {/* Scene 1-6 Buttons */}
            <div className="flex items-center gap-1 overflow-x-auto">
              {FACTORY_SCENES.map((sc) => {
                const isActive = sc.id === activeSceneId;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => {
                      setActiveSceneId(sc.id);
                      setCameraMode('cinema');
                    }}
                    className={`px-2.5 py-1.5 font-mono-num text-[11px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#FACC15] text-[#0F141B] border-[#FACC15]'
                        : 'bg-[#161D26] text-[#CBD5E1] border-[#2B333E] hover:border-[#38BDF8] hover:text-white'
                    }`}
                  >
                    {sc.shortTitle}
                  </button>
                );
              })}
            </div>

            <span className="h-5 w-px bg-[#2B333E] mx-0.5" aria-hidden="true" />

            {/* Camera Mode Toggle (Cinema Fly-Through vs Manual Orbit Explore) */}
            <button
              type="button"
              onClick={() => setCameraMode((m) => (m === 'cinema' ? 'orbit' : 'cinema'))}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                cameraMode === 'orbit'
                  ? 'bg-[#38BDF8]/15 border-[#38BDF8] text-[#38BDF8]'
                  : 'bg-[#161D26] border-[#2B333E] text-[#CBD5E1] hover:text-white'
              }`}
              title="Switch between automated Cinema Fly-Through and manual 3D Orbit"
            >
              {cameraMode === 'cinema' ? (
                <>
                  <Video className="w-3.5 h-3.5" />
                  <span>Cinema</span>
                </>
              ) : (
                <>
                  <Orbit className="w-3.5 h-3.5" />
                  <span>Orbit</span>
                </>
              )}
            </button>

            {/* Collapse Dock Button */}
            <button
              type="button"
              onClick={() => setDockCollapsed(true)}
              className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-medium bg-[#161D26] border border-[#2B333E] text-[#94A3B8] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <ChevronDown className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Hide</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
