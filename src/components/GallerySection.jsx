import { useCallback, useEffect, useState } from 'react';
import { Expand, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryImages } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

export default function GallerySection() {
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [gridRef, gridVisible] = useScrollReveal();

  const closeLightbox = useCallback(() => setSelectedIdx(null), []);

  const showNext = useCallback(() => {
    setSelectedIdx((prev) =>
      prev === null ? null : (prev + 1) % galleryImages.length
    );
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIdx((prev) =>
      prev === null
        ? null
        : (prev - 1 + galleryImages.length) % galleryImages.length
    );
  }, []);

  useEffect(() => {
    if (selectedIdx === null) return;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedIdx, closeLightbox, showNext, showPrev]);

  const activeItem = selectedIdx !== null ? galleryImages[selectedIdx] : null;

  return (
    <section id="gallery" className="scroll-mt-20 py-20 lg:py-28 bg-slate-50 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Visual Gallery"
          title="Company Profile Images & Uniform Catalogue"
          subtitle="Images extracted directly from the company profile. Select any image to expand it in the lightbox viewer."
        />

        <div
          ref={gridRef}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 ${gridVisible ? 'reveal-visible' : 'reveal-hidden'
            }`}
        >
          {galleryImages.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`group relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 ${
                item.isCatalogSheet ? 'bg-white p-1.5' : 'bg-slate-200'
              }`}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className={`w-full h-full group-hover:scale-105 transition-transform duration-500 ${
                  item.isCatalogSheet ? 'object-contain' : 'object-cover object-top'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <span className="absolute top-3 right-3 p-2 rounded-full bg-white/15 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity border border-white/25">
                <Expand className="w-4 h-4" />
              </span>

              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                  {item.category}
                </span>
                <h3 className="text-sm sm:text-base font-bold leading-snug mt-0.5">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Image lightbox: ${activeItem.title}`}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 z-20 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 border border-white/20 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 text-white hover:bg-orange-600 border border-white/20 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 text-white hover:bg-orange-600 border border-white/20 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full flex flex-col items-center"
          >
            <div className="w-full max-h-[75vh] overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl">
              <img
                src={activeItem.src}
                alt={activeItem.title}
                className="w-full h-full max-h-[75vh] object-contain mx-auto"
              />
            </div>

            <div className="mt-4 w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-white px-1">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                  {activeItem.category}
                </span>
                <h4 className="text-lg font-bold">{activeItem.title}</h4>
                <p className="text-sm text-slate-300">{activeItem.caption}</p>
              </div>
              <span className="text-xs font-mono text-slate-300 bg-white/10 px-3 py-1 rounded-full self-start sm:self-center">
                {selectedIdx + 1} / {galleryImages.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
