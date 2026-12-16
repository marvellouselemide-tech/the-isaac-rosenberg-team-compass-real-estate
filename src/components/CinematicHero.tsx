import { ArrowRight, ChevronDown } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { VILLA_MEDIA } from '../data/properties';

interface CinematicHeroProps {
  onExploreProperties: () => void;
  onStartJourney: () => void;
}

export function CinematicHero({
  onExploreProperties,
  onStartJourney,
}: CinematicHeroProps) {
  return (
    <section
      aria-label="Hero showcase"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#060606] text-white flex flex-col justify-end"
    >
      {/* Edge-to-edge full-screen architectural backdrop with subtle Ken Burns drift */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={VILLA_MEDIA.exterior.src}
          alt=""
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center hero-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060606] via-[#060606]/45 to-[#060606]/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060606]/80 via-[#060606]/25 to-transparent" />
      </div>

      {/* Editorial Foreground */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 lg:px-12 pt-32 pb-12 md:pb-16">
        <div className="max-w-3xl space-y-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.22em] text-white/80">
            <span className="text-[#FA3030] font-medium">
              {BUSINESS_INFO.brokerage}
            </span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span>{BUSINESS_INFO.addressLine1}, New York</span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span className="tabular-nums">
              {BUSINESS_INFO.googleRating} Google Rating ({BUSINESS_INFO.googleReviewCount} Reviews)
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.75rem,6vw,5.25rem)] font-normal leading-[0.98] tracking-[-0.02em] text-white text-balance">
            A Different Perspective on Living.
          </h1>

          <p className="max-w-xl text-base md:text-lg leading-relaxed text-white/85">
            Discover exceptional homes and a more personal approach to real estate
            in New York.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onExploreProperties}
              className="inline-flex items-center gap-3 bg-[#FA3030] hover:bg-[#dc2626] text-white text-xs font-medium uppercase tracking-[0.16em] px-7 py-4 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore Properties</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onStartJourney}
              className="inline-flex items-center gap-2.5 border border-white/30 hover:border-white bg-black/35 hover:bg-black/60 text-white text-xs font-medium uppercase tracking-[0.16em] px-6 py-4 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA3030]"
            >
              <span>Begin Architectural Film</span>
            </button>
          </div>
        </div>

        {/* Minimalist Scroll Cue */}
        <div className="mt-12 md:mt-16 flex items-center justify-between border-t border-white/15 pt-6">
          <button
            type="button"
            onClick={onStartJourney}
            className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/75 hover:text-white transition-colors"
          >
            <span className="inline-flex h-8 w-5 items-start justify-center border border-white/35 p-1">
              <span className="block h-2 w-0.5 bg-[#FA3030] scroll-cue-line" />
            </span>
            <span>Scroll to Enter the Residence</span>
            <ChevronDown className="w-3.5 h-3.5 text-white/60 group-hover:translate-y-0.5 transition-transform" />
          </button>

          <p className="hidden sm:block font-mono-tabular text-xs text-white/55">
            {BUSINESS_INFO.phoneDisplay}
          </p>
        </div>
      </div>
    </section>
  );
}
