import React from 'react';
import { EmailLink } from '../components/EmailLink';
import { PageId, ServiceCategory } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { QuoteForm } from '../components/QuoteForm';
import { HeroReveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { Phone, Mail, ShieldCheck, Clock, FileSpreadsheet, MousePointerClick, ClipboardList, Send } from 'lucide-react';
import { PageHero } from '../components/PageHero';

interface QuotePageProps {
  onNavigate: (page: PageId) => void;
  initialCategory?: ServiceCategory;
}

export const QuotePage: React.FC<QuotePageProps> = ({ onNavigate, initialCategory }) => {
  return (
    <div className="w-full py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <Breadcrumbs
          items={[{ label: 'Request a Quote' }]}
          onNavigate={onNavigate}
        />

        <div className="mt-2 mb-10">
          <PageHero
            eyebrow="Project Intake &amp; Cost Estimation"
            title="Request a Project Quote"
            text={<p>Submit requirements for AI &amp; Software Consulting Services, Construction &ndash; Rebar Detailing &amp; Estimation, or Property Title Services. Our team reviews project specifications promptly to provide transparent turnaround estimates.</p>}
            aside={
              <ol className="space-y-2">
                {[
                  { Icon: MousePointerClick, step: 'Choose your service' },
                  { Icon: ClipboardList, step: 'Describe your project' },
                  { Icon: Send, step: 'Submit for review' },
                ].map(({ Icon, step }, idx) => (
                  <li key={step} className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.06] p-3">
                    <span className="w-10 h-10 shrink-0 rounded-lg bg-[#22D3EE] text-[#0B1C31] flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold">{step}</span>
                    <span className="ml-auto font-mono text-lg font-bold text-white/40">{idx + 1}</span>
                  </li>
                ))}
              </ol>
            }
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Interactive Form Column (col-span-8) */}
          <HeroReveal delay={0.08} className="lg:col-span-8">
            <QuoteForm initialCategory={initialCategory} onNavigate={onNavigate} />
          </HeroReveal>

          {/* Sidebar Guidelines & Direct Contact (col-span-4) */}
          <StaggerGrid className="lg:col-span-4 space-y-6">
            
            <StaggerItem>
              <div className="corp-card bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-xs space-y-4">
                <h3 className="text-sm font-bold text-[#142D49] uppercase tracking-wider border-b border-[#F1F5F9] pb-3">
                  Intake Guidelines
                </h3>
                
                <div className="space-y-3 text-xs text-[#263445] leading-relaxed">
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                    <span>
                      <strong>Reply time:</strong> We aim to reply within one business day.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <FileSpreadsheet className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                    <span>
                      <strong>Rebar drawings:</strong> Include general notes, foundation plans and framing schedules for complete take-offs.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#2563A6] shrink-0 mt-0.5" />
                    <span>
                      <strong>Title orders:</strong> Give the county, state, parcel number (APN/Tax ID) and search depth (current owner, two-owner, 40-year).
                    </span>
                  </div>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="corp-card bg-[#142D49] text-white rounded-xl p-6 shadow-xs space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-3">
                  Direct Engineering Desk
                </h3>
                <p className="text-xs text-white/80 leading-relaxed">
                  Prefer discussing your bid or transferring files via corporate cloud storage (SharePoint, Procore, Box)?
                </p>
                
                <div className="space-y-2 text-xs text-white/90">
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="flex items-center gap-2 hover:text-[#90CDF4] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#90CDF4]" />
                    <span>{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                  <EmailLink to={COMPANY_INFO.salesEmail}
                    className="flex items-center gap-2 hover:text-[#90CDF4] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#90CDF4]" />
                    <span>{COMPANY_INFO.salesEmail}</span>
                  </EmailLink>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="corp-card p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#667487] space-y-1">
                <span className="font-semibold text-[#142D49] block">Confidentiality &amp; NDA Protection</span>
                <p className="leading-relaxed">
                  All submitted drawings, project specifications, and title records are treated under strict confidentiality agreements.
                </p>
              </div>
            </StaggerItem>

          </StaggerGrid>

        </div>

      </div>
    </div>
  );
};
