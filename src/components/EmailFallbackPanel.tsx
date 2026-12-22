import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { EMAIL_FALLBACK_EVENT, EmailDraft } from './emailFallback';
import { EmailChoices } from './EmailChoices';

/** Appears when an email link did not open an email app. Mounted once for the whole site. */
export const EmailFallbackPanel: React.FC = () => {
  const [draft, setDraft] = useState<EmailDraft | null>(null);

  useEffect(() => {
    const show = (e: Event) => setDraft((e as CustomEvent<EmailDraft>).detail);
    window.addEventListener(EMAIL_FALLBACK_EVENT, show);
    return () => window.removeEventListener(EMAIL_FALLBACK_EVENT, show);
  }, []);

  if (!draft) return null;

  return (
    <div
      role="alertdialog"
      aria-label="Email options"
      className="fixed z-[90] bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-md rounded-2xl bg-[#142D49] text-white p-4 shadow-2xl border border-white/15"
    >
      <button
        type="button"
        onClick={() => setDraft(null)}
        aria-label="Close"
        className="absolute top-2.5 right-2.5 w-7 h-7 rounded-md hover:bg-white/10 flex items-center justify-center"
      >
        <X className="w-4 h-4" />
      </button>
      <p className="text-sm font-bold pr-8">No email app opened?</p>
      <p className="text-xs text-white/75 mt-1 mb-3 leading-relaxed">
        Email us at <span className="font-semibold text-white">{draft.to}</span>, or choose one of these.
      </p>
      <EmailChoices draft={draft} tone="dark" />
    </div>
  );
};
