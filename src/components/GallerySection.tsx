import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Dumbbell, Maximize2, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/facilities';

function GalleryCard({
  item,
  onOpen,
}: {
  item: GalleryItem;
  onOpen: (item: GalleryItem) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className="group relative text-left bg-[#151515] border border-white/10 hover:border-[#D4AF37]/60 overflow-hidden aspect-[4/3] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
    >
      {!imgError ? (
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-[#151515] p-4 text-center">
          <Dumbbell className="w-8 h-8 text-[#D4AF37]/60 mb-2" />
          <span className="text-xs text-[#A0A0A0]">{item.title}</span>
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/30 to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />

      <div className="absolute top-3.5 right-3.5 w-9 h-9 bg-[#080808]/80 border border-white/15 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
        <Maximize2 className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="text-[11px] uppercase tracking-[0.16em] text-[#D4AF37] mb-1">
          {item.category}
        </p>
        <h3 className="font-display text-xl font-bold uppercase tracking-tight text-white">
          {item.title}
        </h3>
      </div>
    </button>
  );
}

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const activeIndex = lightboxItem
    ? filteredItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight' && filteredItems.length > 1) {
        const nextIdx = (activeIndex + 1) % filteredItems.length;
        setLightboxItem(filteredItems[nextIdx]);
      } else if (e.key === 'ArrowLeft' && filteredItems.length > 1) {
        const prevIdx = (activeIndex - 1 + filteredItems.length) % filteredItems.length;
        setLightboxItem(filteredItems[prevIdx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, activeIndex, filteredItems]);

  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 bg-[#080808] border-t border-white/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mb-3">
              Training Atmosphere
            </p>
            <h2
              className="font-display font-bold uppercase tracking-tight text-white leading-[1.08]"
              style={{
                fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              Facility &amp; Environment Showcase
            </h2>
          </div>

          <p className="text-xs text-[#A0A0A0] max-w-sm leading-relaxed">
            Illustrative training zone showcase representing Gold Gym’s core
            disciplines. Verified business photographs are available on our Google
            Business Profile and Instagram <span className="text-white">@gold_gym_gdg</span>.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery by training category"
          className="flex flex-wrap gap-2 mb-8 border-b border-white/10 pb-4"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#D4AF37] text-[#080808]'
                    : 'bg-[#151515] text-[#A0A0A0] border border-white/10 hover:text-white hover:border-white/25'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => (
            <GalleryCard key={item.id} item={item} onOpen={setLightboxItem} />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#151515] border border-white/15 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#080808]/90 border border-white/20 flex items-center justify-center text-white hover:text-[#D4AF37] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/10] bg-[#080808]">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() => {
                      const prevIdx =
                        (activeIndex - 1 + filteredItems.length) % filteredItems.length;
                      setLightboxItem(filteredItems[prevIdx]);
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#080808]/85 border border-white/15 flex items-center justify-center text-white hover:text-[#D4AF37] cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => {
                      const nextIdx = (activeIndex + 1) % filteredItems.length;
                      setLightboxItem(filteredItems[nextIdx]);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#080808]/85 border border-white/15 flex items-center justify-center text-white hover:text-[#D4AF37] cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#D4AF37] mb-1">
                  {lightboxItem.category}
                </p>
                <h3 className="font-display text-2xl font-bold uppercase text-white">
                  {lightboxItem.title}
                </h3>
                <p className="text-sm text-[#A0A0A0] mt-1">{lightboxItem.caption}</p>
              </div>
              <span className="font-mono text-xs text-[#A0A0A0] tabular-nums shrink-0">
                {activeIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
