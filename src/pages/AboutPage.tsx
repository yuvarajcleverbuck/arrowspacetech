import React from 'react';
import { PageLink } from '../components/PageLink';
import { PageId, ServiceCategory } from '../types';
import { AiConsole } from '../components/AiConsole';
import { GlobalPresenceSection } from '../components/GlobalPresenceSection';
import { IndustrySwitchboard } from '../components/IndustrySwitchboard';
import { PageHero } from '../components/PageHero';
import { QuotePicker } from '../components/QuotePicker';
import { LogoCircuit } from '../components/LogoCircuit';
import { pagePath } from '../routes';
import {
  COMPANY_INFO,
  IMAGES,
} from '../data/companyData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FallbackImage } from '../components/FallbackImage';
import { SectionReveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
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
  Target,
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId, anchorId?: string) => void;
  onRequestQuote: (category: ServiceCategory) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onRequestQuote }) => {
  const getAiIcon = (id: PageId, _className?: string) => {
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

  const getIndustryIcon = (id: string, _className?: string) => {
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

        <div className="mt-2 mb-14">
          <PageHero
            eyebrow="Turning Complex Challenges Into Practical Solutions"
            title="About Arrowspace Technology"
            text={
              <>
                <p>
                  Arrowspace Technology is an AI and software technology company building practical solutions for real-world business challenges—helping organizations modernize technology systems, automate manual workflows, and connect intelligent software with everyday operations.
                </p>
                <p className="text-white/60">
                  Operating from our United States headquarters in Land O&apos; Lakes, Florida ({COMPANY_INFO.headquarters.company}) and our Global Delivery &amp; Engineering Center in Salem, Tamil Nadu, India ({COMPANY_INFO.deliveryCenter.company}), we organize our work across three core business categories: <strong>AI &amp; Software Consulting Services</strong>, <strong>Construction &ndash; Rebar Detailing &amp; Estimation</strong>, and <strong>Property Title Services</strong>.
                </p>
              </>
            }
            aside={
              <LogoCircuit
                badges={[
                  { x: 62, y: 88, label: 'AI & Software', icon: <BrainCircuit className="w-5 h-5" />, href: pagePath('ai-development'), onFollow: () => onNavigate('ai-development') },
                  { x: 62, y: 252, label: 'Rebar Detailing', icon: <Building2 className="w-5 h-5" />, href: pagePath('rebar-estimation'), onFollow: () => onNavigate('rebar-estimation') },
                  { x: 418, y: 252, label: 'Property Title', icon: <FileCheck2 className="w-5 h-5" />, href: pagePath('title-abstracting'), onFollow: () => onNavigate('title-abstracting') },
                  { x: 418, y: 88, label: 'Practical results', icon: <Target className="w-5 h-5" />, from: 'tip' },
                ]}
                caption={
                  <>
                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1">Florida, US</span>
                    <span aria-hidden="true" className="text-[#67E8F9]">⇄</span>
                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1">Salem, India</span>
                  </>
                }
              />
            }
          />
        </div>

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

        </section>

      </div>

      <GlobalPresenceSection onNavigate={onNavigate} />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14">
        <section className="mb-16">
          <SectionReveal className="max-w-3xl space-y-2 mb-6">
            <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">AI &amp; Software Consulting Services</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#142D49] tracking-tight">
              AI-Powered Applications &amp; Intelligent Business Workflows
            </h2>
            <p className="text-sm text-[#667487] leading-relaxed">
              Core services within our AI &amp; Software Consulting Services division—designed to transform manual tasks into connected, dependable digital operations.
            </p>
          </SectionReveal>
          <AiConsole onNavigate={onNavigate} getIcon={getAiIcon} />
        </section>

        <section className="mb-16">
          <SectionReveal className="max-w-3xl space-y-2 mb-6">
            <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">Industries We Support</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#142D49] tracking-tight">Built Around the Realities of Your Industry</h2>
            <p className="text-sm text-[#667487] leading-relaxed">
              Arrowspace Technology adapts software engineering, AI workflows, and domain delivery to the operational realities of each industry.
            </p>
          </SectionReveal>
          <IndustrySwitchboard getIcon={getIndustryIcon} />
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

        <QuotePicker onNavigate={onNavigate} onRequestQuote={onRequestQuote} />

      </div>
    </div>
  );
};
