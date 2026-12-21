import React from 'react';
import { PageId } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactForm } from '../components/ContactForm';
import { HeroReveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { MapPin, Phone, Mail, Clock, Building2, Globe } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <Breadcrumbs
          items={[{ label: 'Contact Us' }]}
          onNavigate={onNavigate}
        />

        <HeroReveal className="mt-4 mb-10 max-w-3xl space-y-3">
          <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
            Let&apos;s Build What&apos;s Next Together
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#142D49] tracking-tight">
            Contact Arrowspace Technology
          </h1>
          <p className="text-base text-[#667487] leading-relaxed">
            Get in touch with our AI &amp; Software Consulting Services team, Construction &ndash; Rebar Detailing &amp; Estimation desk, or Property Title Services specialists. We are available for technical consultations, scope reviews, and project kickoff meetings.
          </p>
        </HeroReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Direct Message Form (col-span-7) */}
          <HeroReveal delay={0.08} className="lg:col-span-7">
            <ContactForm />
          </HeroReveal>

          {/* Office Directory & Coordinates (col-span-5) */}
          <StaggerGrid className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Card */}
            <StaggerItem>
              <div className="corp-card bg-[#142D49] text-white rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm">
                <h3 className="text-base font-bold text-white uppercase tracking-wider border-b border-white/10 pb-3">
                  Direct Communication
                </h3>
                
                <div className="space-y-4 text-sm text-white/90">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#90CDF4] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs text-white/60 block">Telephone (Direct)</span>
                      <a
                        href={`tel:${COMPANY_INFO.phoneRaw}`}
                        className="font-medium hover:text-[#90CDF4] transition-colors"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#90CDF4] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs text-white/60 block">Email Inquiries</span>
                      <a
                        href={`mailto:${COMPANY_INFO.salesEmail}`}
                        className="font-medium hover:text-[#90CDF4] transition-colors"
                      >
                        {COMPANY_INFO.salesEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#90CDF4] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs text-white/60 block">Business Hours</span>
                      <span className="text-xs text-white/80">{COMPANY_INFO.operatingHours}</span>
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>

            {/* US Office Location */}
            <StaggerItem>
              <div className="corp-card bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-xs space-y-3">
                <div className="flex items-center gap-2.5 text-[#142D49] font-bold text-sm">
                  <Building2 className="w-5 h-5 text-[#2563A6]" />
                  <span>{COMPANY_INFO.headquarters.label}</span>
                </div>
                <p className="text-xs text-[#263445] leading-relaxed pl-7">
                  <strong>{COMPANY_INFO.headquarters.company}</strong><br />
                  {COMPANY_INFO.headquarters.street}<br />
                  {COMPANY_INFO.headquarters.cityStateZip}
                </p>
                <div className="pl-7 text-[11px] text-[#667487]">
                  Primary operations and North American account coordination.
                </div>
              </div>
            </StaggerItem>

            {/* India Delivery Center Location */}
            <StaggerItem>
              <div className="corp-card bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-xs space-y-3">
                <div className="flex items-center gap-2.5 text-[#142D49] font-bold text-sm">
                  <Globe className="w-5 h-5 text-[#2563A6]" />
                  <span>{COMPANY_INFO.deliveryCenter.label}</span>
                </div>
                <p className="text-xs text-[#263445] leading-relaxed pl-7">
                  <strong>{COMPANY_INFO.deliveryCenter.company}</strong><br />
                  {COMPANY_INFO.deliveryCenter.street}<br />
                  {COMPANY_INFO.deliveryCenter.cityStateZip}
                </p>
                <div className="pl-7 text-[11px] text-[#667487]">
                  Global CAD detailing, database processing, and title indexing facility.
                </div>
              </div>
            </StaggerItem>

          </StaggerGrid>

        </div>

      </div>
    </div>
  );
};
