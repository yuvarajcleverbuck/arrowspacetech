import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { PageId } from '../types';
import { PageLink } from './PageLink';
import { focusFirstError } from './formMail';
import { EmailChoices } from './EmailChoices';
import { EmailDraft, composeBody, mailtoUrl } from './emailFallback';
import { sendForm } from './sendForm';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

const INQUIRY_TYPES = [
  'General Consultation',
  'AI & Software Consulting Services',
  'Construction – Rebar Detailing & Estimation',
  'Property Title Services',
  'Sample Drawing / BBS Request',
  'Partnership Discussion',
];

const field = (hasError: boolean) =>
  `w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#263445] transition-colors ${
    hasError ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#2563A6]'
  }`;

const FieldError: React.FC<{ id: string; message?: string }> = ({ id, message }) =>
  message ? (
    <p id={id} role="alert" className="text-xs text-rose-600 mt-1 flex items-center gap-1">
      <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
      {message}
    </p>
  ) : null;

export const ContactForm: React.FC<{ onNavigate: (page: PageId) => void }> = ({ onNavigate }) => {
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [message, setMessage] = useState('');
  const [draft, setDraft] = useState<EmailDraft | null>(null); // set only when the server could not take the message
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const [trap, setTrap] = useState(''); // hidden field that real visitors leave empty
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = 'Please enter your name.';
    if (!workEmail.trim()) errs.workEmail = 'Please enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail)) errs.workEmail = 'That email address does not look right. Please check it.';
    if (message.trim().length < 10) errs.message = 'Please tell us a little more (at least 10 characters).';
    setErrors(errs);
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const errs = validate();
    if (Object.keys(errs).length) {
      focusFirstError([['fullName', 'contact-name'], ['workEmail', 'contact-email'], ['message', 'contact-msg']], errs);
      return;
    }
    setSendError('');
    setSending(true);
    const result = await sendForm('/api/contact', {
      name: fullName,
      email: workEmail,
      phone,
      topic: inquiryType,
      message,
      website: trap,
    });
    setSending(false);
    if (result.ok) {
      setSent(true);
      return;
    }
    if (result.reason === 'too_many') {
      setSendError(`You have sent a few messages already. Please wait a few minutes, or call us on ${COMPANY_INFO.phoneDisplay}.`);
      return;
    }
    // The server could not take it (not running, or no email settings yet): offer another way to send it
    setDraft({
      to: COMPANY_INFO.salesEmail,
      subject: `Website inquiry: ${inquiryType}`,
      body: composeBody([
        ['Name', fullName],
        ['Email', workEmail],
        ['Phone', phone],
        ['Topic', inquiryType],
        ['Message', message],
      ]),
    });
  };

  if (sent) {
    return (
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 text-center space-y-4 shadow-sm" role="status">
        <div className="w-12 h-12 bg-[#EAF3FB] text-[#2563A6] rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-bold text-[#142D49]">Message sent</h3>
        <p className="text-sm text-[#263445] max-w-md mx-auto leading-relaxed">
          Thank you, {fullName}. Our team has your message and will reply to{' '}
          <span className="font-semibold text-[#142D49]">{workEmail}</span>, usually within one business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setMessage('');
          }}
          className="text-xs font-semibold text-[#2563A6] hover:underline pt-1"
        >
          Send another message
        </button>
      </div>
    );
  }

  if (draft) {
    return (
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 text-center space-y-4 shadow-sm" role="status">
        <div className="w-12 h-12 bg-[#EAF3FB] text-[#2563A6] rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-bold text-[#142D49]">We couldn&apos;t send it from here</h3>
        <p className="text-sm text-[#263445] max-w-md mx-auto leading-relaxed">
          Sorry, {fullName}. Your message wasn&apos;t sent. You can email it to{' '}
          <span className="font-semibold text-[#142D49]">{COMPANY_INFO.salesEmail}</span> instead, with everything already filled in.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <a href={mailtoUrl(draft)} className="px-5 py-2.5 text-sm font-semibold text-[#142D49] border border-[#CBD5E1] hover:bg-[#F8FAFC] rounded-lg">
            Open my email app
          </a>
          <button
            type="button"
            onClick={() => setDraft(null)}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#2563A6] hover:bg-[#1D4E83] rounded-lg"
          >
            Try sending again
          </button>
        </div>
        <div className="pt-1 space-y-2">
          <p className="text-xs text-[#667487]">Send it another way:</p>
          <div className="flex justify-center">
            <EmailChoices draft={draft} copyWhat="message" />
          </div>
          <p className="text-xs text-[#667487]">Or call {COMPANY_INFO.phoneDisplay}.</p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative overflow-hidden bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm"
      noValidate
    >
      <div>
        <h3 className="text-lg font-bold text-[#142D49]">Send Direct Message</h3>
        <p className="text-xs text-[#667487] mt-0.5">
          Have an inquiry regarding AI &amp; Software Consulting Services, Construction &ndash; Rebar Detailing &amp; Estimation, or Property Title Services? We aim to reply within one business day.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-[#263445] mb-1">
            Your Name <span className="text-rose-500">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            aria-required="true"
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? 'contact-name-error' : undefined}
            className={field(!!errors.fullName)}
          />
          <FieldError id="contact-name-error" message={errors.fullName} />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-[#263445] mb-1">
            Work Email <span className="text-rose-500">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={workEmail}
            onChange={(e) => setWorkEmail(e.target.value)}
            placeholder="name@company.com"
            aria-required="true"
            aria-invalid={!!errors.workEmail}
            aria-describedby={errors.workEmail ? 'contact-email-error' : undefined}
            className={field(!!errors.workEmail)}
          />
          <FieldError id="contact-email-error" message={errors.workEmail} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#263445] mb-1">
            Phone Number <span className="text-[#667487] font-normal">(optional)</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 555 000 0000"
            className={field(false)}
          />
        </div>

        <div>
          <label htmlFor="contact-inquiryType" className="block text-xs font-semibold text-[#263445] mb-1">
            What is this about?
          </label>
          <select id="contact-inquiryType" value={inquiryType} onChange={(e) => setInquiryType(e.target.value)} className={field(false)}>
            {INQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#263445] mb-1">
          Your Message <span className="text-rose-500">*</span>
        </label>
        <textarea
          id="contact-msg"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help? Share any project details, location, or how you would like to exchange files."
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'contact-msg-error' : undefined}
          className={field(!!errors.message)}
        />
        <FieldError id="contact-msg-error" message={errors.message} />
      </div>

      <input
        type="text"
        name="website"
        value={trap}
        onChange={(e) => setTrap(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <p className="text-[11px] text-[#667487] leading-relaxed">
        We use your details only to reply to this inquiry. See our{' '}
        <PageLink page="privacy-policy" onFollow={() => onNavigate('privacy-policy')} className="font-semibold text-[#2563A6] underline">
          Privacy Policy
        </PageLink>
        .
      </p>

      {sendError && (
        <p role="alert" className="text-xs text-rose-600 flex items-start gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
          {sendError}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#142D49] hover:bg-[#1B3B60] disabled:opacity-70 rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        {sending ? (
          <>
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <span>Send Message</span>
            <Send className="w-4 h-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
};
