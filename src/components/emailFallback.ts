export interface EmailDraft {
  to: string;
  subject?: string;
  body?: string;
}

const MAX_BODY = 1500;

export const composeBody = (lines: [string, string | undefined][]) => {
  const body = lines
    .filter(([, value]) => value && value.trim())
    .map(([label, value]) => `${label}: ${value!.trim()}`)
    .join('\n');
  return body.length > MAX_BODY ? `${body.slice(0, MAX_BODY)}\n[Message shortened. Please add the rest below.]` : body;
};

const query = (pairs: [string, string | undefined][]) =>
  pairs
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}=${encodeURIComponent(value!)}`)
    .join('&');

export const mailtoUrl = ({ to, subject, body }: EmailDraft) => {
  const extras = query([['subject', subject], ['body', body]]);
  return extras ? `mailto:${to}?${extras}` : `mailto:${to}`;
};
export const gmailUrl = ({ to, subject, body }: EmailDraft) =>
  `https://mail.google.com/mail/?view=cm&fs=1&${query([['to', to], ['su', subject], ['body', body]])}`;
export const outlookUrl = ({ to, subject, body }: EmailDraft) =>
  `https://outlook.office.com/mail/deeplink/compose?${query([['to', to], ['subject', subject], ['body', body]])}`;

export const EMAIL_FALLBACK_EVENT = 'email-fallback';

/**
 * A mailto link gives no sign of whether an email app opened. If the page keeps focus for a moment
 * (an app opening, or a "choose an app" prompt, takes focus away), assume nothing opened and offer other ways.
 */
export const trackMailAttempt = (draft: EmailDraft) => {
  let handled = false;
  const mark = () => {
    handled = true;
  };
  window.addEventListener('blur', mark, { once: true });
  document.addEventListener('visibilitychange', mark, { once: true });
  window.setTimeout(() => {
    window.removeEventListener('blur', mark);
    document.removeEventListener('visibilitychange', mark);
    if (!handled) window.dispatchEvent(new CustomEvent<EmailDraft>(EMAIL_FALLBACK_EVENT, { detail: draft }));
  }, 1500);
};

/** Opens the visitor's email app, with the other options ready if it does not open. */
export const openEmail = (draft: EmailDraft) => {
  trackMailAttempt(draft);
  window.location.href = mailtoUrl(draft);
};

export const copyText = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers, or pages without clipboard permission: fall back to selecting and copying.
    const box = document.createElement('textarea');
    box.value = text;
    box.setAttribute('readonly', '');
    box.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(box);
    box.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    box.remove();
    return ok;
  }
};
