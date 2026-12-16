import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { initSectionReveals } from '../animations/pageTransitions';
import { CinematicHero } from '../components/CinematicHero';
import { HouseJourney } from '../components/HouseJourney';
import type { AppRoute } from '../components/Navbar';
import { PropertyCard } from '../components/PropertyCard';
import { PropertyGallery } from '../components/PropertyGallery';
import { ReviewSection } from '../components/ReviewSection';
import { ADVISORY_PILLARS, BUSINESS_INFO } from '../data/business';
import {
  DEMONSTRATION_PROPERTIES,
  type DemonstrationProperty,
} from '../data/properties';

interface HomeProps {
  onNavigate: (path: AppRoute, propertyInterest?: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [selectedProperty, setSelectedProperty] =
    useState<DemonstrationProperty | null>(null);

  useEffect(() => {
    if (!pageRef.current) return;
    return initSectionReveals(pageRef.current);
  }, []);

  const scrollToJourney = () => {
    const el = document.getElementById('house-journey');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const featured = DEMONSTRATION_PROPERTIES.slice(0, 3);

  return (
    <div ref={pageRef} className="bg-[#060606] text-white">
      {/* SECTION A: CINEMATIC HERO */}
      <CinematicHero
        onExploreProperties={() => onNavigate('/properties')}
        onStartJourney={scrollToJourney}
      />

      {/* SECTION B: THE HOUSE JOURNEY (PINNED SCROLL-CONTROLLED WALKTHROUGH) */}
      <HouseJourney />

      {/* SECTION C: FEATURED PROPERTIES (DEMONSTRATION SHOWCASES) */}
      <section
        aria-label="Featured demonstration properties"
        className="bg-[#060606] text-white py-24 lg:py-32 border-t border-white/12"
      >
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 space-y-12">
          <div
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
            data-reveal
          >
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.22em] text-[#FA3030] font-medium">
                Representative Portfolio · Demonstration Showcases
              </p>
              <h2 className="font-display text-4xl lg:text-5xl font-normal tracking-tight text-balance">
                Architectural Presentation Standard
              </h2>
              <p className="text-sm md:text-base leading-relaxed text-white/70">
                Illustrative demonstration residences showcasing how we frame
                architecture, light, and spatial storytelling. Contact our
                advisory desk for verified active New York inventory.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/properties')}
              className="inline-flex items-center gap-2.5 border border-white/25 hover:border-white px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <span>Explore All Showcases</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featured.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onSelect={setSelectedProperty}
                variant="dark"
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION D: WHY WORK WITH US */}
      <section
        aria-label="Why work with The Isaac Rosenberg Team"
        className="bg-white text-[#0a0a0b] py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-6" data-reveal>
              <p className="text-xs uppercase tracking-[0.22em] text-[#FA3030] font-medium">
                Why Work With Us
              </p>
              <h2 className="font-display text-4xl lg:text-5xl font-normal tracking-tight leading-[1.05] text-balance">
                Advisory Rooted in Precision and Personal Care
              </h2>
              <p className="text-base leading-relaxed text-black/70">
                Representing buyers and sellers at {BUSINESS_INFO.brokerage},{' '}
                {BUSINESS_INFO.name} approaches every residence with measured
                preparation, clear counsel, and tailored strategy.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2.5 bg-[#0a0a0b] hover:bg-[#FA3030] text-white text-xs font-medium uppercase tracking-[0.16em] px-6 py-3.5 transition-colors"
                >
                  <span>About the Team</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-black/10 border-y border-black/10">
              {ADVISORY_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="py-7 lg:py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
                  data-reveal
                >
                  <span className="sm:col-span-2 font-mono-tabular text-xs text-[#FA3030]">
                    {pillar.index}
                  </span>
                  <div className="sm:col-span-10 space-y-2">
                    <h3 className="font-display text-2xl lg:text-3xl font-normal tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="text-sm lg:text-base leading-relaxed text-black/70">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION E: CLIENT REVIEWS (VERIFIED GOOGLE RATING) */}
      <ReviewSection variant="light" />

      {/* SECTION F: FINAL CALL TO ACTION */}
      <section
        aria-label="Consultation call to action"
        className="bg-[#060606] text-white py-24 lg:py-32 border-t border-white/12"
      >
        <div
          className="mx-auto max-w-[1440px] px-6 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-10"
          data-reveal
        >
          <div className="max-w-2xl space-y-4">
            <p className="text-xs uppercase tracking-[0.22em] text-[#FA3030] font-medium">
              {BUSINESS_INFO.fullAddress}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight leading-[1.02] text-balance">
              Your Next Chapter Starts Here.
            </h2>
            <p className="text-base leading-relaxed text-white/75">
              Speak directly with {BUSINESS_INFO.name} at{' '}
              {BUSINESS_INFO.phoneDisplay} or request a private buying or
              selling consultation in New York.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/properties')}
              className="inline-flex items-center gap-2.5 border border-white/30 hover:border-white px-7 py-4 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Properties</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2.5 bg-[#FA3030] hover:bg-[#dc2626] px-7 py-4 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Contact the Team</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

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
