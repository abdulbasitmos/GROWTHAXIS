import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: 'up' | 'scale' | 'fade';
}

/**
 * Lightweight IntersectionObserver scroll-reveal primitive.
 * Smoothly reveals sections and cards as they enter the viewport.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  variant = 'up',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const revealIfInOrAboveViewport = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 24) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInOrAboveViewport()) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 24) {
            setVisible(true);
            observer.disconnect();
            window.removeEventListener('scroll', onScrollFallback);
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 24px 0px' }
    );

    const onScrollFallback = () => {
      if (revealIfInOrAboveViewport()) {
        observer.disconnect();
        window.removeEventListener('scroll', onScrollFallback);
      }
    };

    observer.observe(node);
    window.addEventListener('scroll', onScrollFallback, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollFallback);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-variant={variant}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`ga-reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

interface SpotlightSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  spotColor?: string;
  children: React.ReactNode;
}

/**
 * Zero-rerender pointer-tracking radial spotlight surface.
 * Updates CSS custom properties directly for buttery 60fps cursor glow.
 */
export const SpotlightSurface: React.FC<SpotlightSurfaceProps> = ({
  spotColor = 'rgba(54, 250, 230, 0.16)',
  className = '',
  style,
  onMouseMove,
  children,
  ...rest
}) => {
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
        ['--ga-spot-color' as string]: spotColor,
      }}
      className={`ga-spotlight ga-sheen ${className}`}
    >
      {children}
    </div>
  );
};
