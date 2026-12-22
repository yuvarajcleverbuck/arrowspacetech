import React, { useEffect, useState } from 'react';
import { EmailLink } from './EmailLink';
import { PageLink } from './PageLink';
import { AnimatePresence, motion } from 'motion/react';
import { PageId } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import {
  CORPORATE_EASE,
  SectionReveal,
} from './MotionPrimitives';
import { Building2, Globe, MapPin, Phone, Mail, Clock, ArrowRight, X } from 'lucide-react';

interface GlobalPresenceSectionProps {
  onNavigate: (page: PageId, anchorId?: string) => void;
}

type HubId = 'usa' | 'india' | null;

// Illustrative coordinates placed on a 1000x500 equirectangular SVG canvas:
// x = ((lon + 180) / 360) * 1000, y = ((90 - lat) / 180) * 500
const VIEWBOX = { minX: 25, minY: 20, width: 975, height: 395 };

const HUB_DATA = {
  usa: {
    id: 'usa' as const,
    shortLabel: 'USA HQ',
    title: 'USA – Headquarters',
    locationSummary: "Land O' Lakes, FL, USA",
    ariaLabel: "USA – Headquarters in Land O' Lakes, Florida, United States",
    // Centered visually on central-west Florida peninsula
    x: 272.5,
    y: 171.6,
  },
  india: {
    id: 'india' as const,
    shortLabel: 'India Office',
    title: 'India – Office',
    locationSummary: 'Salem, Tamil Nadu, India',
    ariaLabel: 'India – Office in Salem, Tamil Nadu, India',
    // Centered visually in southern Tamil Nadu, India
    x: 717.1,
    y: 217.6,
  },
};

const toPercentX = (x: number) => `${(((x - VIEWBOX.minX) / VIEWBOX.width) * 100).toFixed(2)}%`;
const toPercentY = (y: number) => `${(((y - VIEWBOX.minY) / VIEWBOX.height) * 100).toFixed(2)}%`;

