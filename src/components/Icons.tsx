import React from 'react';
import { useTheme } from '../utils/theme';

interface IconProps {
  className?: string;
}

/** Crisp WhatsApp phone-in-bubble vector icon matching the reference CTA buttons */
export const WhatsAppIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16.58 14.95C16.39 15.49 15.48 15.98 15.05 16.05C14.66 16.11 14.16 16.14 13.61 15.96C13.28 15.85 12.85 15.71 12.31 15.47C10.02 14.48 8.53 12.16 8.42 12.01C8.31 11.86 7.5 10.78 7.5 9.67C7.5 8.56 8.08 8.01 8.29 7.78C8.5 7.55 8.75 7.49 8.9 7.49C9.05 7.49 9.21 7.5 9.34 7.5C9.48 7.51 9.67 7.45 9.86 7.9C10.05 8.36 10.51 9.48 10.57 9.6C10.63 9.72 10.67 9.86 10.59 10.01C10.51 10.16 10.47 10.26 10.35 10.4C10.23 10.54 10.1 10.71 9.99 10.82C9.87 10.94 9.74 11.07 9.88 11.31C10.02 11.55 10.51 12.35 11.24 13C12.18 13.84 12.97 14.1 13.21 14.22C13.45 14.34 13.59 14.32 13.73 14.16C13.87 14 14.33 13.46 14.49 13.22C14.65 12.98 14.81 13.02 15.03 13.1C15.25 13.18 16.43 13.76 16.67 13.88C16.91 14 17.07 14.06 17.13 14.16C17.19 14.26 17.19 14.74 16.58 14.95Z"
      fill="currentColor"
    />
  </svg>
);

/** Card 1 Icon: Teal double speech bubble with heart */
export const SocialChatHeartIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => {
  const { isLight } = useTheme();
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M11 26.5V16.5C11 13.46 13.46 11 16.5 11H33.5C36.54 11 39 13.46 39 16.5V27.5C39 30.54 36.54 33 33.5 33H21.2L14.5 37.5V33H13.5C12.12 33 11 31.88 11 30.5"
        fill={isLight ? '#CCFBF1' : '#104954'}
        fillOpacity={isLight ? '0.85' : '0.65'}
        stroke={isLight ? '#058C82' : '#5DF7ED'}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 18.5C7 16.01 9.01 14 11.5 14H15"
        stroke={isLight ? '#0D9488' : '#3EDFD5'}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M7 18.5V30.5C7 32.99 9.01 35 11.5 35H12.5V39.5L17.8 35"
        stroke={isLight ? '#0D9488' : '#3EDFD5'}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.72"
      />
      <path
        d="M25 27.6C25 27.6 19.2 24.1 19.2 20.1C19.2 18.25 20.62 16.8 22.38 16.8C23.48 16.8 24.44 17.38 25 18.28C25.56 17.38 26.52 16.8 27.62 16.8C29.38 16.8 30.8 18.25 30.8 20.1C30.8 24.1 25 27.6 25 27.6Z"
        fill={isLight ? '#04786F' : '#B9FFFF'}
      />
    </svg>
  );
};

/** Card 2 Icon: Bold periwinkle/indigo code brackets </> */
export const CodeBracketsIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => {
  const { isLight } = useTheme();
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16.5 16L8 24L16.5 32"
        stroke={isLight ? '#4F46E5' : '#7C6CFF'}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M31.5 16L40 24L31.5 32"
        stroke={isLight ? '#4F46E5' : '#7C6CFF'}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.2 12.5L20.8 35.5"
        stroke={isLight ? '#6366F1' : '#9184FF'}
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
};

/** Card 3 Icon: Warm golden-amber ascending bar chart with trend arrow */
export const GrowthChartIcon: React.FC<IconProps> = ({ className = 'w-11 h-11' }) => {
  const { isLight } = useTheme();
  const barColor = isLight ? '#D97706' : '#F8CD6B';
  const topBarColor = isLight ? '#B45309' : '#FAD984';
  const lineColor = isLight ? '#B45309' : '#FCE094';
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="8.5" y="29" width="5.5" height="9.5" rx="1.2" fill={barColor} />
      <rect x="17" y="24.5" width="5.5" height="14" rx="1.2" fill={barColor} />
      <rect x="25.5" y="20" width="5.5" height="18.5" rx="1.2" fill={barColor} />
      <rect x="34" y="15" width="5.5" height="23.5" rx="1.2" fill={topBarColor} />
      <path
        d="M9.5 22.5L18.5 16.2L24.5 18.8L37.5 9.2"
        stroke={lineColor}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M31.8 8.8H38V15"
        stroke={lineColor}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/** Approach Step 1: Magnifying glass */
export const StepSearchIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <circle cx="15.5" cy="15.5" r="9.2" stroke="currentColor" strokeWidth="2.8" />
    <path
      d="M22.4 22.4L30.2 30.2"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
  </svg>
);

/** Approach Step 2: Glowing lightbulb */
export const StepLightbulbIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M18 9.2C13.85 9.2 10.6 12.45 10.6 16.5C10.6 19.15 11.98 21.45 14.08 22.74C14.66 23.1 15 23.72 15 24.4V25.6C15 26.37 15.63 27 16.4 27H19.6C20.37 27 21 26.37 21 25.6V24.4C21 23.72 21.34 23.1 21.92 22.74C24.02 21.45 25.4 19.15 25.4 16.5C25.4 12.45 22.15 9.2 18 9.2Z"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    <path d="M15.4 30.4H20.6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
    <path d="M18 16.5V22.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M15.6 18.2L18 20L20.4 18.2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 3.5V5.8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M27.3 7.3L25.6 9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M8.7 7.3L10.4 9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M31.2 16.5H28.9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M7.1 16.5H4.8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

/** Approach Step 3: Launching rocket */
export const StepRocketIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => {
  const { isLight } = useTheme();
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M27.8 8.2C23.5 8.1 19 9.9 15.6 13.3L12.7 16.2L8.4 15.8L6 18.2L10.5 20.6L15.4 25.5L17.8 30L20.2 27.6L19.8 23.3L22.7 20.4C26.1 17 27.9 12.5 27.8 8.2Z"
        fill="currentColor"
      />
      <circle cx="21.4" cy="14.6" r="2.2" fill={isLight ? '#E2F5F3' : '#054C62'} />
      <path
        d="M11.6 24.4C9.5 25.2 8.2 27.2 8 29.3C10.1 29.1 12.1 27.8 12.9 25.7"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/** Approach Step 4: Growing bar chart with upward arrow */
export const StepBarGrowthIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <rect x="6.5" y="21.5" width="4.4" height="8" rx="1" fill="currentColor" />
    <rect x="13" y="18" width="4.4" height="11.5" rx="1" fill="currentColor" />
    <rect x="19.5" y="14.5" width="4.4" height="15" rx="1" fill="currentColor" />
    <rect x="26" y="11" width="4.4" height="18.5" rx="1" fill="currentColor" />
    <path
      d="M7.5 16.5L14.5 11.8L19.3 13.6L28.8 6.8"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M24.2 6.5H29.2V11.4"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Sleek cyan connector arrow between Approach steps */
export const StepConnectorArrow: React.FC<IconProps> = ({ className = 'w-7 h-5' }) => (
  <svg viewBox="0 0 34 18" fill="none" className={className} aria-hidden="true">
    <path
      d="M2 9H30"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M23.5 3.2L30.5 9L23.5 14.8"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
