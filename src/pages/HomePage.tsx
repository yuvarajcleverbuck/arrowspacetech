import React from 'react';
import { PageLink } from '../components/PageLink';
import { PageId, ServiceCategory } from '../types';
import {
  COMPANY_INFO,
  IMAGES,
  CAROUSEL_SLIDES,
  FAQ_ITEMS,
} from '../data/companyData';
import { ImageCarousel } from '../components/ImageCarousel';
import { IndustrySwitchboard } from '../components/IndustrySwitchboard';
import { FallbackImage } from '../components/FallbackImage';
import { HeroAIBackdrop } from '../components/HeroAIEcosystem';
import {
  HeroReveal,
  SectionReveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { GlobalPresenceSection } from '../components/GlobalPresenceSection';
import { FAQAccordion } from '../components/FAQAccordion';
import { ProcessFlow } from '../components/ProcessFlow';
import { WhyChoose } from '../components/WhyChoose';
import { RebarShowcase } from '../components/RebarShowcase';
import { AiConsole } from '../components/AiConsole';
import { TitleScanner } from '../components/TitleScanner';
import { ServiceDoors } from '../components/ServiceDoors';
import { AboutTransform } from '../components/AboutTransform';
import { QuotePicker } from '../components/QuotePicker';
import {
  ArrowRight,
  CheckCircle,
  Layers,
  FileCheck2,
  Building2,
  ShieldCheck,
  Search,
  Scale,
  ArrowUpRight,
  Cpu,
  Bot,
  Smartphone,
  Globe,
  Code2,
  HeartPulse,
  Landmark,
  FlaskConical,
  Factory,
  Plane,
  Car,
  GraduationCap,
  Compass,
  Cloud,
  CircuitBoard,
  Box,
  MonitorSmartphone,
  Lightbulb,
  BrainCircuit,
  Workflow,
  Pause,
  Play,
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId, anchorId?: string) => void;
  onRequestQuote: (category: ServiceCategory) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onRequestQuote }) => {

  const getAiIcon = (id: PageId, className = 'w-5 h-5') => {
    switch (id) {
      case 'ai-development':
        return <Cpu className={className} />;
      case 'agentic-ai':
        return <Bot className={className} />;
      case 'mobile-app-development':
        return <Smartphone className={className} />;
      case 'web-app-development':
        return <Globe className={className} />;
      default:
        return <Code2 className={className} />;
    }
  };

  const getIndustryIcon = (id: string, className = 'w-5 h-5') => {
    switch (id) {
      case 'healthcare':
        return <HeartPulse className={className} />;
      case 'banking-finance':
        return <Landmark className={className} />;
      case 'life-sciences':
        return <FlaskConical className={className} />;
      case 'insurance-title':
        return <ShieldCheck className={className} />;
      case 'manufacturing':
        return <Factory className={className} />;
      case 'aviation':
        return <Plane className={className} />;
      case 'automotive':
        return <Car className={className} />;
      case 'education':
        return <GraduationCap className={className} />;
      case 'commercial-construction':
        return <Building2 className={className} />;
      default:
        return <Compass className={className} />;
    }
  };

  return (
    <div className="w-full">
      
      {/* 2. Hero Section with Right-Side Dynamic 5-Image Carousel */}
      <section className="relative bg-[#142D49] text-white overflow-hidden py-14 sm:py-20 border-b border-white/10">
        <HeroAIBackdrop />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Unboxed Metadata Line */}
              <HeroReveal delay={0.04} y={10}>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#90CDF4]">
                  <span>AI &amp; Software Consulting Services</span>
                  <span aria-hidden="true" className="text-white/40">·</span>
                  <span>Construction &ndash; Rebar Detailing &amp; Estimation</span>
                  <span aria-hidden="true" className="text-white/40">·</span>
                  <span>Property Title Services</span>
                </div>
              </HeroReveal>

              <HeroReveal delay={0.1} y={12}>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15] text-balance">
                  Engineering Real-World Business Impact Through Technology and Precision.
                </h1>
              </HeroReveal>

              <HeroReveal delay={0.16} y={10}>
                <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
                  As a technology partner, Arrowspace Technology helps businesses modernize core systems, reimagine manual processes with AI, and build scalable software that connects with existing tools—delivering <strong>AI &amp; Software Consulting Services</strong>, <strong>Construction &ndash; Rebar Detailing &amp; Estimation</strong>, and <strong>Property Title Services</strong>.
                </p>
              </HeroReveal>

              {/* Primary & Secondary CTAs */}
              <HeroReveal delay={0.22} y={8}>
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <a
                    href="#services-overview"
                    className="corp-btn px-6 py-3.5 text-sm font-semibold text-white bg-[#2563A6] hover:bg-[#1D4E83] rounded-lg shadow-sm inline-flex items-center gap-2 group whitespace-nowrap"
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight className="w-4 h-4 corp-arrow corp-arrow-right" />
                  </a>
                  <PageLink page="quote"
                    onFollow={() => onNavigate('quote')}
                    className="corp-btn px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/25 rounded-lg whitespace-nowrap"
                  >
                    Request a Quote
                  </PageLink>
                  <PageLink page="contact"
                    onFollow={() => onNavigate('contact')}
                    className="corp-btn px-4 py-3.5 text-sm font-semibold text-white/85 hover:text-white underline underline-offset-4 whitespace-nowrap"
                  >
                    Contact Us
                  </PageLink>
                </div>
              </HeroReveal>

              {/* Grounded Operational Indicators */}
              <HeroReveal delay={0.28} y={8}>
                <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-white/75">
                  <div>
                    <span className="block font-semibold text-white text-sm">AI &amp; Software Consulting Services</span>
                    <span className="text-white/65">AI Development, Agentic AI, Web, Mobile &amp; Cloud</span>
                  </div>
                  <div>
                    <span className="block font-semibold text-white text-sm">Engineering &amp; Title Divisions</span>
                    <span className="text-white/65">Construction &ndash; Rebar Detailing &amp; Estimation &amp; Property Title Services</span>
                  </div>
                  <div>
                    <span className="block font-semibold text-white text-sm">Dual-Hub Operations</span>
                    <span className="text-white/65">Land O&apos; Lakes, FL HQ &amp; Salem, India Delivery Center</span>
                  </div>
                </div>
              </HeroReveal>

            </div>

            {/* Right Hero Card: Dynamic 5-Image Carousel */}
            <HeroReveal delay={0.14} y={10} className="lg:col-span-5">
              <ImageCarousel slides={CAROUSEL_SLIDES} onNavigate={(page) => onNavigate(page)} />
            </HeroReveal>

          </div>
        </div>
      </section>

      {/* 4. Company Introduction */}
      <section className="py-10 sm:py-12 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <AboutTransform onNavigate={onNavigate} />
        </div>
      </section>

      {/* 5. Main Services Overview */}
      <section id="services-overview" className="py-12 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <SectionReveal className="text-center max-w-3xl mx-auto mb-6 space-y-2">
            <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
              What We Deliver
            </div>
            <h2 className="text-3xl font-bold text-[#142D49] tracking-tight text-balance">
              Three Disciplines. One Commitment to Excellence.
            </h2>
            <p className="text-sm sm:text-base text-[#667487] leading-relaxed">
              We organize our work into three specialized divisions so every project is handled by qualified domain specialists.
            </p>
          </SectionReveal>

          <ServiceDoors onNavigate={onNavigate} />

        </div>
      </section>

      {/* 6. AI and Software Development Highlights */}
      <section id="ai-software-section" className="py-12 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
                AI &amp; Software Consulting Services
              </div>
              <h2 className="text-3xl font-bold text-[#142D49] tracking-tight">
                Intelligence Into Action. Technology Into Results.
              </h2>
              <p className="text-sm text-[#667487] leading-relaxed">
                We partner with organizations to modernize technology systems, transform manual workflows into intelligent digital operations, and build scalable AI, web, mobile, and consulting solutions that connect seamlessly with existing business platforms.
              </p>
            </div>
            <PageLink page="software-consulting"
              onFollow={() => onNavigate('software-consulting')}
              className="text-sm font-semibold text-[#2563A6] hover:text-[#1D4E83] inline-flex items-center gap-1.5 shrink-0 self-start md:self-auto transition-colors group"
            >
              <span>Discuss an AI or Software Project</span>
              <ArrowUpRight className="w-4 h-4 corp-arrow corp-arrow-diag" />
            </PageLink>
          </SectionReveal>

          <AiConsole onNavigate={onNavigate} getIcon={getAiIcon} />

        </div>
      </section>

      {/* 7. Title Services Overview */}
      <section id="title-services-section" className="py-12 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
                Property Title Services
              </div>

              <h2 className="text-3xl font-bold text-[#142D49] tracking-tight">
                Clarity Behind Every Property Record
              </h2>

              <p className="text-sm text-[#667487] leading-relaxed max-w-4xl">
                Arrowspace Technology provides dependable public records research and title analysis. Our team retrieves recorded documents from county registries across the United States to give underwriters and title officers a clear record of property ownership and encumbrances.
              </p>
            </div>
            <div className="shrink-0">
              <div>
                <PageLink page="quote"
                  onFollow={() => onNavigate('quote')}
                  className="corp-btn px-5 py-2.5 text-xs font-semibold text-white bg-[#142D49] hover:bg-[#1B3B60] rounded-lg inline-flex items-center gap-2 group"
                >
                  <span>Request Title Search Quote</span>
                  <ArrowRight className="w-3.5 h-3.5 corp-arrow corp-arrow-right" />
                </PageLink>
              </div>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
            
            <SectionReveal delay={0.08} className="min-w-0 lg:col-span-6 order-2 lg:order-1">
              <TitleScanner />
            </SectionReveal>

            {/* Content Column */}
            <SectionReveal className="min-w-0 lg:col-span-6 order-1 lg:order-2 space-y-4">
              
              <div className="space-y-3">
                <div className="group/card corp-card flex items-start gap-4 p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#2563A6] hover:shadow-sm">
                  <span className="w-11 h-11 shrink-0 rounded-xl bg-[#142D49] text-[#67E8F9] flex items-center justify-center shadow-sm transition-transform duration-200 group-hover/card:scale-110 group-hover/card:bg-[#2563A6]">
                      <Search className="w-5 h-5" aria-hidden="true" />
                    </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#142D49] leading-snug">
                      Title Abstracting &mdash; Every Record Matters. Every Detail Counts.
                    </h3>
                    <p className="text-xs text-[#667487] leading-relaxed mt-1">
                      Retrieving and organizing chains of title, recorded warranty and quitclaim deeds, open mortgages, deeds of trust, assignments, tax certificates, and judgment dockets.
                    </p>
                    <PageLink page="title-abstracting"
                      onFollow={() => onNavigate('title-abstracting')}
                      className="mt-2 text-xs font-semibold text-[#2563A6] hover:underline inline-flex items-center gap-1 group"
                    >
                      <span>View Title Abstracting Deliverables</span>
                      <ArrowRight className="w-3.5 h-3.5 corp-arrow corp-arrow-right" />
                    </PageLink>
                  </div>
                </div>

                <div className="group/card corp-card flex items-start gap-4 p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#2563A6] hover:shadow-sm">
                  <span className="w-11 h-11 shrink-0 rounded-xl bg-[#142D49] text-[#67E8F9] flex items-center justify-center shadow-sm transition-transform duration-200 group-hover/card:scale-110 group-hover/card:bg-[#2563A6]">
                      <Scale className="w-5 h-5" aria-hidden="true" />
                    </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#142D49] leading-snug">
                      Title Examination &mdash; Bringing Clarity to Complex Property Records
                    </h3>
                    <p className="text-xs text-[#667487] leading-relaxed mt-1">
                      Reviewing vesting, entity authority, probate records, divorce decrees, and legal descriptions to identify title defects and prepare clear commitment requirements.
                    </p>
                    <PageLink page="title-examination"
                      onFollow={() => onNavigate('title-examination')}
                      className="mt-2 text-xs font-semibold text-[#2563A6] hover:underline inline-flex items-center gap-1 group"
                    >
                      <span>View Title Examination Process</span>
                      <ArrowRight className="w-3.5 h-3.5 corp-arrow corp-arrow-right" />
                    </PageLink>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="flex items-center gap-2.5 font-semibold text-[#142D49] mb-1.5">
                    <span className="w-8 h-8 shrink-0 rounded-lg bg-[#EAF3FB] text-[#2563A6] flex items-center justify-center">
                      <Search className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span>Thorough Research. Organized Findings.</span>
                  </div>
                  <p className="text-[#667487] leading-relaxed">Systematic multi-county research across deed books, docket indices, tax rolls, and plat maps.</p>
                </div>
                <div>
                  <div className="flex items-center gap-2.5 font-semibold text-[#142D49] mb-1.5">
                    <span className="w-8 h-8 shrink-0 rounded-lg bg-[#EAF3FB] text-[#2563A6] flex items-center justify-center">
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span>Precision You Can Review With Confidence.</span>
                  </div>
                  <p className="text-[#667487] leading-relaxed">Multi-tier quality verification before every abstract or examination package is released.</p>
                </div>
              </div>


            </SectionReveal>

          </div>

        </div>
      </section>

      {/* 8. Rebar Services Overview (Restored Legacy Offerings: Slabs, Columns, Beams, Estimation Detailing, Pending Schedules) */}
      <section id="rebar-services-section" className="py-12 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
                Construction &ndash; Rebar Detailing &amp; Estimation
              </div>
              <h2 className="text-3xl font-bold text-[#142D49] tracking-tight">
                Precision That Shapes Every Structure.
              </h2>
              <p className="text-sm text-[#667487] leading-relaxed">
                Complete reinforcing steel estimation, 2D placing drawings, and fabrication schedules prepared in accordance with ACI 318 and CRSI standards.
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <PageLink page="rebar-detailing"
                onFollow={() => onNavigate('rebar-detailing')}
                className="text-sm font-semibold text-[#2563A6] hover:text-[#1D4E83] inline-flex items-center gap-1 transition-colors group"
              >
                <span>Detailing Overview</span>
                <ArrowUpRight className="w-4 h-4 corp-arrow corp-arrow-diag" />
              </PageLink>
              <PageLink page="quote"
                onFollow={() => onNavigate('quote')}
                className="corp-btn px-4 py-2 text-xs font-semibold text-white bg-[#2563A6] hover:bg-[#1D4E83] rounded-lg"
              >
                Inquire About Rebar
              </PageLink>
            </div>
          </SectionReveal>

          <RebarShowcase onNavigate={onNavigate} />

        </div>
      </section>

      {/* 9. Industries Served */}
      <section id="industries-section" className="py-12 bg-[#F5F7FA] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
                Industries &amp; AI Applications
              </div>
              <h2 className="text-3xl font-bold text-[#142D49] tracking-tight">
                Built Around the Realities of Your Industry
              </h2>
              <p className="text-sm text-[#667487] leading-relaxed">
                We help organizations across diverse sectors modernize core systems, turn manual workflows into intelligent digital operations, and apply specialized Construction &ndash; Rebar Detailing &amp; Estimation and Property Title Services where domain precision matters.
              </p>
            </div>
            <PageLink page="structural-elements-industries"
              onFollow={() => onNavigate('structural-elements-industries')}
              className="text-sm font-semibold text-[#2563A6] hover:text-[#1D4E83] inline-flex items-center gap-1 shrink-0 self-start md:self-auto transition-colors group"
            >
              <span>Explore Structures &amp; Industries</span>
              <ArrowRight className="w-4 h-4 corp-arrow corp-arrow-right" />
            </PageLink>
          </SectionReveal>

          <IndustrySwitchboard getIcon={getIndustryIcon} />

        </div>
      </section>

      {/* 10. Why Choose Arrowspace Technology (Business Benefits, Quality & Coordination) */}
      <WhyChoose />

      {/* Global Presence & Animated World Map */}
      <GlobalPresenceSection onNavigate={onNavigate} />

      {/* 11. Company Strengths (Workflow) & FAQ */}
      <section className="py-8 sm:py-10 bg-[#F5F7FA] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <ProcessFlow />
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <SectionReveal className="text-center mb-12 space-y-2">
            <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
              Common Questions
            </div>
            <h2 className="text-3xl font-bold text-[#142D49] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#667487]">
              Clear answers covering AI &amp; Software Consulting Services, Construction &ndash; Rebar Detailing &amp; Estimation, and Property Title Services.
            </p>
          </SectionReveal>

          <SectionReveal delay={0.06}>
            <FAQAccordion items={FAQ_ITEMS} defaultOpenFirst={true} />
          </SectionReveal>
        </div>
      </section>

      {/* 12. Contact / Enquiry CTA */}
      <section className="py-10 bg-[#F5F7FA] border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionReveal>
            <QuotePicker onNavigate={onNavigate} onRequestQuote={onRequestQuote} />
          </SectionReveal>
        </div>
      </section>

    </div>
  );
};
