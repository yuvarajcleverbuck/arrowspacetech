import React, { useState } from 'react';
import { ServiceCategory } from '../types';
import { BUSINESS_CATEGORY_LABELS, COMPANY_INFO } from '../data/companyData';
import { UploadCloud, CheckCircle2, AlertCircle, FileText, X, ArrowRight, Info } from 'lucide-react';

interface QuoteFormProps {
  initialCategory?: ServiceCategory;
  onSuccess?: () => void;
}

export const QuoteForm: React.FC<QuoteFormProps> = ({ initialCategory = 'construction-rebar' }) => {
  const [serviceCategory, setServiceCategory] = useState<ServiceCategory>(initialCategory);
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('');
  const [scopeDescription, setScopeDescription] = useState('');
  const [estimatedTimeline, setEstimatedTimeline] = useState('Standard (3-5 business days)');
  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string } | null>(null);

  // Validation errors
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    referenceId: string;
    submittedAt: string;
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
      newErrors.fullName = 'Please enter your full name.';
    }

    if (!workEmail.trim()) {
      newErrors.workEmail = 'Please provide a valid work email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail)) {
      newErrors.workEmail = 'Please enter a valid email address format.';
    }

    if (!projectType) {
      newErrors.projectType = 'Please select a project type.';
    }

    if (!scopeDescription.trim() || scopeDescription.length < 15) {
      newErrors.scopeDescription = 'Please provide at least 15 characters describing project scope, drawing references, or county jurisdiction.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Calculate readable size
      const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
      setAttachedFile({
        name: file.name,
        size: `${sizeMB} MB`,
      });
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
      setAttachedFile({
        name: file.name,
        size: `${sizeMB} MB`,
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate verified form validation and state packaging
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData({
        referenceId: `AST-${Date.now().toString().slice(-6)}`,
        submittedAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        details: {
          fullName,
          email: workEmail,
          organization: organization || 'Direct Inquirer',
          category: BUSINESS_CATEGORY_LABELS[serviceCategory],
          projectType,
          timeline: estimatedTimeline,
          fileName: attachedFile?.name,
        },
      });
    }, 800);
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
    setErrors({});
  };

  return (
    <div className="w-full bg-white border border-[#E2E8F0] rounded-2xl shadow-sm overflow-hidden">
      
      {/* Category Segmented Switcher */}
      <div className="p-4 sm:p-6 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="text-xs font-semibold text-[#667487] uppercase tracking-wider mb-2">
          Step 1: Select Service Division
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="radiogroup" aria-label="Service Category">
          <button
            type="button"
            role="radio"
            aria-checked={serviceCategory === 'software-ai'}
            onClick={() => {
              setServiceCategory('software-ai');
              setProjectType('');
            }}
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
            onClick={() => {
              setServiceCategory('construction-rebar');
              setProjectType('');
            }}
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
            onClick={() => {
              setServiceCategory('property-title');
              setProjectType('');
            }}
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
          <div className="flex items-start gap-4 p-5 bg-[#EAF3FB] border border-[#BFDBFE] rounded-xl text-[#142D49]">
            <CheckCircle2 className="w-6 h-6 text-[#2563A6] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-lg text-[#142D49]">
                Quote Request Package Validated
              </h3>
              <p className="text-sm text-[#263445] mt-1">
                Your project scope has been structured and validated with reference ID{' '}
                <span className="font-mono font-semibold text-[#142D49]">
                  {submittedData.referenceId}
                </span>.
              </p>
            </div>
          </div>

          <div className="border border-[#E2E8F0] rounded-xl p-5 bg-[#F8FAFC] space-y-3 text-sm">
            <h4 className="font-semibold text-[#142D49] border-b border-[#E2E8F0] pb-2 text-xs uppercase tracking-wider">
              Summary of Inquiry Package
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
                <span className="text-[#667487] block">Service Track:</span>
                <span className="font-medium text-[#142D49]">
                  {submittedData.details.category}
                </span>
              </div>
              <div>
                <span className="text-[#667487] block">Project Typology:</span>
                <span className="font-medium text-[#142D49]">
                  {submittedData.details.projectType}
                </span>
              </div>
              <div>
                <span className="text-[#667487] block">Turnaround Preference:</span>
                <span className="font-medium text-[#142D49]">
                  {submittedData.details.timeline}
                </span>
              </div>
              {submittedData.details.fileName && (
                <div>
                  <span className="text-[#667487] block">Attached Document:</span>
                  <span className="font-medium text-[#2563A6] flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" />
                    {submittedData.details.fileName}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Prototype Backend Notice */}
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-start gap-3">
            <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold block">Frontend Prototype Status &amp; Integration Notice</span>
              <p className="leading-relaxed text-amber-800">
                This inquiry has been verified and processed by the frontend validation engine. To connect live delivery to the sales desk, link this form handler to an Express endpoint (`/api/quote`) or direct SMTP webhook to <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">{COMPANY_INFO.salesEmail}</code>. For urgent production bids, you may also email documents directly to our team.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={resetForm}
              className="py-2.5 px-5 text-sm font-semibold text-[#142D49] bg-white border border-[#CBD5E1] rounded-lg hover:bg-[#F8FAFC] transition-colors"
            >
              Submit Another Project
            </button>
            <a
              href={`mailto:${COMPANY_INFO.salesEmail}?subject=Project Quote Inquiry ${submittedData.referenceId}`}
              className="py-2.5 px-5 text-sm font-semibold text-white bg-[#2563A6] rounded-lg hover:bg-[#1D4E83] transition-colors text-center"
            >
              Email Directly to Sales Desk
            </a>
          </div>
        </div>
      ) : (
        /* Form Inputs */
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6" noValidate>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-[#142D49]">
              Project Details &amp; Specifications
            </h3>
            <p className="text-xs text-[#667487]">
              Provide your project scope, system specifications, structural drawings, or title parameters for our specialists.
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
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Marcus Vance"
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#263445] transition-colors ${
                  errors.fullName ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#2563A6]'
                }`}
                aria-invalid={!!errors.fullName}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              />
              {errors.fullName && (
                <p id="fullName-error" className="mt-1 text-xs text-rose-600 flex items-center gap-1">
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
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="e.g., Tri-State Steel Fabricators LLC"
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
                <p id="email-error" className="mt-1 text-xs text-rose-600 flex items-center gap-1">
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
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD5E1] bg-white text-[#263445] focus:border-[#2563A6] transition-colors"
              />
            </div>
          </div>

          {/* Project Typology Select */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="quote-type" className="block text-xs font-semibold text-[#263445] mb-1.5">
                Project Classification <span className="text-rose-500">*</span>
              </label>
              <select
                id="quote-type"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#263445] transition-colors ${
                  errors.projectType ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#2563A6]'
                }`}
              >
                <option value="">-- Choose Classification --</option>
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
                <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.projectType}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="quote-timeline" className="block text-xs font-semibold text-[#263445] mb-1.5">
                Target Turnaround Schedule
              </label>
              <select
                id="quote-timeline"
                value={estimatedTimeline}
                onChange={(e) => setEstimatedTimeline(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD5E1] bg-white text-[#263445] focus:border-[#2563A6] transition-colors"
              >
                <option value="Urgent Bid (24-48 hours)">Urgent Bid (24-48 hours)</option>
                <option value="Standard (3-5 business days)">Standard (3-5 business days)</option>
                <option value="Multi-Phase Milestone (1-2 weeks)">Multi-Phase Milestone (1-2 weeks)</option>
                <option value="Ongoing Continuous Detailing Support">Ongoing Continuous Detailing Support</option>
              </select>
            </div>
          </div>

          {/* Project Description */}
          <div>
            <label htmlFor="quote-scope" className="block text-xs font-semibold text-[#263445] mb-1.5">
              Project Scope, Drawing References, or County Jurisdiction <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="quote-scope"
              rows={4}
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
              <p id="scope-error" className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.scopeDescription}
              </p>
            )}
          </div>

          {/* Secure File Upload Zone */}
          <div>
            <label className="block text-xs font-semibold text-[#263445] mb-1.5">
              Attach Contract Drawings / Title Order Documents <span className="text-[#667487] font-normal">(optional, max 50MB)</span>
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
                      Size: {attachedFile.size} · Document Attached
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
                className="border-2 border-dashed border-[#CBD5E1] hover:border-[#2563A6] rounded-xl p-6 text-center cursor-pointer bg-[#F8FAFC] hover:bg-[#F1F5F9] transition-colors"
              >
                <input
                  type="file"
                  id="file-upload-input"
                  className="hidden"
                  onChange={handleFileUpload}
                  accept=".pdf,.dwg,.dxf,.zip,.xlsx,.doc,.docx"
                />
                <label htmlFor="file-upload-input" className="cursor-pointer block">
                  <UploadCloud className="w-8 h-8 text-[#2563A6] mx-auto mb-2" />
                  <span className="text-sm font-semibold text-[#142D49] block">
                    Click to select files or drag and drop
                  </span>
                  <span className="text-xs text-[#667487] mt-1 block">
                    Supported formats: PDF drawing sets, AutoCAD DWG/DXF, ZIP archive, Excel, or Word documents.
                  </span>
                </label>
              </div>
            )}
          </div>

          {/* Prototype Integration Footnote */}
          <div className="p-3 bg-[#F1F5F9] rounded-lg text-xs text-[#667487] flex items-center gap-2">
            <Info className="w-4 h-4 text-[#2563A6] shrink-0" />
            <span>
              All submissions are strictly confidential. For immediate file delivery via FTP or SharePoint, you can also contact our US desk directly at {COMPANY_INFO.phoneDisplay}.
            </span>
          </div>

          {/* Submit Action */}
          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 font-semibold text-white bg-[#2563A6] hover:bg-[#1D4E83] rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-75"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>Validating Project Specifications...</span>
                </>
              ) : (
                <>
                  <span>Submit Quote Request for Review</span>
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
