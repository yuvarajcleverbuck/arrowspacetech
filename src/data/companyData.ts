import {
  AISoftwareHighlight,
  CarouselSlide,
  FAQItem,
  RebarOffering,
  ServiceCategory,
  ServiceDetail,
} from '../types';

export const BUSINESS_CATEGORY_LABELS: Record<ServiceCategory, string> = {
  'software-ai': 'AI & Software Consulting Services',
  'construction-rebar': 'Construction – Rebar Detailing & Estimation',
  'property-title': 'Property Title Services',
};
import carouselAiEngineeringImg from '../assets/images/carousel_ai_engineering_1796903266089.webp';
import carouselSoftwareConsultingImg from '../assets/images/carousel_software_consulting_1796903266194.webp';
import aiDevelopmentImg from '../assets/images/ai_development_hero_1797827924286.webp';
import agenticAiImg from '../assets/images/agentic_ai_orchestration_1796907336047.webp';
import mobileAppDevImg from '../assets/images/mobile_app_dev_1796907093324.webp';
import webAppDevImg from '../assets/images/web_app_dev_1796907092034.webp';
import heroEngineeringImg from '../assets/images/hero_rebar_engineering_1793254459275.webp';
import shopDrawingsImg from '../assets/images/rebar_shop_drawings_1793254460818.webp';
import rebarPendingSchedulesImg from '../assets/images/rebar_pending_schedules_1797870659725.webp';
import titleAbstractImg from '../assets/images/property_title_abstract_1793254462094.webp';
import titleExaminationImg from '../assets/images/title_examination_review_1797870658699.webp';
import civilInfrastructureImg from '../assets/images/civil_infrastructure_rebar_1793254461567.webp';
import commercialBuildingImg from '../assets/images/commercial_building_rebar_1793254460550.webp';
import industryHealthcareImg from '../assets/images/industry_healthcare_tech_1797501717074.webp';
import industryBankingFinanceImg from '../assets/images/industry_banking_finance_1797501715814.webp';
import industryLifeSciencesImg from '../assets/images/industry_life_sciences_1797501717909.webp';
import industryInsuranceTitleImg from '../assets/images/industry_insurance_title_1797601725728.webp';
import industryManufacturingImg from '../assets/images/industry_manufacturing_1797601725840.webp';
import industryAviationImg from '../assets/images/industry_aviation_1797601725750.webp';
import industryAutomotiveImg from '../assets/images/industry_automotive_1797601726212.webp';
import industryEducationImg from '../assets/images/industry_education_1797601726881.webp';
import industryCommercialBuildImg from '../assets/images/industry_commercial_build_1797601725475.webp';
import industryCivilInfrastructureImg from '../assets/images/industry_civil_infrastructure_1797838093963.webp';

export const COMPANY_INFO = {
  name: 'Arrowspace Technology Solutions',
  shortName: 'Arrowspace Technology',
  tagline: 'Precision in Every Detail. Confidence in Every Project.',
  phoneDisplay: '+1 (813) 810-1331',
  phoneRaw: '+18138101331',
  salesEmail: 'sales@arrowspace.com',
  website: 'https://arrowspacetech.com',
  headquarters: {
    label: 'United States Headquarters',
    company: 'Arrowspace Technology Solutions',
    street: '19083 Lutterworth CT',
    cityStateZip: "Land O' Lakes, FL 34638, USA",
    country: 'United States',
  },
  deliveryCenter: {
    label: 'Global Delivery & Engineering Center',
    company: 'Cleverbuck Systems Pvt Ltd',
    street: '151/7, Crosstown Square, Omalur Main Road',
    cityStateZip: 'Jagir Ammapalayam, Salem, Tamil Nadu 636302, India',
    country: 'India',
  },
  operatingHours: 'Monday – Friday, 8:00 AM – 6:00 PM EST (24/5 Engineering Support)',
};

export const IMAGES = {
  carouselAiEngineering: carouselAiEngineeringImg,
  carouselSoftwareConsulting: carouselSoftwareConsultingImg,
  aiDevelopment: aiDevelopmentImg,
  agenticAi: agenticAiImg,
  mobileAppDev: mobileAppDevImg,
  webAppDev: webAppDevImg,
  heroEngineering: heroEngineeringImg,
  shopDrawings: shopDrawingsImg,
  pendingSchedules: rebarPendingSchedulesImg,
  titleAbstract: titleAbstractImg,
  titleExamination: titleExaminationImg,
  civilInfrastructure: civilInfrastructureImg,
  commercialBuilding: commercialBuildingImg,
  industryHealthcare: industryHealthcareImg,
  industryBankingFinance: industryBankingFinanceImg,
  industryLifeSciences: industryLifeSciencesImg,
  industryInsuranceTitle: industryInsuranceTitleImg,
  industryManufacturing: industryManufacturingImg,
  industryAviation: industryAviationImg,
  industryAutomotive: industryAutomotiveImg,
  industryEducation: industryEducationImg,
  industryCommercialBuild: industryCommercialBuildImg,
  industryCivilInfrastructure: industryCivilInfrastructureImg,
};

