import { ArrowUpRight } from 'lucide-react';
import type { DemonstrationProperty } from '../data/properties';

interface PropertyCardProps {
  property: DemonstrationProperty;
  onSelect: (property: DemonstrationProperty) => void;
  variant?: 'dark' | 'light';
}

export function PropertyCard({
  property,
  onSelect,
  variant = 'dark',
}: PropertyCardProps) {
  const isDark = variant === 'dark';

  return (
    <article
      className={`group flex flex-col border transition-colors duration-300 ${
        isDark
          ? 'bg-[#0e0e10] border-white/12 hover:border-white/30 text-white'
          : 'bg-white border-black/12 hover:border-black/35 text-[#0a0a0b]'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(property)}
        aria-label={`View architectural showcase: ${property.title}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#18181b] text-left focus-visible:outline-2 focus-visible:outline-[#FA3030]"
      >
        <img
          src={property.heroImage.src}
          alt={property.heroImage.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"
        />
      </button>

      <div className="flex flex-1 flex-col justify-between p-6 lg:p-7 space-y-6">
        <div className="space-y-3">
          <div
            className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] uppercase tracking-[0.18em] ${
              isDark ? 'text-white/60' : 'text-black/55'
            }`}
          >
            <span className="text-[#FA3030] font-medium">
              {property.demonstrationLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{property.propertyType}</span>
          </div>

          <h3 className="font-display text-2xl lg:text-3xl font-normal tracking-tight leading-snug">
            {property.title}
          </h3>

          <p
            className={`text-sm ${
              isDark ? 'text-white/70' : 'text-black/65'
            }`}
          >
            {property.location}
          </p>
        </div>

        <div
          className={`space-y-5 pt-4 border-t ${
            isDark ? 'border-white/12' : 'border-black/10'
          }`}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="font-mono-tabular text-base font-medium">
              {property.priceDisplay}
            </p>
            <p
              className={`font-mono-tabular text-xs ${
                isDark ? 'text-white/65' : 'text-black/60'
              }`}
            >
              {property.bedrooms} Beds · {property.bathrooms} Baths ·{' '}
              {property.areaSqFt.toLocaleString()} Sq Ft
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelect(property)}
            className={`w-full inline-flex items-center justify-between px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] border transition-colors duration-200 ${
              isDark
                ? 'border-white/25 text-white hover:bg-[#FA3030] hover:border-[#FA3030]'
                : 'border-black/20 text-[#0a0a0b] hover:bg-[#0a0a0b] hover:text-white'
            }`}
          >
            <span>View Property</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
