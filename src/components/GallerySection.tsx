import { useState } from 'react';
import { X } from 'lucide-react';
import { SITE_CONTENT, type GalleryItem } from '../data/content';

export function GallerySection() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const items = SITE_CONTENT.gallery.filter((item) => Boolean(item.src));

  if (items.length === 0) return null;

  return (
    <section id="gallery" className="relative py-20 sm:py-28 px-4 sm:px-6 z-10">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12 reveal-up">
          <p className="font-display text-sm font-bold uppercase tracking-[0.28em] text-[#ff5e1a]">
            Inside The Arena
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-6xl font-extrabold uppercase text-white">
            Gym <span className="text-molten">Gallery</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="reveal-up group relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-[#111216] text-left focus:outline-none focus:ring-2 focus:ring-[#ff5e1a]"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />

              {item.caption && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3.5">
                  <p className="text-xs font-medium text-zinc-200 truncate">
                    {item.caption}
                  </p>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full rounded-2xl border border-white/15 bg-zinc-950 p-3"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 z-10 rounded-full bg-black/80 p-2 text-white hover:text-[#ff5e1a]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selected.src}
              alt={selected.alt}
              className="w-full max-h-[75vh] object-contain rounded-xl"
            />
            {selected.caption && (
              <p className="mt-3 text-center text-sm text-zinc-300 pb-1">
                {selected.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