export const CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 'ai-software-engineering',
    image: IMAGES.carouselAiEngineering,
    alt: 'Software and AI engineers collaborating at dual-monitor workstations reviewing application architecture',
    category: BUSINESS_CATEGORY_LABELS['software-ai'],
    title: 'Turn Business Data Into Intelligent Decisions',
    caption:
      'Intelligence Into Action. Technology Into Results—applied AI applications, document intelligence, and connected system integrations.',
    targetPage: 'ai-development',
    ctaLabel: 'Explore AI Services',
  },
  {
    id: 'software-consulting',
    image: IMAGES.carouselSoftwareConsulting,
    alt: 'Technology consultants and engineering leads reviewing system plans and digital applications in a conference room',
    category: BUSINESS_CATEGORY_LABELS['software-ai'],
    title: 'Clarity for Every Technology Decision',
    caption:
      'From repetitive tasks to intelligent workflows—scalable web, mobile, cloud architecture, and digital strategy consulting.',
    targetPage: 'software-consulting',
    ctaLabel: 'Explore Consulting',
  },
  {
    id: 'rebar-engineering',
    image: IMAGES.heroEngineering,
    alt: 'Reinforced concrete construction site with steel rebar cage assemblies and structural framing',
    category: BUSINESS_CATEGORY_LABELS['construction-rebar'],
    title: 'Precision That Shapes Every Structure.',
    caption:
      'Every bar engineered with precision—accurate quantity take-offs and constructible 2D placing drawings for slabs, columns, and beams.',
    targetPage: 'rebar-detailing',
    ctaLabel: 'Explore Rebar Services',
  },
  {
    id: 'rebar-drawings-bbs',
    image: IMAGES.shopDrawings,
    alt: '2D rebar shop drawings and structural blueprint schedules with technical scale ruler on drafting table',
    category: BUSINESS_CATEGORY_LABELS['construction-rebar'],
    title: 'From Structural Plans to Clear, Buildable Details.',
    caption:
      'Clear bar bending schedules, pending schedule tracking, and fabrication-ready manifests in Excel and aSa formats.',
    targetPage: 'bar-bending-schedules',
    ctaLabel: 'View Schedules & BBS',
  },
  {
    id: 'property-title-services',
    image: IMAGES.titleAbstract,
    alt: 'Property title abstracting binder and recorded municipal deed documents on a corporate desk',
    category: BUSINESS_CATEGORY_LABELS['property-title'],
    title: 'Clarity Behind Every Property Record',
    caption:
      'Thorough public records research, organized findings, and precision title examination you can review with confidence.',
    targetPage: 'title-abstracting',
    ctaLabel: 'Explore Title Services',
  },
];

export const AI_SOFTWARE_HIGHLIGHTS: AISoftwareHighlight[] = [
  {
    id: 'ai-development',
    title: 'AI Development',
    headline: 'Turn Business Data Into Intelligent Decisions',
    categoryLabel: 'AI-Powered Business Solutions',
    description:
      'Custom AI-powered applications, document intelligence, and decision-support tools that connect with your existing business systems—replacing manual data handling with faster, more reliable operations.',
    image: IMAGES.aiDevelopment,
    imageAlt: 'Two software engineers collaborating at a dual-monitor workstation displaying deep navy AI analytics and neural network visualizations',
  },
  {
    id: 'agentic-ai',
    title: 'Agentic AI',
    headline: 'From Repetitive Tasks to Intelligent Workflows',
    categoryLabel: 'Intelligent Workflow Orchestration',
    description:
      'Coordinated AI agents that reimagine multi-step operational processes, exchange data across existing software tools, and route key exceptions through structured human approval gates.',
    image: IMAGES.agenticAi,
    imageAlt: 'Autonomous agent orchestration display showing multi-step document ingest, API integration, and human verification nodes',
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile Application Development',
    headline: 'Better Experiences. Connected Everywhere.',
    categoryLabel: 'iOS, Android & Field Mobility',
    description:
      'Scalable iOS and Android applications that bring connected digital workflows to field teams, service staff, and customers—synchronized securely with your core business systems.',
    image: IMAGES.mobileAppDev,
    imageAlt: 'Smartphones and tablet displaying enterprise field inspection mobile app interfaces alongside developer code',
  },
  {
    id: 'web-app-development',
    title: 'Web Application Development',
    headline: 'Digital Platforms Built Around Your Business',
    categoryLabel: 'Custom Business Software',
    description:
      'Modern, scalable web applications and operational portals built to replace fragmented spreadsheets and legacy interfaces with unified, maintainable digital operations.',
    image: IMAGES.webAppDev,
    imageAlt: 'Software engineer developing a responsive enterprise web dashboard and TypeScript codebase on a wide display',
  },
  {
    id: 'software-consulting',
    title: 'Software Consulting Services',
    headline: 'Clarity for Every Technology Decision',
    categoryLabel: 'Architecture & Digital Transformation',
    description:
      'Technology strategy, digital transformation planning, and software architecture consulting that align system modernization and AI adoption with measurable operational efficiency.',
    image: IMAGES.carouselSoftwareConsulting,
    imageAlt: 'Technology consultants and engineering leads reviewing system architecture plans in a conference room',
  },
];

export const TECHNOLOGY_CAPABILITIES: Array<{
  id: string;
  title: string;
  headline: string;
  categoryTag: string;
  description: string;
}> = [
  {
    id: 'cloud-architecture',
    title: 'Cloud Architecture',
    headline: 'Build for Scale. Engineer for Resilience.',
    categoryTag: 'Infrastructure & APIs',
    description:
      'Cloud-ready application architectures, resilient API layers, and scalable hosting designs engineered to connect business systems reliably as workloads grow.',
  },
  {
    id: 'embedded-systems',
    title: 'Embedded Systems',
    headline: 'Connecting Intelligence With the Physical World',
    categoryTag: 'Connected Hardware',
    description:
      'Embedded software engineering and connected-device integrations designed to link field hardware and equipment telemetry with central operational platforms.',
  },
  {
    id: 'immersive-technology',
    title: 'Immersive Technology',
    headline: 'Bring Complex Ideas to Life',
    categoryTag: '3D & Visualization',
    description:
      'Interactive 3D web visualization, digital walkthroughs, and responsive visual interfaces designed to support technical training, visualization, and customer engagement.',
  },
  {
    id: 'user-centric-platforms',
    title: 'User-Centric Platforms',
    headline: 'Technology Designed Around People',
    categoryTag: 'Web & Mobile UX',
    description:
      'Custom web portals, mobile applications, and operational dashboards designed around real user workflows, accessibility, and cross-device consistency.',
  },
  {
    id: 'strategy-consulting',
    title: 'Strategy Consulting',
    headline: 'Define the Direction. Deliver the Transformation.',
    categoryTag: 'Advisory & Roadmaps',
    description:
      'Technology strategy and digital transformation consulting—evaluating legacy architectures, prioritizing practical AI use cases, and mapping realistic modernization roadmaps.',
  },
  {
    id: 'ai-development-cap',
    title: 'AI Development',
    headline: 'Turn Business Data Into Intelligent Decisions',
    categoryTag: 'Applied AI',
    description:
      'Applied AI capabilities—from structured document processing to custom decision-support tools—designed to integrate with existing ERP, CRM, and operational workflows.',
  },
  {
    id: 'agentic-ai-automation',
    title: 'Agentic AI & Automation',
    headline: 'From Repetitive Tasks to Intelligent Workflows',
    categoryTag: 'Workflow Orchestration',
    description:
      'Coordinated AI agent workflows designed to turn repetitive, multi-system manual tasks into streamlined digital operations with human oversight and validation.',
  },
  {
    id: 'software-engineering-cap',
    title: 'Software Engineering',
    headline: 'Clarity for Every Technology Decision',
    categoryTag: 'Application Delivery',
    description:
      'Full-lifecycle software engineering focused on clean, well-tested applications built for system interoperability, operational efficiency, and long-term maintainability.',
  },
];

