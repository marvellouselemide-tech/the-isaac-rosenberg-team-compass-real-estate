/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PAGE_TRANSITION_VARIANTS } from './animations/pageTransitions';
import { Footer } from './components/Footer';
import { type AppRoute, Navbar } from './components/Navbar';
import { BUSINESS_INFO, ROUTES } from './data/business';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Home } from './pages/Home';
import { Properties } from './pages/Properties';

function normalizePath(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/properties') return '/properties';
  if (cleaned === '/about') return '/about';
  if (cleaned === '/contact') return '/contact';
  return '/';
}

function updateSeoMetadata(routePath: AppRoute) {
  const meta = ROUTES.find((r) => r.path === routePath) ?? ROUTES[0];
  document.title = meta.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  setMeta('meta[name="description"]', meta.description);
  setMeta('meta[property="og:title"]', meta.title);
  setMeta('meta[property="og:description"]', meta.description);
  setMeta('meta[name="twitter:title"]', meta.title);
  setMeta('meta[name="twitter:description"]', meta.description);

  const origin =
    import.meta.env.VITE_SITE_URL?.trim() ||
    (typeof window !== 'undefined'
      ? window.location.origin
      : BUSINESS_INFO.defaultSiteUrl);
  const canonicalUrl = `${origin.replace(/\/+$/, '')}${routePath}`;

  setMeta('meta[property="og:url"]', canonicalUrl);
  const canonicalLink = document.querySelector('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.setAttribute('href', canonicalUrl);
  }
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<AppRoute>(() =>
    typeof window !== 'undefined'
      ? normalizePath(window.location.pathname)
      : '/'
  );
  const [contactPropertyInterest, setContactPropertyInterest] = useState('');

  useEffect(() => {
    updateSeoMetadata(currentPath);
  }, [currentPath]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (path: AppRoute, propertyInterest?: string) => {
      if (propertyInterest !== undefined) {
        setContactPropertyInterest(propertyInterest);
      } else if (path !== '/contact') {
        setContactPropertyInterest('');
      }

      if (path !== currentPath) {
        window.history.pushState({}, '', path);
        setCurrentPath(path);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
      window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 80);
    },
    [currentPath]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#060606] text-white font-sans-editorial">
      <Navbar currentPath={currentPath} onNavigate={(path) => navigate(path)} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            variants={PAGE_TRANSITION_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {currentPath === '/' && <Home onNavigate={navigate} />}
            {currentPath === '/properties' && (
              <Properties onNavigate={navigate} />
            )}
            {currentPath === '/about' && <About onNavigate={navigate} />}
            {currentPath === '/contact' && (
              <Contact initialPropertyInterest={contactPropertyInterest} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={(path) => navigate(path)} />
    </div>
  );
}
