import { ArrowUpRight, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

interface ReviewSectionProps {
  variant?: 'dark' | 'light';
}

export function ReviewSection({ variant = 'light' }: ReviewSectionProps) {
  const isDark = variant === 'dark';

  return (
    <section
      aria-label="Verified Google client reviews"
      className={`py-20 lg:py-28 border-t ${
        isDark
          ? 'bg-[#0b0b0d] text-white border-white/12'
          : 'bg-[#f7f6f3] text-[#0a0a0b] border-black/10'
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5" data-reveal>
            <p className="text-xs uppercase tracking-[0.22em] text-[#FA3030] font-medium">
              Verified Client Feedback · {BUSINESS_INFO.googleReviewSource}
            </p>
            <div className="flex items-baseline gap-4">
              <span className="font-display text-7xl lg:text-8xl font-normal tracking-tight tabular-nums">
                {BUSINESS_INFO.googleRating}
              </span>
              <div className="space-y-1.5">
                <div
                  className="flex items-center gap-1 text-[#FA3030]"
                  aria-label="Rated 5.0 out of 5 stars on Google"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#FA3030] text-[#FA3030]"
                    />
                  ))}
                </div>
                <p
                  className={`font-mono-tabular text-sm ${
                    isDark ? 'text-white/75' : 'text-black/70'
                  }`}
                >
                  Based on {BUSINESS_INFO.googleReviewCount} verified{' '}
                  {BUSINESS_INFO.googleReviewSource} reviews
                </p>
              </div>
            </div>
          </div>

          <div
            className={`lg:col-span-7 p-8 lg:p-10 border space-y-6 ${
              isDark
                ? 'bg-[#121215] border-white/12'
                : 'bg-white border-black/10'
            }`}
            data-reveal
          >
            <h2 className="font-display text-3xl lg:text-4xl font-normal tracking-tight text-balance">
              Reputation Earned Through Every Transaction
            </h2>
            <p
              className={`text-base leading-relaxed ${
                isDark ? 'text-white/75' : 'text-black/70'
              }`}
            >
              The Isaac Rosenberg Team maintains a verified{' '}
              {BUSINESS_INFO.googleRating}-star rating across{' '}
              {BUSINESS_INFO.googleReviewCount} client reviews on{' '}
              {BUSINESS_INFO.googleReviewSource}. To preserve authenticity, we
              publish only verified review metrics and link directly to our
              official {BUSINESS_INFO.googleReviewSource} Maps profile where
              every client review can be read in full.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                  isDark
                    ? 'bg-white text-[#0a0a0b] hover:bg-[#FA3030] hover:text-white'
                    : 'bg-[#0a0a0b] text-white hover:bg-[#FA3030]'
                }`}
              >
                <span>
                  Read All {BUSINESS_INFO.googleReviewCount} Reviews on Google
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <span
                className={`text-xs uppercase tracking-[0.16em] ${
                  isDark ? 'text-white/55' : 'text-black/55'
                }`}
              >
                Source: {BUSINESS_INFO.googleReviewSource} Maps ·{' '}
                {BUSINESS_INFO.addressLine1}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
