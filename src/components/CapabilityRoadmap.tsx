import React from 'react';
import { motion } from 'motion/react';
import { Compass, Hammer, PenTool, ServerCog } from 'lucide-react';
import { TECHNOLOGY_CAPABILITIES } from '../data/companyData';
import { CORPORATE_EASE } from './MotionPrimitives';

// The capabilities in the order a project needs them.
const STAGES = [
  { Icon: Compass, name: 'Plan', goal: 'Set the direction', ids: ['strategy-consulting'] },
  { Icon: PenTool, name: 'Design', goal: 'Shape the experience', ids: ['user-centric-platforms', 'immersive-technology'] },
  { Icon: Hammer, name: 'Build', goal: 'Create the software', ids: ['software-engineering-cap', 'ai-development-cap', 'agentic-ai-automation'] },
  { Icon: ServerCog, name: 'Connect', goal: 'Run it at scale', ids: ['cloud-architecture', 'embedded-systems'] },
];

/** What the chosen capability does; all are stacked in one cell so the height never jumps. */
export const CapabilityDetail: React.FC<{ selected: string; dark?: boolean }> = ({ selected, dark }) => (
  <div className="grid">
    {TECHNOLOGY_CAPABILITIES.map((cap) => (
      <div
        key={cap.id}
        className={`[grid-area:1/1] rounded-xl border border-l-4 px-4 py-3 text-xs leading-relaxed ${
          dark ? 'bg-white/[0.07] border-white/15 border-l-[#67E8F9]' : 'bg-white border-[#BFDBFE] border-l-[#2563A6]'
        } ${cap.id === selected ? '' : 'invisible'}`}
      >
        <p className={`font-bold ${dark ? 'text-[#67E8F9]' : 'text-[#142D49]'}`}>{cap.headline}</p>
        <p className={`mt-1 ${dark ? 'text-white/80' : 'text-[#667487]'}`}>{cap.description}</p>
      </div>
    ))}
  </div>
);

interface CapabilityRoadmapProps {
  selected: string;
  onSelect: (id: string) => void;
}

export const CapabilityRoadmap: React.FC<CapabilityRoadmapProps> = ({ selected, onSelect }) => {

  return (
    <div className="h-full flex flex-col rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
      <h3 className="text-lg font-bold text-[#142D49]">Engineering What&apos;s Next</h3>
      <p className="text-xs text-[#667487] leading-relaxed mt-1 mb-4">
        From first idea to a running system: the capabilities behind our AI &amp; Software Consulting Services, in the
        order your project needs them.
      </p>

      <ol className="flex-1 flex flex-col">
        {STAGES.map(({ Icon, name, goal, ids }, idx) => (
          <motion.li
            key={name}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.12, ease: CORPORATE_EASE }}
            className="relative lg:flex-1 grid grid-cols-[2.25rem_minmax(0,1fr)] sm:grid-cols-[2.25rem_9rem_minmax(0,1fr)] items-center gap-x-3 sm:gap-x-4 gap-y-2 pb-4 sm:pb-3 last:pb-0"
          >
            {/* Line flowing on to the next stage */}
            {idx < STAGES.length - 1 && (
              <span aria-hidden="true" className="absolute left-[1.0625rem] top-9 bottom-0 sm:top-1/2 sm:bottom-auto sm:h-full w-0.5 overflow-hidden bg-[#BFDBFE]">
                <span className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent to-[#2563A6] motion-safe:animate-[flow-y_1.8s_linear_infinite] motion-reduce:hidden" />
              </span>
            )}
              <span className="relative w-9 h-9 rounded-full bg-[#142D49] text-white flex items-center justify-center ring-4 ring-[#F8FAFC]">
                <Icon className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold text-[#142D49] leading-tight">{name}</span>
                <span className="block text-[11px] text-[#667487]">{goal}</span>
              </span>
            <div className="col-start-2 sm:col-start-3 flex flex-wrap gap-1.5">
              {ids.map((id) => {
                const cap = TECHNOLOGY_CAPABILITIES.find((c) => c.id === id);
                if (!cap) return null;
                const on = id === selected;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => onSelect(id)}
                    onMouseEnter={() => onSelect(id)}
                    className={`px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg text-[11px] sm:text-xs font-semibold border transition-all ${
                      on
                        ? 'bg-[#2563A6] border-[#2563A6] text-white shadow-md -translate-y-0.5'
                        : 'bg-white border-[#CBD5E1] text-[#142D49] hover:border-[#2563A6]'
                    }`}
                  >
                    {cap.title}
                  </button>
                );
              })}
            </div>
          </motion.li>
        ))}
      </ol>

      {/* Phones have no right-hand card beside the roadmap, so the description stays here */}
      <div className="lg:hidden mt-4">
        <CapabilityDetail selected={selected} />
      </div>
    </div>
  );
};
