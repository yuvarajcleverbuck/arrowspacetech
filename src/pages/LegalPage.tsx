import React from 'react';
import { EmailLink } from '../components/EmailLink';
import { PageId } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HeroReveal, SectionReveal } from '../components/MotionPrimitives';

interface LegalPageProps {
  pageId: 'privacy-policy' | 'terms';
  onNavigate: (page: PageId) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ pageId, onNavigate }) => {
  const isPrivacy = pageId === 'privacy-policy';

  return (
    <div className="w-full py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        
        <Breadcrumbs
          items={[{ label: isPrivacy ? 'Privacy Policy' : 'Terms & Conditions' }]}
          onNavigate={onNavigate}
        />

        <HeroReveal className="mt-4 mb-10 space-y-3">
          <div className="text-xs font-semibold text-[#2563A6] uppercase tracking-wider">
            Legal &amp; Compliance Documentation
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#142D49] tracking-tight">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions of Service'}
          </h1>
          <p className="text-xs text-[#667487]">
            Last Updated: January 2026 · Arrowspace Technology Solutions
          </p>
        </HeroReveal>

        <SectionReveal delay={0.06} className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-10 shadow-xs space-y-8 text-sm text-[#263445] leading-relaxed">
          {isPrivacy ? (
            <>
              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#142D49]">1. Information We Collect</h2>
                <p>
                  Arrowspace Technology Solutions (&quot;Arrowspace Technology&quot;, &quot;we&quot;, &quot;us&quot;) collects information necessary to execute commercial services, including contract architectural and structural drawings, bill-of-material schedules, property addresses, parcel identification numbers, corporate contact information, and billing records.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#142D49]">2. Use of Client Technical Files</h2>
                <p>
                  Architectural drawings, CAD models, structural specifications, and title records submitted to Arrowspace Technology are used strictly for performing requested software, AI, rebar estimation, 2D shop detailing, bar bending schedules, or property title examination services. We do not sell, rent, license, or repurpose client intellectual property for any commercial or public benchmarking purpose.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#142D49]">3. Security and Storage</h2>
                <p>
                  We implement commercial enterprise data security measures to protect drawing files, proprietary bidding estimates, and property records. All digital transfers occur over encrypted protocols, and access is strictly restricted to assigned detailing engineers and abstract researchers.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#142D49]">4. Non-Disclosure &amp; Subcontracting</h2>
                <p>
                  We readily execute mutual non-disclosure agreements (NDAs) for sensitive bidding pursuits or proprietary development master plans. Work performed through our global delivery center in Salem, India (Cleverbuck Systems Pvt Ltd) adheres to identical confidentiality and security governance standards as our United States headquarters.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#142D49]">5. Contact Regarding Privacy</h2>
                <p>
                  Inquiries regarding data confidentiality, file purge requests, or security protocols may be directed to <EmailLink to={COMPANY_INFO.salesEmail} className="text-[#2563A6] font-medium hover:underline">{COMPANY_INFO.salesEmail}</EmailLink> or via mail to our headquarters: 19083 Lutterworth CT, Land O&apos; Lakes, FL 34638, USA.
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#142D49]">1. Engagement &amp; Scope of Services</h2>
                <p>
                  These Terms and Conditions govern the provision of AI &amp; Software Consulting Services, Construction &ndash; Rebar Detailing &amp; Estimation, and Property Title Services by Arrowspace Technology Solutions. Specific project scopes, turnaround schedules, and deliverable formats are established in written proposals, purchase orders, or work orders.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#142D49]">2. Construction Detailing &amp; Engineering Disclaimers</h2>
                <p>
                  Arrowspace Technology provides specialized structural detailing and quantity estimation based solely upon architectural and structural drawings provided by the client. Arrowspace Technology does not perform primary structural engineering design, soil engineering, or sealed structural calculations unless explicitly contracted in a separate agreement with a licensed engineer of record. All shop drawings and bar bending schedules must be reviewed and approved by the project Engineer of Record (EOR) and general contractor prior to steel fabrication or site installation.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#142D49]">3. Property Title Services Scope</h2>
                <p>
                  Title abstracting and title examination reports are prepared from public records recorded with relevant county and municipal authorities. While Arrowspace Technology applies diligent investigative methodology, title reports do not constitute a title insurance policy or a legal guarantee of title unless formally underwritten by an authorized title insurer.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#142D49]">4. Revisions &amp; Addenda</h2>
                <p>
                  Revisions arising from architectural bulletins, structural addenda, or scope changes received after detailing or estimation commencement will be evaluated for impact on schedule and fees, with clear notice provided to the client prior to proceeding.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#142D49]">5. Governing Law</h2>
                <p>
                  Commercial contracts and service agreements are governed by the laws of the State of Florida, United States, without regard to conflicts of law provisions.
                </p>
              </section>
            </>
          )}
        </SectionReveal>

      </div>
    </div>
  );
};
