import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQItem } from '../types';
import { CORPORATE_EASE } from './MotionPrimitives';
import { ChevronDown } from 'lucide-react';

interface FAQAccordionProps {
  items: FAQItem[];
  defaultOpenFirst?: boolean;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({
  items,
  defaultOpenFirst = false,
}) => {
  const [openIndices, setOpenIndices] = useState<number[]>(defaultOpenFirst ? [0] : []);
  const [activeFilter, setActiveFilter] = useState<'all' | 'software-ai' | 'rebar' | 'title'>('all');

  const filteredItems = items.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  const toggleIndex = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="w-full">
      {/* Category Filter Controls */}
      <div
        role="group"
        aria-label="Filter frequently asked questions by service category"
        className="flex flex-wrap items-stretch gap-1.5 p-1.5 bg-[#EAF3FB] rounded-xl w-full mb-6"
      >
        <button
          type="button"
          aria-pressed={activeFilter === 'all'}
          onClick={() => {
            setActiveFilter('all');
            setOpenIndices([0]);
          }}
          className={`min-h-[40px] py-2 px-3.5 text-xs font-semibold rounded-lg transition-colors text-left sm:text-center leading-snug ${
            activeFilter === 'all'
              ? 'bg-white text-[#142D49] shadow-xs'
              : 'text-[#475569] hover:text-[#142D49]'
          }`}
        >
          All Topics
        </button>
        <button
          type="button"
          aria-pressed={activeFilter === 'software-ai'}
          onClick={() => {
            setActiveFilter('software-ai');
            setOpenIndices([0]);
          }}
          className={`min-h-[40px] py-2 px-3.5 text-xs font-semibold rounded-lg transition-colors text-left sm:text-center leading-snug ${
            activeFilter === 'software-ai'
              ? 'bg-white text-[#142D49] shadow-xs'
              : 'text-[#475569] hover:text-[#142D49]'
          }`}
        >
          AI &amp; Software Consulting Services
        </button>
        <button
          type="button"
          aria-pressed={activeFilter === 'rebar'}
          onClick={() => {
            setActiveFilter('rebar');
            setOpenIndices([0]);
          }}
          className={`min-h-[40px] py-2 px-3.5 text-xs font-semibold rounded-lg transition-colors text-left sm:text-center leading-snug ${
            activeFilter === 'rebar'
              ? 'bg-white text-[#142D49] shadow-xs'
              : 'text-[#475569] hover:text-[#142D49]'
          }`}
        >
          Construction &ndash; Rebar Detailing &amp; Estimation
        </button>
        <button
          type="button"
          aria-pressed={activeFilter === 'title'}
          onClick={() => {
            setActiveFilter('title');
            setOpenIndices([0]);
          }}
          className={`min-h-[40px] py-2 px-3.5 text-xs font-semibold rounded-lg transition-colors text-left sm:text-center leading-snug ${
            activeFilter === 'title'
              ? 'bg-white text-[#142D49] shadow-xs'
              : 'text-[#475569] hover:text-[#142D49]'
          }`}
        >
          Property Title Services
        </button>
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {filteredItems.map((item, index) => {
          const isOpen = openIndices.includes(index);
          const headingId = `faq-heading-${index}`;
          const contentId = `faq-content-${index}`;

          return (
            <div
              key={index}
              className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden transition-colors"
            >
              <h3>
                <button
                  type="button"
                  id={headingId}
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  onClick={() => toggleIndex(index)}
                  className="w-full py-4 px-5 text-left flex items-center justify-between gap-4 font-semibold text-[#142D49] hover:text-[#2563A6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2563A6]"
                >
                  <span className="text-base">{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#667487] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#2563A6]' : ''
                    }`}
                  />
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={contentId}
                    role="region"
                    aria-labelledby={headingId}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.24, ease: CORPORATE_EASE }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-2 text-sm text-[#263445] leading-relaxed border-t border-[#F1F5F9]">
                      <p>{item.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
