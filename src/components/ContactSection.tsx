import { Phone, MapPin, Clock, ExternalLink, MessageCircle } from 'lucide-react';
import { SITE_CONTENT, getWhatsAppUrl } from '../data/content';

const CURRENT_YEAR = new Date().getFullYear();

export function ContactSection() {
  const { contact, gym, credits } = SITE_CONTENT;

  return (
    <footer id="contact" className="relative pt-20 pb-10 px-4 sm:px-6 z-10 border-t border-white/10 bg-[#060608]/90">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12 reveal-up">
          <p className="font-display text-sm font-bold uppercase tracking-[0.28em] text-[#ff5e1a]">
            Visit Or Message
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-6xl font-extrabold uppercase text-white">
            Contact <span className="text-molten">Coach Selva</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Contact Details */}
          <div className="lg:col-span-6 rim-light-card rounded-2xl p-6 sm:p-8 space-y-6 reveal-up">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#ff5e1a]/15 border border-[#ff5e1a]/30 text-[#ff5e1a]">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                  Owner / Coach Number
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-white">
                  {contact.phoneNumber}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#ff5e1a]/15 border border-[#ff5e1a]/30 text-[#ff5e1a]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                  Gym Address
                </p>
                <p className="mt-1 text-base font-medium text-zinc-100">
                  {contact.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#ff5e1a]/15 border border-[#ff5e1a]/30 text-[#ff5e1a]">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                  Timings
                </p>
                <p className="mt-1 text-base font-medium text-zinc-100">
                  {contact.timings}
                </p>
              </div>
            </div>

            {/* Social Links & WhatsApp */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-zinc-900/80 px-4 py-2.5 text-sm font-medium text-zinc-100 hover:border-[#ff5e1a]/60 hover:text-[#ffb800] transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-[#ff5e1a]" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>{contact.instagramHandle}</span>
              </a>

              <a
                href={contact.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-zinc-900/80 px-4 py-2.5 text-sm font-medium text-zinc-100 hover:border-[#ff5e1a]/60 hover:text-[#ffb800] transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-[#ff5e1a]" aria-hidden="true">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
                <span>YouTube</span>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#ff5e1a] to-[#f59e0b] px-4 py-2.5 text-sm font-bold text-black hover:brightness-110 transition-all"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Google Maps Card / Placeholder */}
          <div className="lg:col-span-6 rim-light-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between reveal-up">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#ffb800]">
                Location Map
              </p>
              <h3 className="mt-1 font-display text-3xl font-extrabold uppercase text-white">
                Find {gym.name}
              </h3>
            </div>

            <div className="my-6 flex h-52 flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-zinc-950/80 p-6 text-center">
              <MapPin className="h-10 w-10 text-[#ff5e1a] mb-2" />
              <p className="text-sm font-medium text-zinc-300">
                Google Maps Embed / Pin Placeholder
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Add your Google Maps link or iframe URL in <code className="text-[#ffb800]">src/data/content.ts</code>
              </p>
            </div>

            <a
              href={
                contact.googleMapsUrl.startsWith('http')
                  ? contact.googleMapsUrl
                  : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-white/15 bg-zinc-900 px-5 py-3 font-display text-base font-bold uppercase tracking-wider text-white hover:border-[#ff5e1a] hover:text-[#ffb800] transition-colors"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-14 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>
            © {CURRENT_YEAR} {gym.name} • {SITE_CONTENT.coach.name}
          </p>
          <p>{credits.modelsNote}</p>
        </div>
      </div>
    </footer>
  );
}
