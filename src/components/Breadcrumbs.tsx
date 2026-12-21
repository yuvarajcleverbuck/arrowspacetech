import React from 'react';
import { PageLink } from './PageLink';
import { PageId } from '../types';

interface BreadcrumbsProps {
  items: {
    label: string;
    pageId?: PageId;
  }[];
  onNavigate: (page: PageId) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, onNavigate }) => {
  return (
    <nav aria-label="Breadcrumb" className="py-3">
      <ol className="flex items-center gap-2 text-xs text-[#667487] flex-wrap">
        <li>
          <PageLink page="home"
            onFollow={() => onNavigate('home')}
            className="hover:text-[#2563A6] transition-colors rounded-sm"
          >
            Home
          </PageLink>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <React.Fragment key={index}>
              <li aria-hidden="true" className="text-[#CBD5E1]">
                /
              </li>
              <li>
                {isLast || !item.pageId ? (
                  <span className="text-[#142D49] font-medium" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <PageLink page={item.pageId}
                    onFollow={() => item.pageId && onNavigate(item.pageId)}
                    className="hover:text-[#2563A6] transition-colors rounded-sm"
                  >
                    {item.label}
                  </PageLink>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
};
