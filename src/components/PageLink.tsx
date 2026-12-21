import React from 'react';
import { PageId } from '../types';
import { pagePath } from '../routes';

interface PageLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> {
  page: PageId;
  anchorId?: string;
  onFollow: () => void;
}

const DISPLAY_CLASSES = /(^|\s)(flex|inline-flex|grid|block|inline-block|hidden)(\s|$)/;

/** A real link that search engines can follow, with in-app navigation on a plain click. */
export const PageLink: React.FC<PageLinkProps> = ({ page, anchorId, onFollow, className = '', ...rest }) => (
  <a
    {...rest}
    href={pagePath(page, anchorId)}
    className={DISPLAY_CLASSES.test(className) ? className : `inline-block ${className}`}
    onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      onFollow();
    }}
  />
);
