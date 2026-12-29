import React, { useEffect, useId, useState } from 'react';
import { useTheme } from '../utils/theme';

interface BusinessGrowthWidgetProps {
  title?: string;
  badgeText?: string;
  barHeights?: number[];
  className?: string;
  dynamicMode?: boolean;
}

interface WidgetTelemetryFrame {
  title: string;
  badgeText: string;
  barHeights: number[];
}

const DEFAULT_BARS = [24, 32, 44, 50, 62, 74, 86];

const TELEMETRY_FRAMES: WidgetTelemetryFrame[] = [
  {
    title: 'Business Growth',
    badgeText: 'Plan · Create',
    barHeights: [24, 32, 44, 50, 62, 74, 86],
  },
  {
    title: 'Social Reach',
    badgeText: 'Campaigns',
    barHeights: [28, 40, 48, 58, 66, 78, 90],
  },
  {
    title: 'Web & Apps',
    badgeText: 'Conversion',
    barHeights: [22, 36, 52, 56, 70, 80, 92],
  },
];

/** Floating 3D-tilted glassmorphic chart card with staggered bar rise, live focus cycle, and animated trend line */
export const BusinessGrowthWidget: React.FC<BusinessGrowthWidgetProps> = ({
  title,
  badgeText,
  barHeights,
  className = '',
  dynamicMode = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const { isLight } = useTheme();
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    if (!dynamicMode) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % TELEMETRY_FRAMES.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [dynamicMode]);

  const activeFrame = dynamicMode ? TELEMETRY_FRAMES[frameIndex] : null;
  const resolvedTitle = title || activeFrame?.title || 'Business Growth';
  const resolvedBadge = badgeText ?? activeFrame?.badgeText;
  const resolvedBars = barHeights || activeFrame?.barHeights || DEFAULT_BARS;

  const barGradId = `holoBarGrad_${uid}`;
  const lineGradId = `holoLineGrad_${uid}`;
  const glowFilterId = `holoLineGlow_${uid}`;

  const bars = resolvedBars.slice(0, 7).map((h, i) => ({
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
        <div
          key={resolvedTitle}
          className="ga-panel-pop text-[15.5px] xl:text-[17px] font-medium light:font-semibold tracking-[-0.01em] text-[#F1FAFC] light:text-[#082433] whitespace-nowrap"
        >
          {resolvedTitle}
        </div>
        {resolvedBadge && (
          <span
            key={resolvedBadge}
            className="ga-panel-pop text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#36FAE6]/20 border border-[#36FAE6]/45 text-[#66FDF2] light:bg-[#06948A]/12 light:border-[#06948A]/30 light:text-[#057D74] whitespace-nowrap"
          >
            {resolvedBadge}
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

        {/* 7 Ascending Gradient Bars with smooth height transitions */}
        {bars.map((bar, idx) => (
          <rect
            key={idx}
            x={bar.x}
            y={bar.y}
            width="16"
            height={bar.h}
            rx="2"
            fill={`url(#${barGradId})`}
            className="ga-bar-rise transition-all duration-500 ease-out"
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
