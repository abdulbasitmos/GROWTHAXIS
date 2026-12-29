import React, { useId } from 'react';
import { useTheme } from '../utils/theme';

interface BusinessGrowthWidgetProps {
  title?: string;
  badgeText?: string;
  barHeights?: number[];
  className?: string;
}

const DEFAULT_BARS = [24, 32, 44, 50, 62, 74, 86];

/** Floating 3D-tilted glassmorphic chart card with staggered bar rise and animated trend line */
export const BusinessGrowthWidget: React.FC<BusinessGrowthWidgetProps> = ({
  title = 'Business Growth',
  badgeText,
  barHeights = DEFAULT_BARS,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const { isLight } = useTheme();
  const barGradId = `holoBarGrad_${uid}`;
  const lineGradId = `holoLineGrad_${uid}`;
  const glowFilterId = `holoLineGlow_${uid}`;

  const bars = barHeights.slice(0, 7).map((h, i) => ({
    x: 14 + i * 24,
    y: 122 - h,
    h,
  }));

  return (
    <div
      className={`ga-holo-card rounded-[15px] px-[18px] pt-[14px] pb-[13px] w-[224px] xl:w-[244px] select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between gap-2 mb-1">
        <div className="text-[16px] xl:text-[17.5px] font-medium light:font-semibold tracking-[-0.01em] text-[#F1FAFC] light:text-[#082433]">
          {title}
        </div>
        {badgeText && (
          <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-full bg-[#36FAE6]/20 border border-[#36FAE6]/45 text-[#66FDF2] light:bg-[#06948A]/12 light:border-[#06948A]/30 light:text-[#057D74]">
            {badgeText}
          </span>
        )}
      </div>

      <svg
        viewBox="0 0 194 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
      >
        <defs>
          <linearGradient id={barGradId} x1="0" y1="34" x2="0" y2="122" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLight ? '#0D9488' : '#35E9F0'} stopOpacity="0.96" />
            <stop offset="55%" stopColor={isLight ? '#0E7490' : '#189FC7'} stopOpacity="0.88" />
            <stop offset="100%" stopColor={isLight ? '#155E75' : '#0C5D8B'} stopOpacity="0.82" />
          </linearGradient>
          <linearGradient id={lineGradId} x1="12" y1="88" x2="184" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLight ? '#059669' : '#35D7E4'} />
            <stop offset="100%" stopColor={isLight ? '#047857' : '#65FDF2'} />
          </linearGradient>
          <filter id={glowFilterId} x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation={isLight ? '1.2' : '2.6'} result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle horizontal guide baseline */}
        <line
          x1="10"
          y1="122"
          x2="182"
          y2="122"
          stroke={isLight ? '#0D9488' : '#5CECF2'}
          strokeOpacity="0.28"
          strokeWidth="1"
        />

        {/* 7 Ascending Gradient Bars with staggered rise animation */}
        {bars.map((bar, idx) => (
          <rect
            key={idx}
            x={bar.x}
            y={bar.y}
            width="16"
            height={bar.h}
            rx="2"
            fill={`url(#${barGradId})`}
            className="ga-bar-rise"
            style={{ animationDelay: `${300 + idx * 65}ms` }}
          />
        ))}

        {/* Jagged Upward Growth Line + Arrowhead */}
        <g filter={isLight ? undefined : `url(#${glowFilterId})`}>
          <path
            d="M14 84L52 67L76 71L106 46L128 44L174 11"
            pathLength={1}
            stroke={`url(#${lineGradId})`}
            strokeWidth="3.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="ga-trend-draw"
          />
          <circle
            cx="176"
            cy="10"
            r="5"
            fill={isLight ? '#059669' : '#60FCF1'}
            className="ga-tip-ping"
          />
          <path
            d="M164 6.5L184 5L177 22.5L172.8 14.3L164 6.5Z"
            fill={isLight ? '#059669' : '#60FCF1'}
            className="ga-arrow-pop"
          />
        </g>
      </svg>
    </div>
  );
};
