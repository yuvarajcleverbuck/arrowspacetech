import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { PageId, ServiceCategory } from './types';
import { BUSINESS_CATEGORY_LABELS, SERVICES_DATA } from './data/companyData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PageTransition } from './components/MotionPrimitives';
import { SvgSplashScreen } from './components/SvgSplashScreen';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicePage } from './pages/ServicePage';
import { QuotePage } from './pages/QuotePage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

const getPageMetadata = (page: PageId): { title: string; description: string } => {
  const service = SERVICES_DATA[page];
  if (service) {
    const categoryName = BUSINESS_CATEGORY_LABELS[service.category];
    return {
      title: `${service.title} | ${categoryName} – Arrowspace Technology`,
      description: service.summary,
    };
  }

  switch (page) {
    case 'about':
      return {
        title: 'About Arrowspace Technology | AI & Software Technology Company',
        description:
          'Learn about Arrowspace Technology—an AI and software technology company headquartered in Land O’ Lakes, Florida with a Global Delivery & Engineering Center in Salem, India.',
      };
    case 'quote':
      return {
        title: 'Request a Project Quote | Arrowspace Technology',
        description:
          'Submit project requirements for AI & Software Consulting Services, Construction – Rebar Detailing & Estimation, or Property Title Services to receive a scoped quote.',
      };
    case 'contact':
      return {
        title: 'Contact Us | Arrowspace Technology',
        description:
          'Contact Arrowspace Technology headquarters in Land O’ Lakes, Florida (+1 (813) 810-1331) or our Salem, India engineering and delivery center.',
      };
    case 'privacy-policy':
      return {
        title: 'Privacy Policy | Arrowspace Technology',
        description:
          'Review how Arrowspace Technology handles business contact information, inquiry files, and data confidentiality.',
      };
    case 'terms':
      return {
        title: 'Terms & Conditions | Arrowspace Technology',
        description:
          'Review terms of engagement and service scope guidelines for Arrowspace Technology services.',
      };
    default:
      return {
        title: 'Arrowspace Technology | AI & Software Consulting Services, Rebar Detailing & Title Services',
        description:
          'Arrowspace Technology is an AI and software technology company providing AI & Software Consulting Services, Construction – Rebar Detailing & Estimation, and Property Title Services.',
      };
  }
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [quoteCategory, setQuoteCategory] = useState<ServiceCategory>('software-ai');
  const [showSplash, setShowSplash] = useState<boolean>(() => typeof window !== 'undefined');
  const handleSplashComplete = useCallback(() => setShowSplash(false), []);

  useEffect(() => {
    const parseHash = (): PageId => {
      const hash = window.location.hash.replace(/^#\/?/, '');
      const validPages: PageId[] = [
        'home',
        'about',
        'ai-development',
        'agentic-ai',
        'mobile-app-development',
        'web-app-development',
        'software-consulting',
        'rebar-estimation',
        'rebar-detailing',
        'bar-bending-schedules',
        'structural-elements-industries',
        'title-abstracting',
        'title-examination',
        'quote',
        'contact',
        'privacy-policy',
        'terms',
      ];
      if (validPages.includes(hash as PageId)) {
        return hash as PageId;
      }
      return 'home';
    };

    setCurrentPage(parseHash());

    const handleHashChange = () => {
      setCurrentPage(parseHash());
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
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

    updateMeta('meta[name="description"]', description);
    updateMeta('meta[property="og:title"]', title);
    updateMeta('meta[property="og:description"]', description);
    updateMeta('meta[name="twitter:title"]', title);
    updateMeta('meta[name="twitter:description"]', description);
  }, [currentPage]);

  const handleNavigate = (page: PageId, anchorId?: string) => {
    const activeService = SERVICES_DATA[currentPage];
    if (page === 'quote' && activeService) {
      setQuoteCategory(activeService.category);
    } else if (SERVICES_DATA[page]) {
      setQuoteCategory(SERVICES_DATA[page].category);
    }

    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : `#${page}`;

    if (anchorId) {
      window.setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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
                {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
                {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}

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
              </PageTransition>
            </main>

            {/* Corporate Footer */}
            <Footer onNavigate={handleNavigate} />
      </div>

      <AnimatePresence>
        {showSplash && (
          <SvgSplashScreen key="svg-splash" onComplete={handleSplashComplete} />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
