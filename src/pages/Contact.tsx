import { ArrowUpRight, MapPin, Phone, Star } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { BUSINESS_INFO } from '../data/business';

interface ContactProps {
  initialPropertyInterest?: string;
}

export function Contact({ initialPropertyInterest = '' }: ContactProps) {
  return (
    <div className="bg-[#060606] text-white min-h-screen pt-28 md:pt-32 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12 space-y-16">
        {/* Header */}
        <div className="border-b border-white/12 pb-10 max-w-3xl space-y-4">
          <p className="text-xs uppercase tracking-[0.22em] text-[#FA3030] font-medium">
            Private Consultation · {BUSINESS_INFO.brokerage}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-balance">
            Connect With {BUSINESS_INFO.name}
          </h1>
          <p className="text-base leading-relaxed text-white/75">
            Reach out to discuss New York residential opportunities, arrange a
            private property consultation, or speak directly by telephone.
          </p>
        </div>

        {/* Two-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Verified Office Information & Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#0e0e11] border border-white/12 p-7 lg:p-8 space-y-6">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-[0.18em] text-white/50">
                  Brokerage Office
                </p>
                <p className="font-display text-2xl font-normal">
                  {BUSINESS_INFO.fullName}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/12 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-1 text-[#FA3030] shrink-0" />
                  <div>
                    <p className="text-white/95">{BUSINESS_INFO.addressLine1}</p>
                    <p className="text-white/65">{BUSINESS_INFO.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#FA3030] shrink-0" />
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-white/95 hover:text-[#FA3030] transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Star className="w-4 h-4 fill-[#FA3030] text-[#FA3030] shrink-0" />
                  <span className="text-white/80 tabular-nums">
                    {BUSINESS_INFO.googleRating} rating from{' '}
                    {BUSINESS_INFO.googleReviewCount} Google reviews
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 bg-[#FA3030] hover:bg-[#dc2626] text-white text-xs font-medium uppercase tracking-[0.16em] px-5 py-3 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Now</span>
                </a>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/25 hover:border-white text-white text-xs font-medium uppercase tracking-[0.16em] px-5 py-3 transition-colors"
                >
                  <span>Open Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Interactive Google Map Location */}
            <div className="border border-white/12 bg-[#0e0e11] overflow-hidden">
              <div className="aspect-[4/3] w-full">
                <iframe
                  title="The Isaac Rosenberg Team – Compass Real Estate Office Location at 110 5th Ave, New York"
                  src={BUSINESS_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale contrast-125 opacity-90"
                />
              </div>
              <div className="px-5 py-3.5 border-t border-white/12 flex items-center justify-between text-xs text-white/65">
                <span>110 5th Ave, New York, NY 10011</span>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#FA3030] inline-flex items-center gap-1"
                >
                  <span>Directions</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Validated Consultation Form */}
          <div className="lg:col-span-7 bg-white text-[#0a0a0b] p-8 lg:p-12">
            <div className="space-y-2 pb-8 mb-8 border-b border-black/10">
              <p className="text-xs uppercase tracking-[0.2em] text-[#FA3030] font-medium">
                Direct Inquiry
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-normal tracking-tight">
                Request a Private Consultation
              </h2>
              <p className="text-sm text-black/65">
                Share your goals below and we will follow up to arrange a
                conversation.
              </p>
            </div>

            <ContactForm
              initialPropertyInterest={initialPropertyInterest}
              variant="light"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
