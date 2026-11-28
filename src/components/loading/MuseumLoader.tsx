import { useEffect, useState } from 'react';
import { BrandMark } from '../ui/BrandMark';
import { BRAND_CONFIG } from '../../config/brand';

interface MuseumLoaderProps {
  onComplete: () => void;
  reducedMotion?: boolean;
}

export function MuseumLoader({ onComplete, reducedMotion = false }: MuseumLoaderProps) {
  const [progress, setProgress] = useState(reducedMotion ? 100 : 12);

  useEffect(() => {
    if (reducedMotion) {
      const id = window.setTimeout(onComplete, 120);
      return () => window.clearTimeout(id);
    }

    const start = performance.now();
    const duration = 950;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round(12 + (elapsed / duration) * 88));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        window.setTimeout(onComplete, 140);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete, reducedMotion]);

  return (
    <div
      role="dialog"
      aria-label="Loading KROMA Museum"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07080B] px-6 text-[#F4F1EA]"
    >
      <div className="flex flex-col items-center text-center">
        <BrandMark size={48} variant="dark" />
        <h1 className="mt-5 font-serif text-3xl tracking-[0.22em] text-[#F4F1EA]">
          {BRAND_CONFIG.name}
        </h1>
        <p className="mt-2 text-xs tracking-widest text-[#A7ADB8] uppercase">
          Calibrating Spatial Galleries
        </p>

        <div className="mt-8 h-px w-56 overflow-hidden bg-[#F4F1EA]/15">
          <div
            className="h-full bg-[#6E92FF] transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${progress / 100})`, transformOrigin: 'left center' }}
          />
        </div>

        <div className="mt-4 flex items-center gap-6">
          <span className="font-mono text-xs tabular-nums text-[#A7ADB8]">{progress}%</span>
          <button
            type="button"
            onClick={onComplete}
            className="text-xs font-medium tracking-wider text-[#F4F1EA]/80 underline underline-offset-4 transition-colors hover:text-[#6E92FF] whitespace-nowrap shrink-0"
          >
            Enter Directly
          </button>
        </div>
      </div>
    </div>
  );
}
