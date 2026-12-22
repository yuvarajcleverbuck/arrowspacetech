import React from 'react';
import { EmailDraft, mailtoUrl, trackMailAttempt } from './emailFallback';

type EmailLinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & EmailDraft;

/** An email link that offers Copy, Gmail and Outlook if no email app opens. */
export const EmailLink: React.FC<EmailLinkProps> = ({ to, subject, body, onClick, children, ...rest }) => (
  <a
    {...rest}
    href={mailtoUrl({ to, subject, body })}
    onClick={(e) => {
      onClick?.(e);
      trackMailAttempt({ to, subject, body });
    }}
  >
    {children ?? to}
  </a>
);
