import { useState, useEffect, useLayoutEffect, useRef, useCallback, lazy, Suspense } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { PageId, ServiceCategory } from './types';
import { SERVICES_DATA } from './data/companyData';
import { getPageMetadata } from './seo';
import { SITE_URL, pagePath, readLocation } from './routes';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { EmailFallbackPanel } from './components/EmailFallbackPanel';
import { useCalmScrolling } from './performance';
import { PageTransition } from './components/MotionPrimitives';
import { SvgSplashScreen } from './components/SvgSplashScreen';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ServicePage = lazy(() => import('./pages/ServicePage').then((m) => ({ default: m.ServicePage })));
const QuotePage = lazy(() => import('./pages/QuotePage').then((m) => ({ default: m.QuotePage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })));

export default function App() {
  useCalmScrolling();
  const [currentPage, setCurrentPage] = useState<PageId>(readLocation);
  const [quoteCategory, setQuoteCategory] = useState<ServiceCategory>('software-ai');
  const [showSplash, setShowSplash] = useState<boolean>(() => typeof window !== 'undefined');
  const handleSplashComplete = useCallback(() => setShowSplash(false), []);

  useEffect(() => {
    const syncWithAddress = () => setCurrentPage(readLocation());

    // popstate covers back/forward; hashchange catches old `#about` links typed into an open tab.
    window.addEventListener('popstate', syncWithAddress);
    window.addEventListener('hashchange', syncWithAddress);

    // Honour a section anchor on first load, once the page has rendered.
    const anchor = window.location.hash.slice(1);
    const timer = anchor
      ? window.setTimeout(() => document.getElementById(anchor)?.scrollIntoView({ block: 'start' }), 300)
      : undefined;

    return () => {
      window.removeEventListener('popstate', syncWithAddress);
      window.removeEventListener('hashchange', syncWithAddress);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const { title, description } = getPageMetadata(currentPage);
    document.title = title;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + pagePath(currentPage));
    updateMeta('meta[property="og:url"]', SITE_URL + pagePath(currentPage));
    updateMeta('meta[name="description"]', description);
    updateMeta('meta[property="og:title"]', title);
    updateMeta('meta[property="og:description"]', description);
    updateMeta('meta[name="twitter:title"]', title);
    updateMeta('meta[name="twitter:description"]', description);
  }, [currentPage]);

  // Where to scroll once the next page is on screen: a section, or (by default) the top.
  const pendingAnchor = useRef<string | null>(null);
  const hasNavigated = useRef(false);

  // Every page change, including Back and Forward, starts at the right place. Doing it here, after
  // the new page is in place, avoids a smooth scroll from the old page getting cut short.
  useLayoutEffect(() => {
    if (!hasNavigated.current) {
      hasNavigated.current = true;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    const anchor = pendingAnchor.current;
    pendingAnchor.current = null;
    if (!anchor) return;

    let tries = 0;
    const timer = window.setInterval(() => {
      const target = document.getElementById(anchor);
      if (target || ++tries > 20) {
        window.clearInterval(timer);
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
    return () => window.clearInterval(timer);
  }, [currentPage]);

  const handleNavigate = (page: PageId, anchorId?: string) => {
    const activeService = SERVICES_DATA[currentPage];
    if (page === 'quote' && activeService) {
      setQuoteCategory(activeService.category);
    } else if (SERVICES_DATA[page]) {
      setQuoteCategory(SERVICES_DATA[page].category);
    }

    const path = pagePath(page);
    if (window.location.pathname !== path || window.location.hash) {
      window.history.pushState(null, '', path);
    }

    if (page === currentPage) {
      // Already on this page: just glide to the section, or back to the top.
      const target = anchorId ? document.getElementById(anchorId) : null;
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    pendingAnchor.current = anchorId ?? null;
    setCurrentPage(page);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#263445]">
        {/* Skip to Main Content for WCAG Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 bg-[#142D49] text-white px-4 py-2 rounded-md font-semibold text-xs shadow-lg"
        >
          Skip to main content
        </a>

            {/* Corporate Header */}
            <Header currentPage={currentPage} onNavigate={handleNavigate} />

            {/* Main Content Area */}
            <main id="main-content" className="flex-1 focus:outline-none" tabIndex={-1}>
              <PageTransition pageKey={currentPage}>
                <Suspense fallback={<div className="min-h-screen" />}>
                {currentPage === 'home' && <HomePage
                    onNavigate={handleNavigate}
                    onRequestQuote={(category) => {
                      setQuoteCategory(category);
                      handleNavigate('quote');
                    }}
                  />}
                {currentPage === 'about' && (
                  <AboutPage
                    onNavigate={handleNavigate}
                    onRequestQuote={(category) => {
                      setQuoteCategory(category);
                      handleNavigate('quote');
                    }}
                  />
                )}

                {/* AI & Software Consulting Service Pages */}
                {currentPage === 'ai-development' && (
                  <ServicePage pageId="ai-development" onNavigate={handleNavigate} />
                )}
                {currentPage === 'agentic-ai' && (
                  <ServicePage pageId="agentic-ai" onNavigate={handleNavigate} />
                )}
                {currentPage === 'mobile-app-development' && (
                  <ServicePage pageId="mobile-app-development" onNavigate={handleNavigate} />
                )}
                {currentPage === 'web-app-development' && (
                  <ServicePage pageId="web-app-development" onNavigate={handleNavigate} />
                )}
                {currentPage === 'software-consulting' && (
                  <ServicePage pageId="software-consulting" onNavigate={handleNavigate} />
                )}

                {/* Rebar Detailing & Estimation Service Pages */}
                {currentPage === 'rebar-estimation' && (
                  <ServicePage pageId="rebar-estimation" onNavigate={handleNavigate} />
                )}
                {currentPage === 'rebar-detailing' && (
                  <ServicePage pageId="rebar-detailing" onNavigate={handleNavigate} />
                )}
                {currentPage === 'bar-bending-schedules' && (
                  <ServicePage pageId="bar-bending-schedules" onNavigate={handleNavigate} />
                )}
                {currentPage === 'structural-elements-industries' && (
                  <ServicePage pageId="structural-elements-industries" onNavigate={handleNavigate} />
                )}

                {/* Property Title Service Pages */}
                {currentPage === 'title-abstracting' && (
                  <ServicePage pageId="title-abstracting" onNavigate={handleNavigate} />
                )}
                {currentPage === 'title-examination' && (
                  <ServicePage pageId="title-examination" onNavigate={handleNavigate} />
                )}

                {/* Lead Conversion, Contact, and Legal Pages */}
                {currentPage === 'quote' && (
                  <QuotePage onNavigate={handleNavigate} initialCategory={quoteCategory} />
                )}
                {currentPage === 'contact' && <ContactPage onNavigate={handleNavigate} />}
                {currentPage === 'privacy-policy' && (
                  <LegalPage pageId="privacy-policy" onNavigate={handleNavigate} />
                )}
                {currentPage === 'terms' && (
                  <LegalPage pageId="terms" onNavigate={handleNavigate} />
                )}
                </Suspense>
              </PageTransition>
            </main>

            {/* Corporate Footer */}
            <Footer onNavigate={handleNavigate} />
      </div>

      <EmailFallbackPanel />

      <AnimatePresence>
        {showSplash && (
          <SvgSplashScreen key="svg-splash" onComplete={handleSplashComplete} />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
