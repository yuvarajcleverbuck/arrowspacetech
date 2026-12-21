import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { Send, CheckCircle2, AlertCircle, Info } from 'lucide-react';

export const ContactForm: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('General Consultation');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!fullName.trim()) errs.fullName = 'Please enter your name.';
    if (!workEmail.trim()) {
      errs.workEmail = 'Please provide an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail)) {
      errs.workEmail = 'Please enter a valid email format.';
    }
    if (!message.trim() || message.length < 10) {
      errs.message = 'Please provide at least 10 characters in your inquiry message.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  if (submitted) {
    return (
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 text-center space-y-4 shadow-sm">
        <div className="w-12 h-12 bg-[#EAF3FB] text-[#2563A6] rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-bold text-[#142D49]">Inquiry Received</h3>
        <p className="text-sm text-[#263445] max-w-md mx-auto">
          Thank you for reaching out, {fullName}. Our engineering coordination team will review your message and reply via <span className="font-semibold text-[#142D49]">{workEmail}</span> within one business day.
        </p>
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 text-left max-w-md mx-auto">
          <span className="font-bold block">Prototype Notice:</span>
          In production, this submission dispatches a direct alert to {COMPANY_INFO.salesEmail}.
        </div>
        <button
          onClick={() => {
            setSubmitted(false);
            setMessage('');
          }}
          className="text-xs font-semibold text-[#2563A6] hover:underline pt-2"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm"
      noValidate
    >
      <div>
        <h3 className="text-lg font-bold text-[#142D49]">Send Direct Message</h3>
        <p className="text-xs text-[#667487] mt-0.5">
          Have an inquiry regarding AI &amp; Software Consulting Services, Construction &ndash; Rebar Detailing &amp; Estimation, or Property Title Services?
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
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g., Jennifer Hayes"
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? 'contact-name-error' : undefined}
            className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-white ${
              errors.fullName ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#2563A6]'
            }`}
          />
          {errors.fullName && (
            <p id="contact-name-error" className="text-xs text-rose-600 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-[#263445] mb-1">
            Work Email <span className="text-rose-500">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            value={workEmail}
            onChange={(e) => setWorkEmail(e.target.value)}
            placeholder="jennifer@contractors.com"
            aria-invalid={!!errors.workEmail}
            aria-describedby={errors.workEmail ? 'contact-email-error' : undefined}
            className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-white ${
              errors.workEmail ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#2563A6]'
            }`}
          />
          {errors.workEmail && (
            <p id="contact-email-error" className="text-xs text-rose-600 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.workEmail}
            </p>
          )}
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
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (555) 000-0000"
            className="w-full px-3.5 py-2 text-sm rounded-lg border border-[#CBD5E1] bg-white focus:border-[#2563A6]"
          />
        </div>

        <div>
          <label htmlFor="contact-inquiryType" className="block text-xs font-semibold text-[#263445] mb-1">
            Inquiry Department
          </label>
          <select
            id="contact-inquiryType"
            value={inquiryType}
            onChange={(e) => setInquiryType(e.target.value)}
            className="w-full px-3.5 py-2 text-sm rounded-lg border border-[#CBD5E1] bg-white focus:border-[#2563A6]"
          >
            <option value="General Consultation">General Consultation</option>
            <option value="AI & Software Consulting Services">AI &amp; Software Consulting Services</option>
            <option value="Construction – Rebar Detailing & Estimation">Construction &ndash; Rebar Detailing &amp; Estimation</option>
            <option value="Property Title Services">Property Title Services</option>
            <option value="Sample Drawing Requests">Sample Drawing / BBS Request</option>
            <option value="Vendor / Subcontractor Partnership">Partnership Discussion</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#263445] mb-1">
          Message / Inquiries <span className="text-rose-500">*</span>
        </label>
        <textarea
          id="contact-msg"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we assist your project? Include any details regarding project milestones, location, or file exchange preference."
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'contact-msg-error' : undefined}
          className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-white ${
            errors.message ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#2563A6]'
          }`}
        />
        {errors.message && (
          <p id="contact-msg-error" className="text-xs text-rose-600 mt-1 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#142D49] hover:bg-[#1B3B60] rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            <span>Sending Inquiry...</span>
          </>
        ) : (
          <>
            <span>Send Message</span>
            <Send className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
};