export const LEGACY_REBAR_OFFERINGS: RebarOffering[] = [
  {
    id: 'slabs',
    title: 'Slabs',
    subtitle: 'Elevated, Podium & Slab-on-Grade',
    headline: 'Every Bar. Every Detail. Engineered With Precision.',
    description:
      'Detailed reinforcement layouts for one-way and two-way suspended slabs, mat foundations, and post-tensioned slabs with clear bar spacing and lap callouts.',
    image: IMAGES.shopDrawings,
    imageAlt: '2D structural slab reinforcement shop drawing and technical scale ruler',
    targetPage: 'rebar-detailing',
  },
  {
    id: 'columns',
    title: 'Columns',
    subtitle: 'Vertical Cages, Ties & Splice Zones',
    headline: 'Every Bar. Every Detail. Engineered With Precision.',
    description:
      'Constructible column schedules detailing vertical longitudinal bars, confinement ties, lap splices, and dowels aligned with floor-by-floor elevation changes.',
    image: IMAGES.commercialBuilding,
    imageAlt: 'Vertical steel column rebar cage assembly on a commercial construction floor',
    targetPage: 'rebar-detailing',
  },
  {
    id: 'beams',
    title: 'Beams',
    subtitle: 'Grade Beams, Girders & Spandrels',
    headline: 'Every Bar. Every Detail. Engineered With Precision.',
    description:
      'Accurate detailing for continuous beams, transfer girders, and grade beams covering top and bottom bar layering, stirrup spacing, and joint clearances.',
    image: IMAGES.heroEngineering,
    imageAlt: 'Reinforced concrete beam and structural frame rebar installation',
    targetPage: 'rebar-detailing',
  },
  {
    id: 'estimation-detailing',
    title: 'Estimation Detailing',
    subtitle: 'Quantity Take-Offs & 2D Shop Drawings',
    headline: 'Accurate Quantities. Better Project Planning.',
    description:
      'Complete steel quantity take-offs by bar size (#3 to #18) and grade exported to Excel, aSa, and PlanSwift, paired with field-ready 2D placing and erection drawings.',
    image: IMAGES.civilInfrastructure,
    imageAlt: 'Reinforced concrete bridge and infrastructure rebar detailing project',
    targetPage: 'rebar-estimation',
  },
  {
    id: 'pending-schedules',
    title: 'Pending Schedules',
    subtitle: 'Bar Bending & Release Coordination',
    headline: 'From Structural Plans to Clear, Buildable Details.',
    description:
      'Structured bar bending schedules (BBS) and pending release tracking organized by pour sequence, shape code, cutting length, and weight for timely shop fabrication.',
    image: IMAGES.pendingSchedules,
    imageAlt: 'Construction scheduler reviewing bar bending schedules on a tablet beside color-tagged steel rebar bundles inside a fabrication shop',
    targetPage: 'bar-bending-schedules',
  },
];

