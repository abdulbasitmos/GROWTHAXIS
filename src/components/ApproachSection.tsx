import React, { useState } from 'react';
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
  const [selectedStep, setSelectedStep] = useState<number | null>(null);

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

            {/* Optional Contextual Detail Strip when a user clicks any process step */}
            {selectedStep !== null && (
              <div
                key={selectedStep}
                role="region"
                aria-live="polite"
                className="ga-panel-pop mt-5 rounded-xl border border-[#43D6CC]/35 bg-[#052E40]/92 px-5 py-3.5 text-[14px] text-[#D7EAEF] flex items-center justify-between gap-4 shadow-[0_14px_34px_rgba(0,12,20,0.38)] light:border-[#06948A]/28 light:bg-white light:text-[#335364] light:shadow-[0_12px_30px_rgba(8,42,58,0.08)]"
              >
                <div>
                  <span className="font-semibold text-[#52EEE1] light:text-[#057D74] mr-2">
                    Step {selectedStep}:{' '}
                    {APPROACH_STEPS[selectedStep - 1].titleLines.join(' ')} —
                  </span>
                  {APPROACH_STEPS[selectedStep - 1].summary}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStep(null)}
                  className="text-xs font-medium text-[#7CEEE4] hover:text-white light:text-[#057D74] light:hover:text-[#082433] shrink-0 cursor-pointer transition-colors"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
