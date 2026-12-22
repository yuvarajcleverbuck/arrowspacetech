import React, { useState } from 'react';
import { PageId, ServiceCategory } from '../types';
import { PageLink } from './PageLink';
import { focusFirstError } from './formMail';
import { EmailChoices } from './EmailChoices';
import { EmailDraft, composeBody, mailtoUrl } from './emailFallback';
import { sendForm } from './sendForm';
import { BUSINESS_CATEGORY_LABELS, COMPANY_INFO } from '../data/companyData';
import { UploadCloud, CheckCircle2, AlertCircle, FileText, X, ArrowRight, Info } from 'lucide-react';

const MAX_FILE_MB = 20; // most email providers stop at about 25 MB
const ALLOWED_FILE_TYPES = ['.pdf', '.dwg', '.dxf', '.zip', '.xlsx', '.doc', '.docx'];

// What the client would like, per service; these are requests, not promises.
const TIMELINES: Record<ServiceCategory, string[]> = {
  'software-ai': ['As soon as possible', 'Within 1 month', '1 to 3 months', 'Just exploring for now'],
  'construction-rebar': ['Urgent bid (24-48 hours)', 'Standard (3-5 business days)', 'Multi-phase milestones (1-2 weeks)', 'Ongoing detailing support'],
  'property-title': ['Urgent (24-48 hours)', 'Standard (3-5 business days)', 'Ongoing orders'],
};

interface QuoteFormProps {
  initialCategory?: ServiceCategory;
  onNavigate: (page: PageId) => void;
}

