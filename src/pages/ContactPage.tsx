import React from 'react';
import { mailtoUrl, openEmail, trackMailAttempt } from '../components/emailFallback';
import { PageId } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactForm } from '../components/ContactForm';
import { GlobalPresenceSection } from '../components/GlobalPresenceSection';
import { PageHero } from '../components/PageHero';
import { LogoCircuit } from '../components/LogoCircuit';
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

        <div className="mt-2 mb-6">
          <PageHero
            eyebrow="Let’s Build What’s Next Together"
            title="Contact Arrowspace Technology"
            text={<p>Get in touch with our AI &amp; Software Consulting Services team, Construction &ndash; Rebar Detailing &amp; Estimation desk, or Property Title Services specialists. We are available for technical consultations, scope reviews, and project kickoff meetings.</p>}
            aside={
              <LogoCircuit
                badges={[
                  { x: 62, y: 88, label: 'Call', detail: COMPANY_INFO.phoneDisplay, icon: <Phone className="w-5 h-5" />, href: `tel:${COMPANY_INFO.phoneRaw}` },
                  { x: 62, y: 252, label: 'Email', detail: COMPANY_INFO.salesEmail, icon: <Mail className="w-5 h-5" />, href: mailtoUrl({ to: COMPANY_INFO.salesEmail }), onFollow: () => openEmail({ to: COMPANY_INFO.salesEmail }) },
                  { x: 418, y: 252, label: 'Hours', detail: 'Mon–Fri, 8–6 EST', icon: <Clock className="w-5 h-5" /> },
                  {
                    x: 418,
                    y: 88,
                    label: 'Visit',
                    detail: 'Land O’ Lakes, FL',
                    icon: <MapPin className="w-5 h-5" />,
                    from: 'tip',
                    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${COMPANY_INFO.headquarters.street}, ${COMPANY_INFO.headquarters.cityStateZip}`)}`,
                    external: true,
                  },
                ]}
              />
            }
          />
        </div>

        {/* One tap to call or write */}
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
          {[
            { Icon: Phone, label: 'Call us', value: COMPANY_INFO.phoneDisplay, href: `tel:${COMPANY_INFO.phoneRaw}` },
            { Icon: Mail, label: 'Email us', value: COMPANY_INFO.salesEmail, href: mailtoUrl({ to: COMPANY_INFO.salesEmail }), email: true },
            { Icon: Clock, label: 'Business hours', value: COMPANY_INFO.operatingHours },
          ].map(({ Icon, label, value, href, email }) => {
            const Tag = href ? 'a' : 'div';
            return (
              <li key={label} className="flex">
                <Tag
                  {...(href ? { href } : {})}
                  {...(email ? { onClick: () => trackMailAttempt({ to: COMPANY_INFO.salesEmail }) } : {})}
                  className="group w-full flex items-center gap-3 rounded-2xl bg-white border border-[#E2E8F0] p-4 transition-all hover:border-[#2563A6] hover:shadow-md"
                >
                  <span className="w-11 h-11 shrink-0 rounded-xl bg-[#142D49] text-[#67E8F9] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-[#667487]">{label}</span>
                    <span className="block text-sm font-bold text-[#142D49] break-words">{value}</span>
                  </span>
                </Tag>
              </li>
            );
          })}
        </ul>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Direct Message Form (col-span-7) */}
          <HeroReveal delay={0.08} className="lg:col-span-7">
            <ContactForm onNavigate={onNavigate} />
          </HeroReveal>

          {/* Office Directory & Coordinates (col-span-5) */}
          <StaggerGrid className="lg:col-span-5 space-y-6">
            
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

      <GlobalPresenceSection onNavigate={onNavigate} />
    </div>
  );
};