export const SERVICES_DATA: Record<string, ServiceDetail> = {
  'ai-development': {
    id: 'ai-development',
    category: 'software-ai',
    title: 'AI Development Services',
    shortTitle: 'AI Development',
    kicker: 'Turn Business Data Into Intelligent Decisions',
    summary:
      'Practical AI software development focused on automating document processing, structured data extraction, and domain-specific decision support.',
    heroImage: IMAGES.aiDevelopment,
    overview: [
      'Arrowspace Technology designs and integrates practical AI capabilities into real business applications. Rather than experimental prototypes, we focus on dependable systems that improve document throughput, classification accuracy, and team productivity.',
      'Our engineers build structured pipelines combining modern language models, retrieval workflows, and strict validation guardrails tailored to your existing software stack.',
    ],
    deliverables: [
      {
        title: 'Custom AI Integration & APIs',
        description: 'Production-ready backend services connecting AI models with your enterprise databases and user interfaces.',
        format: 'TypeScript / Python / REST',
      },
      {
        title: 'Document & Data Extraction Pipelines',
        description: 'Automated parsing for PDFs, technical schedules, title records, and structured business forms.',
        format: 'JSON / CSV / SQL',
      },
      {
        title: 'Evaluation & Guardrail Suite',
        description: 'Prompt versioning, schema validation, and audit logging to keep outputs predictable and verifiable.',
        format: 'Automated Test Suite',
      },
    ],
    capabilities: [
      'Structured document understanding and form extraction',
      'Retrieval-augmented search over internal knowledge bases',
      'Automated classification and triage workflows',
      'Human-in-the-loop review interfaces for operational accuracy',
    ],
    inputRequirements: [
      'Target operational workflow and pain points',
      'Sample input documents or existing data schemas',
      'Security, hosting, and privacy compliance constraints',
    ],
    whyItMatters:
      'Well-architected AI reduces manual data entry and accelerates document review while preserving human oversight and auditability.',
  },
  'agentic-ai': {
    id: 'agentic-ai',
    category: 'software-ai',
    title: 'Agentic AI Workflows',
    shortTitle: 'Agentic AI',
    kicker: 'From Repetitive Tasks to Intelligent Workflows',
    summary:
      'Structured AI agent workflows capable of planning multi-step tasks, querying internal tools, and preparing verified outputs with explicit human approval gates.',
    heroImage: IMAGES.agenticAi,
    overview: [
      'Agentic AI extends traditional single-prompt tools into coordinated workflows that can gather context, validate requirements, invoke business APIs, and summarize exceptions.',
      'We engineer agent systems with deterministic state transitions, clear permission boundaries, and transparent execution logs so teams remain in full control.',
    ],
    deliverables: [
      {
        title: 'Orchestrated Agent Pipelines',
        description: 'Multi-step task runners integrated with ticketing, CRM, or internal operational APIs.',
        format: 'Node.js / Python Services',
      },
      {
        title: 'Tool-Use & Function Schemas',
        description: 'Strongly typed tool definitions enabling agents to query databases and verify records safely.',
        format: 'OpenAPI / JSON Schema',
      },
      {
        title: 'Review & Escalation Dashboard',
        description: 'Clean approval queues where staff inspect agent findings before final commitment.',
        format: 'React Web Interface',
      },
    ],
    capabilities: [
      'Multi-step research, verification, and summarization workflows',
      'Role-scoped tool access and rate/cost controls',
      'Deterministic fallback handling and error reporting',
      'Seamless escalation to human specialists for edge cases',
    ],
    inputRequirements: [
      'Standard operating procedures for the target process',
      'API documentation for internal systems to connect',
      'Approval rules and escalation thresholds',
    ],
    whyItMatters:
      'Structured agentic workflows streamline repetitive multi-system coordination while keeping critical business decisions auditable.',
  },
  'mobile-app-development': {
    id: 'mobile-app-development',
    category: 'software-ai',
    title: 'Mobile Application Development',
    shortTitle: 'Mobile Application Development',
    kicker: 'Better Experiences. Connected Everywhere.',
    summary:
      'Intuitive, responsive mobile applications built to support field teams, client portals, real-time inspections, and connected enterprise workflows.',
    heroImage: IMAGES.mobileAppDev,
    overview: [
      'Modern service and construction organizations depend on reliable mobile access—whether reviewing project status on a jobsite or managing client requests on the move.',
      'We design and develop clean mobile experiences with responsive layouts, offline-resilient state handling, and secure API synchronization.',
    ],
    deliverables: [
      {
        title: 'Cross-Platform or Native Mobile Builds',
        description: 'Clean, responsive mobile applications engineered for smooth performance across iOS and Android devices.',
        format: 'iOS / Android Builds',
      },
      {
        title: 'API & Authentication Integration',
        description: 'Secure token-based authentication, role access controls, and synchronized cloud data persistence.',
        format: 'REST / GraphQL',
      },
      {
        title: 'UI Component Library & Guidelines',
        description: 'Accessible touch targets, high-contrast typography, and consistent screen patterns.',
        format: 'Design System & Source',
      },
    ],
    capabilities: [
      'Field inspection and document capture apps',
      'Client portal and project status tracking interfaces',
      'Push notifications and workflow task alerts',
      'Accessibility and responsive screen adaptation',
    ],
    inputRequirements: [
      'Target user roles and primary mobile use cases',
      'Existing backend endpoints or data requirements',
      'Brand guidelines and deployment preferences',
    ],
    whyItMatters:
      'Purpose-built mobile applications connect field operations directly with office teams, eliminating paper bottlenecks and delayed updates.',
  },
  'web-app-development': {
    id: 'web-app-development',
    category: 'software-ai',
    title: 'Web Application Development',
    shortTitle: 'Web Application Development',
    kicker: 'Digital Platforms Built Around Your Business',
    summary:
      'Modern, accessible, and maintainable web applications built with TypeScript, React, and scalable backend architectures for B2B operations.',
    heroImage: IMAGES.webAppDev,
    overview: [
      'Arrowspace Technology builds production-grade web applications ranging from corporate B2B portals and intake systems to internal operational dashboards.',
      'We prioritize clean architecture, WCAG accessibility compliance, fast page performance, and straightforward maintainability over unnecessary complexity.',
    ],
    deliverables: [
      {
        title: 'Full-Stack Web Application',
        description: 'Responsive React/TypeScript frontend paired with cleanly structured backend APIs and data storage.',
        format: 'TypeScript / React / Node.js',
      },
      {
        title: 'Accessible UI Design System',
        description: 'Reusable components engineered for semantic HTML, keyboard navigation, and mobile responsiveness.',
        format: 'Component Library',
      },
      {
        title: 'Technical Documentation & Deployment Setup',
        description: 'Clear build scripts, environment configuration templates, and maintainable source code.',
        format: 'Git Repository & Docs',
      },
    ],
    capabilities: [
      'Corporate websites, B2B client portals, and lead-intake flows',
      'Internal workflow management and reporting applications',
      'Third-party API, database, and cloud storage integrations',
      'Performance optimization and technical SEO implementation',
    ],
    inputRequirements: [
      'Functional scope and core user workflows',
      'Integration endpoints or data persistence needs',
      'Design preferences and accessibility goals',
    ],
    whyItMatters:
      'A well-structured web platform serves as a reliable digital storefront and operational hub across every device.',
  },
  'software-consulting': {
    id: 'software-consulting',
    category: 'software-ai',
    title: 'Software Consulting Services',
    shortTitle: 'Software Consulting Services',
    kicker: 'Clarity for Every Technology Decision',
    summary:
      'Objective software architecture consulting, legacy system modernization, and workflow integration guidance to help organizations ship dependable software.',
    heroImage: IMAGES.carouselSoftwareConsulting,
    overview: [
      'Technology decisions carry long-term operational consequences. Our software consulting team partners with business leaders and engineering managers to evaluate architectures, streamline manual workflows, and plan practical modernization roadmaps.',
      'Drawing from our cross-domain experience in engineering workflows and real estate operations, we recommend pragmatic solutions grounded in maintainability and cost clarity.',
    ],
    deliverables: [
      {
        title: 'Architecture & Workflow Assessment',
        description: 'Clear evaluation of existing applications, integration bottlenecks, and prioritized improvement steps.',
        format: 'Technical Advisory Brief',
      },
      {
        title: 'System Design & Integration Blueprint',
        description: 'Concrete data flow diagrams, API contracts, and technology stack recommendations.',
        format: 'Architecture Specification',
      },
      {
        title: 'Dedicated Engineering Execution Support',
        description: 'Hands-on implementation capacity from our US and India engineering teams.',
        format: 'Sprint Delivery',
      },
    ],
    capabilities: [
      'Legacy application modernization and UI/UX redesign',
      'Workflow automation between engineering, ERP, and client systems',
      'Database modeling, API design, and cloud readiness',
      'Technical vendor and build-vs-buy evaluations',
    ],
    inputRequirements: [
      'Overview of current systems and operational bottlenecks',
      'Business objectives and timeline constraints',
      'Existing documentation or codebase access (if applicable)',
    ],
    whyItMatters:
      'Sound architectural guidance prevents costly rewrites and ensures software investments directly support operational goals.',
  },
  'rebar-estimation': {
    id: 'rebar-estimation',
    category: 'construction-rebar',
    title: 'Rebar Estimation & Quantity Take-offs',
    shortTitle: 'Rebar Estimation',
    kicker: 'Accurate Quantities. Better Project Planning.',
    summary:
      'Accurate reinforcement steel calculations and comprehensive quantity take-offs that empower fabricators, general contractors, and project managers to bid with confidence and minimize material waste.',
    heroImage: IMAGES.heroEngineering,
    overview: [
      'Accurate steel estimation is the foundation of profitable construction bidding. Our specialized rebar estimators extract exact steel tonnages, bar grades, and accessories directly from structural and architectural plan sets.',
      'We combine software precision with seasoned structural understanding, giving project estimators and rebar fabricators detailed bill of materials that account for lap lengths, tolerances, and placement logistics before concrete is poured.',
    ],
    deliverables: [
      {
        title: 'Excel Quantity Take-off Sheets',
        description: 'Formatted line-item summaries of rebar tonnage by member type, bar size (#3 to #18), grade, and pour sequence.',
        format: 'XLSX / CSV',
      },
      {
        title: 'aSa Estimation with Placing Codes',
        description: 'Structured database files mapped directly for automated pricing and fabrication software.',
        format: 'aSa / ProRebar Export',
      },
      {
        title: 'PlanSwift Visual Take-off Overlays',
        description: 'Marked-up plan sets visually showing quantified elements, color-coded bar runs, and verified callouts.',
        format: 'Vector PDF',
      },
    ],
    capabilities: [
      'Comprehensive structural rebar quantification for slabs, columns, beams, and foundations',
      'Bar size stratification (#3 through #18) and steel grade classification',
      'Splice, lap, and hook length mathematical accounting',
      'Accessory estimation (chairs, bolsters, ties, continuous spacers)',
      'Value engineering reviews to highlight congestion or excessive overlaps',
    ],
    inputRequirements: [
      'Architectural and structural contract drawings (PDF or CAD)',
      'Project structural general notes and specification sections (03 20 00 / 03 30 00)',
      'Addenda, RFIs, and revision bulletins',
      'Preferred standard lap splice criteria and fabricator standards',
    ],
    whyItMatters:
      'Underestimating rebar quantities leads to costly project margin erosion and field delays, while overestimating inflates your bid above competitors. Arrowspace Technology prepares detailed steel take-offs designed for accurate bidding and material budgeting.',
  },
  'rebar-detailing': {
    id: 'rebar-detailing',
    category: 'construction-rebar',
    title: 'Rebar Detailing & 2D Shop Drawings',
    shortTitle: 'Rebar Detailing',
    kicker: 'Every Bar. Every Detail. Engineered With Precision.',
    summary:
      'Clear, clash-free 2D rebar shop drawings and detailed placing plans for slabs, columns, beams, and foundations developed to facilitate seamless fabrication and error-free field installation.',
    heroImage: IMAGES.shopDrawings,
    overview: [
      'Rebar detailing bridges design intent with physical field reality. Our detailing team transforms structural engineering design drawings into practical, constructible shop and placing drawings.',
      'Every drawing is prepared in accordance with applicable industry codes (including ACI and CRSI standards) while respecting specific fabricator shop practices and contractor field preferences.',
    ],
    deliverables: [
      {
        title: '2D Placing & Erection Drawings',
        description: 'Detailed layout sheets indicating exact bar marks, spacing, layer positions, lap positions, and clearance details.',
        format: 'DWG / Vector PDF',
      },
      {
        title: 'Section Cuts & Congestion Details',
        description: 'Enlarged sections through complex beam-column joints, post-tension anchor zones, and wall penetrations.',
        format: 'PDF / CAD',
      },
      {
        title: 'Field Placement Guidelines',
        description: 'Sequenced installation instructions and notes for steel ironworkers and field inspectors.',
        format: 'PDF',
      },
    ],
    capabilities: [
      'Slabs: One-way/two-way suspended slabs, mat slabs, and PT/mild steel coordination',
      'Columns: Vertical cage layouts, confinement ties, and floor-to-floor splice details',
      'Beams: Continuous beams, grade beams, transfer girders, and stirrup spacing',
      'Foundations, footings, shear walls, drilled shafts, and pile caps',
      'Bridge decks, piers, abutments, and precast connections',
    ],
    inputRequirements: [
      'Signed and sealed structural drawings and foundation design documents',
      'Relevant architectural floor plans and mechanical penetration drawings',
      'Project specifications regarding clearances, lap splices, and bar tolerances',
      'Fabricator stock bar lengths and equipment bend limitations',
    ],
    whyItMatters:
      'Clash-free placing drawings are prepared to help reduce site RFIs, minimize field re-bending, support ironworker crew efficiency, and facilitate structural inspection reviews.',
  },
  'bar-bending-schedules': {
    id: 'bar-bending-schedules',
    category: 'construction-rebar',
    title: 'Bar Bending & Pending Schedules',
    shortTitle: 'Bar Bending & Pending Schedules',
    kicker: 'From Structural Plans to Clear, Buildable Details.',
    summary:
      'Systematic bar bending schedules (BBS) and pending schedule tracking listing cutting lengths, bend dimensions, standard shape codes, and weights for timely fabrication and mill control.',
    heroImage: IMAGES.commercialBuilding,
    overview: [
      'A bar bending schedule is the definitive fabrication manifest for the steel mill and rebar shearing/bending facility. Arrowspace Technology prepares clean, error-free BBS tables linked directly to the corresponding shop drawings.',
      'We also maintain structured pending schedules by release date, pour phase, and structural assembly so fabrication shops and site teams stay synchronized on upcoming bar releases.',
    ],
    deliverables: [
      {
        title: 'Complete Bar Bending Schedule Manifests',
        description: 'Tabular sheets detailing bar marks, bar sizes, shape codes, dimensions (A, B, C, D, E, R), cutting lengths, total counts, and weights.',
        format: 'PDF / XLSX / aSa',
      },
      {
        title: 'Pending Schedule & Release Logs',
        description: 'Organized release tracking broken down by pour sequence, structural element, and pending submittal status.',
        format: 'XLSX / CSV',
      },
      {
        title: 'Weight Summaries by Phase',
        description: 'Detailed sub-totals allowing fabrication shops to stage deliveries aligned with the contractor’s pour schedule.',
        format: 'XLSX',
      },
    ],
    capabilities: [
      'Standardized shape code assignment conforming to CRSI / ACI conventions',
      'Exact cut-length calculations accounting for bend gain and elongation',
      'Pending schedule coordination across construction phases and pour releases',
      'Seamless digital handoff into modern rebar fabrication software',
    ],
    inputRequirements: [
      'Approved or preliminary rebar shop drawings',
      'Shop tooling specifications (pin diameters and bending machine constraints)',
      'Project phasing milestones or release package breakdown',
    ],
    whyItMatters:
      'Accurate bending dimensions and clear pending schedule visibility help prevent fabricated steel from being delayed or rejected on-site.',
  },
  'structural-elements-industries': {
    id: 'structural-elements-industries',
    category: 'construction-rebar',
    title: 'Supported Structural Elements & Project Types',
    shortTitle: 'Structures & Sectors',
    kicker: 'Precision That Shapes Every Structure.',
    summary:
      'From complex civil bridge piers and wastewater treatment basins to high-rise commercial cores and multi-family residential foundations, our detailing and estimation team handles diverse structural typologies.',
    heroImage: IMAGES.civilInfrastructure,
    overview: [
      'Every concrete element carries unique reinforcement nuances—from congestion management in transfer girders to crack-control reinforcement in water-retaining structures.',
      'Arrowspace Technology brings seasoned domain experience across both vertical commercial construction and horizontal civil infrastructure.',
    ],
    deliverables: [
      {
        title: 'Specialized Element Detail Packages',
        description: 'Dedicated detailing and quantity packages tailored to structural classification.',
        format: 'PDF / CAD',
      },
      {
        title: 'Typology Take-off Summaries',
        description: 'Element-by-element cost breakdowns for budget tracking across diverse build stages.',
        format: 'XLSX',
      },
    ],
    capabilities: [
      'Slabs, foundations, footings, grade beams, and pile caps',
      'Reinforced columns, concrete shear walls, and elevator cores',
      'Beams, transfer girders, and elevated decks',
      'Bridges, culverts, spillways, and highway retaining walls',
      'Water treatment tanks and industrial containment structures',
    ],
    inputRequirements: [
      'Project drawings with element schedules',
      'Soil reports / foundation parameters when applicable',
      'Standard project specifications',
    ],
    whyItMatters:
      'Having a single detailing partner capable of addressing both deep foundation engineering and superstructure reinforcement supports consistency across your entire project schedule.',
  },
  'title-abstracting': {
    id: 'title-abstracting',
    category: 'property-title',
    title: 'Title Abstracting Services',
    shortTitle: 'Title Abstracting',
    kicker: 'Every Record Matters. Every Detail Counts.',
    summary:
      'Fast, accurate, and comprehensive property title searches across county recorders, municipal registries, and court dockets to establish clean ownership records and uncover recorded encumbrances.',
    heroImage: IMAGES.titleAbstract,
    overview: [
      'Property transactions require thorough documentation of past ownership, liens, and recorded easements. Arrowspace Technology delivers meticulous title abstracting services designed for title agents, underwriters, and real estate attorneys.',
      'Our dedicated title abstractors navigate public records systems across US jurisdictions, pulling deed chains, mortgage instruments, judgment dockets, and tax records to provide comprehensive title history.',
    ],
    deliverables: [
      {
        title: 'Comprehensive Title Abstract Reports',
        description: 'Detailed summaries indexing deeds, mortgages, assignments, liens, judgments, and legal descriptions.',
        format: 'Structured PDF / Word',
      },
      {
        title: 'Indexed Document Package',
        description: 'Clean, legible copies of all recorded instruments in chronological order with docket book/page references.',
        format: 'Bookmarked PDF',
      },
      {
        title: 'Tax Assessment & Municipal Summary',
        description: 'Current real property tax parcel status, assessment value, and delinquency verifications.',
        format: 'PDF / Data Feed',
      },
    ],
    capabilities: [
      'Full 40-year and 60-year chain of title searches',
      'Two-owner and current-owner title searches',
      'Open mortgage and lien verification (including assignment and release tracking)',
      'Judgments, tax liens, municipal assessments, and lis pendens searches',
      'Plat map and legal description verification',
    ],
    inputRequirements: [
      'Property address and County / State jurisdiction',
      'Parcel Identification Number (APN / PIN / Tax ID)',
      'Current owner name(s) and previous deed references if available',
      'Search depth requirements (Current Owner, Two-Owner, 30/40/60-Year Full Search)',
    ],
    whyItMatters:
      'Thorough research and organized findings matter: a missed lien or unreleased mortgage can stall a closing or create title risk. Our structured search methodology verifies recorded instruments early so your team can review with confidence.',
  },
  'title-examination': {
    id: 'title-examination',
    category: 'property-title',
    title: 'Title Examination Services',
    shortTitle: 'Title Examination',
    kicker: 'Bringing Clarity to Complex Property Records',
    summary:
      'In-depth legal assessment of title chains, legal descriptions, probate matters, and potential title defects to support underwriter risk assessment and clean commitment preparation.',
    heroImage: IMAGES.titleExamination,
    overview: [
      'Title examination takes abstract records and applies disciplined analytical scrutiny to evaluate marketable title. Our examiners review vesting, probate documents, bankruptcy dockets, and marital rights.',
      'We identify defects, clouds on title, gap risks, and survey discrepancies early in the escrow lifecycle so cure requirements can be addressed promptly before closing.',
    ],
    deliverables: [
      {
        title: 'Title Examination Summary & Commitment Notes',
        description: 'Organized findings outlining Schedule A vesting details and Schedule B requirements and exceptions.',
        format: 'Structured Document / PDF',
      },
      {
        title: 'Defect & Cloud Identification Log',
        description: 'Specific flagged items requiring corrective action (unreleased deeds of trust, heirship gaps, boundary overlaps).',
        format: 'Action Item Summary',
      },
      {
        title: 'Chain of Title Flowchart & Verification',
        description: 'Visual ownership lineage verifying unbroken conveyance from grantor to grantee.',
        format: 'Flowchart PDF',
      },
    ],
    capabilities: [
      'Vesting analysis and entity authority review (LLCs, corporations, trusts, estates)',
      'Scrutiny of legal descriptions for boundary closures and exceptions',
      'Probate, heirship, divorce, and bankruptcy impact assessments',
      'Easement and restrictive covenant identification',
      'Drafting of Schedule B-I requirements and B-II standard/special exceptions',
    ],
    inputRequirements: [
      'Completed title search abstract and all associated recorded documents',
      'Underwriter guidelines or local state practice standards',
      'Contract of sale or preliminary title commitment requests',
    ],
    whyItMatters:
      'Thorough title examination helps underwriters, lenders, and title officers identify vesting issues and curative requirements early, supporting smoother transaction settlement.',
  },
};

