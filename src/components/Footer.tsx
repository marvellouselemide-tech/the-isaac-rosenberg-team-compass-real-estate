import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, ROUTES } from '../data/business';
import type { AppRoute } from './Navbar';

interface FooterProps {
  onNavigate: (path: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (e: React.MouseEvent, path: AppRoute) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#060606] text-white border-t border-white/12">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/12">
          <div className="md:col-span-5 space-y-4">
            <p className="text-xs uppercase tracking-[0.22em] text-[#FA3030]">
              {BUSINESS_INFO.brokerage}
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-normal tracking-tight text-balance">
              {BUSINESS_INFO.name}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-white/70">
              Dedicated residential real estate advisory across New York City,
              combining architectural presentation with thoughtful personal
              representation.
            </p>
          </div>

          <div className="md:col-span-3 space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-white/50">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {ROUTES.map((route) => (
                <li key={route.path}>
                  <a
                    href={route.path}
                    onClick={(e) => handleNav(e, route.path)}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {route.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-white/50">
              New York Office
            </p>
            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-[#FA3030] shrink-0" />
                <span>{BUSINESS_INFO.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FA3030] shrink-0" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-white hover:text-[#FA3030] transition-colors"
                >
                  <span>
                    {BUSINESS_INFO.googleRating} ★ on Google (
                    {BUSINESS_INFO.googleReviewCount} reviews)
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-white/50">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.fullName}. All rights
            reserved.
          </p>
          <p className="max-w-xl leading-relaxed">
            Architectural properties displayed on this site are representative
            demonstration showcases illustrating presentation standards, not active
            public MLS listings.
          </p>
        </div>
      </div>
    </footer>
  );
}
