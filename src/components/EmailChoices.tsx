import React, { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { EmailDraft, copyText, gmailUrl, outlookUrl } from './emailFallback';

const button =
  'inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors';

/** Other ways to send the same email, for visitors with no email app set up. */
export const EmailChoices: React.FC<{ draft: EmailDraft; tone?: 'light' | 'dark'; copyWhat?: 'address' | 'message' }> = ({
  draft,
  tone = 'light',
  copyWhat = 'address',
}) => {
  const [copied, setCopied] = useState(false);
  const style =
    tone === 'dark'
      ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
      : 'border-[#CBD5E1] bg-white text-[#142D49] hover:bg-[#F8FAFC]';

  const copy = async () => {
    const text = copyWhat === 'message' ? `To: ${draft.to}\nSubject: ${draft.subject ?? ''}\n\n${draft.body ?? ''}` : draft.to;
    if (await copyText(text)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a href={gmailUrl(draft)} target="_blank" rel="noopener noreferrer" className={`${button} ${style}`}>
        <Mail className="w-3.5 h-3.5" aria-hidden="true" /> Open in Gmail
      </a>
      <a href={outlookUrl(draft)} target="_blank" rel="noopener noreferrer" className={`${button} ${style}`}>
        <Mail className="w-3.5 h-3.5" aria-hidden="true" /> Open in Outlook
      </a>
      <button type="button" onClick={copy} className={`${button} ${style}`}>
        {copied ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
        {copied ? 'Copied' : copyWhat === 'message' ? 'Copy message' : 'Copy address'}
      </button>
    </div>
  );
};
