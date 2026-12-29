import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { SpotlightSurface } from './MotionPrimitives';
import { useTheme } from '../utils/theme';

interface SectionEyebrowProps {
  label: string;
  align?: 'left' | 'center';
}

/** Signature GrowthAxis eyebrow with cyan/teal accent lines */
export const SectionEyebrow: React.FC<SectionEyebrowProps> = ({
  label,
  align = 'left',
}) => {
  return (
    <div
      className={`flex items-center gap-3.5 ${
        align === 'center' ? 'justify-center' : ''
      }`}
    >
      {align === 'center' && (
        <span
          className="inline-block h-[1px] w-[36px] bg-gradient-to-l from-[#43D6CC]/75 light:from-[#0B9E93]/75 to-transparent"
          aria-hidden="true"
        />
      )}
      <span className="text-[12.5px] sm:text-[13.5px] font-semibold uppercase tracking-[0.09em] text-[#4EECE0] light:text-[#057D74]">
        {label}
      </span>
      <span
        className="inline-block h-[1.5px] w-[42px] bg-[#43D6CC] light:bg-[#0B9E93]"
        aria-hidden="true"
      />
      <span
        className="inline-block h-[1px] w-[64px] bg-gradient-to-r from-[#43D6CC]/45 light:from-[#0B9E93]/45 to-transparent"
        aria-hidden="true"
      />
    </div>
  );
};

interface TopographicLinesProps {
  className?: string;
}

/** Flowing cyan/teal contour lines matching the Approach section aesthetic */
export const TopographicLines: React.FC<TopographicLinesProps> = ({
  className = 'h-[200px] opacity-35',
}) => {
  const { isLight } = useTheme();
  return (
    <svg
      viewBox="0 0 1536 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none w-full ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gaWaveLineGrad" x1="0" y1="120" x2="1536" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isLight ? '#0D9488' : '#1B8F9A'} stopOpacity={isLight ? '0.2' : '0.28'} />
          <stop offset="45%" stopColor={isLight ? '#0E7490' : '#0E6375'} stopOpacity={isLight ? '0.1' : '0.12'} />
          <stop offset="85%" stopColor={isLight ? '#0D9488' : '#2CD6CE'} stopOpacity={isLight ? '0.28' : '0.35'} />
          <stop offset="100%" stopColor={isLight ? '#059669' : '#3EFCE7'} stopOpacity={isLight ? '0.38' : '0.52'} />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
        <path
          key={idx}
          d={`M-40 ${185 + idx * 9} C 320 ${160 + idx * 10}, 760 ${245 + idx * 6}, 1180 ${
            195 + idx * 8
          } C 1365 ${172 + idx * 6}, 1485 ${95 + idx * 14}, 1575 ${12 + idx * 18}`}
          stroke="url(#gaWaveLineGrad)"
          strokeWidth="1.15"
          fill="none"
          className="ga-wave-line"
        />
      ))}
    </svg>
  );
};

interface PageHeroProps {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  primaryCtaLabel?: string;
  onPrimaryCta?: () => void;
  secondaryCtaLabel?: string;
  onSecondaryCta?: () => void;
  visualStage?: React.ReactNode;
}