const CONTINENT_PATHS: { id: string; d: string }[] = [
  {
    id: 'north-america',
    d: 'M 38.9 61.1 L 66.7 52.8 L 125.0 58.3 L 236.1 61.1 L 238.9 116.7 L 272.2 105.6 L 283.3 77.8 L 333.3 88.9 L 352.8 119.4 L 330.6 125.0 L 313.9 125.0 L 305.6 133.3 L 294.4 137.5 L 288.9 152.8 L 275.0 163.9 L 274.2 165.3 L 277.2 179.7 L 272.8 178.3 L 270.3 172.2 L 265.3 167.2 L 252.8 166.7 L 230.6 177.8 L 233.3 197.2 L 250.0 191.7 L 258.3 191.7 L 255.6 205.6 L 268.1 208.3 L 283.3 226.4 L 277.8 227.8 L 263.9 222.2 L 222.2 204.2 L 194.4 186.1 L 175.0 159.7 L 159.7 145.0 L 154.2 116.7 L 133.3 100.0 L 83.3 83.3 L 44.4 97.2 L 38.9 80.6 Z',
  },
  {
    id: 'greenland',
    d: 'M 377.8 83.3 L 438.9 55.6 L 450.0 25.0 L 361.1 22.2 L 305.6 36.1 L 352.8 61.1 Z',
  },
  {
    id: 'cuba-caribbean',
    d: 'M 263.0 185.0 L 291.0 192.0 L 289.0 196.0 L 262.0 189.0 Z',
  },
  {
    id: 'south-america',
    d: 'M 283.3 225.0 L 327.8 220.8 L 361.1 247.2 L 402.8 266.7 L 393.1 286.1 L 380.6 313.9 L 352.8 344.4 L 319.4 366.7 L 313.9 402.8 L 294.4 397.2 L 297.2 366.7 L 302.8 333.3 L 286.1 283.3 L 275.0 261.1 L 283.3 236.1 Z',
  },
  {
    id: 'great-britain',
    d: 'M 486.1 111.1 L 504.2 108.3 L 504.2 102.8 L 494.4 87.5 L 483.3 88.9 L 490.3 100.0 Z',
  },
  {
    id: 'ireland',
    d: 'M 472.2 105.6 L 483.3 105.6 L 483.3 97.2 L 472.2 98.6 Z',
  },
  {
    id: 'africa',
    d: 'M 483.3 150.6 L 527.8 147.2 L 555.6 161.1 L 590.3 163.9 L 605.6 200.0 L 619.4 218.1 L 642.2 217.2 L 613.9 250.0 L 612.5 291.7 L 597.2 319.4 L 577.8 341.7 L 551.4 345.8 L 540.3 311.1 L 536.1 272.2 L 525.0 238.9 L 494.4 236.1 L 469.4 233.3 L 451.4 209.2 L 455.6 191.7 L 475.0 163.9 Z',
  },
  {
    id: 'madagascar',
    d: 'M 636.1 283.3 L 638.9 300.0 L 630.6 319.4 L 622.2 319.4 L 622.2 297.2 Z',
  },
  {
    id: 'eurasia',
    d: 'M 475.0 147.2 L 475.0 130.6 L 494.4 129.2 L 487.5 115.3 L 505.6 108.3 L 522.2 100.0 L 527.8 91.7 L 533.3 100.0 L 530.6 86.1 L 513.9 83.3 L 538.9 61.1 L 577.8 52.8 L 588.9 58.3 L 558.3 80.6 L 555.6 97.2 L 622.2 63.9 L 700.0 50.0 L 788.9 36.1 L 888.9 47.2 L 994.4 66.7 L 950.0 86.1 L 936.1 108.3 L 891.7 102.8 L 858.3 152.8 L 850.0 144.4 L 836.1 141.7 L 838.9 163.9 L 816.7 188.9 L 802.8 213.9 L 777.8 213.9 L 788.9 245.8 L 777.8 236.1 L 766.7 205.6 L 755.6 191.7 L 747.2 188.9 L 738.9 194.4 L 723.1 213.6 L 715.3 227.5 L 711.7 222.2 L 702.2 197.2 L 691.7 187.5 L 686.1 181.1 L 658.3 177.8 L 636.1 168.1 L 665.3 187.5 L 625.0 213.9 L 620.8 215.0 L 597.2 169.4 L 590.3 163.9 L 600.0 150.0 L 572.2 138.9 L 562.5 147.2 L 541.7 125.0 L 544.4 144.4 L 534.7 133.3 L 525.0 126.7 L 508.3 130.6 L 484.7 150.0 Z',
  },
  {
    id: 'sri-lanka',
    d: 'M 722.2 224.0 L 727.5 229.5 L 723.6 234.0 L 721.5 228.5 Z',
  },
  {
    id: 'japan',
    d: 'M 863.9 162.5 L 888.9 150.0 L 902.8 129.2 L 888.9 125.0 L 877.8 147.2 Z',
  },
  {
    id: 'philippines',
    d: 'M 833.3 198.6 L 850.0 230.6 L 838.9 233.3 L 833.3 211.1 Z',
  },
  {
    id: 'sumatra',
    d: 'M 765.3 234.7 L 793.1 266.1 L 783.3 261.1 L 769.4 244.4 Z',
  },
  {
    id: 'java',
    d: 'M 794.4 268.1 L 816.7 272.2 L 816.7 269.4 L 794.4 266.1 Z',
  },
  {
    id: 'borneo',
    d: 'M 805.6 245.8 L 827.8 231.9 L 825.0 259.7 L 805.6 258.3 Z',
  },
  {
    id: 'new-guinea',
    d: 'M 866.7 255.6 L 916.7 277.8 L 891.7 275.0 L 877.8 263.9 Z',
  },
  {
    id: 'australia',
    d: 'M 895.8 280.6 L 926.4 325.0 L 919.4 344.4 L 902.8 356.9 L 883.3 347.2 L 820.8 338.9 L 816.7 311.1 L 863.9 283.3 L 880.6 291.7 Z',
  },
  {
    id: 'new-zealand',
    d: 'M 980.6 347.2 L 994.4 355.6 L 966.7 377.8 L 961.1 375.0 Z',
  },
];

