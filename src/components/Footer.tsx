import React from 'react';
import { PageLink } from './PageLink';
import { PageId } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { Phone, Mail, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#142D49] text-white border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          
          {/* Brand & Mission Statement (col-span-4) */}
          <div className="lg:col-span-4 space-y-4">
            <PageLink page="home"
              onFollow={() => handleNavClick('home')}
              className="inline-flex items-center bg-white rounded-lg px-3.5 py-2 shadow-xs"
              aria-label="Arrowspace Technology Home"
            >
              <img
                src="/assets/aistudio/arrowspace-logo.png"
                alt="Arrowspace Technology"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </PageLink>

            <p className="text-sm text-white/75 leading-relaxed pr-4">
              Providing AI &amp; Software Consulting Services, Construction &ndash; Rebar Detailing &amp; Estimation, and Property Title Services for B2B organizations.
            </p>

            <div className="pt-2 flex flex-col space-y-2 text-sm text-white/80">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center gap-2 hover:text-[#90CDF4] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#2563A6]" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.salesEmail}`}
                className="flex items-center gap-2 hover:text-[#90CDF4] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#2563A6]" />
                <span>{COMPANY_INFO.salesEmail}</span>
              </a>
            </div>
          </div>

          {/* AI, Software & Rebar Services Links (col-span-3) */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white/90">
              AI &amp; Software Consulting Services
            </h2>
            <ul className="space-y-2 text-sm text-white/75 pb-3">
              <li>
                <PageLink page="ai-development"
                  onFollow={() => handleNavClick('ai-development')}
                  className="hover:text-white transition-colors text-left"
                >
                  AI Development
                </PageLink>
              </li>
              <li>
                <PageLink page="agentic-ai"
                  onFollow={() => handleNavClick('agentic-ai')}
                  className="hover:text-white transition-colors text-left"
                >
                  Agentic AI
                </PageLink>
              </li>
              <li>
                <PageLink page="mobile-app-development"
                  onFollow={() => handleNavClick('mobile-app-development')}
                  className="hover:text-white transition-colors text-left"
                >
                  Mobile Application Development
                </PageLink>
              </li>
              <li>
                <PageLink page="web-app-development"
                  onFollow={() => handleNavClick('web-app-development')}
                  className="hover:text-white transition-colors text-left"
                >
                  Web Application Development
                </PageLink>
              </li>
              <li>
                <PageLink page="software-consulting"
                  onFollow={() => handleNavClick('software-consulting')}
                  className="hover:text-white transition-colors text-left"
                >
                  Software Consulting Services
                </PageLink>
              </li>
            </ul>

            <h2 className="text-xs font-bold uppercase tracking-wider text-white/90 pt-1">
              Construction &ndash; Rebar Detailing &amp; Estimation
            </h2>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <PageLink page="rebar-estimation"
                  onFollow={() => handleNavClick('rebar-estimation')}
                  className="hover:text-white transition-colors text-left"
                >
                  Estimation &amp; Quantity Take-Offs
                </PageLink>
              </li>
              <li>
                <PageLink page="rebar-detailing"
                  onFollow={() => handleNavClick('rebar-detailing')}
                  className="hover:text-white transition-colors text-left"
                >
                  Detailing (Slabs, Columns, Beams)
                </PageLink>
              </li>
              <li>
                <PageLink page="bar-bending-schedules"
                  onFollow={() => handleNavClick('bar-bending-schedules')}
                  className="hover:text-white transition-colors text-left"
                >
                  Bar Bending &amp; Pending Schedules
                </PageLink>
              </li>
              <li>
                <PageLink page="quote"
                  onFollow={() => handleNavClick('quote')}
                  className="text-[#90CDF4] hover:text-white font-medium flex items-center gap-1.5 transition-colors pt-1 group"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-3.5 h-3.5 corp-arrow corp-arrow-right" />
                </PageLink>
              </li>
            </ul>
          </div>

          {/* Title Services & Company Links (col-span-2) */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white/90">
              Property Title Services
            </h2>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <PageLink page="title-abstracting"
                  onFollow={() => handleNavClick('title-abstracting')}
                  className="hover:text-white transition-colors text-left"
                >
                  Title Abstracting
                </PageLink>
              </li>
              <li>
                <PageLink page="title-examination"
                  onFollow={() => handleNavClick('title-examination')}
                  className="hover:text-white transition-colors text-left"
                >
                  Title Examination
                </PageLink>
              </li>
              <li className="pt-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-white/90 mb-2">
                  Company
                </h2>
              </li>
              <li>
                <PageLink page="structural-elements-industries"
                  onFollow={() => handleNavClick('structural-elements-industries')}
                  className="hover:text-white transition-colors text-left"
                >
                  Industries &amp; Structures
                </PageLink>
              </li>
              <li>
                <PageLink page="about"
                  onFollow={() => handleNavClick('about')}
                  className="hover:text-white transition-colors text-left"
                >
                  About Our Team
                </PageLink>
              </li>
              <li>
                <PageLink page="contact"
                  onFollow={() => handleNavClick('contact')}
                  className="hover:text-white transition-colors text-left"
                >
                  Contact &amp; Offices
                </PageLink>
              </li>
            </ul>
          </div>

          {/* Dual Operating Hubs: US and India (col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white/90">
              Verified Office Locations
            </h2>
            
            <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-white">
                <MapPin className="w-3.5 h-3.5 text-[#90CDF4]" />
                <span>{COMPANY_INFO.headquarters.label}</span>
              </div>
              <p className="text-white/75 leading-relaxed pl-5">
                {COMPANY_INFO.headquarters.company}<br />
                {COMPANY_INFO.headquarters.street}<br />
                {COMPANY_INFO.headquarters.cityStateZip}
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-white">
                <MapPin className="w-3.5 h-3.5 text-[#90CDF4]" />
                <span>{COMPANY_INFO.deliveryCenter.label}</span>
              </div>
              <p className="text-white/75 leading-relaxed pl-5">
                {COMPANY_INFO.deliveryCenter.company}<br />
                {COMPANY_INFO.deliveryCenter.street}<br />
                {COMPANY_INFO.deliveryCenter.cityStateZip}
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#90CDF4]" />
            <span>&copy; {new Date().getFullYear()} Arrowspace Technology. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <PageLink page="privacy-policy"
              onFollow={() => handleNavClick('privacy-policy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </PageLink>
            <span className="text-white/20">·</span>
            <PageLink page="terms"
              onFollow={() => handleNavClick('terms')}
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </PageLink>
          </div>
        </div>

      </div>
    </footer>
  );
};
