import React, { useRef, useState } from 'react';
import { EmailLink } from './EmailLink';
import { motion, useInView } from 'motion/react';
import { ArrowRight, Check, Cpu, FileCheck2, Layers, Mail, Phone, Rocket, User, Users } from 'lucide-react';
import { PageId, ServiceCategory } from '../types';
import { BUSINESS_CATEGORY_LABELS, COMPANY_INFO } from '../data/companyData';
import { PageLink } from './PageLink';
import { CORPORATE_EASE } from './MotionPrimitives';

const CHOICES: { id: ServiceCategory; Icon: typeof Cpu; hint: string }[] = [
  { id: 'software-ai', Icon: Cpu, hint: 'AI, web, mobile and technology consulting' },
  { id: 'construction-rebar', Icon: Layers, hint: 'Take-offs, shop drawings and schedules' },
  { id: 'property-title', Icon: FileCheck2, hint: 'Title searches, abstracting and examination' },
];

// Each layer is one half from the visitor and one half from the team; listed bottom-up.
const layers = (service: ServiceCategory): [string, string][] => {
  const middle: Record<ServiceCategory, [string, string]> = {
    'software-ai': ['Your systems', 'Our AI engineers'],
    'construction-rebar': ['Your drawings', 'Our rebar detailers'],
    'property-title': ['Your title orders', 'Our title examiners'],
  };
  return [['Your goals', 'Our scope review'], middle[service], ['Your sign-off', 'Verified delivery']];
};

/** "Building together", drawn literally: two halves slide in and lock, then what's next takes off. */
const BuildScene: React.FC<{ service: ServiceCategory }> = ({ service }) => {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  const rows = layers(service);
  const landed = 0.2 + rows.length * 0.45;

  return (
    <div ref={ref} aria-hidden="true" className="relative w-full max-w-md mx-auto">
      {/* Remounting on a new choice replays the build */}
      <div key={service} className="flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.6 }}
          animate={seen ? { opacity: 1, y: 0, scale: 1 } : undefined}
          transition={{ delay: landed + 0.2, type: 'spring', stiffness: 140, damping: 13 }}
          className="flex flex-col items-center"
        >
          <span className="relative w-16 h-16 rounded-full bg-gradient-to-br from-[#67E8F9] to-[#2563A6] flex items-center justify-center shadow-[0_0_50px_rgba(34,211,238,0.8)]">
            <span className="absolute inset-0 rounded-full border border-[#67E8F9] motion-safe:animate-ping opacity-40" />
            <Rocket className="w-7 h-7 text-[#0B1C31]" />
          </span>
          <span className="mt-2 text-sm font-bold uppercase tracking-[0.22em] text-[#67E8F9]">What&apos;s next</span>
        </motion.div>

        <motion.span
          className="w-0.5 h-7 my-1.5 origin-bottom bg-gradient-to-t from-[#2563A6] to-[#67E8F9]"
          initial={{ scaleY: 0 }}
          animate={seen ? { scaleY: 1 } : undefined}
          transition={{ delay: landed, duration: 0.3 }}
        />

        <div className="w-full flex flex-col-reverse gap-2">
          {rows.map(([yours, ours], idx) => (
            <div key={yours} className="flex justify-center" style={{ paddingInline: `${idx * 6}%` }}>
              {[yours, ours].map((label, side) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: side ? 140 : -140 }}
                  animate={seen ? { opacity: 1, x: 0 } : undefined}
                  transition={{ delay: 0.2 + idx * 0.45, type: 'spring', stiffness: 120, damping: 14 }}
                  className={`relative flex-1 min-w-0 px-2 py-3.5 text-center text-xs sm:text-[13px] font-bold leading-tight border ${
                    side
                      ? 'rounded-r-xl bg-gradient-to-r from-[#2563A6] to-[#1D4E83] border-[#67E8F9]/50'
                      : 'rounded-l-xl bg-white text-[#142D49] border-white'
                  }`}
                >
                  {label}
                </motion.div>
              ))}
              {/* The seam flashes as the two halves meet */}
              <motion.span
                className="absolute left-1/2 -ml-px w-0.5 h-12 bg-[#67E8F9] shadow-[0_0_16px_4px_rgba(34,211,238,0.9)]"
                initial={{ opacity: 0 }}
                animate={seen ? { opacity: [0, 1, 0.35] } : undefined}
                transition={{ delay: 0.55 + idx * 0.45, duration: 0.6 }}
              />
            </div>
          ))}
        </div>

        <div className="w-full mt-3 grid grid-cols-2 text-[11px] font-semibold uppercase tracking-[0.2em]">
          <span className="flex items-center justify-center gap-1.5 text-white/80">
            <User className="w-3.5 h-3.5" /> You
          </span>
          <span className="flex items-center justify-center gap-1.5 text-[#90CDF4]">
            <Users className="w-3.5 h-3.5" /> Arrowspace
          </span>
        </div>
      </div>
    </div>
  );
};

