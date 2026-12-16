import { ArrowRight } from 'lucide-react';
import type { AppRoute } from '../components/Navbar';
import { ReviewSection } from '../components/ReviewSection';
import {
  ADVISORY_PILLARS,
  BUSINESS_INFO,
  SERVICES_LIST,
} from '../data/business';
import { VILLA_MEDIA } from '../data/properties';

interface AboutProps {
  onNavigate: (path: AppRoute) => void;
}

export function About({ onNavigate }: AboutProps) {
  return (
    <div className="bg-white text-[#0a0a0b] pt-28 md:pt-32">
      {/* Intro Split */}
      <section className="mx-auto max-w-[1440px] px-6 lg:px-12 pb-20 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <p className="text-xs uppercase tracking-[0.22em] text-[#FA3030] font-medium">
                {BUSINESS_INFO.brokerage} · {BUSINESS_INFO.addressLine1}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight leading-[1.02] text-balance">
                {BUSINESS_INFO.name}
              </h1>
              <p className="text-base lg:text-lg leading-relaxed text-black/75">
                Based at {BUSINESS_INFO.fullAddress}, {BUSINESS_INFO.name}{' '}
                brings a calm, architectural, and client-first perspective to
                buying and selling real estate across New York.
              </p>
              <p className="text-base leading-relaxed text-black/65">
                We believe exceptional homes deserve presentation that matches
                their craftsmanship—and every client deserves attentive guidance
                grounded in honest counsel, clear preparation, and disciplined
                negotiation.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-black/12">
              <div>
                <span className="block text-[11px] uppercase tracking-[0.18em] text-black/50">
                  Manhattan Office
                </span>
                <span className="mt-1 block text-sm font-medium">
                  {BUSINESS_INFO.fullAddress}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-[0.18em] text-black/50">
                  Direct Telephone
                </span>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="mt-1 block text-sm font-medium tabular-nums hover:text-[#FA3030] transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[360px] lg:min-h-[520px] bg-[#111113] overflow-hidden">
              <img
                src={VILLA_MEDIA.entranceLiving.src}
                alt={VILLA_MEDIA.entranceLiving.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Advisory Services */}
      <section className="bg-[#060606] text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 space-y-14">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-[#FA3030] font-medium">
              Advisory Scope
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-normal tracking-tight text-balance">
              Focused Representation Across Every Stage
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/15 pt-10">
            {SERVICES_LIST.map((service) => (
              <div key={service.index} className="space-y-4">
                <span className="font-mono-tabular text-xs text-[#FA3030]">
                  {service.index}
                </span>
                <h3 className="font-display text-2xl lg:text-3xl font-normal tracking-tight">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/75">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client-Focused Philosophy */}
      <section className="bg-white text-[#0a0a0b] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs uppercase tracking-[0.22em] text-[#FA3030] font-medium">
                Philosophy
              </p>
              <h2 className="font-display text-4xl font-normal tracking-tight">
                A More Personal Approach
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {ADVISORY_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="border-t border-black/15 pt-6 space-y-2.5"
                >
                  <span className="font-mono-tabular text-xs text-[#FA3030]">
                    {pillar.index}
                  </span>
                  <h3 className="font-display text-2xl font-normal">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-black/70">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Verified Google Reviews */}
      <ReviewSection variant="light" />

      {/* Contact CTA */}
      <section className="bg-[#060606] text-white py-20 lg:py-24 border-t border-white/12">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-3xl lg:text-4xl font-normal tracking-tight">
              Begin a Conversation With Our Team
            </h2>
            <p className="text-sm text-white/70">
              Available at {BUSINESS_INFO.fullAddress} and by telephone at{' '}
              {BUSINESS_INFO.phoneDisplay}.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2.5 bg-[#FA3030] hover:bg-[#dc2626] text-white text-xs font-medium uppercase tracking-[0.16em] px-7 py-4 transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Schedule Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
