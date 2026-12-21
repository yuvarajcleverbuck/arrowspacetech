import React from 'react';
import { PageLink } from '../components/PageLink';
import { PageId } from '../types';
import {
  COMPANY_INFO,
  IMAGES,
  AI_SOFTWARE_HIGHLIGHTS,
  TECHNOLOGY_CAPABILITIES,
  HOMEPAGE_INDUSTRIES,
} from '../data/companyData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FallbackImage } from '../components/FallbackImage';
import { HeroReveal, SectionReveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import {
  ShieldCheck,
  Building,
  MapPin,
  Clock,
  ArrowRight,
  Layers,
  FileCheck2,
  Phone,
  Mail,
  Cpu,
  Bot,
  Smartphone,
  Globe,
  Code2,
  Cloud,
  CircuitBoard,
  Box,
  MonitorSmartphone,
  Lightbulb,
  BrainCircuit,
  Workflow,
  HeartPulse,
  Landmark,
  FlaskConical,
  Factory,
  Plane,
  Car,
  GraduationCap,
  Building2,
  Compass,
  CheckCircle,
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId, anchorId?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const getAiIcon = (id: PageId) => {
    switch (id) {
      case 'ai-development':
        return <Cpu className="w-5 h-5" />;
      case 'agentic-ai':
        return <Bot className="w-5 h-5" />;
      case 'mobile-app-development':
        return <Smartphone className="w-5 h-5" />;
      case 'web-app-development':
        return <Globe className="w-5 h-5" />;
      default:
        return <Code2 className="w-5 h-5" />;
    }
  };

  const getCapabilityIcon = (id: string) => {
    switch (id) {
      case 'cloud-architecture':
        return <Cloud className="w-5 h-5" />;
      case 'embedded-systems':
        return <CircuitBoard className="w-5 h-5" />;
      case 'immersive-technology':
        return <Box className="w-5 h-5" />;
      case 'user-centric-platforms':
        return <MonitorSmartphone className="w-5 h-5" />;
      case 'strategy-consulting':
        return <Lightbulb className="w-5 h-5" />;
      case 'ai-development-cap':
        return <BrainCircuit className="w-5 h-5" />;
      case 'agentic-ai-automation':
        return <Workflow className="w-5 h-5" />;
      default:
        return <Code2 className="w-5 h-5" />;
    }
  };

  const getIndustryIcon = (id: string) => {
    switch (id) {
      case 'healthcare':
        return <HeartPulse className="w-4 h-4" />;
      case 'banking-finance':
        return <Landmark className="w-4 h-4" />;
      case 'life-sciences':
        return <FlaskConical className="w-4 h-4" />;
      case 'insurance-title':
        return <ShieldCheck className="w-4 h-4" />;
      case 'manufacturing':
        return <Factory className="w-4 h-4" />;
      case 'aviation':
        return <Plane className="w-4 h-4" />;
      case 'automotive':
        return <Car className="w-4 h-4" />;
      case 'education':
        return <GraduationCap className="w-4 h-4" />;
      case 'commercial-construction':
        return <Building2 className="w-4 h-4" />;
      default:
        return <Compass className="w-4 h-4" />;
    }
  };

  return (
    <div className="w-full py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        {/* Breadcrumb */}
        <Breadcrumbs
          items={[{ label: 'About Us' }]}
          onNavigate={onNavigate}
        />

        {/* 1. About Arrowspace Technology */}
        <section className="mt-4 mb-14 max-w-4xl">
          <HeroReveal className="space-y-4">
            <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
              Turning Complex Challenges Into Practical Solutions
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#142D49] tracking-tight text-balance">
              About Arrowspace Technology
            </h1>
            <p className="text-base sm:text-lg text-[#263445] leading-relaxed">
              Arrowspace Technology is an AI and software technology company building practical solutions for real-world business challenges—helping organizations modernize technology systems, automate manual workflows, and connect intelligent software with everyday operations.
            </p>
            <p className="text-sm sm:text-base text-[#667487] leading-relaxed">
              Operating from our United States headquarters in Land O&apos; Lakes, Florida ({COMPANY_INFO.headquarters.company}) and our Global Delivery &amp; Engineering Center in Salem, Tamil Nadu, India ({COMPANY_INFO.deliveryCenter.company}), we organize our work across three core business categories: <strong>AI &amp; Software Consulting Services</strong>, <strong>Construction &ndash; Rebar Detailing &amp; Estimation</strong>, and <strong>Property Title Services</strong>.
            </p>
          </HeroReveal>
        </section>

        {/* 2. Who We Are – AI & Software Consulting Services */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-10">
            <SectionReveal className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
                  Who We Are &ndash; AI &amp; Software Consulting Services
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#142D49] tracking-tight text-balance">
                  Intelligence Into Action. Technology Into Results.
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#263445] leading-relaxed">
                <p>
                  At Arrowspace Technology, we focus on turning technology potential into reliable working systems. Rather than building disconnected prototypes, our engineers and consultants work closely with business teams to modernize legacy architectures, replace repetitive manual steps with intelligent automation, and deliver connected business applications.
                </p>
                <p className="text-sm text-[#667487] leading-relaxed">
                  Through our <strong>AI &amp; Software Consulting Services</strong> practice—spanning AI Development, Agentic AI, Mobile &amp; Web Application Development, Cloud Architecture, and Strategy Consulting—we help organizations integrate AI directly into their existing ERP, CRM, document, and operational platforms.
                </p>
                <p className="text-sm text-[#667487] leading-relaxed">
                  Alongside our technology practice, we maintain dedicated, specialist-staffed divisions for <strong>Construction &ndash; Rebar Detailing &amp; Estimation</strong> and <strong>Property Title Services</strong>, applying the same standards of technical rigor and structured quality verification across every engagement.
                </p>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.08} className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm bg-white group">
                <FallbackImage
                  src={IMAGES.carouselSoftwareConsulting}
                  fallbackSrc={IMAGES.carouselAiEngineering}
                  alt="Arrowspace Technology consultants and software engineers collaborating on system architecture and digital transformation plans"
                  title="Arrowspace Technology"
                  subtitle="AI & Software Consulting Services"
                  icon={<Cpu className="w-6 h-6" />}
                  containerClassName="w-full h-72 sm:h-80 bg-[#142D49] overflow-hidden"
                  imgClassName="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transform-none"
                  loading="lazy"
                  fallbackTestId="about-image-fallback"
                />
                <div className="p-4 bg-[#F8FAFC] border-t border-[#E2E8F0] text-xs text-[#667487] leading-relaxed">
                  Software engineering, AI integration, and specialized domain delivery coordinated across our United States headquarters and India engineering center.
                </div>
              </div>
            </SectionReveal>
          </div>

          {/* Dual Operating Hub Architecture */}
          <SectionReveal className="border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 bg-white shadow-xs">
            <div className="max-w-2xl mb-6 space-y-1.5">
              <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
                Global Delivery Architecture
              </div>
              <h3 className="text-xl font-bold text-[#142D49]">
                USA Headquarters &amp; India Engineering Center
              </h3>
              <p className="text-xs sm:text-sm text-[#667487] leading-relaxed">
                United States client coordination paired with dedicated software engineering, AI development, and domain delivery capacity in Tamil Nadu, India.
              </p>
            </div>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* US Hub */}
              <StaggerItem className="flex">
                <div className="corp-card w-full p-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#EAF3FB] text-[#2563A6] flex items-center justify-center shrink-0">
                      <Building className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-[#142D49]">
                        {COMPANY_INFO.headquarters.label}
                      </h4>
                      <span className="text-xs text-[#667487]">Client Relations &amp; Software Consulting Desk</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#E2E8F0] space-y-2 text-xs text-[#667487]">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                      <span className="text-[#263445]">
                        <strong>{COMPANY_INFO.headquarters.company}</strong><br />
                        {COMPANY_INFO.headquarters.street}<br />
                        {COMPANY_INFO.headquarters.cityStateZip}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <Phone className="w-4 h-4 text-[#2563A6] shrink-0" />
                      <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="hover:underline text-[#142D49] font-medium">
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#2563A6] shrink-0" />
                      <a href={`mailto:${COMPANY_INFO.salesEmail}`} className="hover:underline text-[#142D49] font-medium">
                        {COMPANY_INFO.salesEmail}
                      </a>
                    </div>
                  </div>
                </div>
              </StaggerItem>

              {/* India Delivery Center */}
              <StaggerItem className="flex">
                <div className="corp-card w-full p-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#EAF3FB] text-[#2563A6] flex items-center justify-center shrink-0">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-[#142D49]">
                        {COMPANY_INFO.deliveryCenter.label}
                      </h4>
                      <span className="text-xs text-[#667487]">AI, Software Engineering &amp; Operations Facility</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#E2E8F0] space-y-2 text-xs text-[#667487]">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                      <span className="text-[#263445]">
                        <strong>{COMPANY_INFO.deliveryCenter.company}</strong><br />
                        {COMPANY_INFO.deliveryCenter.street}<br />
                        {COMPANY_INFO.deliveryCenter.cityStateZip}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <Clock className="w-4 h-4 text-[#2563A6] shrink-0" />
                      <span>{COMPANY_INFO.operatingHours}</span>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            </StaggerGrid>
          </SectionReveal>
        </section>

        {/* 3. What We Build – AI-Powered Applications and Intelligent Workflows */}
        <section className="mb-16">
          <SectionReveal className="max-w-3xl space-y-2 mb-8">
            <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
              AI &amp; Software Consulting Services
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#142D49] tracking-tight">
              AI-Powered Applications &amp; Intelligent Business Workflows
            </h2>
            <p className="text-sm text-[#667487] leading-relaxed">
              Core services within our AI &amp; Software Consulting Services division—designed to transform manual tasks into connected, dependable digital operations.
            </p>
          </SectionReveal>

          <StaggerGrid staggerDelay={0.05} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AI_SOFTWARE_HIGHLIGHTS.map((item) => (
              <StaggerItem key={item.id} className="flex">
                <div className="corp-card w-full rounded-xl border border-[#E2E8F0] bg-white hover:border-[#2563A6] transition-colors flex flex-col justify-between p-6 group">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-[#EAF3FB] text-[#2563A6] flex items-center justify-center group-hover:bg-[#2563A6] group-hover:text-white group-hover:scale-105 transition-all duration-200 shrink-0">
                        {getAiIcon(item.id)}
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#667487] text-right">
                        {item.categoryLabel}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#142D49] mb-1">
                      {item.title}
                    </h3>
                    {item.headline && (
                      <p className="text-xs font-semibold text-[#2563A6] mb-2 leading-snug">
                        {item.headline}
                      </p>
                    )}
                    <p className="text-xs sm:text-sm text-[#667487] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-4 mt-5 border-t border-[#F1F5F9]">
                    <PageLink page={item.id}
                      onFollow={() => onNavigate(item.id)}
                      className="text-xs font-semibold text-[#2563A6] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Explore {item.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 corp-arrow corp-arrow-right" />
                    </PageLink>
                  </div>
                </div>
              </StaggerItem>
            ))}

            {/* 6th Card: Digital Transformation & Connected Business Applications */}
            <StaggerItem className="flex">
              <div className="corp-card w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 flex flex-col justify-between group">
                <div>
                  <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider mb-2">
                    Digital Transformation
                  </div>
                  <h3 className="text-lg font-bold text-[#142D49] mb-2">
                    Connected Business Applications
                  </h3>
                  <p className="text-xs sm:text-sm text-[#667487] leading-relaxed">
                    We connect new AI capabilities and custom applications directly with your existing databases, ERP tools, and reporting workflows so teams work from unified, reliable data.
                  </p>
                </div>
                <div className="pt-4 mt-5 border-t border-[#E2E8F0]">
                  <PageLink page="software-consulting"
                    onFollow={() => onNavigate('software-consulting')}
                    className="text-xs font-semibold text-[#2563A6] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Explore Software Consulting Services</span>
                    <ArrowRight className="w-3.5 h-3.5 corp-arrow corp-arrow-right" />
                  </PageLink>
                </div>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </section>

        {/* 4. Our Technology Capabilities */}
        <section className="mb-16 border-t border-[#E2E8F0] pt-14">
          <SectionReveal className="max-w-3xl space-y-2 mb-8">
            <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
              AI &amp; Software Consulting Services · Technology Capabilities
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#142D49] tracking-tight">
              Engineering What&apos;s Next
            </h2>
            <p className="text-sm text-[#667487] leading-relaxed">
              Foundational capabilities under AI &amp; Software Consulting Services—including Cloud Architecture, Embedded Systems, Immersive Technology, User-Centric Platforms, and Strategy Consulting.
            </p>
          </SectionReveal>

          <StaggerGrid staggerDelay={0.045} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TECHNOLOGY_CAPABILITIES.map((cap) => (
              <StaggerItem key={cap.id} className="flex">
                <div className="corp-card w-full rounded-xl border border-[#E2E8F0] bg-white hover:border-[#2563A6] transition-colors p-5 flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="w-9 h-9 rounded-lg bg-[#EAF3FB] text-[#2563A6] flex items-center justify-center group-hover:bg-[#2563A6] group-hover:text-white group-hover:scale-105 transition-all duration-200 shrink-0">
                        {getCapabilityIcon(cap.id)}
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#667487] text-right">
                        {cap.categoryTag}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#142D49] mb-1">
                      {cap.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#2563A6] mb-1.5 leading-snug">
                      {cap.headline}
                    </p>
                    <p className="text-xs text-[#667487] leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>

        {/* 5. Industries We Support */}
        <section className="mb-16 border-t border-[#E2E8F0] pt-14">
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-3xl space-y-2">
              <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
                Industries We Support
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#142D49] tracking-tight">
                Built Around the Realities of Your Industry
              </h2>
              <p className="text-sm text-[#667487] leading-relaxed">
                Arrowspace Technology adapts software engineering, AI workflows, and domain delivery to the operational realities of each industry.
              </p>
            </div>
            <PageLink page="home" anchorId="industries-section"
              onFollow={() => onNavigate('home', 'industries-section')}
              className="group text-xs sm:text-sm font-semibold text-[#2563A6] hover:text-[#1D4E83] transition-colors inline-flex items-center gap-1 shrink-0 self-start md:self-auto"
            >
              <span>View Industries Overview</span>
              <ArrowRight className="w-4 h-4 corp-arrow corp-arrow-right" />
            </PageLink>
          </SectionReveal>

          <StaggerGrid staggerDelay={0.035} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {HOMEPAGE_INDUSTRIES.map((ind) => (
              <StaggerItem key={ind.id} className="flex">
                <div className="corp-card w-full rounded-xl border border-[#E2E8F0] bg-white p-4 flex flex-col justify-between space-y-2.5">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-7 h-7 rounded-md bg-[#EAF3FB] text-[#2563A6] flex items-center justify-center shrink-0">
                        {getIndustryIcon(ind.id)}
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#667487]">
                        {ind.sectorTag}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[#142D49] mb-1 leading-snug">
                      {ind.name}
                    </h3>
                    <p className="text-[11px] font-semibold text-[#2563A6] mb-1.5 leading-snug">
                      {ind.headline}
                    </p>
                    <p className="text-xs text-[#667487] leading-relaxed">
                      {ind.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>

        {/* 6. Our Specialized Services */}
        <section className="mb-16 border-t border-[#E2E8F0] pt-14">
          <SectionReveal className="max-w-3xl space-y-2 mb-8">
            <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
              Engineering &amp; Title Divisions
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#142D49] tracking-tight">
              Construction &ndash; Rebar Detailing &amp; Estimation &amp; Property Title Services
            </h2>
            <p className="text-sm text-[#667487] leading-relaxed">
              Alongside AI &amp; Software Consulting Services, Arrowspace Technology supports construction engineering and real estate closing teams through two specialized operational divisions.
            </p>
          </SectionReveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Construction – Rebar Detailing & Estimation */}
            <StaggerItem className="flex">
              <div className="corp-card w-full rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 flex flex-col justify-between shadow-xs">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#EAF3FB] text-[#2563A6] flex items-center justify-center shrink-0">
                      <Layers className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
                        Construction Steel Services
                      </div>
                      <h3 className="text-xl font-bold text-[#142D49]">
                        Construction &ndash; Rebar Detailing &amp; Estimation
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-[#2563A6] mb-2">
                    Precision That Shapes Every Structure.
                  </p>
                  <p className="text-sm text-[#667487] leading-relaxed mb-4">
                    Constructible 2D rebar shop drawings, accurate quantity take-offs, and bar bending &amp; pending schedules prepared to ACI 318 and CRSI standards for contractors and steel fabricators.
                  </p>
                  <div className="space-y-2 text-xs sm:text-sm text-[#263445] pt-3 border-t border-[#F1F5F9]">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                      <span>Slabs, columns, beams, foundations &amp; civil structures</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                      <span>Excel, aSa, PlanSwift &amp; AutoCAD DWG/DXF deliverables</span>
                    </div>
                  </div>
                </div>
                <div className="pt-5 mt-5 border-t border-[#F1F5F9] flex flex-wrap gap-4">
                  <PageLink page="rebar-estimation"
                    onFollow={() => onNavigate('rebar-estimation')}
                    className="group text-xs font-semibold text-[#2563A6] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Rebar Estimation</span>
                    <ArrowRight className="w-3.5 h-3.5 corp-arrow corp-arrow-right" />
                  </PageLink>
                  <PageLink page="rebar-detailing"
                    onFollow={() => onNavigate('rebar-detailing')}
                    className="group text-xs font-semibold text-[#2563A6] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Rebar Detailing</span>
                    <ArrowRight className="w-3.5 h-3.5 corp-arrow corp-arrow-right" />
                  </PageLink>
                </div>
              </div>
            </StaggerItem>

            {/* Property Title Services */}
            <StaggerItem className="flex">
              <div className="corp-card w-full rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 flex flex-col justify-between shadow-xs">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#EAF3FB] text-[#2563A6] flex items-center justify-center shrink-0">
                      <FileCheck2 className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
                        Real Estate Due Diligence
                      </div>
                      <h3 className="text-xl font-bold text-[#142D49]">
                        Property Title Services
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-[#2563A6] mb-2">
                    Clarity Behind Every Property Record
                  </p>
                  <p className="text-sm text-[#667487] leading-relaxed mb-4">
                    Thorough public records research, chain-of-title indexing, and legal examination supporting title insurance agents, underwriters, and real estate attorneys across United States jurisdictions.
                  </p>
                  <div className="space-y-2 text-xs sm:text-sm text-[#263445] pt-3 border-t border-[#F1F5F9]">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                      <span>Current Owner, Two-Owner &amp; Full 40/60-Year Searches</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                      <span>Title Examination, Defect Detection &amp; Commitment Notes</span>
                    </div>
                  </div>
                </div>
                <div className="pt-5 mt-5 border-t border-[#F1F5F9] flex flex-wrap gap-4">
                  <PageLink page="title-abstracting"
                    onFollow={() => onNavigate('title-abstracting')}
                    className="group text-xs font-semibold text-[#2563A6] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Title Abstracting</span>
                    <ArrowRight className="w-3.5 h-3.5 corp-arrow corp-arrow-right" />
                  </PageLink>
                  <PageLink page="title-examination"
                    onFollow={() => onNavigate('title-examination')}
                    className="group text-xs font-semibold text-[#2563A6] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Title Examination</span>
                    <ArrowRight className="w-3.5 h-3.5 corp-arrow corp-arrow-right" />
                  </PageLink>
                </div>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </section>

        {/* 7. Why Businesses Choose Arrowspace */}
        <section className="mb-16">
          <SectionReveal className="max-w-3xl space-y-2 mb-8">
            <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
              Why Businesses Choose Arrowspace
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#142D49] tracking-tight">
              Built for Practical Outcomes, Quality Review &amp; Confidentiality
            </h2>
          </SectionReveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StaggerItem className="flex">
              <div className="corp-card w-full p-6 rounded-xl border border-[#E2E8F0] bg-white">
                <div className="w-10 h-10 rounded-lg bg-[#EAF3FB] text-[#2563A6] flex items-center justify-center mb-4">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#142D49] mb-2">
                  Practical AI &amp; System Modernization
                </h3>
                <p className="text-xs text-[#667487] leading-relaxed">
                  We design AI workflows, custom software, and connected applications around real operational bottlenecks—prioritizing maintainability and measurable business value.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem className="flex">
              <div className="corp-card w-full p-6 rounded-xl border border-[#E2E8F0] bg-white">
                <div className="w-10 h-10 rounded-lg bg-[#EAF3FB] text-[#2563A6] flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#142D49] mb-2">
                  Multi-Tier Quality Review
                </h3>
                <p className="text-xs text-[#667487] leading-relaxed">
                  Every software release, AI pipeline, rebar shop drawing, and title abstract undergoes structured peer verification and human-in-the-loop quality checks before delivery.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem className="flex">
              <div className="corp-card w-full p-6 rounded-xl border border-[#E2E8F0] bg-white">
                <div className="w-10 h-10 rounded-lg bg-[#EAF3FB] text-[#2563A6] flex items-center justify-center mb-4">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#142D49] mb-2">
                  Strict Data Confidentiality
                </h3>
                <p className="text-xs text-[#667487] leading-relaxed">
                  Client codebases, proprietary business workflows, structural drawings, and property title records are safeguarded with mutual NDAs and role-restricted file handling.
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </section>

        {/* 8. Contact / Consultation CTA */}
        <SectionReveal className="bg-[#142D49] rounded-2xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Let&apos;s Build What&apos;s Next Together
            </h2>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Discuss an AI &amp; Software Consulting Services initiative—or submit requirements for Construction &ndash; Rebar Detailing &amp; Estimation and Property Title Services.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <PageLink page="quote"
              onFollow={() => onNavigate('quote')}
              className="corp-btn group px-6 py-3 text-sm font-semibold text-white bg-[#2563A6] hover:bg-[#1D4E83] rounded-lg transition-colors whitespace-nowrap inline-flex items-center justify-center gap-2"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4 corp-arrow corp-arrow-right" />
            </PageLink>
            <PageLink page="contact"
              onFollow={() => onNavigate('contact')}
              className="corp-btn px-6 py-3 text-sm font-semibold text-white/90 hover:text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg transition-colors whitespace-nowrap"
            >
              Contact Us
            </PageLink>
          </div>
        </SectionReveal>

      </div>
    </div>
  );
};
