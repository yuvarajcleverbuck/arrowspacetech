import { PageId } from './types';

export const PAGE_IDS: PageId[] = [
  'home',
  'about',
  'ai-development',
  'agentic-ai',
  'mobile-app-development',
  'web-app-development',
  'software-consulting',
  'rebar-estimation',
  'rebar-detailing',
  'bar-bending-schedules',
  'structural-elements-industries',
  'title-abstracting',
  'title-examination',
  'quote',
  'contact',
  'privacy-policy',
  'terms',
];

export const SITE_URL = 'https://arrowspacetech.com';

export const pagePath = (page: PageId, anchorId?: string) =>
  `${page === 'home' ? '/' : `/${page}/`}${anchorId ? `#${anchorId}` : ''}`;

const toPageId = (value: string): PageId | undefined => PAGE_IDS.find((id) => id === value);

/** Reads the page from the address bar, upgrading old `#about` style links to `/about`. */
export const readLocation = (): PageId => {
  const { pathname, hash } = window.location;
  const legacy = pathname === '/' ? toPageId(hash.replace(/^#\/?/, '')) : undefined;
  if (legacy) {
    window.history.replaceState(null, '', pagePath(legacy));
    return legacy;
  }
  return toPageId(pathname.replace(/^\/|\/$/g, '')) ?? 'home';
};