export const GlobalPresenceSection: React.FC<GlobalPresenceSectionProps> = ({ onNavigate }) => {
  const [selectedHub, setSelectedHub] = useState<HubId>(null);
  const [hoveredHub, setHoveredHub] = useState<HubId>(null);

  const activeHub = hoveredHub ?? selectedHub;

  useEffect(() => {
    if (!selectedHub) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedHub(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedHub]);

  const toggleHubSelection = (hub: 'usa' | 'india') => {
    setSelectedHub((prev) => (prev === hub ? null : hub));
  };

  const selectedOffice =
    selectedHub === 'usa'
      ? {
          id: 'usa' as const,
          label: COMPANY_INFO.headquarters.label,
          title: HUB_DATA.usa.title,
          country: COMPANY_INFO.headquarters.country,
          company: COMPANY_INFO.headquarters.company,
          street: COMPANY_INFO.headquarters.street,
          cityStateZip: COMPANY_INFO.headquarters.cityStateZip,
          phoneDisplay: COMPANY_INFO.phoneDisplay,
          phoneRaw: COMPANY_INFO.phoneRaw,
          email: COMPANY_INFO.salesEmail,
          hours: COMPANY_INFO.operatingHours,
          summary:
            'Primary operations, North American client coordination, AI & Software Consulting Services, and project delivery oversight.',
          otherHub: 'india' as const,
          otherLabel: 'View India Office',
        }
      : selectedHub === 'india'
        ? {
            id: 'india' as const,
            label: COMPANY_INFO.deliveryCenter.label,
            title: HUB_DATA.india.title,
            country: COMPANY_INFO.deliveryCenter.country,
            company: COMPANY_INFO.deliveryCenter.company,
            street: COMPANY_INFO.deliveryCenter.street,
            cityStateZip: COMPANY_INFO.deliveryCenter.cityStateZip,
            phoneDisplay: null,
            phoneRaw: null,
            email: COMPANY_INFO.salesEmail,
            hours: null,
            summary:
              'Dedicated delivery center for AI & Software Consulting Services, Construction – Rebar Detailing & Estimation, and Property Title Services.',
            otherHub: 'usa' as const,
            otherLabel: 'View USA HQ',
          }
        : null;

  return (
    <section id="global-presence-section" className="py-20 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Heading & Supporting Message */}
        <SectionReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
              Global Presence
            </div>
            <h2 className="text-3xl font-bold text-[#142D49] tracking-tight text-balance">
              Connected Expertise. Coordinated Delivery.
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Combining United States client leadership in Land O&apos; Lakes, Florida with dedicated engineering and operations capacity in Salem, Tamil Nadu—delivering responsive coordination across AI, software, rebar detailing, and property title services.
            </p>
          </div>

          <PageLink page="contact"
            onFollow={() => onNavigate('contact')}
            className="corp-btn text-sm font-semibold text-[#2563A6] hover:text-[#1D4E83] inline-flex items-center gap-1.5 shrink-0 self-start lg:self-auto group"
          >
            <span>Connect With Our Offices</span>
            <ArrowRight className="w-4 h-4 corp-arrow corp-arrow-right" />
          </PageLink>
        </SectionReveal>

        {/* Illustrative World Map Panel */}
        <SectionReveal delay={0.06} className="rounded-2xl bg-[#0F2035] border border-[#1E3A5F] shadow-sm overflow-hidden">
          <div className="px-4 sm:px-7 py-4 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-white">
              <Globe className="w-4 h-4 text-[#90CDF4] shrink-0" />
              <span>Arrowspace Technology Global Operations Network</span>
            </div>

            {/* Distinct, shape-coded hub selector controls (non-hue-only differentiation + mobile-readable labels) */}
            <div className="flex items-center gap-2 text-[11px] sm:text-xs">
              <button
                type="button"
                onClick={() => toggleHubSelection('usa')}
                aria-pressed={selectedHub === 'usa'}
                className={`corp-btn flex-auto sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-2 sm:py-1.5 whitespace-nowrap rounded-md border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BAE6FD] ${
                  activeHub === 'usa'
                    ? 'bg-[#2563A6] border-[#BAE6FD] text-white'
                    : 'bg-white/5 border-white/15 text-white/90 hover:bg-white/10'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 bg-[#90CDF4] border border-white/80 rotate-45 inline-block shrink-0"
                />
                <span>USA – Headquarters</span>
              </button>
              <button
                type="button"
                onClick={() => toggleHubSelection('india')}
                aria-pressed={selectedHub === 'india'}
                className={`corp-btn flex-auto sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-2 sm:py-1.5 whitespace-nowrap rounded-md border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BAE6FD] ${
                  activeHub === 'india'
                    ? 'bg-[#2563A6] border-[#BAE6FD] text-white'
                    : 'bg-white/5 border-white/15 text-white/90 hover:bg-white/10'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full bg-[#FDE68A] border border-white/80 inline-block shrink-0"
                />
                <span>India – Office</span>
              </button>
            </div>
          </div>

          <div className="p-3 sm:p-6">
            {/* Aspect-locked map canvas with decorative SVG + native accessible HTML overlay buttons */}
            <div className="relative w-full aspect-[975/395]">
              <svg
                viewBox={`${VIEWBOX.minX} ${VIEWBOX.minY} ${VIEWBOX.width} ${VIEWBOX.height}`}
                className="w-full h-full block select-none"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="globalHubGlowUsa" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#90CDF4" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#90CDF4" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="globalHubGlowIndia" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.42" />
                    <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="globalArcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#90CDF4" />
                    <stop offset="50%" stopColor="#E0F2FE" />
                    <stop offset="100%" stopColor="#FDE68A" />
                  </linearGradient>
                </defs>

                {/* Subtle Equirectangular Coordinate Graticule */}
                <g stroke="rgba(144, 205, 244, 0.08)" strokeWidth="0.75">
                  <line x1="25" y1="83.3" x2="1000" y2="83.3" />
                  <line x1="25" y1="166.7" x2="1000" y2="166.7" />
                  <line x1="25" y1="250" x2="1000" y2="250" strokeDasharray="3 4" />
                  <line x1="25" y1="333.3" x2="1000" y2="333.3" />
                  <line x1="166.7" y1="20" x2="166.7" y2="415" />
                  <line x1="333.3" y1="20" x2="333.3" y2="415" />
                  <line x1="500" y1="20" x2="500" y2="415" />
                  <line x1="666.7" y1="20" x2="666.7" y2="415" />
                  <line x1="833.3" y1="20" x2="833.3" y2="415" />
                </g>

                {/* World Landmasses */}
                <g
                  fill="#1D3A5C"
                  stroke="#355F8C"
                  strokeWidth="0.9"
                  strokeLinejoin="round"
                >
                  {CONTINENT_PATHS.map((continent) => (
                    <path key={continent.id} d={continent.d} />
                  ))}
                </g>

                {/* Illustrative Coordination Link Between USA HQ and India Office */}
                <path
                  d={`M ${HUB_DATA.usa.x} ${HUB_DATA.usa.y} Q 495 72 ${HUB_DATA.india.x} ${HUB_DATA.india.y}`}
                  fill="none"
                  stroke="rgba(186, 230, 253, 0.24)"
                  strokeWidth="1.5"
                />
                <path
                  d={`M ${HUB_DATA.usa.x} ${HUB_DATA.usa.y} Q 495 72 ${HUB_DATA.india.x} ${HUB_DATA.india.y}`}
                  fill="none"
                  stroke="url(#globalArcGradient)"
                  strokeWidth="1.75"
                  strokeDasharray="6 8"
                  strokeLinecap="round"
                  className="global-route-flow"
                />

                {/* USA Visual Marker (Diamond-shaped HQ marker + pulsing rings) */}
                <g>
                  <circle
                    cx={HUB_DATA.usa.x}
                    cy={HUB_DATA.usa.y}
                    r={activeHub === 'usa' ? 28 : 22}
                    fill="url(#globalHubGlowUsa)"
                  />
                  <circle
                    cx={HUB_DATA.usa.x}
                    cy={HUB_DATA.usa.y}
                    r="8"
                    fill="none"
                    stroke="#90CDF4"
                    strokeWidth="1.5"
                    className="global-marker-ring"
                  />
                  <circle
                    cx={HUB_DATA.usa.x}
                    cy={HUB_DATA.usa.y}
                    r="8"
                    fill="none"
                    stroke="#60A5FA"
                    strokeWidth="1.2"
                    className="global-marker-ring-delayed"
                  />
                  <rect
                    x={HUB_DATA.usa.x - 4.5}
                    y={HUB_DATA.usa.y - 4.5}
                    width="9"
                    height="9"
                    rx="1.5"
                    transform={`rotate(45 ${HUB_DATA.usa.x} ${HUB_DATA.usa.y})`}
                    fill="#90CDF4"
                    stroke="#0F2035"
                    strokeWidth="1.5"
                    className="global-marker-core"
                  />
                </g>

                {/* India Visual Marker (Circular office marker + pulsing rings) */}
                <g>
                  <circle
                    cx={HUB_DATA.india.x}
                    cy={HUB_DATA.india.y}
                    r={activeHub === 'india' ? 28 : 22}
                    fill="url(#globalHubGlowIndia)"
                  />
                  <circle
                    cx={HUB_DATA.india.x}
                    cy={HUB_DATA.india.y}
                    r="8"
                    fill="none"
                    stroke="#FDE68A"
                    strokeWidth="1.5"
                    className="global-marker-ring"
                  />
                  <circle
                    cx={HUB_DATA.india.x}
                    cy={HUB_DATA.india.y}
                    r="8"
                    fill="none"
                    stroke="#FBBF24"
                    strokeWidth="1.2"
                    className="global-marker-ring-delayed"
                  />
                  <circle
                    cx={HUB_DATA.india.x}
                    cy={HUB_DATA.india.y}
                    r="4.75"
                    fill="#FDE68A"
                    stroke="#0F2035"
                    strokeWidth="1.5"
                    className="global-marker-core"
                  />
                </g>
              </svg>

              {/* Native Accessible HTML Button Overlays for Map Markers */}
              <button
                type="button"
                onClick={() => toggleHubSelection('usa')}
                onMouseEnter={() => setHoveredHub('usa')}
                onMouseLeave={() => setHoveredHub(null)}
                onFocus={() => setHoveredHub('usa')}
                onBlur={() => setHoveredHub(null)}
                aria-pressed={selectedHub === 'usa'}
                aria-label={HUB_DATA.usa.ariaLabel}
                style={{
                  left: toPercentX(HUB_DATA.usa.x),
                  top: toPercentY(HUB_DATA.usa.y),
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center bg-transparent cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BAE6FD]"
              >
                <span
                  aria-hidden="true"
                  className={`absolute bottom-full mb-1 px-2 sm:px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-semibold whitespace-nowrap border shadow-sm transition-colors ${
                    activeHub === 'usa'
                      ? 'bg-[#2563A6] text-white border-[#BAE6FD]'
                      : 'bg-[#142D49]/95 text-white border-[#90CDF4]/50'
                  }`}
                >
                  <span className="sm:hidden">{HUB_DATA.usa.shortLabel}</span>
                  <span className="hidden sm:inline">{HUB_DATA.usa.title}</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => toggleHubSelection('india')}
                onMouseEnter={() => setHoveredHub('india')}
                onMouseLeave={() => setHoveredHub(null)}
                onFocus={() => setHoveredHub('india')}
                onBlur={() => setHoveredHub(null)}
                aria-pressed={selectedHub === 'india'}
                aria-label={HUB_DATA.india.ariaLabel}
                style={{
                  left: toPercentX(HUB_DATA.india.x),
                  top: toPercentY(HUB_DATA.india.y),
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center bg-transparent cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A]"
              >
                <span
                  aria-hidden="true"
                  className={`absolute bottom-full mb-1 px-2 sm:px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-semibold whitespace-nowrap border shadow-sm transition-colors ${
                    activeHub === 'india'
                      ? 'bg-[#2563A6] text-white border-[#FDE68A]'
                      : 'bg-[#142D49]/95 text-white border-[#FDE68A]/50'
                  }`}
                >
                  <span className="sm:hidden">{HUB_DATA.india.shortLabel}</span>
                  <span className="hidden sm:inline">{HUB_DATA.india.title}</span>
                </span>
              </button>
            </div>
          </div>

        </SectionReveal>
      </div>

      {/* Office Details Modal */}
      <AnimatePresence>
        {selectedOffice && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="global-office-modal-title"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: CORPORATE_EASE }}
              onClick={() => setSelectedHub(null)}
              className="fixed inset-0 bg-[#0F2035]/70"
            />

            {/* Dialog Card */}
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.22, ease: CORPORATE_EASE }}
              className="relative w-full max-w-lg rounded-2xl bg-white border border-[#E2E8F0] shadow-2xl overflow-hidden z-10"
            >
              {/* Modal Navy Header */}
              <div className="bg-[#142D49] px-6 py-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 text-[#90CDF4] flex items-center justify-center shrink-0">
                    {selectedOffice.id === 'usa' ? (
                      <Building2 className="w-5 h-5" />
                    ) : (
                      <Globe className="w-5 h-5 text-[#FDE68A]" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#90CDF4]">
                      <span
                        aria-hidden="true"
                        className={`inline-block shrink-0 ${
                          selectedOffice.id === 'usa'
                            ? 'w-2 h-2 bg-[#90CDF4] rotate-45'
                            : 'w-2 h-2 rounded-full bg-[#FDE68A]'
                        }`}
                      />
                      <span className="truncate">{selectedOffice.label}</span>
                    </div>
                    <h3
                      id="global-office-modal-title"
                      className="text-xl font-bold text-white leading-snug mt-0.5"
                    >
                      {selectedOffice.title}
                    </h3>
                    <span className="text-xs text-white/70">{selectedOffice.country}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedHub(null)}
                  aria-label="Close office details"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-5">
                <div className="flex items-start gap-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4">
                  <div className="w-9 h-9 rounded-lg bg-[#EAF3FB] text-[#2563A6] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <address className="not-italic text-sm text-[#263445] leading-relaxed min-w-0 break-words">
                    <span className="font-bold text-[#142D49] block mb-0.5">
                      {selectedOffice.company}
                    </span>
                    <span className="block">{selectedOffice.street}</span>
                    <span className="block">{selectedOffice.cityStateZip}</span>
                  </address>
                </div>

                <div className="space-y-2.5 text-sm">
                  {selectedOffice.phoneDisplay && selectedOffice.phoneRaw && (
                    <a
                      href={`tel:${selectedOffice.phoneRaw}`}
                      className="flex items-center gap-2.5 text-[#142D49] font-medium hover:text-[#2563A6] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#2563A6] shrink-0" />
                      <span>{selectedOffice.phoneDisplay}</span>
                    </a>
                  )}
                  <EmailLink to={selectedOffice.email}
                    className="flex items-center gap-2.5 text-[#142D49] font-medium hover:text-[#2563A6] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#2563A6] shrink-0" />
                    <span>{selectedOffice.email}</span>
                  </EmailLink>
                  {selectedOffice.hours && (
                    <div className="flex items-start gap-2.5 text-xs text-[#475569] pt-0.5">
                      <Clock className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                      <span>{selectedOffice.hours}</span>
                    </div>
                  )}
                </div>

                <p className="pt-4 border-t border-[#E2E8F0] text-xs sm:text-sm text-[#667487] leading-relaxed">
                  {selectedOffice.summary}
                </p>

                {/* Modal Actions */}
                <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedHub(selectedOffice.otherHub)}
                    className="corp-btn text-xs sm:text-sm font-semibold text-[#142D49] hover:text-[#2563A6] py-2 px-3 rounded-lg border border-[#CBD5E1] hover:border-[#2563A6] hover:bg-[#EAF3FB]/50 transition-colors cursor-pointer"
                  >
                    {selectedOffice.otherLabel}
                  </button>
                  <PageLink page="contact"
                    onFollow={() => {
                      setSelectedHub(null);
                      onNavigate('contact');
                    }}
                    className="corp-btn inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-white bg-[#2563A6] hover:bg-[#1D4E83] py-2.5 px-4 rounded-lg transition-colors cursor-pointer shadow-xs"
                  >
                    <span>Contact This Office</span>
                    <ArrowRight className="w-4 h-4 corp-arrow corp-arrow-right" />
                  </PageLink>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