export const STRUCTURAL_ELEMENTS = [
  { name: 'Foundations & Footings', description: 'Isolated footings, continuous strip footings, mat foundations, grade beams, and pile caps.' },
  { name: 'Columns & Piers', description: 'Tied columns, spiral-reinforced columns, shear wall boundary elements, and bridge piers.' },
  { name: 'Beams & Girders', description: 'Grade beams, transfer girders, spandrel beams, and heavily reinforced lintels.' },
  { name: 'Elevated & Slab-on-Grade', description: 'One-way and two-way suspended slabs, post-tensioned layouts, podium slabs, and heavy industrial slabs.' },
  { name: 'Retaining & Shear Walls', description: 'Cantilever retaining walls, basement walls, core shear walls, and elevator shaft enclosures.' },
  { name: 'Civil Infrastructure', description: 'Box culverts, bridge decks, abutments, highway barriers, and drainage headwalls.' },
  { name: 'Water Treatment & Tanks', description: 'Clarifier basins, aeration tanks, reservoir walls, and specialized containment slabs.' },
  { name: 'Retrofit & Modifications', description: 'Concrete underpinning, structural jacketing, carbon-wrap preparation, and seismic tie-ins.' },
];

export const INDUSTRIES = [
  {
    name: 'Commercial Construction',
    description: 'High-rise office buildings, retail centers, hotels, and mixed-use developments requiring coordinated rebar detailing.',
  },
  {
    name: 'Residential & Multi-Family',
    description: 'Apartment complexes, multi-family mid-rises, podium designs, and subdivision foundation packages.',
  },
  {
    name: 'Warehousing & Industrial',
    description: 'Logistics hubs, fulfillment centers, manufacturing plants, and high-tolerance industrial slabs.',
  },
  {
    name: 'Civil Infrastructure & Highways',
    description: 'Highway bridges, overpasses, box culverts, retaining walls, and municipal transportation systems.',
  },
  {
    name: 'Institutional & Healthcare',
    description: 'Hospitals, medical research facilities, university complexes, and civic centers with strict structural specifications.',
  },
  {
    name: 'Water Treatment & Environmental',
    description: 'Wastewater processing facilities, water retention reservoirs, pump stations, and chemical containment structures.',
  },
  {
    name: 'Renovation, Retrofit & Seismic',
    description: 'Structural reinforcement of existing buildings, seismic strengthening, and historic structure preservation.',
  },
];

