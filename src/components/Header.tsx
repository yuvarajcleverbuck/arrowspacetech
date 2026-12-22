import React, { useState, useEffect, useRef } from 'react';
import { EmailLink } from './EmailLink';
import { PageLink } from './PageLink';
import { AnimatePresence, motion } from 'motion/react';
import { PageId } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { CORPORATE_EASE, MOTION_TIMING } from './MotionPrimitives';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, anchorId?: string) => void;
}

type ServiceGroupId = 'ai' | 'rebar' | 'title';

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [openDropdown, setOpenDropdown] = useState<ServiceGroupId | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedGroup, setMobileExpandedGroup] = useState<ServiceGroupId | null>('ai');

  const aiDropdownRef = useRef<HTMLDivElement>(null);
  const rebarDropdownRef = useRef<HTMLDivElement>(null);
  const titleDropdownRef = useRef<HTMLDivElement>(null);

  const isAiActive = [
    'ai-development',
    'agentic-ai',
    'mobile-app-development',
    'web-app-development',
    'software-consulting',
  ].includes(currentPage);

  const isRebarActive = [
    'rebar-estimation',
    'rebar-detailing',
    'bar-bending-schedules',
    'structural-elements-industries',
  ].includes(currentPage);

  const isTitleActive = ['title-abstracting', 'title-examination'].includes(currentPage);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        aiDropdownRef.current &&
        !aiDropdownRef.current.contains(target) &&
        rebarDropdownRef.current &&
        !rebarDropdownRef.current.contains(target) &&
        titleDropdownRef.current &&
        !titleDropdownRef.current.contains(target)
      ) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isAiActive) {
      setMobileExpandedGroup('ai');
    } else if (isRebarActive) {
      setMobileExpandedGroup('rebar');
    } else if (isTitleActive) {
      setMobileExpandedGroup('title');
    }
  }, [isAiActive, isRebarActive, isTitleActive]);

  const handleNavClick = (page: PageId, anchorId?: string) => {
    onNavigate(page, anchorId);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  const toggleMobileGroup = (group: ServiceGroupId) => {
    setMobileExpandedGroup((prev) => (prev === group ? null : group));
  };

  return (
    <>
      {/* Top Utility Bar for Direct Contact */}
      <div className="bg-[#142D49] text-white/80 text-xs py-2 px-4 sm:px-6 border-b border-white/10 hidden sm:block">
        <div className="max-w-[93rem] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 lg:gap-6">
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="text-white/50">US HQ:</span>
              <span className="text-white">Land O&apos; Lakes, Florida</span>
            </span>
            <span className="text-white/20" aria-hidden="true">|</span>
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="text-white/50">Delivery Center:</span>
              <span className="text-white">Salem, Tamil Nadu</span>
            </span>
          </div>
          <div className="flex items-center gap-4 lg:gap-6">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="text-white/90 hover:text-white transition-colors whitespace-nowrap"
            >
              Direct: {COMPANY_INFO.phoneDisplay}
            </a>
            <span className="text-white/20" aria-hidden="true">|</span>
            <EmailLink to={COMPANY_INFO.salesEmail}
              className="text-white/90 hover:text-white transition-colors whitespace-nowrap"
            >
              {COMPANY_INFO.salesEmail}
            </EmailLink>
          </div>
        </div>
      </div>

      {/* Main Top Bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#E2E8F0] shadow-xs">
        <div className="max-w-[96rem] min-[1720px]:max-w-[116rem] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4 min-[1720px]:gap-8">

          {/* Zone 1: Brand logo */}
          <PageLink page="home"
            onFollow={() => handleNavClick('home')}
            className="flex items-center text-left shrink-0 rounded-md"
            aria-label="Arrowspace Technology Home"
          >
            <img
              src="/assets/aistudio/arrowspace-logo.png"
              alt="Arrowspace Technology"
              className="h-11 sm:h-14 w-auto object-contain"
            />
          </PageLink>

          {/* Zone 2: Desktop Navigation (Standardized Full Service Labels at xl+ so zero overlap/wrap occurs) */}
          <nav
            className="hidden xl:flex items-center gap-4 min-[1440px]:gap-6 text-[14.5px] min-[1536px]:text-[15px] font-semibold text-[#142D49]"
            aria-label="Main Navigation"
          >
            {/* 1. Home */}
            <PageLink page="home"
              onFollow={() => handleNavClick('home')}
              data-active={currentPage === 'home'}
              className={`corp-nav-link hover:text-[#2563A6] transition-colors whitespace-nowrap shrink-0 py-2 ${
                currentPage === 'home' ? 'text-[#2563A6] font-semibold' : ''
              }`}
            >
              Home
            </PageLink>

            {/* 2. AI & Software Development Dropdown */}
            <div className="relative" ref={aiDropdownRef}>
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'ai' ? null : 'ai')}
                data-active={isAiActive || openDropdown === 'ai'}
                className={`corp-nav-link flex items-center gap-1 hover:text-[#2563A6] transition-colors whitespace-nowrap shrink-0 py-2 ${
                  isAiActive ? 'text-[#2563A6] font-semibold' : ''
                }`}
                aria-expanded={openDropdown === 'ai'}
                aria-haspopup="true"
              >
                <span className="text-left leading-tight">AI &amp; Software <br className="min-[1720px]:hidden" />Consulting Services</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                    openDropdown === 'ai' ? 'rotate-180 text-[#2563A6]' : 'text-[#667487]'
                  }`}
                />
              </button>

              <AnimatePresence>
                {openDropdown === 'ai' && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.985 }}
                    transition={{ duration: MOTION_TIMING.micro, ease: CORPORATE_EASE }}
                    className="absolute top-full left-0 mt-2 w-80 max-w-[calc(100vw-2rem)] bg-white rounded-xl shadow-xl border border-[#E2E8F0] p-2 z-50 origin-top-left"
                  >
                    <div className="px-3 py-2 text-xs font-semibold text-[#667487] uppercase tracking-wider border-b border-[#F1F5F9]">
                      AI &amp; Software Consulting Services
                    </div>
                  <div className="py-1">
                    <PageLink page="ai-development"
                      onFollow={() => handleNavClick('ai-development')}
                      className={`w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F5F7FA] text-sm transition-colors group flex flex-col ${
                        currentPage === 'ai-development' ? 'bg-[#EAF3FB]/70' : ''
                      }`}
                    >
                      <span className="font-medium text-[#142D49] group-hover:text-[#2563A6]">
                        AI Development
                      </span>
                      <span className="text-xs text-[#667487] mt-0.5">
                        Turn business data into intelligent decisions
                      </span>
                    </PageLink>
                    <PageLink page="agentic-ai"
                      onFollow={() => handleNavClick('agentic-ai')}
                      className={`w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F5F7FA] text-sm transition-colors group flex flex-col ${
                        currentPage === 'agentic-ai' ? 'bg-[#EAF3FB]/70' : ''
                      }`}
                    >
                      <span className="font-medium text-[#142D49] group-hover:text-[#2563A6]">
                        Agentic AI
                      </span>
                      <span className="text-xs text-[#667487] mt-0.5">
                        From repetitive tasks to intelligent workflows
                      </span>
                    </PageLink>
                    <PageLink page="mobile-app-development"
                      onFollow={() => handleNavClick('mobile-app-development')}
                      className={`w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F5F7FA] text-sm transition-colors group flex flex-col ${
                        currentPage === 'mobile-app-development' ? 'bg-[#EAF3FB]/70' : ''
                      }`}
                    >
                      <span className="font-medium text-[#142D49] group-hover:text-[#2563A6]">
                        Mobile Application Development
                      </span>
                      <span className="text-xs text-[#667487] mt-0.5">
                        Better experiences, connected everywhere
                      </span>
                    </PageLink>
                    <PageLink page="web-app-development"
                      onFollow={() => handleNavClick('web-app-development')}
                      className={`w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F5F7FA] text-sm transition-colors group flex flex-col ${
                        currentPage === 'web-app-development' ? 'bg-[#EAF3FB]/70' : ''
                      }`}
                    >
                      <span className="font-medium text-[#142D49] group-hover:text-[#2563A6]">
                        Web Application Development
                      </span>
                      <span className="text-xs text-[#667487] mt-0.5">
                        Digital platforms built around your business
                      </span>
                    </PageLink>
                    <PageLink page="software-consulting"
                      onFollow={() => handleNavClick('software-consulting')}
                      className={`w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F5F7FA] text-sm transition-colors group flex flex-col ${
                        currentPage === 'software-consulting' ? 'bg-[#EAF3FB]/70' : ''
                      }`}
                    >
                      <span className="font-medium text-[#142D49] group-hover:text-[#2563A6]">
                        Software Consulting Services
                      </span>
                      <span className="text-xs text-[#667487] mt-0.5">
                        Clarity for every technology decision
                      </span>
                    </PageLink>
                    <div className="mt-1 pt-1 border-t border-[#F1F5F9]">
                      <PageLink page="home" anchorId="ai-software-section"
                        onFollow={() => handleNavClick('home', 'ai-software-section')}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#EAF3FB] text-xs font-semibold text-[#2563A6] transition-colors"
                      >
                        View AI &amp; Software Consulting Services on Home &rarr;
                      </PageLink>
                    </div>
                  </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 3. Construction – Rebar Detailing & Estimation Dropdown */}
            <div className="relative" ref={rebarDropdownRef}>
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'rebar' ? null : 'rebar')}
                data-active={isRebarActive || openDropdown === 'rebar'}
                className={`corp-nav-link flex items-center gap-1 hover:text-[#2563A6] transition-colors whitespace-nowrap shrink-0 py-2 ${
                  isRebarActive ? 'text-[#2563A6] font-semibold' : ''
                }`}
                aria-expanded={openDropdown === 'rebar'}
                aria-haspopup="true"
              >
                <span className="text-left leading-tight">Construction &ndash; Rebar <br className="min-[1720px]:hidden" />Detailing &amp; Estimation</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                    openDropdown === 'rebar' ? 'rotate-180 text-[#2563A6]' : 'text-[#667487]'
                  }`}
                />
              </button>

              <AnimatePresence>
                {openDropdown === 'rebar' && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.985 }}
                    transition={{ duration: MOTION_TIMING.micro, ease: CORPORATE_EASE }}
                    className="absolute top-full left-0 mt-2 w-84 max-w-[calc(100vw-2rem)] bg-white rounded-xl shadow-xl border border-[#E2E8F0] p-2 z-50 origin-top-left"
                  >
                    <div className="px-3 py-2 text-xs font-semibold text-[#667487] uppercase tracking-wider border-b border-[#F1F5F9]">
                      Construction &ndash; Rebar Detailing &amp; Estimation
                    </div>
                  <div className="py-1">
                    <PageLink page="rebar-estimation"
                      onFollow={() => handleNavClick('rebar-estimation')}
                      className={`w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F5F7FA] text-sm transition-colors group flex flex-col ${
                        currentPage === 'rebar-estimation' ? 'bg-[#EAF3FB]/70' : ''
                      }`}
                    >
                      <span className="font-medium text-[#142D49] group-hover:text-[#2563A6]">
                        Rebar Estimation &amp; Quantity Take-Offs
                      </span>
                      <span className="text-xs text-[#667487] mt-0.5">
                        Accurate quantities for better project planning
                      </span>
                    </PageLink>
                    <PageLink page="rebar-detailing"
                      onFollow={() => handleNavClick('rebar-detailing')}
                      className={`w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F5F7FA] text-sm transition-colors group flex flex-col ${
                        currentPage === 'rebar-detailing' ? 'bg-[#EAF3FB]/70' : ''
                      }`}
                    >
                      <span className="font-medium text-[#142D49] group-hover:text-[#2563A6]">
                        Rebar Detailing (Slabs, Columns, Beams)
                      </span>
                      <span className="text-xs text-[#667487] mt-0.5">
                        Every bar and detail engineered with precision
                      </span>
                    </PageLink>
                    <PageLink page="bar-bending-schedules"
                      onFollow={() => handleNavClick('bar-bending-schedules')}
                      className={`w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F5F7FA] text-sm transition-colors group flex flex-col ${
                        currentPage === 'bar-bending-schedules' ? 'bg-[#EAF3FB]/70' : ''
                      }`}
                    >
                      <span className="font-medium text-[#142D49] group-hover:text-[#2563A6]">
                        Bar Bending &amp; Pending Schedules
                      </span>
                      <span className="text-xs text-[#667487] mt-0.5">
                        From structural plans to clear, buildable details
                      </span>
                    </PageLink>
                    <PageLink page="structural-elements-industries"
                      onFollow={() => handleNavClick('structural-elements-industries')}
                      className={`w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F5F7FA] text-sm transition-colors group flex flex-col ${
                        currentPage === 'structural-elements-industries' ? 'bg-[#EAF3FB]/70' : ''
                      }`}
                    >
                      <span className="font-medium text-[#142D49] group-hover:text-[#2563A6]">
                        Structures &amp; Industry Sectors
                      </span>
                      <span className="text-xs text-[#667487] mt-0.5">
                        Bridges, high-rise, industrial slabs, and foundations
                      </span>
                    </PageLink>
                    <div className="mt-1 pt-1 border-t border-[#F1F5F9]">
                      <PageLink page="home" anchorId="rebar-services-section"
                        onFollow={() => handleNavClick('home', 'rebar-services-section')}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#EAF3FB] text-xs font-semibold text-[#2563A6] transition-colors leading-snug"
                      >
                        View Construction &ndash; Rebar Detailing &amp; Estimation on Home &rarr;
                      </PageLink>
                    </div>
                  </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 4. Property Title Services Dropdown */}
            <div className="relative" ref={titleDropdownRef}>
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'title' ? null : 'title')}
                data-active={isTitleActive || openDropdown === 'title'}
                className={`corp-nav-link flex items-center gap-1 hover:text-[#2563A6] transition-colors whitespace-nowrap shrink-0 py-2 ${
                  isTitleActive ? 'text-[#2563A6] font-semibold' : ''
                }`}
                aria-expanded={openDropdown === 'title'}
                aria-haspopup="true"
              >
                <span className="text-left leading-tight">Property <br className="min-[1720px]:hidden" />Title Services</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                    openDropdown === 'title' ? 'rotate-180 text-[#2563A6]' : 'text-[#667487]'
                  }`}
                />
              </button>

              <AnimatePresence>
                {openDropdown === 'title' && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.985 }}
                    transition={{ duration: MOTION_TIMING.micro, ease: CORPORATE_EASE }}
                    className="absolute top-full left-0 mt-2 w-80 max-w-[calc(100vw-2rem)] bg-white rounded-xl shadow-xl border border-[#E2E8F0] p-2 z-50 origin-top-left"
                  >
                    <div className="px-3 py-2 text-xs font-semibold text-[#667487] uppercase tracking-wider border-b border-[#F1F5F9]">
                      Property Title Services
                    </div>
                  <div className="py-1">
                    <PageLink page="title-abstracting"
                      onFollow={() => handleNavClick('title-abstracting')}
                      className={`w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F5F7FA] text-sm transition-colors group flex flex-col ${
                        currentPage === 'title-abstracting' ? 'bg-[#EAF3FB]/70' : ''
                      }`}
                    >
                      <span className="font-medium text-[#142D49] group-hover:text-[#2563A6]">
                        Title Abstracting
                      </span>
                      <span className="text-xs text-[#667487] mt-0.5">
                        Every record matters—thorough, organized research
                      </span>
                    </PageLink>
                    <PageLink page="title-examination"
                      onFollow={() => handleNavClick('title-examination')}
                      className={`w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F5F7FA] text-sm transition-colors group flex flex-col ${
                        currentPage === 'title-examination' ? 'bg-[#EAF3FB]/70' : ''
                      }`}
                    >
                      <span className="font-medium text-[#142D49] group-hover:text-[#2563A6]">
                        Title Examination
                      </span>
                      <span className="text-xs text-[#667487] mt-0.5">
                        Bringing clarity to complex property records
                      </span>
                    </PageLink>
                    <div className="mt-1 pt-1 border-t border-[#F1F5F9]">
                      <PageLink page="home" anchorId="title-services-section"
                        onFollow={() => handleNavClick('home', 'title-services-section')}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#EAF3FB] text-xs font-semibold text-[#2563A6] transition-colors"
                      >
                        View Property Title Services on Home &rarr;
                      </PageLink>
                    </div>
                  </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 5. Industries */}
            <PageLink page="home" anchorId="industries-section"
              onFollow={() => handleNavClick('home', 'industries-section')}
              className="corp-nav-link hover:text-[#2563A6] transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Industries
            </PageLink>

            {/* 6. About */}
            <PageLink page="about"
              onFollow={() => handleNavClick('about')}
              data-active={currentPage === 'about'}
              className={`corp-nav-link hover:text-[#2563A6] transition-colors whitespace-nowrap shrink-0 py-2 ${
                currentPage === 'about' ? 'text-[#2563A6] font-semibold' : ''
              }`}
            >
              About
            </PageLink>

            {/* 7. Contact */}
            <PageLink page="contact"
              onFollow={() => handleNavClick('contact')}
              data-active={currentPage === 'contact'}
              className={`corp-nav-link hover:text-[#2563A6] transition-colors whitespace-nowrap shrink-0 py-2 ${
                currentPage === 'contact' ? 'text-[#2563A6] font-semibold' : ''
              }`}
            >
              Contact
            </PageLink>
          </nav>

          {/* Zone 3: Primary desktop action */}
          <div className="hidden xl:flex items-center gap-3 shrink-0">
            <PageLink page="quote"
              onFollow={() => handleNavClick('quote')}
              className="corp-btn px-3.5 2xl:px-4 py-2.5 text-[13px] 2xl:text-sm font-semibold text-white bg-[#2563A6] hover:bg-[#1D4E83] rounded-lg whitespace-nowrap shrink-0 shadow-sm flex items-center gap-1.5 group"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="w-4 h-4 corp-arrow corp-arrow-diag" />
            </PageLink>
          </div>

          {/* Tablet & Mobile hamburger trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="corp-btn xl:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#263445] hover:text-[#142D49] rounded-md"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Tablet & Mobile Navigation Drawer (Standardized Labels + Expandable Service Accordions) */}
        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: CORPORATE_EASE }}
              aria-label="Mobile Navigation"
              className="xl:hidden bg-white border-t border-[#E2E8F0] px-4 pt-3 pb-6 shadow-xl max-h-[85vh] overflow-y-auto"
            >
            <div className="flex flex-col space-y-1">
              {/* 1. Home */}
              <PageLink page="home"
                onFollow={() => handleNavClick('home')}
                className={`w-full text-left px-3 py-2.5 min-h-[44px] text-base font-semibold rounded-md hover:bg-[#F5F7FA] ${
                  currentPage === 'home' ? 'text-[#2563A6] bg-[#EAF3FB]/60' : 'text-[#142D49]'
                }`}
              >
                Home
              </PageLink>

              {/* 2. AI & Software Development (Expandable) */}
              <div className="border-t border-[#F1F5F9] pt-1">
                <button
                  type="button"
                  onClick={() => toggleMobileGroup('ai')}
                  aria-expanded={mobileExpandedGroup === 'ai'}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 min-h-[44px] text-left rounded-md hover:bg-[#F5F7FA] transition-colors ${
                    isAiActive ? 'text-[#2563A6]' : 'text-[#142D49]'
                  }`}
                >
                  <span className="text-sm font-semibold leading-snug">
                    AI &amp; Software Consulting Services
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[#667487] transition-transform duration-200 ${
                      mobileExpandedGroup === 'ai' ? 'rotate-180 text-[#2563A6]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {mobileExpandedGroup === 'ai' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: CORPORATE_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pl-3 pr-1 pb-2 flex flex-col space-y-1">
                    <PageLink page="ai-development"
                      onFollow={() => handleNavClick('ai-development')}
                      className={`text-left px-3 py-2.5 min-h-[44px] text-sm rounded-md hover:bg-[#F5F7FA] leading-snug ${
                        currentPage === 'ai-development'
                          ? 'text-[#2563A6] font-semibold bg-[#EAF3FB]/60'
                          : 'text-[#263445] hover:text-[#2563A6]'
                      }`}
                    >
                      AI Development
                    </PageLink>
                    <PageLink page="agentic-ai"
                      onFollow={() => handleNavClick('agentic-ai')}
                      className={`text-left px-3 py-2.5 min-h-[44px] text-sm rounded-md hover:bg-[#F5F7FA] leading-snug ${
                        currentPage === 'agentic-ai'
                          ? 'text-[#2563A6] font-semibold bg-[#EAF3FB]/60'
                          : 'text-[#263445] hover:text-[#2563A6]'
                      }`}
                    >
                      Agentic AI
                    </PageLink>
                    <PageLink page="mobile-app-development"
                      onFollow={() => handleNavClick('mobile-app-development')}
                      className={`text-left px-3 py-2.5 min-h-[44px] text-sm rounded-md hover:bg-[#F5F7FA] leading-snug ${
                        currentPage === 'mobile-app-development'
                          ? 'text-[#2563A6] font-semibold bg-[#EAF3FB]/60'
                          : 'text-[#263445] hover:text-[#2563A6]'
                      }`}
                    >
                      Mobile Application Development
                    </PageLink>
                    <PageLink page="web-app-development"
                      onFollow={() => handleNavClick('web-app-development')}
                      className={`text-left px-3 py-2.5 min-h-[44px] text-sm rounded-md hover:bg-[#F5F7FA] leading-snug ${
                        currentPage === 'web-app-development'
                          ? 'text-[#2563A6] font-semibold bg-[#EAF3FB]/60'
                          : 'text-[#263445] hover:text-[#2563A6]'
                      }`}
                    >
                      Web Application Development
                    </PageLink>
                    <PageLink page="software-consulting"
                      onFollow={() => handleNavClick('software-consulting')}
                      className={`text-left px-3 py-2.5 min-h-[44px] text-sm rounded-md hover:bg-[#F5F7FA] leading-snug ${
                        currentPage === 'software-consulting'
                          ? 'text-[#2563A6] font-semibold bg-[#EAF3FB]/60'
                          : 'text-[#263445] hover:text-[#2563A6]'
                      }`}
                    >
                      Software Consulting Services
                    </PageLink>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 3. Construction – Rebar Detailing & Estimation (Expandable) */}
              <div className="border-t border-[#F1F5F9] pt-1">
                <button
                  type="button"
                  onClick={() => toggleMobileGroup('rebar')}
                  aria-expanded={mobileExpandedGroup === 'rebar'}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 min-h-[44px] text-left rounded-md hover:bg-[#F5F7FA] transition-colors ${
                    isRebarActive ? 'text-[#2563A6]' : 'text-[#142D49]'
                  }`}
                >
                  <span className="text-sm font-semibold leading-snug">
                    Construction &ndash; Rebar Detailing &amp; Estimation
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[#667487] transition-transform duration-200 ${
                      mobileExpandedGroup === 'rebar' ? 'rotate-180 text-[#2563A6]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {mobileExpandedGroup === 'rebar' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: CORPORATE_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pl-3 pr-1 pb-2 flex flex-col space-y-1">
                    <PageLink page="rebar-estimation"
                      onFollow={() => handleNavClick('rebar-estimation')}
                      className={`text-left px-3 py-2.5 min-h-[44px] text-sm rounded-md hover:bg-[#F5F7FA] leading-snug ${
                        currentPage === 'rebar-estimation'
                          ? 'text-[#2563A6] font-semibold bg-[#EAF3FB]/60'
                          : 'text-[#263445] hover:text-[#2563A6]'
                      }`}
                    >
                      Rebar Estimation &amp; Quantity Take-Offs
                    </PageLink>
                    <PageLink page="rebar-detailing"
                      onFollow={() => handleNavClick('rebar-detailing')}
                      className={`text-left px-3 py-2.5 min-h-[44px] text-sm rounded-md hover:bg-[#F5F7FA] leading-snug ${
                        currentPage === 'rebar-detailing'
                          ? 'text-[#2563A6] font-semibold bg-[#EAF3FB]/60'
                          : 'text-[#263445] hover:text-[#2563A6]'
                      }`}
                    >
                      Rebar Detailing (Slabs, Columns, Beams)
                    </PageLink>
                    <PageLink page="bar-bending-schedules"
                      onFollow={() => handleNavClick('bar-bending-schedules')}
                      className={`text-left px-3 py-2.5 min-h-[44px] text-sm rounded-md hover:bg-[#F5F7FA] leading-snug ${
                        currentPage === 'bar-bending-schedules'
                          ? 'text-[#2563A6] font-semibold bg-[#EAF3FB]/60'
                          : 'text-[#263445] hover:text-[#2563A6]'
                      }`}
                    >
                      Bar Bending &amp; Pending Schedules
                    </PageLink>
                    <PageLink page="structural-elements-industries"
                      onFollow={() => handleNavClick('structural-elements-industries')}
                      className={`text-left px-3 py-2.5 min-h-[44px] text-sm rounded-md hover:bg-[#F5F7FA] leading-snug ${
                        currentPage === 'structural-elements-industries'
                          ? 'text-[#2563A6] font-semibold bg-[#EAF3FB]/60'
                          : 'text-[#263445] hover:text-[#2563A6]'
                      }`}
                    >
                      Structures &amp; Industry Sectors
                    </PageLink>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 4. Property Title Services (Expandable) */}
              <div className="border-t border-[#F1F5F9] pt-1">
                <button
                  type="button"
                  onClick={() => toggleMobileGroup('title')}
                  aria-expanded={mobileExpandedGroup === 'title'}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 min-h-[44px] text-left rounded-md hover:bg-[#F5F7FA] transition-colors ${
                    isTitleActive ? 'text-[#2563A6]' : 'text-[#142D49]'
                  }`}
                >
                  <span className="text-sm font-semibold leading-snug">
                    Property Title Services
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[#667487] transition-transform duration-200 ${
                      mobileExpandedGroup === 'title' ? 'rotate-180 text-[#2563A6]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {mobileExpandedGroup === 'title' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: CORPORATE_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pl-3 pr-1 pb-2 flex flex-col space-y-1">
                    <PageLink page="title-abstracting"
                      onFollow={() => handleNavClick('title-abstracting')}
                      className={`text-left px-3 py-2.5 min-h-[44px] text-sm rounded-md hover:bg-[#F5F7FA] leading-snug ${
                        currentPage === 'title-abstracting'
                          ? 'text-[#2563A6] font-semibold bg-[#EAF3FB]/60'
                          : 'text-[#263445] hover:text-[#2563A6]'
                      }`}
                    >
                      Title Abstracting
                    </PageLink>
                    <PageLink page="title-examination"
                      onFollow={() => handleNavClick('title-examination')}
                      className={`text-left px-3 py-2.5 min-h-[44px] text-sm rounded-md hover:bg-[#F5F7FA] leading-snug ${
                        currentPage === 'title-examination'
                          ? 'text-[#2563A6] font-semibold bg-[#EAF3FB]/60'
                          : 'text-[#263445] hover:text-[#2563A6]'
                      }`}
                    >
                      Title Examination
                    </PageLink>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 5. Industries, 6. About, 7. Contact */}
              <div className="pt-2 border-t border-[#F1F5F9] space-y-1">
                <PageLink page="home" anchorId="industries-section"
                  onFollow={() => handleNavClick('home', 'industries-section')}
                  className="w-full text-left px-3 py-2.5 min-h-[44px] text-base font-semibold text-[#142D49] rounded-md hover:bg-[#F5F7FA] transition-colors"
                >
                  Industries
                </PageLink>
                <PageLink page="about"
                  onFollow={() => handleNavClick('about')}
                  className={`w-full text-left px-3 py-2.5 min-h-[44px] text-base font-semibold rounded-md hover:bg-[#F5F7FA] transition-colors ${
                    currentPage === 'about' ? 'text-[#2563A6] bg-[#EAF3FB]/60' : 'text-[#142D49]'
                  }`}
                >
                  About
                </PageLink>
                <PageLink page="contact"
                  onFollow={() => handleNavClick('contact')}
                  className={`w-full text-left px-3 py-2.5 min-h-[44px] text-base font-semibold rounded-md hover:bg-[#F5F7FA] transition-colors ${
                    currentPage === 'contact' ? 'text-[#2563A6] bg-[#EAF3FB]/60' : 'text-[#142D49]'
                  }`}
                >
                  Contact
                </PageLink>
              </div>

              <div className="pt-4 px-3">
                <PageLink page="quote"
                  onFollow={() => handleNavClick('quote')}
                  className="corp-btn w-full py-3 px-4 min-h-[44px] text-center font-semibold text-white bg-[#2563A6] hover:bg-[#1D4E83] rounded-lg shadow-sm"
                >
                  Request a Quote
                </PageLink>
              </div>
            </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
