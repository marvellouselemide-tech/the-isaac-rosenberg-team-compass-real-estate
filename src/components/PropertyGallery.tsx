import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { DemonstrationProperty } from '../data/properties';

interface PropertyGalleryProps {
  property: DemonstrationProperty | null;
  onClose: () => void;
  onEnquire: (property: DemonstrationProperty) => void;
}

export function PropertyGallery({
  property,
  onClose,
  onEnquire,
}: PropertyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [property]);

  useEffect(() => {
    if (!property) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % property.gallery.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex(
          (prev) => (prev - 1 + property.gallery.length) % property.gallery.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [property, onClose]);

  if (!property) return null;

  const activePhoto = property.gallery[activeIndex] ?? property.heroImage;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 md:p-8 overflow-y-auto"
    >
      <div className="relative w-full max-w-5xl bg-[#0b0b0d] border border-white/15 text-white overflow-hidden my-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/12">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-white/70">
            <span className="text-[#FA3030] font-medium">
              {property.demonstrationLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{property.location}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close property details"
            className="inline-flex items-center justify-center w-10 h-10 border border-white/20 hover:border-white text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#FA3030]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Gallery Viewer */}
          <div className="lg:col-span-7 bg-[#060606] flex flex-col">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              {property.gallery.length > 1 && (
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (prev) =>
                          (prev - 1 + property.gallery.length) %
                          property.gallery.length
                      )
                    }
                    aria-label="Previous gallery image"
                    className="inline-flex items-center justify-center w-10 h-10 bg-black/75 border border-white/25 hover:border-white text-white"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-3 py-1.5 bg-black/75 border border-white/15 font-mono-tabular text-xs text-white/90">
                    {activeIndex + 1} / {property.gallery.length} ·{' '}
                    {activePhoto.caption}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (prev) => (prev + 1) % property.gallery.length
                      )
                    }
                    aria-label="Next gallery image"
                    className="inline-flex items-center justify-center w-10 h-10 bg-black/75 border border-white/25 hover:border-white text-white"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 p-4 border-t border-white/10">
              {property.gallery.map((photo, idx) => (
                <button
                  key={`${photo.src}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View image ${idx + 1}: ${photo.caption}`}
                  className={`aspect-video overflow-hidden border transition-opacity ${
                    idx === activeIndex
                      ? 'border-[#FA3030] opacity-100'
                      : 'border-white/15 opacity-55 hover:opacity-90'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Architectural Details */}
          <div className="lg:col-span-5 p-6 lg:p-8 flex flex-col justify-between space-y-6 border-t lg:border-t-0 lg:border-l border-white/12">
            <div className="space-y-5">
              <div>
                <h2
                  id="property-modal-title"
                  className="font-display text-3xl font-normal tracking-tight text-white"
                >
                  {property.title}
                </h2>
                <p className="mt-2 font-mono-tabular text-lg text-white/90">
                  {property.priceDisplay}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/12 font-mono-tabular">
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-white/50">
                    Bedrooms
                  </span>
                  <span className="text-lg">{property.bedrooms}</span>
                </div>
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-white/50">
                    Bathrooms
                  </span>
                  <span className="text-lg">{property.bathrooms}</span>
                </div>
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-white/50">
                    Area
                  </span>
                  <span className="text-lg">
                    {property.areaSqFt.toLocaleString()} sf
                  </span>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-white/80">
                {property.summary}
              </p>

              <div className="space-y-2.5">
                <p className="text-xs uppercase tracking-[0.18em] text-white/55">
                  Architectural Highlights
                </p>
                <ul className="space-y-2 text-sm text-white/80">
                  {property.architecturalHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 bg-[#FA3030] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/12">
              <p className="text-xs text-white/55 leading-relaxed">
                Demonstration architectural showcase. Contact The Isaac Rosenberg
                Team for verified New York listings and private opportunities.
              </p>
              <button
                type="button"
                onClick={() => onEnquire(property)}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#FA3030] hover:bg-[#dc2626] text-white text-xs font-medium uppercase tracking-[0.16em] px-6 py-4 transition-colors"
              >
                <span>Enquire About Comparable Listings</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
