import React, { useEffect, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { BusinessGrowthWidget } from './BusinessGrowthWidget';
import { HandwrittenCallout } from './HandwrittenCallout';

interface HeroProps {
  onOpenWhatsApp: (preset?: string) => void;
  onWatchStory: () => void;
}

const HERO_FOCUS_EVENTS = [
  'Social Campaigns',
  'Web & App Engineering',
  'Business Growth',
];

export const Hero: React.FC<HeroProps> = ({ onOpenWhatsApp, onWatchStory }) => {
  const [focusIdx, setFocusIdx] = useState(0);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setFocusIdx((prev) => (prev + 1) % HERO_FOCUS_EVENTS.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, []);

  const currentFocus = HERO_FOCUS_EVENTS[focusIdx];

  return (
    <section
      id="top"
      aria-label="Hero"
      className="relative z-20 mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[52px] xl:px-[68px]"
    >
      <div className="relative pt-5 sm:pt-8 lg:pt-[34px] xl:pt-[36px] pb-8 sm:pb-10 lg:pb-[42px] xl:pb-[46px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-0">
          {/* Left Column: Eyebrow, Display Headline, Subtitle, CTA Row */}
          <div className="relative z-30 lg:col-span-7 xl:col-span-7">
            {/* Digital Growth Agency Pill Badge with Dynamic Focus Tag */}
            <div
              className="ga-hero-stagger inline-flex flex-wrap items-center gap-2 px-[18px] py-[5.5px] rounded-full bg-[#074B4F]/72 border border-[#4AE6D8]/35 backdrop-blur-sm shadow-[0_4px_20px_rgba(46,245,223,0.1)] light:bg-[#E5F7F5] light:border-[#06948A]/28 light:shadow-none"
              style={{ animationDelay: '40ms' }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#36FAE6] shadow-[0_0_8px_#36FAE6] light:bg-[#06948A] light:shadow-none animate-pulse"
                aria-hidden="true"
              />
              <span className="text-[13.5px] sm:text-[14.5px] font-medium tracking-[0.015em] text-[#98F6EE] light:text-[#056D65]">
                Digital Growth Agency
              </span>
              <span
                className="hidden sm:inline-block h-3 w-px bg-[#4AE6D8]/35 light:bg-[#06948A]/25"
                aria-hidden="true"
              />
              <span
                key={currentFocus}
                className="ga-panel-pop hidden sm:inline-block text-[12px] font-semibold text-[#E8FDFB] light:text-[#04524C]"
              >
                {currentFocus}
              </span>
            </div>

            {/* Two-Line Hero Headline */}
            <h1
              className="ga-hero-stagger mt-3.5 sm:mt-[16px] text-[36px] sm:text-[48px] md:text-[52px] lg:text-[48px] xl:text-[56px] min-[1420px]:text-[72px] font-bold leading-[1.07] tracking-[-0.025em] text-white light:text-[#082433]"
              style={{ animationDelay: '110ms' }}
            >
              <span className="block">Your Business Has</span>
              <span className="block md:whitespace-nowrap">
                Potential.{' '}
                <span className="ga-text-gradient">Let’s Unlock It.</span>
              </span>
            </h1>

            {/* Hero Subtitle with Highlighted 'innovative' */}
            <p
              className="ga-hero-stagger mt-3.5 sm:mt-[16px] max-w-[565px] min-[1420px]:max-w-[635px] text-[16px] sm:text-[18px] lg:text-[17px] xl:text-[18px] min-[1420px]:text-[21px] leading-[1.45] font-normal text-[#D8E7ED] light:text-[#355464]"
              style={{ animationDelay: '180ms' }}
            >
              We identify digital challenges and create{' '}
              <span className="text-[#3FEBD8] light:text-[#057D74] font-medium light:font-semibold">
                innovative
              </span>{' '}
              solutions
              <br className="hidden sm:inline" /> that help businesses grow.
            </p>

            {/* Primary + Secondary CTA Row */}
            <div
              className="ga-hero-stagger mt-6 sm:mt-7 xl:mt-[30px] flex flex-wrap items-center gap-4 sm:gap-7"
              style={{ animationDelay: '250ms' }}
            >
              <button
                type="button"
                onClick={() => onOpenWhatsApp()}
                className="ga-whatsapp-btn inline-flex items-center gap-3 h-[48px] sm:h-[52px] px-6 sm:px-[28px] rounded-full text-white font-semibold text-[15px] sm:text-[16px] tracking-[0.005em] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ga-cyan-bright)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ga-bg-canvas)] group"
              >
                <WhatsAppIcon className="w-[22px] h-[22px] shrink-0" />
                <span>Chat on WhatsApp</span>
                <ArrowRight className="w-[18px] h-[18px] shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onWatchStory}
                className="group inline-flex items-center gap-3.5 text-[#F1F8FA] hover:text-[#4AECE0] light:text-[#0B2D3F] light:hover:text-[#057D74] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ga-cyan-bright)] rounded-full pr-2"
              >
                <span className="relative inline-flex items-center justify-center w-[46px] h-[46px] rounded-full border-[1.5px] border-white/75 bg-white/[0.04] group-hover:border-[#4AECE0] group-hover:bg-[#36FAE6]/14 group-hover:scale-105 group-hover:shadow-[0_0_24px_rgba(54,250,230,0.3)] light:border-[#0B4256]/25 light:bg-white/90 light:shadow-sm light:group-hover:border-[#06948A] light:group-hover:bg-[#E5F7F5] light:group-hover:shadow-[0_6px_18px_rgba(6,148,138,0.18)] transition-all duration-250">
                  <Play className="w-[17px] h-[17px] fill-current ml-0.5 transition-transform duration-200 group-hover:scale-110" />
                </span>
                <span className="text-[15.5px] sm:text-[16.5px] font-medium tracking-[0.005em]">
                  Watch Our Story
                </span>
              </button>
            </div>
          </div>

          {/* Mobile & Tablet Hero Composition */}
          <div className="relative lg:hidden flex justify-center mt-2 -mb-8 sm:-mb-10 overflow-hidden">
            <div className="relative w-full max-w-[380px] sm:max-w-[540px] h-[340px] sm:h-[410px]">
              <img
                src="/images/hero-woman.png"
                alt="Confident GrowthAxis digital strategist smiling while holding a tablet"
                className="ga-portrait-enter absolute left-[-8px] sm:left-[18px] bottom-0 h-[335px] sm:h-[405px] w-auto object-contain object-bottom z-10 drop-shadow-[0_16px_32px_rgba(0,12,20,0.5)] light:drop-shadow-[0_14px_26px_rgba(8,42,58,0.18)]"
              />
              <div className="absolute right-[6px] sm:right-[14px] top-[24px] sm:top-[32px] z-20 scale-[0.68] sm:scale-[0.88] origin-top-right">
                <BusinessGrowthWidget dynamicMode />
              </div>
              <div className="absolute right-[10px] sm:right-[20px] bottom-[34px] sm:bottom-[58px] z-20 scale-[0.76] sm:scale-100 origin-bottom-right">
                <HandwrittenCallout />
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Right Composition */}
        <div
          className="hidden lg:block pointer-events-none select-none absolute right-[14px] min-[1420px]:right-[32px] bottom-0 w-[515px] xl:w-[585px] min-[1420px]:w-[690px] h-[440px] xl:h-[470px] min-[1420px]:h-[505px] z-10 overflow-visible"
        >
          <div className="absolute inset-0 overflow-hidden">
            <img
              src="/images/hero-woman.png"
              alt="Confident GrowthAxis digital strategist smiling while holding a tablet"
              className="ga-portrait-enter absolute left-[22px] xl:left-[38px] min-[1420px]:left-[16px] bottom-[-64px] min-[1420px]:bottom-[-72px] h-[465px] xl:h-[505px] min-[1420px]:h-[552px] w-auto max-w-none object-contain object-bottom drop-shadow-[0_14px_34px_rgba(0,10,18,0.42)] light:drop-shadow-[0_14px_28px_rgba(8,42,58,0.18)]"
            />
          </div>

          <div className="absolute right-[4px] xl:right-[10px] min-[1420px]:right-[26px] top-[76px] xl:top-[82px] min-[1420px]:top-[86px] z-20 lg:scale-[0.84] xl:scale-[0.88] min-[1420px]:scale-100 origin-top-right">
            <BusinessGrowthWidget dynamicMode />
          </div>

          <div className="absolute right-[-4px] min-[1420px]:right-[-4px] bottom-[34px] min-[1420px]:bottom-[42px] z-20 lg:scale-[0.86] xl:scale-[0.92] min-[1420px]:scale-100 origin-bottom-right">
            <HandwrittenCallout />
          </div>
        </div>
      </div>
    </section>
  );
};
