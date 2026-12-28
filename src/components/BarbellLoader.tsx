import { useEffect, useState } from 'react';
import { SITE_CONTENT } from '../data/content';

interface BarbellLoaderProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

export function BarbellLoader({ onComplete, reducedMotion }: BarbellLoaderProps) {
  const [progress, setProgress] = useState(reducedMotion ? 100 : 0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      const t = setTimeout(onComplete, 180);
      return () => clearTimeout(t);
    }

    let frame = 0;
    const interval = setInterval(() => {
      frame += 1;
      setProgress((prev) => {
        const next = Math.min(100, prev + (frame < 12 ? 7 : 9));
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => setExiting(true), 220);
          setTimeout(onComplete, 680);
        }
        return next;
      });
    }, 55);

    return () => clearInterval(interval);
  }, [onComplete, reducedMotion]);

  // 4 plates per side load progressively at 20%, 45%, 70%, 90%
  const plateThresholds = [18, 42, 66, 88];
  const plateHeights = [54, 46, 38, 30];

  return (
    <div
      role="status"
      aria-label="Loading gym experience"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060608] transition-all duration-500 ${
        exiting ? 'opacity-0 -translate-y-6 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Ambient molten glow */}
      <div
        className="absolute w-72 h-72 rounded-full blur-[110px] opacity-30 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #ff5e1a 0%, #f59e0b 50%, transparent 75%)' }}
      />

      <div className="relative flex flex-col items-center px-6 text-center">
        <p className="font-display text-sm tracking-[0.35em] uppercase text-[#ffb800] mb-6">
          {SITE_CONTENT.gym.name}
        </p>

        {/* Barbell & Loading Plates */}
        <div className="relative flex items-center justify-center w-72 sm:w-88 h-24">
          {/* Left sleeve + plates */}
          <div className="flex items-center justify-end w-24 gap-1 pr-1">
            {[...plateThresholds].reverse().map((thresh, idx) => {
              const revIdx = plateThresholds.length - 1 - idx;
              const loaded = progress >= thresh;
              return (
                <div
                  key={`l-${revIdx}`}
                  style={{ height: `${plateHeights[revIdx]}px` }}
                  className={`w-3 rounded-sm border transition-all duration-300 ${
                    loaded
                      ? 'opacity-100 translate-x-0 bg-gradient-to-b from-zinc-600 via-zinc-800 to-zinc-950 border-[#ff5e1a]/70 shadow-[0_0_12px_rgba(255,94,26,0.45)]'
                      : 'opacity-0 -translate-x-5 bg-zinc-800 border-zinc-700'
                  }`}
                />
              );
            })}
          </div>

          {/* Center bar */}
          <div className="relative h-2.5 w-28 sm:w-36 rounded-full bg-gradient-to-r from-zinc-500 via-zinc-200 to-zinc-500 shadow-[0_0_14px_rgba(255,255,255,0.2)]">
            <div className="absolute inset-y-0 left-3 right-3 bg-zinc-700/60 rounded-full" />
          </div>

          {/* Right sleeve + plates */}
          <div className="flex items-center justify-start w-24 gap-1 pl-1">
            {plateThresholds.map((thresh, idx) => {
              const loaded = progress >= thresh;
              return (
                <div
                  key={`r-${idx}`}
                  style={{ height: `${plateHeights[idx]}px` }}
                  className={`w-3 rounded-sm border transition-all duration-300 ${
                    loaded
                      ? 'opacity-100 translate-x-0 bg-gradient-to-b from-zinc-600 via-zinc-800 to-zinc-950 border-[#ff5e1a]/70 shadow-[0_0_12px_rgba(255,94,26,0.45)]'
                      : 'opacity-0 translate-x-5 bg-zinc-800 border-zinc-700'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Progress Bar & Counter */}
        <div className="w-56 h-1 bg-zinc-800 rounded-full overflow-hidden mt-4">
          <div
            className="h-full bg-gradient-to-r from-[#ff5e1a] to-[#ffb800] transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-3 flex items-center gap-3 font-display text-lg tracking-widest text-zinc-300">
          <span>LOADING IRON</span>
          <span className="text-[#ff5e1a] font-bold">{progress}%</span>
        </div>
      </div>
    </div>
  );
}
