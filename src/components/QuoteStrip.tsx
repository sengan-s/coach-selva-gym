import { Flame } from 'lucide-react';

interface QuoteStripProps {
  quote: string;
}

export function QuoteStrip({ quote }: QuoteStripProps) {
  return (
    <div className="reveal-up relative z-10 overflow-hidden border-y border-[#ff5e1a]/25 bg-gradient-to-r from-[#090a0d] via-[#14161d] to-[#090a0d] py-5 sm:py-6 px-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,94,26,0.45), transparent 65%)',
        }}
      />
      <div className="relative mx-auto flex max-w-5xl items-center justify-center gap-3 sm:gap-5 text-center">
        <Flame className="h-5 w-5 shrink-0 text-[#ff5e1a] animate-ember" />
        <p className="font-display text-2xl sm:text-4xl font-extrabold uppercase italic tracking-wider text-molten">
          “{quote}”
        </p>
        <Flame className="h-5 w-5 shrink-0 text-[#ffb800] animate-ember" />
      </div>
    </div>
  );
}
