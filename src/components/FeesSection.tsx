import { Zap, Sparkles, Check, MessageCircle } from 'lucide-react';
import { SITE_CONTENT, getWhatsAppUrl } from '../data/content';

export function FeesSection() {
  const { fees } = SITE_CONTENT;

  return (
    <section id="fees" className="relative py-20 sm:py-28 px-4 sm:px-6 z-10">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12 reveal-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#ffb800]/40 bg-[#ffb800]/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#ffb800] mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            {fees.offerBadge}
          </span>
          <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase text-white">
            Membership <span className="text-molten">Fees</span>
          </h2>
          <p className="mt-3 inline-flex items-center gap-2 text-sm text-zinc-300">
            <Zap className="h-4 w-4 text-[#ff5e1a]" />
            <span>
              {fees.equipmentNote} ({fees.equipmentNoteTamil})
            </span>
          </p>
        </div>

        {/* Exact 3 Pricing Cards from Poster */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {fees.plans.map((plan) => (
            <div
              key={plan.id}
              className={`reveal-up relative flex flex-col justify-between rounded-2xl p-6 sm:p-8 transition-transform duration-300 hover:-translate-y-1.5 ${
                plan.featured
                  ? 'rim-light-card glow-molten ring-1 ring-[#ff5e1a]/50'
                  : 'rim-light-card'
              }`}
            >
              {plan.tag && (
                <span
                  className={`absolute -top-3 right-6 rounded-full px-3.5 py-1 font-display text-xs font-bold uppercase tracking-widest ${
                    plan.featured
                      ? 'bg-gradient-to-r from-[#ff5e1a] to-[#ffb800] text-black shadow-[0_0_16px_rgba(255,94,26,0.5)]'
                      : 'border border-white/15 bg-zinc-900 text-zinc-200'
                  }`}
                >
                  {plan.tag}
                </span>
              )}

              <div>
                <p className="font-display text-3xl font-extrabold uppercase text-white">
                  {plan.duration}
                </p>
                <p className="text-xs font-medium text-zinc-400 mt-0.5">
                  {plan.durationTamil}
                </p>

                {/* Price Block */}
                <div className="mt-6 flex items-baseline gap-3">
                  <span className="font-display text-5xl sm:text-6xl font-extrabold text-molten">
                    {plan.offerPrice}
                  </span>
                  <span className="font-display text-xl text-zinc-500 line-through decoration-[#ff5e1a]/70 decoration-2">
                    {plan.originalPrice}
                  </span>
                </div>

                {plan.bonus ? (
                  <div className="mt-3 inline-block rounded-md border border-[#ffb800]/45 bg-[#ffb800]/15 px-3 py-1 font-display text-base font-bold uppercase tracking-wider text-[#ffb800]">
                    {plan.bonus}
                  </div>
                ) : (
                  <div className="mt-3 h-8" aria-hidden="true" />
                )}

                <div className="mt-6 border-t border-white/10 pt-5 space-y-2.5 text-sm text-zinc-300">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#ff5e1a] shrink-0" />
                    <span>{fees.equipmentNote}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#ff5e1a] shrink-0" />
                    <span>Full gym floor access</span>
                  </div>
                </div>
              </div>

              <a
                href={getWhatsAppUrl(
                  `Hi Coach, I want to join the ${plan.duration} (${plan.offerPrice}${
                    plan.bonus ? ` ${plan.bonus}` : ''
                  }) plan.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-md py-3.5 font-display text-base font-bold uppercase tracking-wider transition-all ${
                  plan.featured
                    ? 'bg-gradient-to-r from-[#ff5e1a] to-[#f59e0b] text-black shadow-[0_0_24px_rgba(255,94,26,0.4)] hover:brightness-110'
                    : 'border border-[#ff5e1a]/50 bg-[#ff5e1a]/10 text-[#ffb800] hover:bg-[#ff5e1a] hover:text-black'
                }`}
              >
                <MessageCircle className="h-4 w-4" />
                <span>Join {plan.duration}</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
