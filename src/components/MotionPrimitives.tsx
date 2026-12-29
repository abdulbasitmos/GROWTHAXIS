import React from 'react';
import { useTheme } from '../utils/theme';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: 'up' | 'scale' | 'fade';
}

/**
 * Static layout container (scroll-triggered animations removed for smooth zero-lag scrolling).
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
}) => {
  if (!className) {
    return <>{children}</>;
  }
  return <div className={className}>{children}</div>;
};

interface SpotlightSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  spotColor?: string;
  lightSpotColor?: string;
  children: React.ReactNode;
}

/**
 * Zero-rerender pointer-tracking radial spotlight surface.
 * Updates CSS custom properties directly on pointer move.
 */
export const SpotlightSurface: React.FC<SpotlightSurfaceProps> = ({
  spotColor = 'rgba(54, 250, 230, 0.16)',
  lightSpotColor = 'rgba(6, 148, 138, 0.08)',
  className = '',
  style,
  onMouseMove,
  children,
  ...rest
}) => {
  const { isLight } = useTheme();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--ga-mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--ga-my', `${e.clientY - rect.top}px`);
    onMouseMove?.(e);
  };

  return (
    <div
      {...rest}
      onMouseMove={handleMove}
      style={{
        ...style,
        ['--ga-spot-color' as string]: isLight ? lightSpotColor : spotColor,
      }}
      className={`ga-spotlight ga-sheen ${className}`}
    >
      {children}
    </div>
  );
};
