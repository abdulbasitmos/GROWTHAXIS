import React from 'react';

interface HandwrittenCalloutProps {
  line1?: string;
  line2?: string;
  className?: string;
}

/** Expressive white handwritten callout + animated underline swoosh */
export const HandwrittenCallout: React.FC<HandwrittenCalloutProps> = ({
  line1 = 'Grow Smarter.',
  line2 = 'Grow Bigger.',
  className = '',
}) => {
  return (
    <div
      className={`ga-callout-float select-none pointer-events-none text-center ${className}`}
      aria-hidden="true"
    >
      <p className="font-script text-[28px] xl:text-[34px] font-semibold leading-[1.03] tracking-[0.01em] text-[#F2FAFC] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
        {line1}
        <br />
        {line2}
      </p>
      <svg
        viewBox="0 0 170 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[128px] xl:w-[152px] mx-auto -mt-0.5"
      >
        <path
          d="M6 16.5C44 9.5 112 5.2 164 6.5"
          pathLength={1}
          stroke="#EFF9FB"
          strokeWidth="2.8"
          strokeLinecap="round"
          className="ga-swoosh-draw"
        />
      </svg>
    </div>
  );
};