export const HOMEPAGE_INDUSTRIES: Array<{
  id: string;
  name: string;
  headline: string;
  description: string;
  sectorTag: string;
  image?: string;
  imageAlt?: string;
}> = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    headline: 'Smarter Digital Workflows for Better Healthcare Operations.',
    sectorTag: 'Clinical & Patient Systems',
    description:
      'Healthcare organizations often manage heavy administrative workloads and disconnected records. Arrowspace Technology can design digital intake portals and AI-assisted document workflows built to connect with existing operational systems and streamline administrative coordination.',
    image: IMAGES.industryHealthcare,
    imageAlt: 'Healthcare clinicians reviewing a digital patient workflow dashboard on a hospital wall monitor and tablet',
  },
  {
    id: 'banking-finance',
    name: 'Banking & Finance',
    headline: 'Connecting Financial Operations Through Intelligent Technology.',
    sectorTag: 'Financial Operations',
    description:
      'Financial organizations handle high-volume document reviews and legacy workflows where manual processing creates bottlenecks. We can develop custom financial portals and AI-assisted document processing software designed to support structured data extraction, validation, and traceable workflows.',
    image: IMAGES.industryBankingFinance,
    imageAlt: 'Financial analyst in a modern banking office working with analytics charts and workflow dashboards on dual monitors',
  },
  {
    id: 'life-sciences',
    name: 'Life Sciences',
    headline: 'Supporting Research Through Connected Digital Solutions.',
    sectorTag: 'Research & Quality',
    description:
      'Life sciences and pharmaceutical teams rely on traceable records and structured documentation processes. We can build custom web portals and AI-assisted data organization tools designed to help teams structure complex files and maintain consistent internal workflows.',
    image: IMAGES.industryLifeSciences,
    imageAlt: 'Pharmaceutical scientists working with laboratory equipment alongside a digital drug discovery and quality metrics display',
  },
  {
    id: 'insurance-title',
    name: 'Insurance & Property Title',
    headline: 'Clarity Behind Every Property Record',
    sectorTag: 'Underwriting & Title',
    description:
      'Underwriting and real estate closings stall when deed research and document checks remain manual. Alongside our specialized Property Title Services division—supporting public records abstracting, title examination, and defect detection—we can build AI-assisted document review tools to streamline indexing workflows.',
    image: IMAGES.industryInsuranceTitle,
    imageAlt: 'Title and underwriting specialist reviewing digital property parcel maps and boundary records on desktop display and tablet',
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & Industrial',
    headline: 'Bringing Intelligence to Industrial Operations.',
    sectorTag: 'Operations & Facilities',
    description:
      'Manufacturers balancing tight production schedules and facility expansions need connected visibility from floor to back office. We can build workflow automation and operational software alongside industrial Construction – Rebar Detailing & Estimation for plant and warehouse construction.',
    image: IMAGES.industryManufacturing,
    imageAlt: 'Industrial engineers inspecting automated robotic manufacturing assembly and telemetry metrics on a rugged tablet',
  },
  {
    id: 'aviation',
    name: 'Aviation',
    headline: 'Enabling More Connected Aviation Operations.',
    sectorTag: 'Flight & Maintenance Ops',
    description:
      'Aviation operations and support teams coordinate time-sensitive schedules, service documentation, and distributed workflows. We can engineer custom web and mobile applications paired with AI-assisted document processing to support turnaround tracking and scheduling.',
    image: IMAGES.industryAviation,
    imageAlt: 'Aviation operations engineers coordinating aircraft turnaround schedules on digital tablets inside a commercial hangar',
  },
  {
    id: 'automotive',
    name: 'Automotive',
    headline: 'Driving Connected Experiences Across Automotive Operations.',
    sectorTag: 'OEMs, Suppliers & Dealers',
    description:
      'Automotive suppliers, service networks, and dealerships coordinate multi-step inventory, ordering, and customer-service workflows. Arrowspace Technology can build connected web and mobile portals and AI-assisted digital processes designed to streamline operational coordination.',
    image: IMAGES.industryAutomotive,
    imageAlt: 'Automotive engineers reviewing connected electric vehicle telemetry diagnostics on a wide curved monitor',
  },
  {
    id: 'education',
    name: 'Education',
    headline: 'Creating More Connected Digital Learning Experiences.',
    sectorTag: 'Learning & Administration',
    description:
      'Schools and training providers spend valuable faculty hours on manual enrollment, records administration, and student support. We can develop accessible web portals and AI-assisted administrative workflows designed to simplify coordination and support staff efficiency.',
    image: IMAGES.industryEducation,
    imageAlt: 'University educators and students collaborating around interactive digital learning displays in a modern campus lab',
  },
  {
    id: 'commercial-construction',
    name: 'Commercial & Residential Construction',
    headline: 'Precision That Shapes Every Structure.',
    sectorTag: 'Vertical Construction',
    description:
      'General contractors and fabricators lose margin when take-offs, shop drawings, and site updates fall out of sync. We pair our Construction – Rebar Detailing & Estimation division with custom web and mobile tracking tools designed to help reduce RFIs and keep pours on schedule.',
    image: IMAGES.industryCommercialBuild,
    imageAlt: 'Construction project manager reviewing structural 3D plans on a rugged tablet overlooking commercial concrete and steel framing',
  },
  {
    id: 'civil-infrastructure',
    name: 'Civil Infrastructure & Utilities',
    headline: 'Accurate Quantities. Better Project Planning.',
    sectorTag: 'Public Works & Utilities',
    description:
      'Bridges, highways, and water treatment facilities demand strict ACI/CRSI detailing standards and phased steel releases across multi-year timelines. We support contractors and fabricators with precision rebar detailing, pending schedules, and optional digital tracking tools.',
    image: IMAGES.industryCivilInfrastructure,
    imageAlt: 'Civil engineers reviewing digital structural blueprints on a rugged tablet at a highway bridge construction site with reinforced concrete piers and steel utility conduits',
  },
];