export const QuoteForm: React.FC<QuoteFormProps> = ({ initialCategory = 'construction-rebar', onNavigate }) => {
  const [serviceCategory, setServiceCategory] = useState<ServiceCategory>(initialCategory);
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('');
  const [scopeDescription, setScopeDescription] = useState('');
  const [estimatedTimeline, setEstimatedTimeline] = useState(TIMELINES[initialCategory][1]);
  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string; file: File } | null>(null);
  const [fileError, setFileError] = useState('');
  const [dragging, setDragging] = useState(false);

  // Validation errors
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const [trap, setTrap] = useState(''); // hidden field that real visitors leave empty
  const [submittedData, setSubmittedData] = useState<{
    draft: EmailDraft;
    sent: boolean;
    details: {
      fullName: string;
      email: string;
      organization: string;
      category: string;
      projectType: string;
      timeline: string;
      fileName?: string;
    };
  } | null>(null);

  const chooseCategory = (category: ServiceCategory) => {
    setServiceCategory(category);
    setProjectType('');
    setEstimatedTimeline(TIMELINES[category][1]);
  };

  const softwareAiProjectTypes = [
    'AI Development & Workflow Automation',
    'Agentic AI Multi-Step System',
    'Mobile Application Development (iOS / Android)',
    'Web Application Development',
    'Software Consulting & Architecture Review',
  ];

  const rebarProjectTypes = [
    'Commercial Mid/High-Rise Foundation & Superstructure',
    'Civil Infrastructure (Bridges, Culverts, Overpasses)',
    'Industrial & Warehouse Logistics Slabs',
    'Multi-Family Residential Development',
    'Water Treatment / Environmental Tank Structures',
    'Renovation, Underpinning & Retrofit Detailing',
    'General Rebar Quantity Take-off / Bid Package',
  ];

  const titleProjectTypes = [
    'Full 40/60-Year Chain of Title Search',
    'Two-Owner Historical Title Search',
    'Current Owner & Open Mortgage Verification',
    'Commercial Title Abstracting & Plat Analysis',
    'Title Examination & Schedule B Commitment Prep',
    'Municipal Lien & Tax Assessment Verification',
    'Custom Real Property Research Order',
  ];

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!fullName.trim()) {
      newErrors.fullName = 'Please enter your name.';
    }

    if (!workEmail.trim()) {
      newErrors.workEmail = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail)) {
      newErrors.workEmail = 'That email address does not look right. Please check it.';
    }

    if (!projectType) {
      newErrors.projectType = 'Please choose what you need.';
    }

    if (!scopeDescription.trim() || scopeDescription.length < 15) {
      newErrors.scopeDescription = 'Please tell us a little more (at least 15 characters).';
    }

    setErrors(newErrors);
    return newErrors;
  };

  const acceptFile = (file?: File) => {
    if (!file) return;
    const extension = `.${file.name.split('.').pop()?.toLowerCase() ?? ''}`;
    if (!ALLOWED_FILE_TYPES.includes(extension)) {
      setFileError(`We can't accept ${extension} files. Please use PDF, DWG, DXF, ZIP, Excel or Word.`);
      return;
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setFileError(`That file is ${(file.size / (1024 * 1024)).toFixed(0)} MB. The limit is ${MAX_FILE_MB} MB; a ZIP often helps.`);
      return;
    }
    setFileError('');
    setAttachedFile({ name: file.name, size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`, file });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    acceptFile(e.target.files?.[0]);
    e.target.value = '';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    acceptFile(e.dataTransfer.files?.[0]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const errs = validate();
    if (Object.keys(errs).length) {
      focusFirstError(
        [['fullName', 'quote-fullName'], ['workEmail', 'quote-email'], ['projectType', 'quote-type'], ['scopeDescription', 'quote-scope']],
        errs,
      );
      return;
    }
    const category = BUSINESS_CATEGORY_LABELS[serviceCategory];
    const next: EmailDraft = {
      to: COMPANY_INFO.salesEmail,
      subject: `Quote request: ${category} (${projectType})`,
      body: composeBody([
        ['Name', fullName],
        ['Company', organization],
        ['Email', workEmail],
        ['Phone', phone],
        ['Service', category],
        ['Project type', projectType],
        ['Wanted by', estimatedTimeline],
        ['Attachment', attachedFile ? `${attachedFile.name} (please attach this file to the email)` : undefined],
        ['Details', scopeDescription],
      ]),
    };
    const details = {
      fullName,
      email: workEmail,
      organization: organization || 'Direct inquiry',
      category,
      projectType,
      timeline: estimatedTimeline,
      fileName: attachedFile?.name,
    };

    const data = new FormData();
    data.set('name', fullName);
    data.set('organization', organization);
    data.set('email', workEmail);
    data.set('phone', phone);
    data.set('category', category);
    data.set('projectType', projectType);
    data.set('timeline', estimatedTimeline);
    data.set('scope', scopeDescription);
    data.set('website', trap);
    if (attachedFile) data.set('file', attachedFile.file);

    setSendError('');
    setSending(true);
    const result = await sendForm('/api/quote', data);
    setSending(false);

    if (result.ok) {
      setSubmittedData({ draft: next, sent: true, details });
      return;
    }
    if (result.reason === 'too_many') {
      setSendError(`You have sent a few requests already. Please wait a few minutes, or call us on ${COMPANY_INFO.phoneDisplay}.`);
      return;
    }
    if (result.reason === 'file_too_large') {
      setSendError(`That file is too large for us to receive (the limit is ${MAX_FILE_MB} MB). Please remove it, or send a link to it in the details.`);
      return;
    }
    // The server could not take it: offer another way to send it
    setSubmittedData({ draft: next, sent: false, details });
  };

  const resetForm = () => {
    setSubmittedData(null);
    setFullName('');
    setOrganization('');
    setWorkEmail('');
    setPhone('');
    setProjectType('');
    setScopeDescription('');
    setAttachedFile(null);
    setFileError('');
    setErrors({});
  };

  return (
    <div className="w-full bg-white border border-[#E2E8F0] rounded-2xl shadow-sm overflow-hidden">
      
      {/* Category Segmented Switcher */}
      <div className="p-4 sm:p-6 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="text-xs font-semibold text-[#667487] uppercase tracking-wider mb-2">
          What do you need?
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="radiogroup" aria-label="Service Category">
          <button
            type="button"
            role="radio"
            aria-checked={serviceCategory === 'software-ai'}
            onClick={() => chooseCategory('software-ai')}
            className={`p-4 text-left rounded-xl border transition-all ${
              serviceCategory === 'software-ai'
                ? 'border-[#2563A6] bg-[#EAF3FB] shadow-xs'
                : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1]'
            }`}
          >
            <span className="block text-sm font-bold text-[#142D49]">
              AI &amp; Software Consulting Services
            </span>
            <span className="block text-xs text-[#667487] mt-1">
              AI development, agentic AI, web/mobile apps, cloud &amp; strategy consulting.
            </span>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={serviceCategory === 'construction-rebar'}
            onClick={() => chooseCategory('construction-rebar')}
            className={`p-4 text-left rounded-xl border transition-all ${
              serviceCategory === 'construction-rebar'
                ? 'border-[#2563A6] bg-[#EAF3FB] shadow-xs'
                : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1]'
            }`}
          >
            <span className="block text-sm font-bold text-[#142D49]">
              Construction &ndash; Rebar Detailing &amp; Estimation
            </span>
            <span className="block text-xs text-[#667487] mt-1">
              Slabs, columns, beams, take-offs, 2D shop drawings, and pending schedules.
            </span>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={serviceCategory === 'property-title'}
            onClick={() => chooseCategory('property-title')}
            className={`p-4 text-left rounded-xl border transition-all ${
              serviceCategory === 'property-title'
                ? 'border-[#2563A6] bg-[#EAF3FB] shadow-xs'
                : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1]'
            }`}
          >
            <span className="block text-sm font-bold text-[#142D49]">
              Property Title Services
            </span>
            <span className="block text-xs text-[#667487] mt-1">
              Title abstracting, deed searches, open mortgage verifications, and commitment reviews.
            </span>
          </button>
        </div>
      </div>

      {submittedData ? (
        /* Confirmation State */
        <div className="p-6 sm:p-10 space-y-6">
          <div role="status" className="flex items-start gap-4 p-5 bg-[#EAF3FB] border border-[#BFDBFE] rounded-xl text-[#142D49]">
            <CheckCircle2 className="w-6 h-6 text-[#2563A6] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              {submittedData.sent ? (
                <>
                  <h3 className="font-bold text-lg text-[#142D49]">Request sent</h3>
                  <p className="text-sm text-[#263445] mt-1 leading-relaxed">
                    Thank you, {submittedData.details.fullName}. Our team has your request and will reply to{' '}
                    <span className="font-semibold">{submittedData.details.email}</span>, usually within one business day.
                  </p>
                </>
              ) : (
                <>
                  <h3 className="font-bold text-lg text-[#142D49]">We couldn&apos;t send it from here</h3>
                  <p className="text-sm text-[#263445] mt-1 leading-relaxed">
                    Sorry, your request wasn&apos;t sent. You can email it to <span className="font-semibold">{COMPANY_INFO.salesEmail}</span> instead,
                    with everything already filled in.
                    {submittedData.details.fileName && (
                      <> Please attach <strong>{submittedData.details.fileName}</strong> to that email.</>
                    )}
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="border border-[#E2E8F0] rounded-xl p-5 bg-[#F8FAFC] space-y-3 text-sm">
            <h4 className="font-semibold text-[#142D49] border-b border-[#E2E8F0] pb-2 text-xs uppercase tracking-wider">
              Your request
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div>
                <span className="text-[#667487] block">Contact:</span>
                <span className="font-medium text-[#142D49]">
                  {submittedData.details.fullName} ({submittedData.details.email})
                </span>
              </div>
              <div>
                <span className="text-[#667487] block">Organization:</span>
                <span className="font-medium text-[#142D49]">
                  {submittedData.details.organization}
                </span>
              </div>
              <div>
                <span className="text-[#667487] block">Service:</span>
                <span className="font-medium text-[#142D49]">
                  {submittedData.details.category}
                </span>
              </div>
              <div>
                <span className="text-[#667487] block">Project type:</span>
                <span className="font-medium text-[#142D49]">
                  {submittedData.details.projectType}
                </span>
              </div>
              <div>
                <span className="text-[#667487] block">Wanted by:</span>
                <span className="font-medium text-[#142D49]">
                  {submittedData.details.timeline}
                </span>
              </div>
              {submittedData.details.fileName && (
                <div>
                  <span className="text-[#667487] block">Attachment:</span>
                  <span className="font-medium text-[#2563A6] flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" />
                    {submittedData.details.fileName}
                  </span>
                </div>
              )}
            </div>
          </div>

          {!submittedData.sent && (
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 space-y-2">
              <p className="text-xs text-[#667487]">Send it another way:</p>
              <EmailChoices draft={submittedData.draft} copyWhat="message" />
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={resetForm}
              className="py-2.5 px-5 text-sm font-semibold text-[#142D49] bg-white border border-[#CBD5E1] rounded-lg hover:bg-[#F8FAFC] transition-colors"
            >
              Start a new request
            </button>
            {!submittedData.sent && (
              <>
                <a
                  href={mailtoUrl(submittedData.draft)}
                  className="py-2.5 px-5 text-sm font-semibold text-[#142D49] bg-white border border-[#CBD5E1] rounded-lg hover:bg-[#F8FAFC] transition-colors text-center"
                >
                  Open my email app
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className="py-2.5 px-5 text-sm font-semibold text-white bg-[#2563A6] rounded-lg hover:bg-[#1D4E83] transition-colors"
                >
                  Try sending again
                </button>
              </>
            )}
          </div>
        </div>
      ) : (
        /* Form Inputs */
        <form onSubmit={handleSubmit} className="relative overflow-hidden p-6 sm:p-8 space-y-6" noValidate>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-[#142D49]">
              Tell us about your project
            </h3>
            <p className="text-xs text-[#667487]">
              Share the basics and our specialists will take it from there.
            </p>
          </div>

          {/* Contact Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="quote-fullName" className="block text-xs font-semibold text-[#263445] mb-1.5">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="quote-fullName"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#263445] transition-colors ${
                  errors.fullName ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#2563A6]'
                }`}
                aria-invalid={!!errors.fullName}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              />
              {errors.fullName && (
                <p id="fullName-error" role="alert" className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="quote-org" className="block text-xs font-semibold text-[#263445] mb-1.5">
                Company / Organization <span className="text-[#667487] font-normal">(optional)</span>
              </label>
              <input
                id="quote-org"
                type="text"
                autoComplete="organization"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Your company name"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD5E1] bg-white text-[#263445] focus:border-[#2563A6] transition-colors"
              />
            </div>

            <div>
              <label htmlFor="quote-email" className="block text-xs font-semibold text-[#263445] mb-1.5">
                Work Email Address <span className="text-rose-500">*</span>
              </label>
              <input
                id="quote-email"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                placeholder="name@company.com"
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#263445] transition-colors ${
                  errors.workEmail ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#2563A6]'
                }`}
                aria-invalid={!!errors.workEmail}
                aria-describedby={errors.workEmail ? 'email-error' : undefined}
              />
              {errors.workEmail && (
                <p id="email-error" role="alert" className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.workEmail}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="quote-phone" className="block text-xs font-semibold text-[#263445] mb-1.5">
                Phone Number <span className="text-[#667487] font-normal">(optional)</span>
              </label>
              <input
                id="quote-phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 555 000 0000"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD5E1] bg-white text-[#263445] focus:border-[#2563A6] transition-colors"
              />
            </div>
          </div>

          {/* Project Typology Select */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="quote-type" className="block text-xs font-semibold text-[#263445] mb-1.5">
                Project Type <span className="text-rose-500">*</span>
              </label>
              <select
                id="quote-type"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                aria-required="true"
                aria-invalid={!!errors.projectType}
                aria-describedby={errors.projectType ? 'type-error' : undefined}
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#263445] transition-colors ${
                  errors.projectType ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#2563A6]'
                }`}
              >
                <option value="">Select a project type</option>
                {(serviceCategory === 'software-ai'
                  ? softwareAiProjectTypes
                  : serviceCategory === 'construction-rebar'
                    ? rebarProjectTypes
                    : titleProjectTypes
                ).map((t, idx) => (
                  <option key={idx} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              {errors.projectType && (
                <p id="type-error" role="alert" className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.projectType}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="quote-timeline" className="block text-xs font-semibold text-[#263445] mb-1.5">
                When do you need it?
              </label>
              <select
                id="quote-timeline"
                value={estimatedTimeline}
                onChange={(e) => setEstimatedTimeline(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD5E1] bg-white text-[#263445] focus:border-[#2563A6] transition-colors"
              >
                {TIMELINES[serviceCategory].map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Project Description */}
          <div>
            <label htmlFor="quote-scope" className="block text-xs font-semibold text-[#263445] mb-1.5">
              Project Details <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="quote-scope"
              rows={4}
              aria-required="true"
              value={scopeDescription}
              onChange={(e) => setScopeDescription(e.target.value)}
              placeholder={
                serviceCategory === 'software-ai'
                  ? 'Describe your target AI workflow, web/mobile application requirements, software consulting goals, and expected delivery timeline.'
                  : serviceCategory === 'construction-rebar'
                    ? 'Include total estimated building square footage, number of structural levels, specific foundation types (slabs, columns, beams, mat), and requested deliverables (Excel Take-off, aSa file, 2D shop drawings, pending schedules).'
                    : 'Include property address, county and state, parcel ID / APN, search depth required (Current Owner, Two-Owner, 40-year search), and any specific easement or mortgage questions.'
              }
              className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#263445] transition-colors ${
                errors.scopeDescription ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#2563A6]'
              }`}
              aria-invalid={!!errors.scopeDescription}
              aria-describedby={errors.scopeDescription ? 'scope-error' : undefined}
            />
            {errors.scopeDescription && (
              <p id="scope-error" role="alert" className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.scopeDescription}
              </p>
            )}
          </div>

          {/* Secure File Upload Zone */}
          <div>
            <label htmlFor="file-upload-input" className="block text-xs font-semibold text-[#263445] mb-1.5">
              Attach Drawings or Documents <span className="text-[#667487] font-normal">(optional, up to 20 MB)</span>
            </label>
            
            {attachedFile ? (
              <div className="flex items-center justify-between p-3.5 bg-[#EAF3FB] border border-[#BFDBFE] rounded-lg">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <FileText className="w-5 h-5 text-[#2563A6] shrink-0" />
                  <div className="truncate">
                    <span className="text-xs font-semibold text-[#142D49] block truncate">
                      {attachedFile.name}
                    </span>
                    <span className="text-[11px] text-[#667487] block">
                      {attachedFile.size} · Will be sent with your request
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAttachedFile(null)}
                  className="p-1 text-[#667487] hover:text-rose-600 rounded-sm transition-colors"
                  aria-label="Remove attached document"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onDragLeave={() => setDragging(false)}
                className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${
                  dragging ? 'border-[#2563A6] bg-[#EAF3FB]' : 'border-[#CBD5E1] hover:border-[#2563A6] bg-[#F8FAFC] hover:bg-[#F1F5F9]'
                }`}
              >
                <input
                  type="file"
                  id="file-upload-input"
                  className="hidden"
                  onChange={handleFileUpload}
                  accept={ALLOWED_FILE_TYPES.join(',')}
                />
                <label htmlFor="file-upload-input" className="cursor-pointer block">
                  <UploadCloud className="w-8 h-8 text-[#2563A6] mx-auto mb-2" />
                  <span className="text-sm font-semibold text-[#142D49] block">
                    Click to choose a file, or drop it here
                  </span>
                  <span className="text-xs text-[#667487] mt-1 block">
                    PDF, DWG, DXF, ZIP, Excel or Word.
                  </span>
                </label>
              </div>
            )}
            {fileError && (
              <p role="alert" className="mt-2 text-xs text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {fileError}
              </p>
            )}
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

          {/* Confidentiality and consent */}
          <div className="p-3 bg-[#F1F5F9] rounded-lg text-xs text-[#667487] flex items-center gap-2">
            <Info className="w-4 h-4 text-[#2563A6] shrink-0" />
            <span>
              Your drawings and details are kept confidential and used only to prepare your quote (see our{' '}
              <PageLink page="privacy-policy" onFollow={() => onNavigate('privacy-policy')} className="font-semibold text-[#2563A6] underline">
                Privacy Policy
              </PageLink>
              ). Prefer FTP or SharePoint? Call us on {COMPANY_INFO.phoneDisplay}.
            </span>
          </div>

          {/* Submit Action */}
          <div className="space-y-3">
            {sendError && (
              <p role="alert" className="text-xs text-rose-600 flex items-start gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                {sendError}
              </p>
            )}
            <button
              type="submit"
              disabled={sending}
              className="w-full py-3.5 px-6 font-semibold text-white bg-[#2563A6] hover:bg-[#1D4E83] rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-75"
            >
              {sending ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Send Quote Request</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      )}

    </div>
  );
};
