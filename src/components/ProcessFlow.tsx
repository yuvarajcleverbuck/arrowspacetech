import React, { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { DraftingCompass, FileUp, PackageCheck, ShieldCheck } from 'lucide-react';
import { HOW_WE_WORK_STEPS } from '../data/companyData';
import { CORPORATE_EASE } from './MotionPrimitives';

const PHASES = [
  { label: 'Intake', Icon: FileUp },
  { label: 'Review', Icon: DraftingCompass },
  { label: 'Build', Icon: ShieldCheck },
  { label: 'Deliver', Icon: PackageCheck },
];

/**
 * "How We Work" as one connected pipeline: a rail that draws itself on scroll
 * and fills up to whichever stage is pointed at. Horizontal on desktop,
 * a vertical timeline on smaller screens.
 */
export const ProcessFlow: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some', margin: '0px 0px -80px 0px' });
  const [active, setActive] = useState<number | null>(null);

  const last = HOW_WE_WORK_STEPS.length - 1;
  const reach = inView ? (active ?? last) : 0;
  const rail = { duration: active === null ? 1.1 : 0.35, ease: CORPORATE_EASE };

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-2xl bg-[#142D49] text-white px-5 py-6 sm:px-8 shadow-md"
    >
      {/* Blueprint grid backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(#90CDF4_1px,transparent_1px),linear-gradient(90deg,#90CDF4_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none"
      />

      <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
        <div>
          <div className="text-xs font-semibold text-[#90CDF4] uppercase tracking-wider mb-1">Our Process</div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">How We Work</h2>
        </div>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-md md:text-right">
          A clear, four-stage engagement process across AI &amp; Software Consulting Services, Construction &ndash; Rebar
          Detailing &amp; Estimation, and Property Title Services.
        </p>
      </div>

      <ol className="relative grid grid-cols-1 lg:grid-cols-4" onMouseLeave={() => setActive(null)}>
        {/* Desktop rail, running between the first and last node centres */}
        <li aria-hidden="true" className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] h-0.5 bg-white/15">
          <motion.div
            className="h-full origin-left bg-gradient-to-r from-[#2563A6] to-[#90CDF4]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: reach / last }}
            transition={rail}
          />
          {/* Light that keeps flowing from first stage to last */}
          <span className="absolute inset-x-0 -top-px h-1 overflow-hidden">
            <span className="absolute inset-y-0 left-0 w-1/5 rounded-full bg-gradient-to-r from-transparent via-[#67E8F9] to-white motion-safe:animate-[flow-x_2.8s_linear_infinite] motion-reduce:hidden" />
          </span>
        </li>

        {HOW_WE_WORK_STEPS.map((step, idx) => {
          const { label, Icon } = PHASES[idx];
          const lit = inView && idx <= reach;
          return (
            <motion.li
              key={step.stepNumber}
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.4, delay: idx * 0.18, ease: CORPORATE_EASE }}
              onMouseEnter={() => setActive(idx)}
              className="group relative flex lg:flex-col lg:items-center lg:text-center gap-4 lg:gap-2.5 pb-5 last:pb-0 lg:pb-0 lg:px-3"
            >
              {/* Mobile / tablet rail segment */}
              {idx < last && (
                <span aria-hidden="true" className="lg:hidden absolute left-6 top-12 bottom-0 w-0.5 overflow-hidden bg-white/15">
                  <span
                    className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-[#67E8F9] to-white motion-safe:animate-[flow-y_1.8s_linear_infinite] motion-reduce:hidden"
                    style={{ animationDelay: `${idx * 0.45}s` }}
                  />
                </span>
              )}

              <div
                className={`relative z-10 w-12 h-12 shrink-0 rounded-2xl border flex items-center justify-center transition-all duration-300 lg:group-hover:-translate-y-1 ${
                  lit
                    ? 'bg-[#2563A6] border-[#90CDF4] shadow-[0_0_0_5px_rgba(144,205,244,0.14)]'
                    : 'bg-[#1B3B60] border-white/20'
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>

              <div className="min-w-0">
                <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#90CDF4] tabular-nums">
                  {step.stepNumber} · {label}
                </div>
                <h3 className="mt-1 text-sm sm:text-base font-bold leading-snug text-balance">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/65 group-hover:text-white/90 transition-colors">
                  {step.description}
                </p>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
};
