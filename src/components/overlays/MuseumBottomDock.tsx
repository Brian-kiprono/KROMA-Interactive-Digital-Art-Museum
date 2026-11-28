import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Info,
  Maximize2,
  Minimize2,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { EXHIBITIONS } from '../../data/exhibitions';
import type { Artwork, Exhibition, PerformanceQuality } from '../../types/museum';

interface MuseumBottomDockProps {
  activeExhibition: Exhibition;
  roomArtworks: Artwork[];
  focusedArtwork: Artwork | null;
  collapsed: boolean;
  soundEnabled: boolean;
  isFullscreen: boolean;
  quality: PerformanceQuality;
  drawerOpen: boolean;
  onToggleCollapse: () => void;
  onSelectExhibition: (slug: string) => void;
  onSelectArtwork: (slug: string | null) => void;
  onCycleArtwork: (dir: -1 | 1) => void;
  onTriggerInteract: () => void;
  onToggleDrawer: () => void;
  onToggleSound: () => void;
  onToggleFullscreen: () => void;
  onChangeQuality: (q: PerformanceQuality) => void;
}

export function MuseumBottomDock({
  activeExhibition,
  roomArtworks,
  focusedArtwork,
  collapsed,
  soundEnabled,
  isFullscreen,
  quality,
  drawerOpen,
  onToggleCollapse,
  onSelectExhibition,
  onSelectArtwork,
  onCycleArtwork,
  onTriggerInteract,
  onToggleDrawer,
  onToggleSound,
  onToggleFullscreen,
  onChangeQuality,
}: MuseumBottomDockProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-20 flex flex-col items-center px-3">
      {/* Collapse / Expand Handle */}
      <button
        type="button"
        onClick={onToggleCollapse}
        aria-expanded={!collapsed}
        aria-label={collapsed ? 'Show museum controls' : 'Hide museum controls'}
        className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 border border-[#F4F1EA]/15 bg-[#0A0C12]/95 px-3 py-1 text-[11px] font-medium tracking-wider text-[#A7ADB8] uppercase transition-colors hover:border-[#6E92FF] hover:text-[#F4F1EA] whitespace-nowrap shrink-0"
      >
        {collapsed ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        <span>{collapsed ? 'Show Controls (H)' : 'Hide Controls (H)'}</span>
      </button>

      {!collapsed && (
        <div
          role="region"
          aria-label="Museum Navigation and Installation Controls"
          className="pointer-events-auto w-full max-w-[960px] border border-[#F4F1EA]/15 bg-[#0A0C12]/94 p-3 shadow-2xl"
        >
          {/* Row 1: Room Switcher */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-[#F4F1EA]/10">
            <span className="mr-1 font-mono text-[11px] tracking-wider text-[#A7ADB8] uppercase whitespace-nowrap shrink-0">
              Wing
            </span>
            {EXHIBITIONS.map((ex) => {
              const active = ex.slug === activeExhibition.slug;
              return (
                <button
                  key={ex.slug}
                  type="button"
                  onClick={() => onSelectExhibition(ex.slug)}
                  className={`px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#F4F1EA] text-[#07080B]'
                      : 'bg-[#131722] text-[#A7ADB8] hover:text-[#F4F1EA]'
                  }`}
                >
                  <span className="mr-1.5 font-mono text-[10px] opacity-70">{ex.index}</span>
                  {ex.title}
                </button>
              );
            })}
          </div>

          {/* Row 2: Artwork Focus, Interaction, Audio, Fullscreen & Quality */}
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
            {/* Artwork Focus Selector */}
            <div className="flex items-center gap-1.5 overflow-x-auto">
              <button
                type="button"
                onClick={() => onCycleArtwork(-1)}
                aria-label="Previous installation"
                className="flex h-8 w-8 items-center justify-center border border-[#F4F1EA]/15 bg-[#121621] text-[#F4F1EA] hover:border-[#6E92FF]"
              >
                <ChevronLeft size={14} />
              </button>

              <button
                type="button"
                onClick={() => onSelectArtwork(null)}
                className={`px-2.5 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 ${
                  focusedArtwork === null
                    ? 'border border-[#6E92FF] bg-[#6E92FF]/20 text-[#F4F1EA]'
                    : 'border border-[#F4F1EA]/10 bg-[#121621] text-[#A7ADB8] hover:text-[#F4F1EA]'
                }`}
              >
                Room Overview
              </button>

              {roomArtworks.map((art) => {
                const isSelected = focusedArtwork?.slug === art.slug;
                return (
                  <button
                    key={art.slug}
                    type="button"
                    onClick={() => onSelectArtwork(art.slug)}
                    className={`px-2.5 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'border border-[#6E92FF] bg-[#6E92FF]/20 text-[#F4F1EA]'
                        : 'border border-[#F4F1EA]/10 bg-[#121621] text-[#A7ADB8] hover:text-[#F4F1EA]'
                    }`}
                  >
                    {art.number}. {art.title}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => onCycleArtwork(1)}
                aria-label="Next installation"
                className="flex h-8 w-8 items-center justify-center border border-[#F4F1EA]/15 bg-[#121621] text-[#F4F1EA] hover:border-[#6E92FF]"
              >
                <ChevronRight size={14} />
              </button>
            </div>

            {/* Right Controls: Interact, Details, Sound, Quality, Fullscreen */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onTriggerInteract}
                className="inline-flex items-center gap-1.5 border border-[#6E92FF]/50 bg-[#6E92FF]/15 px-3 py-1.5 text-xs font-medium text-[#F4F1EA] transition-colors hover:bg-[#6E92FF]/30 whitespace-nowrap shrink-0"
              >
                <Sparkles size={13} />
                <span>{focusedArtwork ? focusedArtwork.interactionLabel : 'Interact'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleDrawer}
                aria-pressed={drawerOpen}
                className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  drawerOpen
                    ? 'border-[#F4F1EA] bg-[#F4F1EA] text-[#07080B]'
                    : 'border-[#F4F1EA]/15 bg-[#121621] text-[#F4F1EA] hover:border-[#6E92FF]'
                }`}
              >
                <Info size={13} />
                <span>Details</span>
              </button>

              <label className="sr-only" htmlFor="kroma-quality-select">
                Rendering quality
              </label>
              <select
                id="kroma-quality-select"
                value={quality}
                onChange={(e) => onChangeQuality(e.target.value as PerformanceQuality)}
                className="h-8 border border-[#F4F1EA]/15 bg-[#121621] px-2 text-xs text-[#A7ADB8] focus:border-[#6E92FF]"
              >
                <option value="high">High Quality</option>
                <option value="balanced">Balanced</option>
                <option value="performance">Performance</option>
              </select>

              <button
                type="button"
                onClick={onToggleSound}
                aria-label={soundEnabled ? 'Mute ambient sound' : 'Enable ambient sound'}
                aria-pressed={soundEnabled}
                className="flex h-8 w-8 items-center justify-center border border-[#F4F1EA]/15 bg-[#121621] text-[#F4F1EA] hover:border-[#6E92FF]"
              >
                {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
              </button>

              <button
                type="button"
                onClick={onToggleFullscreen}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                className="flex h-8 w-8 items-center justify-center border border-[#F4F1EA]/15 bg-[#121621] text-[#F4F1EA] hover:border-[#6E92FF]"
              >
                {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
