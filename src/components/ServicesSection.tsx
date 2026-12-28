import { Dumbbell, Globe, FlaskConical, Check } from 'lucide-react';
import { SITE_CONTENT, type ServiceItem } from '../data/content';

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  if (icon === 'dumbbell') return <Dumbbell className="h-7 w-7 text-[#ff5e1a]" />;
  if (icon === 'globe') return <Globe className="h-7 w-7 text-[#ffb800]" />;
  return <FlaskConical className="h-7 w-7 text-[#ff5e1a]" />;
}

export function ServicesSection() {
  return (
    <section id="services" className="relative py-20 sm:py-28 px-4 sm:px-6 z-10">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12 reveal-up">
          <p className="font-display text-sm font-bold uppercase tracking-[0.28em] text-[#ff5e1a]">
            What We Offer
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-6xl font-extrabold uppercase text-white">
            Training &amp; <span className="text-molten">Services</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SITE_CONTENT.services.map((service) => (
            <div
              key={service.id}
              className="reveal-up rim-light-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#ff5e1a]/40 transition-colors"
            >
              <div>
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl border border-[#ff5e1a]/30 bg-[#ff5e1a]/10">
                  <ServiceIcon icon={service.icon} />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb800]">
                  {service.subtitle}
                </p>
                <h3 className="mt-1 font-display text-3xl font-extrabold uppercase text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <ul className="mt-6 space-y-2 border-t border-white/10 pt-5">
                {service.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-zinc-200">
                    <Check className="h-4 w-4 text-[#ff5e1a] mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