/** Clean subpage header in the GrowthAxis Hero typography and palette */
export const PageHero: React.FC<PageHeroProps> = ({
  badge,
  title,
  highlight,
  description,
  primaryCtaLabel,
  onPrimaryCta,
  secondaryCtaLabel,
  onSecondaryCta,
  visualStage,
}) => {
  return (
    <section className="relative z-20 pt-8 sm:pt-12 pb-10 sm:pb-14 border-b border-white/[0.06] light:border-[#0B4256]/10">
      <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[52px] xl:px-[68px]">
        <div
          className={
            visualStage
              ? 'grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10'
              : ''
          }
        >
          <div className={visualStage ? 'lg:col-span-7' : 'max-w-3xl'}>
            <div
              className="ga-hero-stagger inline-flex items-center gap-2.5 px-[18px] py-[5.5px] rounded-full bg-[#074B4F]/68 border border-[#4AE6D8]/35 backdrop-blur-sm shadow-[0_0_24px_rgba(54,250,230,0.12)] light:bg-[#E5F7F5] light:border-[#06948A]/28 light:shadow-none"
              style={{ animationDelay: '40ms' }}
            >
              <span
                className="w-2 h-2 rounded-full bg-[#36FAE6] shadow-[0_0_10px_#36FAE6] light:bg-[#06948A] light:shadow-none"
                aria-hidden="true"
              />
              <span className="text-[13px] sm:text-[14px] font-medium tracking-[0.015em] text-[#98F6EE] light:text-[#056D65]">
                {badge}
              </span>
            </div>

            <h1
              className="ga-hero-stagger mt-4 text-[34px] sm:text-[46px] lg:text-[50px] xl:text-[52px] font-bold leading-[1.09] tracking-[-0.025em] text-white light:text-[#082433]"
              style={{ animationDelay: '100ms' }}
            >
              {title}{' '}
              <span className="ga-text-gradient">{highlight}</span>
            </h1>

            <p
              className="ga-hero-stagger mt-4 max-w-2xl text-[16px] sm:text-[18px] leading-[1.55] text-[#D8E7ED] light:text-[#355464]"
              style={{ animationDelay: '170ms' }}
            >
              {description}
            </p>

            {(primaryCtaLabel || secondaryCtaLabel) && (
              <div
                className="ga-hero-stagger mt-7 flex flex-wrap items-center gap-4"
                style={{ animationDelay: '240ms' }}
              >
                {primaryCtaLabel && onPrimaryCta && (
                  <button
                    type="button"
                    onClick={onPrimaryCta}
                    className="ga-whatsapp-btn inline-flex items-center gap-2.5 h-[48px] px-6 rounded-full text-white font-semibold text-[15px] cursor-pointer group"
                  >
                    <WhatsAppIcon className="w-5 h-5 shrink-0" />
                    <span>{primaryCtaLabel}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                )}

                {secondaryCtaLabel && onSecondaryCta && (
                  <button
                    type="button"
                    onClick={onSecondaryCta}
                    className="ga-outline-btn inline-flex items-center gap-2.5 h-[48px] px-6 rounded-full text-[#EDF8FB] light:text-[#082433] font-medium text-[15px] cursor-pointer group"
                  >
                    <span>{secondaryCtaLabel}</span>
                    <ArrowRight className="w-4 h-4 text-[#4EECE0] light:text-[#057D74] transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                )}
              </div>
            )}
          </div>

          {visualStage && (
            <div
              className="ga-hero-stagger lg:col-span-5"
              style={{ animationDelay: '190ms' }}
            >
              {visualStage}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

interface CtaBannerProps {
  onOpenWhatsApp: (preset?: string) => void;
  onNavigateContact: () => void;
  onBookNow?: () => void;
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  whatsappPreset?: string;
}

/** Focused conversion band shared across pages */
export const CtaBanner: React.FC<CtaBannerProps> = ({
  onOpenWhatsApp,
  onNavigateContact,
  onBookNow,
  eyebrow = 'GET STARTED',
  heading = 'Ready to Unlock Your Business Potential?',
  subheading = 'Speak directly with the GrowthAxis team on WhatsApp or select a package to book your consultation.',
  whatsappPreset = 'I would like to discuss digital solutions for my business',
}) => {
  const { isLight } = useTheme();

  return (
    <section className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[52px] xl:px-[68px]">
        <SpotlightSurface
          spotColor="rgba(54, 250, 230, 0.16)"
          className="rounded-[24px] border border-[#4AE6D8]/32 bg-gradient-to-br from-[#07364A]/95 via-[#042435]/96 to-[#031B28]/98 p-7 sm:p-10 lg:p-12 shadow-[0_22px_60px_rgba(0,10,18,0.52)] light:border-[#06948A]/25 light:from-white light:via-[#F3FAFA] light:to-[#E5F5F2] light:shadow-[0_18px_46px_rgba(8,42,58,0.08)]"
        >
          {/* Subtle top specular hairline */}
          <div
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#52EEE1]/55 light:via-[#06948A]/35 to-transparent pointer-events-none"
            aria-hidden="true"
          />
          {/* Static radial glow accents */}
          <div
            className="absolute -right-24 -top-24 w-[340px] h-[340px] rounded-full pointer-events-none"
            style={{
              background: isLight
                ? 'radial-gradient(circle, rgba(6, 148, 138, 0.10) 0%, transparent 68%)'
                : 'radial-gradient(circle, rgba(54, 250, 230, 0.15) 0%, transparent 68%)',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute -left-24 -bottom-24 w-[320px] h-[320px] rounded-full pointer-events-none"
            style={{
              background: isLight
                ? 'radial-gradient(circle, rgba(22, 196, 124, 0.10) 0%, transparent 68%)'
                : 'radial-gradient(circle, rgba(22, 196, 124, 0.14) 0%, transparent 68%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
            <div className="max-w-2xl">
              <SectionEyebrow label={eyebrow} />
              <h2 className="mt-3 text-[24px] sm:text-[32px] lg:text-[36px] font-bold leading-[1.16] tracking-[-0.02em] text-white light:text-[#082433]">
                {heading}
              </h2>
              <p className="mt-2.5 text-[15px] sm:text-[16.5px] leading-[1.55] text-[#CEE2EA] light:text-[#355464]">
                {subheading}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => onOpenWhatsApp(whatsappPreset)}
                className="ga-whatsapp-btn inline-flex items-center justify-center gap-2.5 h-[48px] px-6 rounded-full text-white font-semibold text-[15px] cursor-pointer group"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Chat on WhatsApp</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={onBookNow || onNavigateContact}
                className="ga-outline-btn inline-flex items-center justify-center gap-2 h-[48px] px-6 rounded-full text-[#EDF8FB] light:text-[#082433] font-medium text-[15px] cursor-pointer group"
              >
                {onBookNow && (
                  <Calendar className="w-4 h-4 text-[#4EECE0] light:text-[#057D74]" />
                )}
                <span>{onBookNow ? 'Book a Package' : 'Contact Us'}</span>
                <ArrowRight className="w-4 h-4 text-[#4EECE0] light:text-[#057D74] transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </SpotlightSurface>
      </div>
    </section>
  );
};
