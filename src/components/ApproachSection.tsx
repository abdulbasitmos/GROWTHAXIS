import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { APPROACH_STEPS, ApproachStep } from '../data/siteContent';
import {
  StepBarGrowthIcon,
  StepConnectorArrow,
  StepLightbulbIcon,
  StepRocketIcon,
  StepSearchIcon,
} from './Icons';
import { SectionEyebrow, TopographicLines } from './PagePrimitives';

const renderStepIcon = (icon: ApproachStep['icon']) => {
  const iconClass = 'text-[#7EF9F6] light:text-[#057D74]';
  switch (icon) {
    case 'search':
      return <StepSearchIcon className={`w-[34px] h-[34px] ${iconClass}`} />;
    case 'lightbulb':
      return <StepLightbulbIcon className={`w-[36px] h-[36px] ${iconClass}`} />;
    case 'rocket':
      return <StepRocketIcon className={`w-[34px] h-[34px] ${iconClass}`} />;
    case 'chart':
      return <StepBarGrowthIcon className={`w-[34px] h-[34px] ${iconClass}`} />;
  }
};

export const ApproachSection: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState<number | null>(1);

  const activeStepData =
    selectedStep !== null ? APPROACH_STEPS[selectedStep - 1] : null;

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="relative z-20 w-full overflow-hidden pt-9 sm:pt-11 lg:pt-[42px] xl:pt-[44px] pb-10 sm:pb-12 lg:pb-[42px] xl:pb-[44px]"
    >
      <div className="pointer-events-none select-none absolute inset-x-0 bottom-0">
        <TopographicLines className="h-[220px] opacity-40 light:opacity-55" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[56px] xl:px-[68px]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 lg:gap-6">
          {/* Left Heading Column */}
          <div className="lg:w-[37%] xl:w-[36%] min-[1420px]:w-[35%] shrink-0">
            <SectionEyebrow label="OUR APPROACH" />

            <h2
              id="approach-heading"
              className="mt-2.5 text-[27px] sm:text-[32px] lg:text-[27px] xl:text-[30px] min-[1420px]:text-[37px] font-bold leading-[1.18] tracking-[-0.02em] text-white light:text-[#082433]"
            >
              A Complete Digital Partner
              <br />
              for Your Business
            </h2>
          </div>

          {/* Right 4-Step Process Flow */}
          <div className="lg:w-[63%] xl:w-[62%]">
            <ol className="grid grid-cols-2 sm:grid-cols-4 gap-y-8 gap-x-4 lg:flex lg:items-start lg:justify-between lg:gap-0">
              {APPROACH_STEPS.map((step, index) => {
                const isSelected = selectedStep === step.number;
                return (
                  <React.Fragment key={step.number}>
                    <li className="flex flex-col items-center text-center lg:w-[175px] xl:w-[190px]">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedStep(isSelected ? null : step.number)
                        }
                        aria-expanded={isSelected}
                        className="ga-step-item group flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ga-cyan-bright)] rounded-2xl p-1"
                      >
                        <div
                          className={`ga-step-circle w-[70px] h-[70px] xl:w-[76px] xl:h-[76px] rounded-full flex items-center justify-center ${
                            isSelected
                              ? 'ga-step-active-ring ring-2 ring-[#4EECE0]/80 light:ring-[#06948A]/70 shadow-[0_0_38px_rgba(54,250,230,0.45)] light:shadow-[0_12px_28px_rgba(6,148,138,0.25)]'
                              : ''
                          }`}
                        >
                          <span className="transition-transform duration-300 group-hover:scale-110">
                            {renderStepIcon(step.icon)}
                          </span>
                        </div>

                        <div className="mt-4 flex items-start justify-center gap-2.5 text-left">
                          <span
                            className={`text-[22px] xl:text-[25px] font-bold leading-[1.05] transition-colors ${
                              isSelected
                                ? 'text-[#36FAE6] light:text-[#057D74]'
                                : 'text-white light:text-[#082433]'
                            }`}
                          >
                            {step.number}
                          </span>
                          <span
                            className={`text-[15px] xl:text-[17px] font-medium leading-[1.26] transition-colors ${
                              isSelected
                                ? 'text-[#7EF9F6] light:text-[#057D74] light:font-semibold'
                                : 'text-[#EEF6F9] group-hover:text-[#7EF9F6] light:text-[#183C4D] light:group-hover:text-[#057D74]'
                            }`}
                          >
                            {step.titleLines.map((line, lineIdx) => (
                              <span key={lineIdx} className="block whitespace-nowrap">
                                {line}
                              </span>
                            ))}
                          </span>
                        </div>
                      </button>
                    </li>

                    {index < APPROACH_STEPS.length - 1 && (
                      <li
                        aria-hidden="true"
                        className="hidden lg:flex items-center justify-center pt-[27px] xl:pt-[30px] text-[#43D6CC] light:text-[#0B9E93] shrink-0"
                      >
                        <StepConnectorArrow
                          className="ga-connector-flow w-[26px] xl:w-[32px] h-[16px]"
                        />
                      </li>
                    )}
                  </React.Fragment>
                );
              })}
            </ol>

            {/* Dynamic Step Visual & Phase Preview Panel */}
            {activeStepData && (
              <div
                key={activeStepData.number}
                role="region"
                aria-live="polite"
                className="ga-panel-pop mt-5 rounded-2xl border border-[#43D6CC]/35 bg-[#042738]/92 overflow-hidden shadow-[0_16px_40px_rgba(0,12,20,0.42)] light:border-[#06948A]/25 light:bg-white light:shadow-[0_14px_34px_rgba(8,42,58,0.09)]"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch">
                  <div className="sm:col-span-4 relative min-h-[120px] overflow-hidden">
                    <img
                      src={activeStepData.image}
                      alt={activeStepData.imageAlt}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#042738]/20 via-[#042738]/35 to-[#042738] light:from-transparent light:via-white/15 light:to-white" />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#021926]/85 border border-[#4AE6D8]/35 text-[10px] font-bold tracking-[0.08em] text-[#7EF9F6] light:bg-white/95 light:border-[#06948A]/25 light:text-[#057D74]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#36FAE6] light:bg-[#06948A]" />
                      {activeStepData.phaseBadge}
                    </span>
                  </div>

                  <div className="sm:col-span-8 p-4 sm:p-5 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-[15.5px] font-bold text-[#7EF9F6] light:text-[#057D74]">
                          Step {activeStepData.number}:{' '}
                          {activeStepData.titleLines.join(' ')}
                        </h3>
                        <button
                          type="button"
                          onClick={() => setSelectedStep(null)}
                          className="text-xs font-medium text-[#8EBAC7] hover:text-white light:text-[#4B6B7B] light:hover:text-[#082433] shrink-0 cursor-pointer transition-colors"
                        >
                          Hide
                        </button>
                      </div>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#D7EAEF] light:text-[#335364]">
                        {activeStepData.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/[0.08] light:border-[#0B4256]/10">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#98F6EE] light:text-[#046C64]">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{activeStepData.outcome}</span>
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          setSelectedStep(
                            activeStepData.number === APPROACH_STEPS.length
                              ? 1
                              : activeStepData.number + 1
                          )
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#52EEE1] hover:text-white light:text-[#057D74] light:hover:text-[#082433] cursor-pointer group"
                      >
                        <span>
                          {activeStepData.number === APPROACH_STEPS.length
                            ? 'Restart Cycle'
                            : `Next: Step ${activeStepData.number + 1}`}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
