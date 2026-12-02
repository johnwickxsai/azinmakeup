import { useEffect, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CONTENT, Language, STUDIO_CONFIG } from '../data/studioContent';
import { EditorialImage } from './EditorialImage';

interface ReviewsSectionProps {
  lang: Language;
}

export function ReviewsSection({ lang }: ReviewsSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const t = CONTENT[lang].reviews;
  const screenshots = STUDIO_CONFIG.reviewScreenshots;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? screenshots[selectedIndex] : null;
  const gridColsClass =
    screenshots.length === 1
      ? 'grid-cols-1 max-w-3xl'
      : 'grid-cols-1 md:grid-cols-2';

  return (
    <section
      id="reviews"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-cream border-t border-gold-line/60"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-12"
        >
          <div className="max-w-xl">
            <p className="text-xs sm:text-sm font-medium text-gold tracking-wide mb-2">
              {t.kicker}
            </p>
            <h2 className="font-display-brand text-3xl sm:text-4xl font-medium text-ink">
              {t.heading}
            </h2>
          </div>
        </motion.div>

        {/* Customer Review Screenshots Grid */}
        <div className={`grid ${gridColsClass} gap-5 sm:gap-6`}>
          {screenshots.map((item, index) => (
            <motion.figure
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="bg-blush-soft/55 rounded-xl p-3.5 sm:p-5 border border-blush-border/80 flex flex-col justify-between"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`${t.tapToEnlarge} — ${item.reviewer}`}
                className="group relative block w-full overflow-hidden rounded-lg bg-[#242526] border border-gold-line/50 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose/60"
              >
                <EditorialImage
                  src={item.src}
                  alt={item.alt[lang]}
                  className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-2.5 bottom-2.5 inline-flex items-center justify-center w-8 h-8 rounded-full bg-cream/90 text-ink border border-gold-line/80 opacity-85 group-hover:opacity-100 transition-opacity"
                >
                  <ZoomIn className="w-4 h-4" strokeWidth={1.7} />
                </span>
              </button>

              <figcaption className="mt-3.5 pt-3 border-t border-gold-line/60 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-gold font-medium tabular-nums">
                    {item.id}
                  </span>
                  <span className="text-gold-soft" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-medium text-ink">{item.reviewer}</span>
                  <span className="text-gold-soft" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-ink-muted">{item.source[lang]}</span>
                </div>
                <span className="text-xs text-ink-muted">{t.tapToEnlarge}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Lightbox for Enlarged Review Screenshot Reading */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt[lang]}
          className="fixed inset-0 z-50 bg-ink/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-cream rounded-2xl overflow-hidden border border-gold-line/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-gold-line/60">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-ink-muted">
                <span className="font-medium text-ink">
                  {activeItem.reviewer}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeItem.source[lang]}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label={t.closeLightbox}
                className="inline-flex items-center justify-center w-9 h-9 rounded-md text-ink-muted hover:text-ink hover:bg-cream-soft transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.7} />
              </button>
            </div>

            <div className="p-4 sm:p-6 bg-cream-soft flex items-center justify-center max-h-[78vh] overflow-auto">
              <EditorialImage
                src={activeItem.src}
                alt={activeItem.alt[lang]}
                className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
