import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/content';

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.65);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Join on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] px-4 py-3.5 text-white shadow-[0_6px_28px_rgba(37,211,102,0.45)] hover:scale-105 active:scale-95 transition-all"
    >
      <MessageCircle className="h-6 w-6 fill-white/15" />
      <span className="hidden sm:inline font-display text-sm font-bold uppercase tracking-wider">
        Join on WhatsApp
      </span>
    </a>
  );
}
