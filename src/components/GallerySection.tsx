import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CONTENT, GalleryCategory, Language, STUDIO_CONFIG } from '../data/studioContent';
import { EditorialImage } from './EditorialImage';

interface GallerySectionProps {
  lang: Language;
}

const FILTER_ORDER: GalleryCategory[] = ['all', 'bridal', 'party', 'photoshoot', 'hair'];

export function GallerySection({ lang }: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const t = CONTENT[lang].gallery;

  const allPhotos = STUDIO_CONFIG.images.gallery;
  const filteredPhotos =
    activeFilter === 'all'
      ? allPhotos
      : allPhotos.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-cream border-t border-gold-line/60"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <p className="text-xs sm:text-sm font-medium text-gold tracking-wide mb-2">
              {t.kicker}
            </p>
            <h2 className="font-display-brand text-3xl sm:text-4xl font-medium text-ink">
              {t.heading}
            </h2>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Gallery filter"
            className="flex items-center gap-1 p-1 bg-cream-soft border border-gold-line/80 rounded-lg overflow-x-auto max-w-full"
          >
            {FILTER_ORDER.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-3 py-2 min-h-[36px] text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose/50 ${
                    isActive
                      ? 'bg-cream text-ink shadow-xs border border-gold-line/60'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {t.filters[category]}
                </button>
              );
            })}
          </div>
        </div>

        {/* 6-Photo Uniform 3:4 Editorial Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredPhotos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.25) }}
              className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose/60 rounded-xl cursor-pointer"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-cream-soft border border-gold-line/70">
                <EditorialImage
                  src={photo.src}
                  alt={photo.title[lang]}
                  fallbackLabel={`${t.slotLabel} ${photo.id}`}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="mt-3 px-0.5">
                <div className="flex items-center gap-2 text-xs text-ink-muted tabular-nums">
                  <span className="text-gold font-medium">{photo.id}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.filters[photo.category]}</span>
                </div>
                <h3 className="mt-1 text-sm sm:text-base font-medium text-ink group-hover:text-rose transition-colors">
                  {photo.title[lang]}
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm text-ink-muted line-clamp-1">
                  {photo.subtitle[lang]}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title[lang]}
          className="fixed inset-0 z-50 bg-ink/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-cream rounded-2xl overflow-hidden border border-gold-line/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-gold-line/60">
              <div className="flex items-center gap-2 text-xs text-ink-muted tabular-nums">
                <span className="font-medium text-gold">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredPhotos.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{t.filters[activePhoto.category]}</span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={t.lightboxClose}
                className="inline-flex items-center justify-center w-9 h-9 rounded-md text-ink-muted hover:text-ink hover:bg-cream-soft transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.7} />
              </button>
            </div>

            <div className="relative bg-cream-soft max-h-[68vh] flex items-center justify-center overflow-hidden">
              <EditorialImage
                src={activePhoto.src}
                alt={activePhoto.title[lang]}
                className="w-full max-h-[68vh] object-contain"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredPhotos.length) %
                          filteredPhotos.length
                      )
                    }
                    aria-label={t.lightboxPrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-cream/90 hover:bg-cream text-ink border border-gold-line flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                    }
                    aria-label={t.lightboxNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-cream/90 hover:bg-cream text-ink border border-gold-line flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 bg-cream">
              <h3 className="text-base sm:text-lg font-medium text-ink">
                {activePhoto.title[lang]}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                {activePhoto.subtitle[lang]}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