export const HOW_WE_WORK_STEPS = [
  {
    stepNumber: '01',
    title: 'Share Requirements & Documents',
    description:
      'Submit your system modernization goals, existing workflow context, structural drawings, or title search orders through our secure intake form.',
  },
  {
    stepNumber: '02',
    title: 'Review Scope & Architecture',
    description:
      'Our AI engineers, software architects, rebar leads, or title specialists evaluate existing systems, identify manual bottlenecks, and set clear milestones.',
  },
  {
    stepNumber: '03',
    title: 'Build & Execute with Quality Controls',
    description:
      'Our team builds scalable software applications, AI workflows, rebar detailing packages, or title abstracts under structured quality checklists.',
  },
  {
    stepNumber: '04',
    title: 'Deliver & Integrate Verified Outputs',
    description:
      'You receive connected digital solutions ready for your existing systems, shop drawings and schedules for fabrication, or title packages ready for closing.',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    category: 'software-ai',
    question: 'What AI & Software Consulting Services does Arrowspace Technology provide?',
    answer:
      'Under AI & Software Consulting Services, we provide AI Development, Agentic AI workflow orchestration, Mobile Application Development, Web Application Development, Cloud Architecture, Embedded Systems, Immersive Technology, User-Centric Platforms, and Strategy Consulting—helping businesses modernize systems, turn manual workflows into digital operations, and connect AI with existing software.',
  },
  {
    category: 'software-ai',
    question: 'How do you approach AI & Software Consulting Services engagements?',
    answer:
      'We start by evaluating your existing business systems and manual bottlenecks, then design a practical modernization roadmap—building scalable applications and AI workflows with human-in-the-loop verification, clear security boundaries, and maintainable codebases.',
  },
  {
    category: 'rebar',
    question: 'What file formats do you accept for Construction – Rebar Detailing & Estimation?',
    answer:
      'We work directly with PDF drawing sets, AutoCAD DWG and DXF files, and structural models. For quantity take-offs and schedules, we deliver formatted Excel spreadsheets, aSa database files, and PlanSwift visual overlays.',
  },
  {
    category: 'rebar',
    question: 'Which structural elements and rebar schedules do you support?',
    answer:
      'Our team details and estimates slabs, columns, beams, foundations, retaining walls, and civil structures—including complete Bar Bending Schedules (BBS) and Pending Schedules organized by pour sequence.',
  },
  {
    category: 'rebar',
    question: 'Which design and detailing standards do your drawings follow?',
    answer:
      'Our detailing follows established industry standards, including ACI (American Concrete Institute) 318 and the CRSI (Concrete Reinforcing Steel Institute) Manual of Standard Practice, tailored to your shop conventions.',
  },
  {
    category: 'title',
    question: 'What types of Property Title Services searches do you provide?',
    answer:
      'We perform Current Owner searches, Two-Owner searches, and Full Historical 40-year to 60-year searches covering deeds, mortgages, assignments, judgments, tax liens, and municipal assessments.',
  },
  {
    category: 'title',
    question: 'What is the difference between Title Abstracting and Title Examination?',
    answer:
      'Title Abstracting focuses on collecting, indexing, and verifying public records from county recorders and tax assessors. Title Examination involves analyzing those records to confirm clear vesting, identify title defects, and prepare commitment requirements.',
  },
  {
    category: 'general',
    question: 'How are client files and confidential drawings protected?',
    answer:
      'We enforce strict confidentiality agreements, role-restricted digital access, and secure file storage. Project data is used solely to fulfill your requested scope of work and is never shared with third parties.',
  },
  {
    category: 'general',
    question: 'Where are your teams and offices located?',
    answer:
      'Arrowspace Technology is headquartered in Land O’ Lakes, Florida, USA, with our global delivery and engineering center (Cleverbuck Systems Pvt Ltd) located in Salem, Tamil Nadu, India.',
  },
];
