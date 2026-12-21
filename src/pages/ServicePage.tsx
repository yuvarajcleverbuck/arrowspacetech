import React, { useEffect, useRef, useState } from 'react';
import { PageLink } from '../components/PageLink';
import { PageId } from '../types';
import { BUSINESS_CATEGORY_LABELS, SERVICES_DATA, STRUCTURAL_ELEMENTS, INDUSTRIES, IMAGES } from '../data/companyData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FallbackImage } from '../components/FallbackImage';
import { HeroReveal, SectionReveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import {
  CheckCircle,
  FileText,
  Layers,
  ArrowRight,
  ShieldCheck,
  Building2,
  FileCheck2,
  Cpu,
  Pause,
  Play,
} from 'lucide-react';

interface ServicePageProps {
  pageId: PageId;
  onNavigate: (page: PageId) => void;
}

export const ServicePage: React.FC<ServicePageProps> = ({ pageId, onNavigate }) => {
  const service = SERVICES_DATA[pageId];
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoError, setVideoError] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isVideoPaused, setIsVideoPaused] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    setIsVideoPaused(mq.matches);
    const onChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      setIsVideoPaused(e.matches);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    setVideoError(false);
    setIsVideoPaused(prefersReducedMotion);
  }, [pageId, prefersReducedMotion]);

  const toggleVideoPlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsVideoPaused(false);
    } else {
      video.pause();
      setIsVideoPaused(true);
    }
  };

  if (!service) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-bold text-[#142D49]">Service Not Found</h2>
        <PageLink page="home"
          onFollow={() => onNavigate('home')}
          className="mt-4 text-sm text-[#2563A6] underline"
        >
          Return to Home
        </PageLink>
      </div>
    );
  }

  const categoryLabel = BUSINESS_CATEGORY_LABELS[service.category];

  const divisionBadge =
    service.category === 'software-ai'
      ? `${categoryLabel} · Technology Practice`
      : `${categoryLabel} · Specialized Division`;

  const deliverablesSubtitle =
    service.category === 'software-ai'
      ? 'What your product, engineering, or operations teams receive upon delivery.'
      : service.category === 'construction-rebar'
        ? 'What your estimating, fabrication, and field construction teams receive upon project completion.'
        : 'What your underwriting, escrow, and title examination teams receive upon order completion.';

  const ctaDescription =
    service.category === 'software-ai'
      ? 'Share your system goals, manual workflows, or application requirements for a scoped consultation and project estimate.'
      : service.category === 'construction-rebar'
        ? 'Submit your structural drawings (PDF or CAD) and schedule requirements for a detailed rebar detailing or estimation quote.'
        : 'Submit your property address, county jurisdiction, and search depth for a timely title abstracting or examination estimate.';

  const relatedServices = Object.values(SERVICES_DATA).filter(
    (item) => item.category === service.category && item.id !== service.id
  );

  const fallbackHeroImage =
    service.category === 'software-ai'
      ? service.heroImage === IMAGES.carouselSoftwareConsulting
        ? IMAGES.carouselAiEngineering
        : IMAGES.carouselSoftwareConsulting
      : service.category === 'construction-rebar'
        ? service.heroImage === IMAGES.heroEngineering
          ? IMAGES.shopDrawings
          : IMAGES.heroEngineering
        : undefined;

  const fallbackHeroIcon =
    service.category === 'software-ai' ? (
      <Cpu className="w-6 h-6" />
    ) : service.category === 'construction-rebar' ? (
      <Layers className="w-6 h-6" />
    ) : (
      <FileCheck2 className="w-6 h-6" />
    );

  const isStructuralPage = pageId === 'structural-elements-industries';

  return (
    <div className="w-full py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Breadcrumb Navigation */}
        <Breadcrumbs
          items={[
            { label: categoryLabel },
            { label: service.shortTitle },
          ]}
          onNavigate={onNavigate}
        />

        {/* Hero Section of Service */}
        <div className="mt-4 mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          <HeroReveal className="lg:col-span-7 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#2563A6]">
              {divisionBadge}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#142D49] tracking-tight text-balance">
              {service.title}
            </h1>
            <p className="text-base sm:text-lg font-semibold text-[#2563A6] leading-snug">
              {service.kicker}
            </p>
            <p className="text-base text-[#667487] leading-relaxed">
              {service.summary}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <PageLink page="quote"
                onFollow={() => onNavigate('quote')}
                className="corp-btn px-5 py-3 text-sm font-semibold text-white bg-[#2563A6] hover:bg-[#1D4E83] rounded-lg transition-colors flex items-center gap-2 group shadow-sm"
              >
                <span>Request a Quote for this Service</span>
                <ArrowRight className="w-4 h-4 corp-arrow corp-arrow-right" />
              </PageLink>
              <PageLink page="contact"
                onFollow={() => onNavigate('contact')}
                className="corp-btn px-5 py-3 text-sm font-semibold text-[#142D49] hover:bg-[#EAF3FB] border border-[#CBD5E1] rounded-lg transition-colors"
              >
                Inquire Directly
              </PageLink>
            </div>
          </HeroReveal>

          <HeroReveal delay={0.1} className="lg:col-span-5">
            {service.heroVideo && !videoError ? (
              <div className="relative rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm bg-[#142D49] aspect-4/3 group">
                <video
                  ref={videoRef}
                  key={service.heroVideo}
                  src={service.heroVideo}
                  poster={service.heroImage}
                  autoPlay={!prefersReducedMotion}
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  onError={() => setVideoError(true)}
                  onPlay={() => setIsVideoPaused(false)}
                  onPause={() => setIsVideoPaused(true)}
                  aria-label={`${service.title} visual overview video`}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={toggleVideoPlayback}
                  aria-label={isVideoPaused ? 'Play video' : 'Pause video'}
                  className="absolute bottom-3 right-3 w-9 h-9 rounded-lg bg-[#142D49]/90 hover:bg-[#2563A6] text-white border border-white/20 flex items-center justify-center transition-colors shadow-sm"
                  title={isVideoPaused ? 'Play video' : 'Pause video'}
                >
                  {isVideoPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </button>
              </div>
            ) : (
              <FallbackImage
                key={pageId}
                src={service.heroImage}
                fallbackSrc={fallbackHeroImage}
                alt={service.title}
                title={service.title}
                subtitle={categoryLabel}
                icon={fallbackHeroIcon}
                containerClassName="rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm bg-[#142D49] aspect-4/3"
                imgClassName="w-full h-full object-cover"
                loading="eager"
                fallbackTestId="service-hero-image-fallback"
              />
            )}
          </HeroReveal>

        </div>

        {/* Overview Section */}
        <SectionReveal className="border-t border-[#E2E8F0] pt-12 mb-16">
          <div className="max-w-3xl space-y-4">
            <h2 className="text-2xl font-bold text-[#142D49]">Service Overview</h2>
            {service.overview.map((para, idx) => (
              <p key={idx} className="text-sm text-[#263445] leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        </SectionReveal>

        {/* Deliverables Section */}
        <div className="mb-16">
          <SectionReveal className="mb-8">
            <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
              Output Specifications
            </div>
            <h2 className="text-2xl font-bold text-[#142D49]">Standard Deliverables</h2>
            <p className="text-sm text-[#667487] mt-1">
              {deliverablesSubtitle}
            </p>
          </SectionReveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.deliverables.map((deliv, idx) => (
              <StaggerItem key={idx} className="flex">
                <div className="corp-card w-full p-6 rounded-xl border border-[#E2E8F0] bg-white shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <FileText className="w-5 h-5 text-[#2563A6]" />
                      <span className="text-[11px] font-mono font-medium text-[#2563A6] bg-[#EAF3FB] px-2 py-0.5 rounded">
                        {deliv.format}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#142D49] mb-2">
                      {deliv.title}
                    </h3>
                    <p className="text-xs text-[#667487] leading-relaxed">
                      {deliv.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Special Structural Elements & Industries Matrix if on that page */}
        {isStructuralPage && (
          <div className="mb-16 space-y-12">
            <div>
              <SectionReveal>
                <h2 className="text-2xl font-bold text-[#142D49] mb-4">
                  Supported Structural Classifications
                </h2>
              </SectionReveal>
              <StaggerGrid staggerDelay={0.04} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {STRUCTURAL_ELEMENTS.map((el, idx) => (
                  <StaggerItem key={idx} className="flex">
                    <div className="corp-card w-full p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
                      <span className="text-xs font-bold text-[#142D49] block mb-1">
                        {el.name}
                      </span>
                      <span className="text-[11px] text-[#667487] leading-normal block">
                        {el.description}
                      </span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>

            <div>
              <SectionReveal>
                <h2 className="text-2xl font-bold text-[#142D49] mb-2">
                  Construction Sectors &amp; Structural Environments
                </h2>
                <p className="text-sm text-[#667487] mb-5">
                  Building and civil structure typologies supported by our Construction &ndash; Rebar Detailing &amp; Estimation division.
                </p>
              </SectionReveal>
              <StaggerGrid staggerDelay={0.045} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {INDUSTRIES.map((ind, idx) => (
                  <StaggerItem key={idx} className="flex">
                    <div className="corp-card w-full p-5 rounded-xl border border-[#E2E8F0] bg-white">
                      <div className="flex items-center gap-2 mb-2">
                        <Building2 className="w-4 h-4 text-[#2563A6]" />
                        <h3 className="text-sm font-bold text-[#142D49]">{ind.name}</h3>
                      </div>
                      <p className="text-xs text-[#667487] leading-relaxed">
                        {ind.description}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </div>
        )}

        {/* Two-Column: Core Capabilities & Input Requirements */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          {/* Capabilities */}
          <StaggerItem className="flex">
            <div className="corp-card w-full border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 bg-white">
              <div className="flex items-center gap-2 mb-4">
                <Layers className="w-5 h-5 text-[#2563A6]" />
                <h3 className="text-lg font-bold text-[#142D49]">
                  Core Scope &amp; Capabilities
                </h3>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-[#263445]">
                {service.capabilities.map((cap, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>

          {/* Input Requirements */}
          <StaggerItem className="flex">
            <div className="corp-card w-full border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 bg-[#F8FAFC]">
              <div className="flex items-center gap-2 mb-4">
                <FileCheck2 className="w-5 h-5 text-[#2563A6]" />
                <h3 className="text-lg font-bold text-[#142D49]">
                  What We Need to Get Started
                </h3>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-[#263445]">
                {service.inputRequirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2563A6] shrink-0 mt-2"></span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>

        </StaggerGrid>

        {/* Why It Matters Callout */}
        <SectionReveal className="p-8 rounded-2xl bg-[#EAF3FB] border border-[#BFDBFE] mb-16">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-[#2563A6] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-base font-bold text-[#142D49]">
                {service.category === 'property-title'
                  ? 'Precision You Can Review With Confidence.'
                  : 'Why Precision Matters'}
              </h3>
              <p className="text-sm text-[#263445] leading-relaxed">
                {service.whyItMatters}
              </p>
            </div>
          </div>
        </SectionReveal>

        {/* Related Services in Same Official Category */}
        {relatedServices.length > 0 && (
          <div className="mb-12 pt-8 border-t border-[#E2E8F0]">
            <SectionReveal>
              <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider mb-1">
                {categoryLabel}
              </div>
              <h2 className="text-lg font-bold text-[#142D49] mb-4">
                Related Services in This Division
              </h2>
            </SectionReveal>
            <StaggerGrid staggerDelay={0.045} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedServices.map((rel) => (
                <StaggerItem key={rel.id} className="flex">
                  <PageLink page={rel.id}
                    onFollow={() => onNavigate(rel.id)}
                    className="corp-card corp-btn w-full text-left p-4 rounded-xl border border-[#E2E8F0] bg-white hover:border-[#2563A6] transition-colors flex flex-col justify-between group"
                  >
                    <div>
                      <span className="text-sm font-bold text-[#142D49] group-hover:text-[#2563A6] transition-colors block mb-1">
                        {rel.shortTitle}
                      </span>
                      <span className="text-xs text-[#667487] line-clamp-2 leading-relaxed block">
                        {rel.kicker}
                      </span>
                    </div>
                    <span className="mt-3 text-xs font-semibold text-[#2563A6] inline-flex items-center gap-1">
                      <span>View Service</span>
                      <ArrowRight className="w-3.5 h-3.5 corp-arrow corp-arrow-right" />
                    </span>
                  </PageLink>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        )}

        {/* Bottom CTA */}
        <SectionReveal className="bg-[#142D49] rounded-2xl p-8 sm:p-10 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl font-bold">Let&apos;s Build What&apos;s Next Together</h3>
            <p className="text-xs text-white/75">
              {ctaDescription}
            </p>
          </div>
          <PageLink page="quote"
            onFollow={() => onNavigate('quote')}
            className="corp-btn group px-6 py-3 text-sm font-semibold text-white bg-[#2563A6] hover:bg-[#1D4E83] rounded-lg transition-colors whitespace-nowrap flex items-center gap-2"
          >
            <span>Request a Quote</span>
            <ArrowRight className="w-4 h-4 corp-arrow corp-arrow-right" />
          </PageLink>
        </SectionReveal>

      </div>
    </div>
  );
};
