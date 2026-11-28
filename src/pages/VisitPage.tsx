import type { PerformanceQuality } from '../types/museum';
import { QUALITY_PRESETS } from '../config/performance';
import { MuseumLink } from '../app/router';

interface VisitPageProps {
  quality: PerformanceQuality;
  onChangeQuality: (q: PerformanceQuality) => void;
}

const SHORTCUTS = [
  { key: '1 – 6', action: 'Jump directly between the six architectural wings' },
  { key: 'Left / Right', action: 'Cycle focus between installations in the current room' },
  { key: 'Space', action: 'Trigger the active sculpture’s interactive transformation' },
  { key: 'I', action: 'Toggle contextual artwork dossier drawer' },
  { key: 'H', action: 'Collapse or expand the bottom navigation dock' },
  { key: 'M', action: 'Mute or unmute procedural ambient exhibition sound' },
  { key: 'F', action: 'Toggle fullscreen museum viewport' },
  { key: 'Escape', action: 'Close active drawer or return to room overview camera' },
];

export function VisitPage({ quality, onChangeQuality }: VisitPageProps) {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <header className="border-b border-[#F4F1EA]/10 pb-10">
        <p className="font-mono text-xs tracking-widest text-[#6E92FF] uppercase">
          Visitor Information &amp; Accessibility
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-[#F4F1EA] sm:text-5xl">
          Planning Your Visit
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A7ADB8] sm:text-base">
          KROMA is open continuously worldwide with zero admission fees. You may explore using mouse, touch gestures, or full keyboard controls.
        </p>
      </header>

      <section className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
        {/* Keyboard & Touch Navigation */}
        <div className="border border-[#F4F1EA]/10 bg-[#0B0D13] p-6">
          <h2 className="font-serif text-2xl text-[#F4F1EA]">Keyboard &amp; Pointer Controls</h2>
          <p className="mt-2 text-xs text-[#A7ADB8]">
            Desktop visitors may drag to orbit, scroll to zoom, and click sculptures directly. All functions are mirrored via keyboard and dock buttons.
          </p>
          <dl className="mt-6 divide-y divide-[#F4F1EA]/10 text-sm">
            {SHORTCUTS.map((s) => (
              <div key={s.key} className="flex items-start justify-between gap-4 py-3">
                <dt className="font-mono text-xs text-[#6E92FF] whitespace-nowrap shrink-0">
                  {s.key}
                </dt>
                <dd className="text-right text-xs text-[#A7ADB8]">{s.action}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Performance Profile Selector */}
        <div className="border border-[#F4F1EA]/10 bg-[#0B0D13] p-6">
          <h2 className="font-serif text-2xl text-[#F4F1EA]">Rendering Quality Profile</h2>
          <p className="mt-2 text-xs text-[#A7ADB8]">
            KROMA adapts automatically to your device GPU, or you may lock a preferred rendering tier below.
          </p>

          <div className="mt-6 space-y-3">
            {(['high', 'balanced', 'performance'] as PerformanceQuality[]).map((id) => {
              const cfg = QUALITY_PRESETS[id];
              const active = quality === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeQuality(id)}
                  className={`w-full border p-4 text-left transition-colors ${
                    active
                      ? 'border-[#6E92FF] bg-[#6E92FF]/12 text-[#F4F1EA]'
                      : 'border-[#F4F1EA]/10 bg-[#07080B] text-[#A7ADB8] hover:border-[#F4F1EA]/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#F4F1EA]">{cfg.label} Mode</span>
                    <span className="font-mono text-xs tabular-nums">DPR ≤ {cfg.dprMax}x</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#A7ADB8]">{cfg.description}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            <MuseumLink
              to="/museum"
              className="inline-block bg-[#F4F1EA] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#07080B] uppercase hover:bg-[#6E92FF]"
            >
              Launch 3D Museum →
            </MuseumLink>
          </div>
        </div>
      </section>
    </main>
  );
}
