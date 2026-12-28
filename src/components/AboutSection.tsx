import { CheckCircle2, Dumbbell, Globe } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28 px-4 sm:px-6 z-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Portrait Card */}
          <div className="lg:col-span-5 reveal-up">
            <div className="rim-light-card rounded-2xl p-3 glow-molten">
              <div className="relative overflow-hidden rounded-xl bg-zinc-950 aspect-square">
                <img
                  src={SITE_CONTENT.coach.portraitImage}
                  alt={SITE_CONTENT.coach.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-5">
                  <p className="font-display text-2xl font-bold uppercase tracking-wider text-white">
                    {SITE_CONTENT.coach.qualification}
                  </p>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#ffb800]">
                    Head Coach &amp; Champion
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bio & Credentials */}
          <div className="lg:col-span-7 reveal-up">
            <p className="font-display text-sm font-bold uppercase tracking-[0.28em] text-[#ff5e1a]">
              About The Coach
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-6xl font-extrabold uppercase leading-none text-white">
              {SITE_CONTENT.coach.name}{' '}
              <span className="text-molten">({SITE_CONTENT.coach.alias})</span>
            </h2>

            {/* Roles */}
            <div className="mt-5 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-md border border-[#ff5e1a]/40 bg-[#ff5e1a]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#ffb800]">
                <Dumbbell className="h-3.5 w-3.5 text-[#ff5e1a]" />
                {SITE_CONTENT.coach.roles[0]}
              </span>
              <span className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-zinc-900/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-200">
                <Globe className="h-3.5 w-3.5 text-[#ffb800]" />
                {SITE_CONTENT.coach.roles[1]}
              </span>
            </div>

            <p className="mt-5 text-base sm:text-lg text-zinc-300 leading-relaxed">
              {SITE_CONTENT.coach.bio}
            </p>

            {/* Tamil Motto from Gym Poster */}
            <div className="mt-5 inline-block rounded-lg border border-[#f59e0b]/25 bg-zinc-900/70 px-4 py-2">
              <span className="text-sm font-semibold text-[#ffb800]">
                “{SITE_CONTENT.gym.mottoTamil}”
              </span>
            </div>

            {/* Verified Title List */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SITE_CONTENT.coach.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-lg border border-white/8 bg-[#111216]/90 px-4 py-3"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#ff5e1a]" />
                  <span className="text-sm font-medium text-zinc-100">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
