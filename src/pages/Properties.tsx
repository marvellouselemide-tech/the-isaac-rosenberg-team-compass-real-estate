import { useMemo, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import type { AppRoute } from '../components/Navbar';
import { PropertyCard } from '../components/PropertyCard';
import { PropertyGallery } from '../components/PropertyGallery';
import {
  DEMONSTRATION_PROPERTIES,
  type DemonstrationProperty,
} from '../data/properties';
import {
  DEFAULT_PROPERTY_FILTERS,
  type PriceBand,
  type PropertyFilterCriteria,
  filterDemonstrationProperties,
} from '../utils/propertyFilters';

interface PropertiesProps {
  onNavigate: (path: AppRoute, propertyInterest?: string) => void;
}

const REGIONS: PropertyFilterCriteria['region'][] = [
  'all',
  'Manhattan',
  'Brooklyn',
  'Hudson Valley',
  'Tri-State',
];

export function Properties({ onNavigate }: PropertiesProps) {
  const [filters, setFilters] = useState<PropertyFilterCriteria>(
    DEFAULT_PROPERTY_FILTERS
  );
  const [selectedProperty, setSelectedProperty] =
    useState<DemonstrationProperty | null>(null);

  const filteredProperties = useMemo(
    () => filterDemonstrationProperties(DEMONSTRATION_PROPERTIES, filters),
    [filters]
  );

  const hasActiveFilters =
    filters.searchQuery.trim() !== '' ||
    filters.region !== 'all' ||
    filters.minBedrooms > 0 ||
    filters.minBathrooms > 0 ||
    filters.priceBand !== 'all';

  return (
    <div className="bg-[#f7f6f3] text-[#0a0a0b] min-h-screen pt-28 md:pt-32 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12 space-y-12">
        {/* Editorial Header */}
        <div className="border-b border-black/12 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs uppercase tracking-[0.22em] text-[#FA3030] font-medium">
              Architectural Showcase Portfolio · Demonstration Properties
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-balance">
              Curated Residence Studies
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-black/70">
              Each residence below is clearly marked as a representative
              demonstration showcase illustrating architectural presentation
              and buyer-matching criteria across New York and nearby enclaves.
              Contact our team for verified private and active MLS inventory.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <p className="font-mono-tabular text-xs uppercase tracking-[0.18em] text-black/60">
              Showing {filteredProperties.length} of{' '}
              {DEMONSTRATION_PROPERTIES.length} Showcases
            </p>
          </div>
        </div>

        {/* Filter Controls */}
        <section
          aria-label="Filter demonstration residences"
          className="bg-white border border-black/10 p-6 space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            {/* Search by Location or Title */}
            <div className="md:col-span-4">
              <label
                htmlFor="property-search"
                className="block text-[11px] uppercase tracking-[0.16em] text-black/60 mb-2"
              >
                Search Location or Style
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-black/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="property-search"
                  type="search"
                  value={filters.searchQuery}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      searchQuery: e.target.value,
                    }))
                  }
                  placeholder="Manhattan, Tribeca, Glass, Loft..."
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-black/20 focus:border-[#0a0a0b] focus:outline-none"
                />
              </div>
            </div>

            {/* Price Band */}
            <div className="md:col-span-3">
              <label
                htmlFor="filter-price"
                className="block text-[11px] uppercase tracking-[0.16em] text-black/60 mb-2"
              >
                Illustrative Price Range
              </label>
              <select
                id="filter-price"
                value={filters.priceBand}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    priceBand: e.target.value as PriceBand,
                  }))
                }
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-black/20 focus:border-[#0a0a0b] focus:outline-none"
              >
                <option value="all">All Illustrative Ranges</option>
                <option value="under-8m">Under $8,000,000</option>
                <option value="8m-10m">$8,000,000 – $10,000,000</option>
                <option value="over-10m">$10,000,000+</option>
              </select>
            </div>

            {/* Bedrooms */}
            <div className="md:col-span-2">
              <label
                htmlFor="filter-beds"
                className="block text-[11px] uppercase tracking-[0.16em] text-black/60 mb-2"
              >
                Bedrooms
              </label>
              <select
                id="filter-beds"
                value={filters.minBedrooms}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    minBedrooms: Number(e.target.value),
                  }))
                }
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-black/20 focus:border-[#0a0a0b] focus:outline-none"
              >
                <option value={0}>Any Bedrooms</option>
                <option value={3}>3+ Bedrooms</option>
                <option value={4}>4+ Bedrooms</option>
                <option value={5}>5+ Bedrooms</option>
              </select>
            </div>

            {/* Bathrooms */}
            <div className="md:col-span-2">
              <label
                htmlFor="filter-baths"
                className="block text-[11px] uppercase tracking-[0.16em] text-black/60 mb-2"
              >
                Bathrooms
              </label>
              <select
                id="filter-baths"
                value={filters.minBathrooms}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    minBathrooms: Number(e.target.value),
                  }))
                }
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-black/20 focus:border-[#0a0a0b] focus:outline-none"
              >
                <option value={0}>Any Bathrooms</option>
                <option value={3}>3+ Bathrooms</option>
                <option value={4}>4+ Bathrooms</option>
                <option value={5}>5+ Bathrooms</option>
              </select>
            </div>

            {/* Reset */}
            <div className="md:col-span-1">
              <button
                type="button"
                onClick={() => setFilters(DEFAULT_PROPERTY_FILTERS)}
                disabled={!hasActiveFilters}
                aria-label="Reset property filters"
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs uppercase tracking-[0.12em] border border-black/20 hover:border-[#0a0a0b] disabled:opacity-40 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Interactive Region Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-black/10">
            {REGIONS.map((region) => {
              const active = filters.region === region;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, region }))}
                  className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0a0a0b] text-white'
                      : 'bg-[#f7f6f3] text-black/70 hover:text-[#0a0a0b]'
                  }`}
                >
                  {region === 'all' ? 'All Locations' : region}
                </button>
              );
            })}
          </div>
        </section>

        {/* Property Grid or Empty State */}
        {filteredProperties.length === 0 ? (
          <div className="bg-white border border-black/10 p-12 text-center space-y-4">
            <h2 className="font-display text-3xl font-normal">
              No Demonstration Showcases Match These Criteria
            </h2>
            <p className="text-sm text-black/65 max-w-md mx-auto">
              Adjust your search filters or contact our team directly to discuss
              specific New York property requirements.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setFilters(DEFAULT_PROPERTY_FILTERS)}
                className="px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] bg-[#0a0a0b] text-white hover:bg-[#FA3030] transition-colors"
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] border border-black/25 hover:border-[#0a0a0b] transition-colors"
              >
                Request Custom Search
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onSelect={setSelectedProperty}
                variant="light"
              />
            ))}
          </div>
        )}
      </div>

      <PropertyGallery
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onEnquire={(prop) => {
          setSelectedProperty(null);
          onNavigate('/contact', prop.title);
        }}
      />
    </div>
  );
}
