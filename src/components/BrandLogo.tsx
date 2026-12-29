import React from 'react';

interface BrandMarkProps {
  className?: string;
}

/**
 * Exact GROWTHAXIS G + upward growth arrow emblem preserving the original brand colors
 * (#091E31 deep navy G and #143941 -> #428282 teal growth arrow) on a crisp light emblem tile.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'w-[42px] h-[42px] sm:w-[44px] sm:h-[44px]',
}) => {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-[11px] bg-gradient-to-br from-white via-[#F1FAFC] to-[#DDF0F5] border border-[#4AE6D8]/45 shadow-[0_6px_20px_rgba(0,12,20,0.42),0_0_18px_rgba(54,250,230,0.14)] light:border-[#0B4256]/15 light:shadow-[0_4px_14px_rgba(8,42,58,0.10)] shrink-0 transition-transform duration-200 group-hover:scale-[1.03] ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="6 78 634 502"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[74%] h-[74%]"
      >
        <defs>
          <linearGradient id="gaBrandG" x1="12" y1="85" x2="420" y2="514" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#091F2D" />
            <stop offset="55%" stopColor="#091E31" />
            <stop offset="100%" stopColor="#062132" />
          </linearGradient>
          <linearGradient id="gaBrandArrow" x1="270" y1="572" x2="632" y2="250" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#143941" />
            <stop offset="45%" stopColor="#2B6163" />
            <stop offset="82%" stopColor="#3E7E7D" />
            <stop offset="100%" stopColor="#428282" />
          </linearGradient>
        </defs>

        {/* Outer G Sweep */}
        <path
          d="M 513 85 L 429 166 L 264 166 C 184 166 112 224 98 322 C 92 374 128 418 196 444 L 136 504 C 54 468 11 402 11 322 C 11 182 112 85 248 85 Z"
          fill="url(#gaBrandG)"
        />

        {/* Inner G Horizontal Shelf & Diagonal Stem */}
        <path
          d="M 264 250 L 492 250 L 419 324 L 225 513 Q 186 520 144 506 L 317 326 L 202 326 Z"
          fill="url(#gaBrandG)"
        />

        {/* Ascending Upward-Right Growth Arrow */}
        <path
          d="M 633 250 Q 520 286 409 348 L 491 348 L 269 572 C 375 574 428 548 478 478 L 565 390 L 633 490 Z"
          fill="url(#gaBrandArrow)"
        />
      </svg>
    </span>
  );
};

interface BrandLogoProps {
  onClick?: () => void;
}

/** GROWTHAXIS Brand Lockup: Exact Emblem + Wordmark + Plan · Create · Grow tagline */
export const BrandLogo: React.FC<BrandLogoProps> = ({ onClick }) => {
  return (
    <a
      href="#top"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ga-cyan-bright)] rounded-lg"
      aria-label="GrowthAxis Home"
    >
      <BrandMark />

      {/* Wordmark & Tagline */}
      <div className="flex flex-col items-center leading-none">
        <span className="text-[21px] sm:text-[24px] font-extrabold tracking-[0.045em] text-white light:text-[#082433] leading-none">
          GROWTHAXIS
        </span>
        <span className="mt-[4px] text-[10.5px] sm:text-[11.5px] font-medium tracking-[0.045em] text-[#32DEC9] light:text-[#057D74] whitespace-nowrap">
          Plan <span className="mx-0.5 text-[#36FAE6] light:text-[#10B981]">•</span> Create{' '}
          <span className="mx-0.5 text-[#36FAE6] light:text-[#10B981]">•</span> Grow
        </span>
      </div>
    </a>
  );
};
