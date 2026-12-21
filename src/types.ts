export type PageId =
  | 'home'
  | 'about'
  | 'ai-development'
  | 'agentic-ai'
  | 'mobile-app-development'
  | 'web-app-development'
  | 'software-consulting'
  | 'rebar-estimation'
  | 'rebar-detailing'
  | 'bar-bending-schedules'
  | 'structural-elements-industries'
  | 'title-abstracting'
  | 'title-examination'
  | 'quote'
  | 'contact'
  | 'privacy-policy'
  | 'terms';

export type ServiceCategory = 'software-ai' | 'construction-rebar' | 'property-title';

export interface ServiceDetail {
  id: PageId;
  category: ServiceCategory;
  title: string;
  shortTitle: string;
  kicker: string;
  summary: string;
  heroImage: string;
  heroVideo?: string;
  overview: string[];
  deliverables: {
    title: string;
    description: string;
    format: string;
  }[];
  capabilities: string[];
  inputRequirements: string[];
  whyItMatters: string;
}

export interface CarouselSlide {
  id: string;
  image: string;
  alt: string;
  category: string;
  title: string;
  caption: string;
  targetPage: PageId;
  ctaLabel: string;
}

export interface RebarOffering {
  id: string;
  title: string;
  subtitle: string;
  headline?: string;
  description: string;
  image: string;
  imageAlt: string;
  targetPage: PageId;
}

export interface AISoftwareHighlight {
  id: PageId;
  title: string;
  headline?: string;
  categoryLabel: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'software-ai' | 'rebar' | 'title';
}

export interface QuoteFormData {
  fullName: string;
  organization: string;
  workEmail: string;
  phone: string;
  serviceCategory: ServiceCategory;
  projectType: string;
  scopeDescription: string;
  estimatedTimeline: string;
  fileName?: string;
  fileSize?: string;
}
