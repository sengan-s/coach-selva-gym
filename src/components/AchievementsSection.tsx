import { useState } from 'react';
import { Medal, Trophy } from 'lucide-react';
import { SITE_CONTENT, type Achievement } from '../data/content';

function MedalCard3D({
  achievement,
  reducedMotion,
}: {
  achievement: Achievement;
  reducedMotion: boolean;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, glareX: 50, glareY: 50 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 16,
      ry: (x - 0.5) * 18,
      glareX: x * 100,
      glareY: y * 100,
    });
  };

  const reset = () => setTilt({ rx: 0, ry: 0, glareX: 50, glareY: 50 });

  return (
    <div
      style={{ perspective: '900px' }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className="reveal-up h-full"
    >
      <div
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: 'preserve-3d',
          transition: 'transform 180ms ease-out',
        }}
        className="rim-light-card relative h-full rounded-2xl p-6 overflow-hidden group cursor-default"
      >
        {/* Dynamic metallic sheen */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 184, 0, 0.22), transparent 60%)`,
          }}
        />

        {/* 3D Embossed Medal Emblem */}
        <div
          style={{ transform: 'translateZ(26px)' }}
          className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#ffe27a] via-[#f59e0b] to-[#b45309] p-0.5 shadow-[0_0_28px_rgba(245,158,11,0.42)]"
        >
          <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-b from-zinc-900 to-black">
            {achievement.tier === 'india' ? (
              <Trophy className="h-9 w-9 text-[#ffb800]" />
            ) : (
              <Medal className="h-9 w-9 text-[#ffb800]" />
            )}
          </div>
          {achievement.year && (
            <span className="absolute -bottom-2 rounded-full bg-[#ff5e1a] px-2.5 py-0.5 font-display text-xs font-bold tracking-wider text-black shadow">
              {achievement.year}
            </span>
          )}
        </div>

        {/* Title & Medals */}
        <div style={{ transform: 'translateZ(18px)' }} className="text-center">
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-white">
            {achievement.title}
          </h3>
          <p className="mt-1.5 font-display text-lg font-bold uppercase tracking-wider text-molten">
            {achievement.medals}
          </p>

          {/* Visual Medal Pip Row */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
            {Array.from({ length: achievement.goldCount }).map((_, i) => (
              <span
                key={`g-${i}`}
                title="Gold Medal"
                className="inline-block h-3.5 w-3.5 rounded-full bg-gradient-to-br from-[#ffe27a] to-[#d97706] ring-1 ring-[#ffb800]/60 shadow-[0_0_8px_rgba(245,158,11,0.6)]"
              />
            ))}
            {achievement.silverCount
              ? Array.from({ length: achievement.silverCount }).map((_, i) => (
                  <span
                    key={`s-${i}`}
                    title="Silver Medal"
                    className="inline-block h-3.5 w-3.5 rounded-full bg-gradient-to-br from-zinc-100 to-zinc-500 ring-1 ring-zinc-300/60 shadow-[0_0_8px_rgba(255,255,255,0.35)]"
                  />
                ))
              : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AchievementsSection({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section id="achievements" className="relative py-20 sm:py-28 px-4 sm:px-6 z-10">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12 reveal-up">
          <p className="font-display text-sm font-bold uppercase tracking-[0.28em] text-[#ff5e1a]">
            Championship Record
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-6xl font-extrabold uppercase text-white">
            Coach <span className="text-molten">Achievements</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SITE_CONTENT.achievements.map((item) => (
            <MedalCard3D
              key={item.id}
              achievement={item}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
