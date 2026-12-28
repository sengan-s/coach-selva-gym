import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONTENT, getWhatsAppUrl } from '../data/content';

const NAV_LINKS = [
  { label: 'Coach', href: '#about' },
  { label: 'Medals', href: '#achievements' },
  ...(SITE_CONTENT.students.length > 0 ? [{ label: 'Students', href: '#students' }] : []),
  { label: 'Fees', href: '#fees' },
  { label: 'Services', href: '#services' },
  ...(SITE_CONTENT.gallery.length > 0 ? [{ label: 'Gallery', href: '#gallery' }] : []),
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-white/10 bg-[#060608]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#hero" className="flex items-center gap-2.5 group">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-[#ff5e1a] to-[#f59e0b] font-display text-lg font-extrabold text-black shadow-[0_0_15px_rgba(255,94,26,0.45)]">
            SK
          </span>
          <div className="leading-none">
            <span className="block font-display text-xl font-bold tracking-wider text-white group-hover:text-[#ffb800] transition-colors">
              {SITE_CONTENT.gym.name}
            </span>
            <span className="block text-[10px] uppercase tracking-[0.22em] text-zinc-400">
              {SITE_CONTENT.coach.alias}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-300 hover:text-[#ff5e1a] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-gradient-to-r from-[#ff5e1a] to-[#f59e0b] px-4 py-2 font-display text-sm font-bold uppercase tracking-wider text-black shadow-[0_0_20px_rgba(255,94,26,0.35)] hover:brightness-110 transition-all"
          >
            Join Now
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="md:hidden inline-flex items-center justify-center rounded-md border border-white/10 bg-zinc-900/80 p-2 text-zinc-200 hover:border-[#ff5e1a]/60"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav className="md:hidden border-t border-white/10 bg-[#0b0c10]/95 px-4 py-4 backdrop-blur-lg">
          <div className="grid grid-cols-2 gap-2.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md border border-white/5 bg-zinc-900/70 px-3 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.15em] text-zinc-200 hover:border-[#ff5e1a]/50 hover:text-[#ffb800]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-3 block w-full rounded-md bg-gradient-to-r from-[#ff5e1a] to-[#f59e0b] py-3 text-center font-display text-base font-bold uppercase tracking-wider text-black"
          >
            Join on WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
