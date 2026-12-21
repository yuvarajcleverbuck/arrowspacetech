import React, { useEffect, useRef, useState } from 'react';
import { PageLink } from '../components/PageLink';
import { PageId } from '../types';
import {
  COMPANY_INFO,
  IMAGES,
  SERVICES_DATA,
  CAROUSEL_SLIDES,
  AI_SOFTWARE_HIGHLIGHTS,
  TECHNOLOGY_CAPABILITIES,
  LEGACY_REBAR_OFFERINGS,
  STRUCTURAL_ELEMENTS,
  HOMEPAGE_INDUSTRIES,
  HOW_WE_WORK_STEPS,
  FAQ_ITEMS,
} from '../data/companyData';
import { ImageCarousel } from '../components/ImageCarousel';
import { IndustryCardImage } from '../components/IndustryCardImage';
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

interface DivisionVideoPreviewProps {
  src?: string;
  poster: string;
  fallbackSrc?: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  prefersReducedMotion: boolean;
}

const DivisionVideoPreview: React.FC<DivisionVideoPreviewProps> = ({
  src,
  poster,
  fallbackSrc,
  title,
  subtitle,
  icon,
  prefersReducedMotion,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoError, setVideoError] = useState(false);
  const [isPaused, setIsPaused] = useState(prefersReducedMotion);
  const [isNearView, setIsNearView] = useState(false);

  // Videos are several MB each, so only request one once it is close to the screen.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setIsPaused(prefersReducedMotion);
    const video = videoRef.current;
    if (!video) return;
    if (prefersReducedMotion && !video.paused) {
      video.pause();
    }
  }, [prefersReducedMotion]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  if (!src || videoError) {
    return (
      <FallbackImage
        src={poster}
        fallbackSrc={fallbackSrc}
        alt={title}
        title={title}
        subtitle={subtitle}
        icon={icon}
        containerClassName="rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#142D49] aspect-video mb-5"
        imgClassName="w-full h-full object-cover"
        loading="lazy"
      />
    );
  }

  return (
    <div className="relative rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#142D49] aspect-video mb-5">
      <video
        ref={videoRef}
        src={isNearView ? src : undefined}
        poster={poster}
        autoPlay={!prefersReducedMotion}
        loop
        muted
        playsInline
        preload="none"
        onError={() => setVideoError(true)}
        onPlay={() => setIsPaused(false)}
        onPause={() => setIsPaused(true)}
        aria-label={`${title} overview video`}
        className="w-full h-full object-cover"
      />
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={isPaused ? `Play ${title} video` : `Pause ${title} video`}
        className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-lg bg-[#142D49]/90 hover:bg-[#2563A6] text-white border border-white/20 flex items-center justify-center transition-colors shadow-sm"
        title={isPaused ? 'Play video' : 'Pause video'}
      >
        {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
};

interface HomePageProps {
  onNavigate: (page: PageId, anchorId?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const aiDevelopmentService = SERVICES_DATA['ai-development'];

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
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
      <section className="py-16 sm:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <SectionReveal className="lg:col-span-7 space-y-4">
              <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
                About Arrowspace Technology
              </div>
              <h2 className="text-3xl font-bold text-[#142D49] tracking-tight text-balance">
                Turning Complex Challenges Into Practical Solutions
              </h2>
              <p className="text-sm sm:text-base text-[#263445] leading-relaxed">
                Headquartered in Land O&apos; Lakes, Florida, with an engineering and delivery center in Salem, Tamil Nadu (Cleverbuck Systems Pvt Ltd), Arrowspace Technology helps businesses modernize technology systems and turn manual workflows into intelligent digital operations through <strong>AI &amp; Software Consulting Services</strong>—alongside specialized <strong>Construction &ndash; Rebar Detailing &amp; Estimation</strong> and <strong>Property Title Services</strong>.
              </p>
              <p className="text-sm text-[#667487] leading-relaxed">
                Our AI, software consulting, and engineering teams design scalable applications and connected AI workflows that integrate cleanly into existing business platforms and improve operational efficiency under disciplined quality reviews.
              </p>
              <div className="pt-2">
                <PageLink page="about"
                  onFollow={() => onNavigate('about')}
                  className="text-sm font-semibold text-[#2563A6] hover:text-[#1D4E83] inline-flex items-center gap-1.5 transition-colors group"
                >
                  <span>Learn More About Our Company</span>
                  <ArrowRight className="w-4 h-4 corp-arrow corp-arrow-right" />
                </PageLink>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.08} className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="corp-card p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563A6] hover:shadow-sm space-y-1.5">
                <span className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider block">
                  Technology &amp; Domain Execution
                </span>
                <span className="text-sm font-bold text-[#142D49] block">
                  From Manual Workflows to Intelligent Operations
                </span>
                <span className="text-xs text-[#667487] leading-relaxed block">
                  Modernize legacy systems, connect AI with existing software, and coordinate specialized engineering and title delivery across Florida and Tamil Nadu.
                </span>
              </div>
              <div className="corp-card p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563A6] hover:shadow-sm flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider block">
                    Two Countries · One Team
                  </span>
                  <span className="text-sm font-bold text-[#142D49] block">
                    Explore Our Global Presence
                  </span>
                </div>
                <a
                  href="#global-presence-section"
                  className="text-xs font-semibold text-[#2563A6] hover:text-[#1D4E83] inline-flex items-center gap-1 shrink-0 whitespace-nowrap transition-colors group"
                >
                  <span>View Map</span>
                  <ArrowRight className="w-3.5 h-3.5 corp-arrow corp-arrow-right" />
                </a>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* 5. Main Services Overview */}
      <section id="services-overview" className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <SectionReveal className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
              Core Practice Areas
            </div>
            <h2 className="text-3xl font-bold text-[#142D49] tracking-tight text-balance">
              Three Disciplines. One Commitment to Excellence.
            </h2>
            <p className="text-sm sm:text-base text-[#667487] leading-relaxed">
              We organize our work into three specialized divisions so every project is handled by qualified domain specialists.
            </p>
          </SectionReveal>

          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Pathway 1: AI & Software Consulting Services */}
            <StaggerItem className="h-full">
            <div className="corp-card h-full bg-white border border-[#E2E8F0] rounded-2xl p-7 hover:border-[#2563A6] hover:shadow-md shadow-xs flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#EAF3FB] text-[#2563A6] flex items-center justify-center mb-5 group-hover:bg-[#2563A6] group-hover:text-white group-hover:scale-105 transition-all duration-200">
                  <Cpu className="w-6 h-6" />
                </div>
                <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider mb-1.5">
                  Technology &amp; AI Division
                </div>
                <h3 className="text-xl font-bold text-[#142D49] mb-1.5">
                  AI &amp; Software Consulting Services
                </h3>
                <p className="text-xs font-semibold text-[#2563A6] mb-3">
                  Intelligence Into Action. Technology Into Results.
                </p>
                <p className="text-sm text-[#667487] leading-relaxed mb-5">
                  Applied AI, custom software engineering, and technology strategy—helping businesses modernize core systems, reimagine manual workflows with AI, and deploy scalable web, mobile, and cloud platforms.
                </p>
                <DivisionVideoPreview
                  src="/assets/aistudio/396017_medium_beeb505a.mp4"
                  poster={aiDevelopmentService?.heroImage || IMAGES.aiDevelopment}
                  fallbackSrc={IMAGES.carouselAiEngineering}
                  title="AI & Software Consulting Services"
                  subtitle="Technology & AI Division"
                  icon={<Cpu className="w-5 h-5" />}
                  prefersReducedMotion={prefersReducedMotion}
                />
                <div className="space-y-2.5 pt-3 border-t border-[#F1F5F9] mb-6 text-xs sm:text-sm text-[#263445]">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                    <span>AI Development, Agentic AI &amp; Digital Workflow Automation</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                    <span>Web, Mobile, Cloud Architecture &amp; User-Centric Platforms</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                    <span>Strategy Consulting, Embedded Systems &amp; System Modernization</span>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-[#F1F5F9] flex flex-col items-start gap-1.5">
                <span className="text-xs text-[#667487]">Technology Teams</span>
                <PageLink page="ai-development"
                  onFollow={() => onNavigate('ai-development')}
                  className="text-sm font-semibold text-[#2563A6] group-hover:text-[#1D4E83] inline-flex items-center gap-1.5 text-left leading-snug transition-colors"
                >
                  <span>Explore AI &amp; Software Consulting Services</span>
                  <ArrowRight className="w-4 h-4 shrink-0 corp-arrow corp-arrow-right" />
                </PageLink>
              </div>
            </div>
            </StaggerItem>

            {/* Pathway 2: Construction – Rebar Detailing & Estimation */}
            <StaggerItem className="h-full">
            <div className="corp-card h-full bg-white border border-[#E2E8F0] rounded-2xl p-7 hover:border-[#2563A6] hover:shadow-md shadow-xs flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#EAF3FB] text-[#2563A6] flex items-center justify-center mb-5 group-hover:bg-[#2563A6] group-hover:text-white group-hover:scale-105 transition-all duration-200">
                  <Layers className="w-6 h-6" />
                </div>
                <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider mb-1.5">
                  Construction Steel Services
                </div>
                <h3 className="text-xl font-bold text-[#142D49] mb-1.5">
                  Construction &ndash; Rebar Detailing &amp; Estimation
                </h3>
                <p className="text-xs font-semibold text-[#2563A6] mb-3">
                  Precision That Shapes Every Structure.
                </p>
                <p className="text-sm text-[#667487] leading-relaxed mb-5">
                  Construction-focused Rebar Detailing and Estimation for general contractors and fabricators—covering slabs, columns, beams, 2D shop drawings, and fabrication schedules.
                </p>
                <DivisionVideoPreview
                  src="/assets/aistudio/214661_tiny_59a3e157.mp4"
                  poster={IMAGES.heroEngineering}
                  fallbackSrc={IMAGES.shopDrawings}
                  title="Construction – Rebar Detailing & Estimation"
                  subtitle="Construction Steel Services"
                  icon={<Layers className="w-5 h-5" />}
                  prefersReducedMotion={prefersReducedMotion}
                />
                <div className="space-y-2.5 pt-3 border-t border-[#F1F5F9] mb-6 text-xs sm:text-sm text-[#263445]">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                    <span>2D Shop Drawings for Slabs, Columns &amp; Beams</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                    <span>Quantity Take-Offs in Excel, aSa &amp; PlanSwift</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                    <span>Bar Bending &amp; Pending Schedules</span>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-[#F1F5F9] flex flex-col items-start gap-1.5">
                <span className="text-xs text-[#667487]">Contractors &amp; Fabricators</span>
                <PageLink page="rebar-estimation"
                  onFollow={() => onNavigate('rebar-estimation')}
                  className="text-sm font-semibold text-[#2563A6] group-hover:text-[#1D4E83] inline-flex items-center gap-1.5 text-left leading-snug transition-colors"
                >
                  <span>Explore Construction &ndash; Rebar Detailing &amp; Estimation</span>
                  <ArrowRight className="w-4 h-4 shrink-0 corp-arrow corp-arrow-right" />
                </PageLink>
              </div>
            </div>
            </StaggerItem>

            {/* Pathway 3: Property Title Services */}
            <StaggerItem className="h-full">
            <div className="corp-card h-full bg-white border border-[#E2E8F0] rounded-2xl p-7 hover:border-[#2563A6] hover:shadow-md shadow-xs flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#EAF3FB] text-[#2563A6] flex items-center justify-center mb-5 group-hover:bg-[#2563A6] group-hover:text-white group-hover:scale-105 transition-all duration-200">
                  <FileCheck2 className="w-6 h-6" />
                </div>
                <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider mb-1.5">
                  Real Estate Due Diligence
                </div>
                <h3 className="text-xl font-bold text-[#142D49] mb-1.5">
                  Property Title Services
                </h3>
                <p className="text-xs font-semibold text-[#2563A6] mb-3">
                  Clarity Behind Every Property Record
                </p>
                <p className="text-sm text-[#667487] leading-relaxed mb-5">
                  Thorough public records searches and title examination supporting title insurance agencies, underwriters, and real estate attorneys across US jurisdictions.
                </p>
                <DivisionVideoPreview
                  src="/assets/aistudio/10822-226624975_medium_0cd5f40a.mp4"
                  poster={IMAGES.titleAbstract}
                  title="Property Title Services"
                  subtitle="Real Estate Due Diligence"
                  icon={<FileCheck2 className="w-5 h-5" />}
                  prefersReducedMotion={prefersReducedMotion}
                />
                <div className="space-y-2.5 pt-3 border-t border-[#F1F5F9] mb-6 text-xs sm:text-sm text-[#263445]">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                    <span>Title Abstracting &amp; Chain of Title Indexing</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                    <span>Title Examination &amp; Defect Detection</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                    <span>Schedule A &amp; Schedule B Commitment Support</span>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-[#F1F5F9] flex flex-col items-start gap-1.5">
                <span className="text-xs text-[#667487]">Title Agents &amp; Attorneys</span>
                <PageLink page="title-abstracting"
                  onFollow={() => onNavigate('title-abstracting')}
                  className="text-sm font-semibold text-[#2563A6] group-hover:text-[#1D4E83] inline-flex items-center gap-1.5 text-left leading-snug transition-colors"
                >
                  <span>Explore Property Title Services</span>
                  <ArrowRight className="w-4 h-4 shrink-0 corp-arrow corp-arrow-right" />
                </PageLink>
              </div>
            </div>
            </StaggerItem>

          </StaggerGrid>
        </div>
      </section>

      {/* 6. AI and Software Development Highlights */}
      <section id="ai-software-section" className="py-20 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
                Business Category 01 &middot; AI &amp; Software Consulting Services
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

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AI_SOFTWARE_HIGHLIGHTS.map((item) => (
              <StaggerItem key={item.id} className="h-full">
              <div
                className="corp-card h-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white hover:border-[#2563A6] hover:shadow-md flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  <FallbackImage
                    src={item.image}
                    fallbackSrc={
                      item.image === IMAGES.carouselSoftwareConsulting
                        ? IMAGES.carouselAiEngineering
                        : IMAGES.carouselSoftwareConsulting
                    }
                    alt={item.imageAlt}
                    title={item.title}
                    subtitle={item.categoryLabel}
                    icon={getAiIcon(item.id, 'w-6 h-6')}
                    containerClassName="aspect-[16/10] w-full bg-[#142D49] overflow-hidden"
                    imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none"
                    loading="lazy"
                    fallbackTestId="ai-card-image-fallback"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="w-9 h-9 rounded-lg bg-white border border-[#E2E8F0] text-[#2563A6] flex items-center justify-center group-hover:bg-[#2563A6] group-hover:text-white group-hover:scale-105 transition-all duration-200">
                        {getAiIcon(item.id)}
                      </div>
                      <span className="text-xs font-medium text-[#667487]">
                        {item.categoryLabel}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#142D49] group-hover:text-[#2563A6] transition-colors mb-1">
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
                </div>

                <div className="px-6 pb-5 pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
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

            {/* Consultation Callout Card to fill 6-slot balanced 3x2 grid */}
            <StaggerItem className="h-full">
            <div className="corp-card h-full p-6 rounded-xl border border-[#142D49] bg-[#142D49] text-white flex flex-col justify-between shadow-sm">
              <div className="space-y-3">
                <div className="text-xs font-semibold text-[#90CDF4] uppercase tracking-wider">
                  Business-Focused AI Outcomes
                </div>
                <h3 className="text-lg font-bold text-white">
                  Ready to Modernize Systems &amp; Reimagine Workflows?
                </h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  Partner with our Software Consulting Services and AI engineering team to turn manual processes into intelligent digital operations, connect AI to your existing software, and build for scale.
                </p>
              </div>
              <div className="pt-5">
                <PageLink page="quote"
                  onFollow={() => onNavigate('quote')}
                  className="corp-btn w-full py-2.5 px-4 text-xs sm:text-sm font-semibold text-white bg-[#2563A6] hover:bg-[#1D4E83] rounded-lg inline-flex items-center justify-center gap-2 group"
                >
                  <span>Request AI &amp; Software Consultation</span>
                  <ArrowRight className="w-4 h-4 corp-arrow corp-arrow-right" />
                </PageLink>
              </div>
            </div>
            </StaggerItem>
          </StaggerGrid>

          {/* Core Technology Capability Highlights Matrix */}
          <div className="mt-14 pt-12 border-t border-[#E2E8F0]">
            <SectionReveal className="max-w-2xl space-y-2 mb-8">
              <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
                AI &amp; Software Consulting Services · Technology Capabilities
              </div>
              <h3 className="text-2xl font-bold text-[#142D49] tracking-tight">
                Engineering What&apos;s Next
              </h3>
              <p className="text-sm text-[#667487] leading-relaxed">
                Supporting capabilities within AI &amp; Software Consulting Services—spanning Cloud Architecture, Embedded Systems, Immersive Technology, User-Centric Platforms, and Strategy Consulting alongside applied AI engineering.
              </p>
            </SectionReveal>

            <StaggerGrid staggerDelay={0.045} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TECHNOLOGY_CAPABILITIES.map((cap) => (
                <StaggerItem key={cap.id} className="h-full">
                <div
                  className="corp-card h-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white hover:border-[#2563A6] hover:shadow-md p-5 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#E2E8F0] text-[#2563A6] flex items-center justify-center group-hover:bg-[#2563A6] group-hover:text-white group-hover:border-[#2563A6] group-hover:scale-105 transition-all duration-200 shadow-2xs shrink-0">
                        {getCapabilityIcon(cap.id)}
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#667487] text-right">
                        {cap.categoryTag}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-[#142D49] group-hover:text-[#2563A6] transition-colors mb-1">
                      {cap.title}
                    </h4>
                    <p className="text-xs font-semibold text-[#2563A6] mb-2 leading-snug">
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
          </div>

        </div>
      </section>

      {/* 7. Title Services Overview */}
      <section id="title-services-section" className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Media */}
            <SectionReveal delay={0.08} className="lg:col-span-5 order-2 lg:order-1">
              <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm bg-white group">
                <FallbackImage
                  src={IMAGES.titleAbstract}
                  alt="Property title abstracting folder and recorded legal deeds on corporate desk"
                  title="Property Title Services"
                  subtitle="Title Abstracting & Examination"
                  icon={<FileCheck2 className="w-6 h-6" />}
                  containerClassName="w-full h-80 sm:h-96 bg-[#142D49] overflow-hidden"
                  imgClassName="w-full h-full object-cover group-hover:scale-[1.025] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none"
                  loading="lazy"
                  fallbackTestId="title-overview-image-fallback"
                />
                <div className="p-5 border-t border-[#E2E8F0] bg-white text-xs space-y-2.5">
                  <div>
                    <div className="flex items-center gap-2 font-semibold text-[#142D49] mb-1">
                      <Search className="w-4 h-4 text-[#2563A6]" />
                      <span>Thorough Research. Organized Findings.</span>
                    </div>
                    <p className="text-[#667487] leading-relaxed">
                      Systematic multi-county research across deed books, docket indices, tax rolls, and plat maps.
                    </p>
                  </div>
                  <div className="pt-2.5 border-t border-[#F1F5F9]">
                    <div className="flex items-center gap-2 font-semibold text-[#142D49] mb-0.5">
                      <ShieldCheck className="w-4 h-4 text-[#2563A6]" />
                      <span>Precision You Can Review With Confidence.</span>
                    </div>
                    <p className="text-[#667487] leading-relaxed">
                      Multi-tier quality verification before every abstract or examination package is released.
                    </p>
                  </div>
                </div>
              </div>
            </SectionReveal>

            {/* Content Column */}
            <SectionReveal className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              
              <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
                Business Category 03 &middot; Property Title Services
              </div>

              <h2 className="text-3xl font-bold text-[#142D49] tracking-tight text-balance">
                Clarity Behind Every Property Record
              </h2>

              <p className="text-sm text-[#667487] leading-relaxed">
                Arrowspace Technology provides dependable public records research and title analysis. Our team retrieves recorded documents from county registries across the United States to give underwriters and title officers a clear record of property ownership and encumbrances.
              </p>

              <div className="space-y-4">
                <div className="corp-card p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#2563A6] hover:shadow-sm">
                  <div className="flex items-center gap-2 mb-1">
                    <Search className="w-4 h-4 text-[#2563A6]" />
                    <h3 className="text-sm font-bold text-[#142D49]">
                      Title Abstracting &mdash; Every Record Matters. Every Detail Counts.
                    </h3>
                  </div>
                  <p className="text-xs text-[#667487] leading-relaxed">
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

                <div className="corp-card p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#2563A6] hover:shadow-sm">
                  <div className="flex items-center gap-2 mb-1">
                    <Scale className="w-4 h-4 text-[#2563A6]" />
                    <h3 className="text-sm font-bold text-[#142D49]">
                      Title Examination &mdash; Bringing Clarity to Complex Property Records
                    </h3>
                  </div>
                  <p className="text-xs text-[#667487] leading-relaxed">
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

              <div className="pt-2">
                <PageLink page="quote"
                  onFollow={() => onNavigate('quote')}
                  className="corp-btn px-5 py-2.5 text-xs font-semibold text-white bg-[#142D49] hover:bg-[#1B3B60] rounded-lg inline-flex items-center gap-2 group"
                >
                  <span>Request Title Search Quote</span>
                  <ArrowRight className="w-3.5 h-3.5 corp-arrow corp-arrow-right" />
                </PageLink>
              </div>

            </SectionReveal>

          </div>

        </div>
      </section>

      {/* 8. Rebar Services Overview (Restored Legacy Offerings: Slabs, Columns, Beams, Estimation Detailing, Pending Schedules) */}
      <section id="rebar-services-section" className="py-20 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
                Business Category 02 &middot; Construction &ndash; Rebar Detailing &amp; Estimation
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

          {/* Legacy Rebar 5 Offerings: Slabs, Columns, Beams, Estimation Detailing, Pending Schedules */}
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {LEGACY_REBAR_OFFERINGS.map((offering) => (
              <StaggerItem key={offering.id} className="h-full">
              <div
                className="corp-card h-full border border-[#E2E8F0] rounded-xl overflow-hidden bg-[#F8FAFC] hover:bg-white hover:border-[#2563A6] hover:shadow-md flex flex-col justify-between group"
              >
                <div>
                  <FallbackImage
                    src={offering.image}
                    fallbackSrc={
                      offering.image === IMAGES.shopDrawings
                        ? IMAGES.heroEngineering
                        : IMAGES.shopDrawings
                    }
                    alt={offering.imageAlt}
                    title={offering.title}
                    subtitle={offering.subtitle}
                    icon={<Layers className="w-6 h-6" />}
                    containerClassName="aspect-[16/10] w-full bg-[#142D49] overflow-hidden"
                    imgClassName="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none"
                    loading="lazy"
                    fallbackTestId="rebar-card-image-fallback"
                  />
                  <div className="p-6">
                    <div className="text-xs font-medium text-[#2563A6] mb-1">
                      {offering.subtitle}
                    </div>
                    <h3 className="text-lg font-bold text-[#142D49] group-hover:text-[#2563A6] transition-colors mb-1">
                      {offering.title}
                    </h3>
                    {offering.headline && (
                      <p className="text-xs font-semibold text-[#2563A6] mb-2 leading-snug">
                        {offering.headline}
                      </p>
                    )}
                    <p className="text-xs sm:text-sm text-[#667487] leading-relaxed">
                      {offering.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
                  <PageLink page={offering.targetPage}
                    onFollow={() => onNavigate(offering.targetPage)}
                    className="text-xs font-semibold text-[#2563A6] hover:underline inline-flex items-center gap-1"
                  >
                    <span>View Service Details</span>
                    <ArrowRight className="w-3.5 h-3.5 corp-arrow corp-arrow-right" />
                  </PageLink>
                  <PageLink page="contact"
                    onFollow={() => onNavigate('contact')}
                    className="text-xs font-medium text-[#667487] hover:text-[#142D49] transition-colors"
                  >
                    Inquire
                  </PageLink>
                </div>
              </div>
              </StaggerItem>
            ))}

            {/* 6th Card: Direct Rebar Bid & Sample Request */}
            <StaggerItem className="h-full">
            <div className="corp-card h-full border border-[#E2E8F0] rounded-xl p-6 bg-white hover:border-[#2563A6] hover:shadow-md flex flex-col justify-between group">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#EAF3FB] text-[#2563A6] flex items-center justify-center group-hover:bg-[#2563A6] group-hover:text-white transition-colors">
                  <Layers className="w-5 h-5" />
                </div>
                <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
                  Supported Deliverables
                </div>
                <h3 className="text-lg font-bold text-[#142D49]">
                  Need a Rebar Take-Off or Shop Drawing Quote?
                </h3>
                <p className="text-xs sm:text-sm text-[#667487] leading-relaxed">
                  Submit structural drawings (PDF or CAD) to receive Excel quantity sheets, aSa files, PlanSwift visual markups, or field-ready 2D placing packages.
                </p>
              </div>
              <div className="pt-6 space-y-2">
                <PageLink page="quote"
                  onFollow={() => onNavigate('quote')}
                  className="corp-btn w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#142D49] hover:bg-[#1B3B60] rounded-lg inline-flex items-center justify-center gap-2 group/btn"
                >
                  <span>Request Rebar Quote</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                </PageLink>
                <PageLink page="structural-elements-industries"
                  onFollow={() => onNavigate('structural-elements-industries')}
                  className="corp-btn w-full py-2 px-4 text-xs font-semibold text-[#2563A6] hover:bg-[#EAF3FB] rounded-lg"
                >
                  View All Supported Structures
                </PageLink>
              </div>
            </div>
            </StaggerItem>
          </StaggerGrid>

          {/* Supported Structural Elements Matrix */}
          <SectionReveal className="border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 bg-[#F8FAFC]">
            <h3 className="text-base font-bold text-[#142D49] mb-4">
              Supported Structural Elements
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {STRUCTURAL_ELEMENTS.slice(0, 8).map((elem, idx) => (
                <div
                  key={idx}
                  className="corp-card p-3.5 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#2563A6] hover:shadow-xs"
                >
                  <span className="text-xs font-bold text-[#142D49] block mb-1">
                    {elem.name}
                  </span>
                  <span className="text-[11px] text-[#667487] block leading-normal">
                    {elem.description}
                  </span>
                </div>
              ))}
            </div>
          </SectionReveal>

        </div>
      </section>

      {/* 9. Industries Served */}
      <section id="industries-section" className="py-20 bg-[#F5F7FA] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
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

          {/* Unified Industry Cards Grid (All 10 Cards Equal Size) */}
          <StaggerGrid staggerDelay={0.045} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOMEPAGE_INDUSTRIES.map((ind, idx) => (
              <StaggerItem
                key={ind.id}
                className={idx === 9 ? 'h-full lg:col-start-2' : 'h-full'}
              >
              <div
                className="corp-card h-full rounded-xl border border-[#E2E8F0] bg-white hover:border-[#2563A6] hover:shadow-md flex flex-col overflow-hidden group"
              >
                <IndustryCardImage
                  src={ind.image}
                  alt={ind.imageAlt || `${ind.name} industry technology environment`}
                  industryName={ind.name}
                  sectorTag={ind.sectorTag}
                  icon={getIndustryIcon(ind.id, 'w-6 h-6')}
                />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-[#EAF3FB] border border-[#2563A6]/15 text-[#2563A6] flex items-center justify-center group-hover:bg-[#2563A6] group-hover:text-white group-hover:scale-105 transition-all duration-200 shrink-0">
                      {getIndustryIcon(ind.id)}
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#667487]">
                      {ind.sectorTag}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#142D49] group-hover:text-[#2563A6] transition-colors mb-1">
                    {ind.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#2563A6] mb-2 leading-snug">
                    {ind.headline}
                  </p>
                  <p className="text-xs sm:text-sm text-[#667487] leading-relaxed">
                    {ind.description}
                  </p>
                </div>
              </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

        </div>
      </section>

      {/* 10. Why Choose Arrowspace Technology (Business Benefits, Quality & Coordination) */}
      <section className="py-16 bg-[#142D49] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionReveal className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold text-[#90CDF4] uppercase tracking-wider">
              Why Choose Arrowspace Technology
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Built for Business Outcomes, System Modernization &amp; Coordinated Delivery
            </h2>
            <p className="text-sm text-white/80 leading-relaxed">
              As AI builders and engineering specialists, we help businesses modernize existing systems, transform manual workflows into digital operations, and execute specialized rebar detailing and property title research:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs text-white/85">
              <div className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#90CDF4] shrink-0 mt-0.5" />
                <span><strong>Modernization &amp; connected AI:</strong> Practical AI solutions and scalable software engineered to integrate with your existing systems and accelerate daily operations.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#90CDF4] shrink-0 mt-0.5" />
                <span><strong>Multi-tier quality review:</strong> Senior software architects, AI engineers, rebar detailers, and title examiners verify every deliverable before release.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#90CDF4] shrink-0 mt-0.5" />
                <span><strong>Standards &amp; governance:</strong> Disciplined software architecture, human-in-the-loop AI checkpoints, ACI/CRSI detailing standards, and title guidelines.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#90CDF4] shrink-0 mt-0.5" />
                <span><strong>US &amp; India coordination:</strong> Responsive US account support paired with dedicated delivery capacity under strict data confidentiality.</span>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Global Presence & Animated World Map */}
      <GlobalPresenceSection onNavigate={onNavigate} />

      {/* 11. Company Strengths (Workflow) & FAQ */}
      <section className="py-20 bg-[#F5F7FA] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionReveal className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
              Our Process
            </div>
            <h2 className="text-3xl font-bold text-[#142D49] tracking-tight">
              How We Work
            </h2>
            <p className="text-sm text-[#667487] leading-relaxed">
              A clear, four-stage engagement process across AI &amp; Software Consulting Services, Construction &ndash; Rebar Detailing &amp; Estimation, and Property Title Services.
            </p>
          </SectionReveal>

          <StaggerGrid staggerDelay={0.055} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_WE_WORK_STEPS.map((step, idx) => (
              <StaggerItem key={idx} className="h-full">
              <div
                className="corp-card h-full bg-white border border-[#E2E8F0] hover:border-[#2563A6] hover:shadow-md rounded-xl p-6 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="text-2xl font-mono font-bold text-[#2563A6] mb-3 tabular-nums">
                    {step.stepNumber}.
                  </div>
                  <h3 className="text-base font-bold text-[#142D49] mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#667487] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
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
      <section className="py-16 bg-[#F5F7FA] border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionReveal className="bg-[#142D49] rounded-2xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-md">
            <div className="space-y-3 max-w-2xl text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Let&apos;s Build What&apos;s Next Together
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">
                Whether you are exploring AI &amp; Software Consulting Services or need specialized delivery for Construction &ndash; Rebar Detailing &amp; Estimation and Property Title Services, our team is ready to review your requirements.
              </p>
              <div className="pt-2 text-xs text-white/60">
                Call our US office: <span className="text-white font-medium">{COMPANY_INFO.phoneDisplay}</span> · Email: <span className="text-white font-medium">{COMPANY_INFO.salesEmail}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <PageLink page="quote"
                onFollow={() => onNavigate('quote')}
                className="corp-btn px-6 py-3.5 text-sm font-semibold text-white bg-[#2563A6] hover:bg-[#1D4E83] rounded-lg whitespace-nowrap shadow-sm"
              >
                Request a Quote
              </PageLink>
              <PageLink page="contact"
                onFollow={() => onNavigate('contact')}
                className="corp-btn px-6 py-3.5 text-sm font-semibold text-white/90 hover:text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg whitespace-nowrap"
              >
                Contact Us
              </PageLink>
            </div>
          </SectionReveal>
        </div>
      </section>

    </div>
  );
};
