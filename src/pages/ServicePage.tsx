import React from 'react';
import { PageLink } from '../components/PageLink';
import { PageId } from '../types';
import { BUSINESS_CATEGORY_LABELS, SERVICES_DATA, INDUSTRIES, IMAGES } from '../data/companyData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FallbackImage } from '../components/FallbackImage';
import { PageHero } from '../components/PageHero';
import { ProcessFlow } from '../components/ProcessFlow';
import { StructureCards } from '../components/StructureCards';
import { ToolRow } from '../components/ToolRow';
import { SectionReveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import {
  CheckCircle,
  FileText,
  Layers,
  ArrowRight,
  ShieldCheck,
  Building2,
  FileCheck2,
  Cpu,
} from 'lucide-react';

interface ServicePageProps {
  pageId: PageId;
  onNavigate: (page: PageId) => void;
}

export const ServicePage: React.FC<ServicePageProps> = ({ pageId, onNavigate }) => {
  const service = SERVICES_DATA[pageId];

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

        <div className="mt-2 mb-12">
          <PageHero
            eyebrow={divisionBadge}
            title={service.title}
            lead={service.kicker}
            text={<p>{service.summary}</p>}
            aside={
              <div className="relative">
                <FallbackImage
                  key={pageId}
                  src={service.heroImage}
                  fallbackSrc={fallbackHeroImage}
                  alt={service.title}
                  title={service.title}
                  subtitle={categoryLabel}
                  icon={fallbackHeroIcon}
                  containerClassName="rounded-2xl overflow-hidden ring-1 ring-[#67E8F9]/50 bg-[#142D49] aspect-4/3"
                  imgClassName="w-full h-full object-cover"
                  loading="eager"
                  fallbackTestId="service-hero-image-fallback"
                />
                <ul aria-label="Delivery formats" className="absolute left-3 right-3 bottom-3 flex flex-wrap gap-1.5">
                  {service.deliverables.map((deliv) => (
                    <li key={deliv.title} className="rounded-full bg-[#0B1C31]/90 border border-white/20 px-2.5 py-1 text-[11px] font-mono">
                      {deliv.format}
                    </li>
                  ))}
                </ul>
              </div>
            }
          >
            <ToolRow service={pageId} />
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <PageLink page="quote"
                onFollow={() => onNavigate('quote')}
                className="corp-btn px-5 py-3 text-sm font-semibold text-white bg-[#2563A6] hover:bg-[#1D4E83] rounded-lg flex items-center gap-2"
              >
                <span>Request a Quote for this Service</span>
                <ArrowRight className="w-4 h-4 corp-arrow corp-arrow-right" />
              </PageLink>
              <PageLink page="contact"
                onFollow={() => onNavigate('contact')}
                className="corp-btn px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg"
              >
                Inquire Directly
              </PageLink>
            </div>
          </PageHero>
        </div>

        {/* Overview beside the scope checklist */}
        <SectionReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl font-bold text-[#142D49]">Service Overview</h2>
            {service.overview.map((para, idx) => (
              <p key={idx} className="text-sm text-[#263445] leading-relaxed">
                {para}
              </p>
            ))}
          </div>
          <div className="lg:col-span-6">
            <h3 className="text-lg font-bold text-[#142D49] mb-3">Core Scope &amp; Capabilities</h3>
            <ul className="space-y-2">
              {service.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="group flex items-start gap-3 rounded-xl bg-white border border-[#E2E8F0] px-4 py-3 text-sm text-[#263445] transition-all hover:border-[#2563A6] hover:translate-x-1 hover:shadow-md"
                >
                  <span className="w-6 h-6 shrink-0 rounded-md bg-[#EAF3FB] text-[#2563A6] group-hover:bg-[#2563A6] group-hover:text-white flex items-center justify-center transition-colors">
                    <CheckCircle className="w-3.5 h-3.5" />
                  </span>
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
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
            <StructureCards onNavigate={onNavigate} hideViewAll />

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

        {/* What the client sends, as numbered steps */}
        <SectionReveal className="mb-12">
          <h2 className="text-2xl font-bold text-[#142D49] mb-4">What We Need to Get Started</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {service.inputRequirements.map((req, idx) => (
              <li key={req} className="relative overflow-hidden rounded-2xl bg-white border border-[#E2E8F0] p-4 text-sm text-[#263445] leading-relaxed">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2563A6] to-[#67E8F9]" />
                <span className="block font-mono text-2xl font-bold text-[#2563A6] mb-1">{String(idx + 1).padStart(2, '0')}</span>
                {req}
              </li>
            ))}
          </ol>
        </SectionReveal>

        <div className="mb-16">
          <ProcessFlow />
        </div>

        {/* Why It Matters Callout */}
        <SectionReveal className="mb-16 rounded-2xl border-l-4 border-[#2563A6] bg-[#EAF3FB] p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-4">
          <span className="w-12 h-12 shrink-0 rounded-xl bg-[#142D49] text-[#67E8F9] flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </span>
          <div className="space-y-1.5">
            <h3 className="text-lg font-bold text-[#142D49]">
              {service.category === 'property-title' ? 'Precision You Can Review With Confidence.' : 'Why Precision Matters'}
            </h3>
            <p className="text-base text-[#263445] leading-relaxed">{service.whyItMatters}</p>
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