interface QuotePickerProps {
  onNavigate: (page: PageId) => void;
  /** Opens the quote form with this service already chosen. */
  onRequestQuote: (category: ServiceCategory) => void;
}

export const QuotePicker: React.FC<QuotePickerProps> = ({ onNavigate, onRequestQuote }) => {
  const [selected, setSelected] = useState<ServiceCategory>('software-ai');

  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#0B1C31] text-white p-6 sm:p-8 shadow-[0_30px_60px_-25px_rgba(11,28,49,0.7)]">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(500px_circle_at_90%_0%,rgba(37,99,166,0.55),transparent),radial-gradient(420px_circle_at_0%_100%,rgba(34,211,238,0.18),transparent)]"
      />

      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="min-w-0 lg:col-span-7">
        <div className="space-y-3 mb-5">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
            {['Let\u2019s', 'Build', 'What\u2019s', 'Next', 'Together'].map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5, ease: CORPORATE_EASE }}
                className={`inline-block mr-[0.28em] ${
                  i > 1 ? 'bg-gradient-to-r from-[#90CDF4] to-[#67E8F9] bg-clip-text text-transparent' : ''
                }`}
              >
                {word}
              </motion.span>
            ))}
          </h2>
          <p className="text-sm text-white/75 leading-relaxed">
            Whether you are exploring AI &amp; Software Consulting Services or need specialized delivery for Construction
            &ndash; Rebar Detailing &amp; Estimation and Property Title Services, our team is ready to review your
            requirements.
          </p>
        </div>

        <fieldset>
          <legend className="w-full text-xs font-semibold uppercase tracking-[0.2em] text-[#90CDF4] mb-3">
            What do you need?
          </legend>
          <div className="grid grid-cols-1 gap-2">
            {CHOICES.map(({ id, Icon, hint }) => {
              const on = id === selected;
              return (
                <label
                  key={id}
                  className="relative cursor-pointer rounded-xl px-4 py-2.5 flex items-center gap-3 border border-white/15 bg-white/[0.05] hover:bg-white/10 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#67E8F9]"
                >
                  <input
                    type="radio"
                    name="quote-service"
                    value={id}
                    checked={on}
                    onChange={() => setSelected(id)}
                    className="sr-only"
                  />
                  {/* Highlight that slides between the choices */}
                  {on && (
                    <motion.span
                      layoutId="quote-choice"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-xl border-2 border-[#67E8F9] bg-[#2563A6]/40 shadow-[0_0_30px_-6px_rgba(34,211,238,0.7)]"
                      transition={{ duration: 0.45, ease: CORPORATE_EASE }}
                    />
                  )}
                  <span
                    className={`relative w-10 h-10 shrink-0 rounded-lg flex items-center justify-center transition-colors ${
                      on ? 'bg-[#22D3EE] text-[#0B1C31]' : 'bg-white/10 text-[#90CDF4]'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="relative min-w-0 flex-1">
                    <span className="block text-sm font-bold leading-snug">{BUSINESS_CATEGORY_LABELS[id]}</span>
                    <span className="block text-xs text-white/65 leading-snug mt-0.5">{hint}</span>
                  </span>
                  <Check
                    aria-hidden="true"
                    className={`relative w-4 h-4 shrink-0 text-[#67E8F9] ${on ? 'opacity-100' : 'opacity-0'}`}
                  />
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <PageLink
            page="quote"
            onFollow={() => onRequestQuote(selected)}
            className="corp-btn px-7 py-3.5 text-sm font-semibold bg-[#2563A6] hover:bg-[#1D4E83] rounded-lg inline-flex items-center justify-center gap-2 shadow-sm"
          >
            <span>Request a Quote</span>
            <ArrowRight className="w-4 h-4 corp-arrow corp-arrow-right" />
          </PageLink>
          <PageLink
            page="contact"
            onFollow={() => onNavigate('contact')}
            className="corp-btn px-6 py-3.5 text-sm font-semibold text-white/90 bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg text-center"
          >
            Contact Us
          </PageLink>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-white/65">
          <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="inline-flex items-center gap-1.5 hover:text-white">
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            Call our US office: {COMPANY_INFO.phoneDisplay}
          </a>
          <EmailLink to={COMPANY_INFO.salesEmail} className="inline-flex items-center gap-1.5 hover:text-white">
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            {COMPANY_INFO.salesEmail}
          </EmailLink>
        </div>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <BuildScene service={selected} />
        </div>
      </div>
    </div>
  );
};
