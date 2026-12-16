import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO, ROUTES, type RouteMeta } from '../data/business';

export type AppRoute = RouteMeta['path'];

interface NavbarProps {
  currentPath: AppRoute;
  onNavigate: (path: AppRoute) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const isLightPage = currentPath === '/properties' || currentPath === '/about';
  const solidHeader = scrolled || mobileOpen || isLightPage;

  const handleLinkClick = (e: React.MouseEvent, path: AppRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          solidHeader
            ? 'bg-[#060606]/95 backdrop-blur-md border-b border-white/12'
            : 'bg-gradient-to-b from-black/75 via-black/35 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 md:h-20 max-w-[1440px] items-center justify-between gap-8 px-6 lg:px-12">
          {/* Zone 1: Single clean wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="font-display text-xl md:text-2xl font-medium tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FA3030]"
          >
            {BUSINESS_INFO.name}
          </a>

          {/* Zone 2: Four concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {ROUTES.map((route) => {
              const isActive = currentPath === route.path;
              return (
                <a
                  key={route.path}
                  href={route.path}
                  onClick={(e) => handleLinkClick(e, route.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-xs font-medium uppercase tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FA3030] ${
                    isActive
                      ? 'text-white'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {route.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#FA3030] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary CTA action + mobile drawer trigger */}
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="hidden md:inline-flex items-center justify-center bg-[#FA3030] hover:bg-[#dc2626] text-white text-xs font-medium uppercase tracking-[0.14em] px-5 py-2.5 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Contact Team
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-white border border-white/20 hover:border-white/50 transition-colors focus-visible:outline-2 focus-visible:outline-[#FA3030]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 bg-[#060606] pt-24 pb-10 px-6 flex flex-col justify-between md:hidden"
        >
          <nav aria-label="Mobile links" className="flex flex-col gap-6">
            {ROUTES.map((route, idx) => {
              const isActive = currentPath === route.path;
              return (
                <a
                  key={route.path}
                  href={route.path}
                  onClick={(e) => handleLinkClick(e, route.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className="flex items-baseline justify-between border-b border-white/10 pb-4 text-white"
                >
                  <span className="font-display text-3xl font-normal tracking-tight">
                    {route.label}
                  </span>
                  <span
                    className={`font-mono-tabular text-xs ${
                      isActive ? 'text-[#FA3030]' : 'text-white/45'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="space-y-4 border-t border-white/15 pt-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/55">
              {BUSINESS_INFO.brokerage} · {BUSINESS_INFO.addressLine1}
            </p>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="block text-lg font-medium text-white tabular-nums"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="block w-full text-center bg-[#FA3030] text-white py-3.5 text-xs font-medium uppercase tracking-[0.16em]"
            >
              Schedule a Consultation
            </a>
          </div>
        </div>
      )}
    </>
  );
}
