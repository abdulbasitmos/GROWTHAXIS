import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES, ServiceId } from '../data/siteContent';
import { CodeBracketsIcon, GrowthChartIcon, SocialChatHeartIcon } from './Icons';
import { SpotlightSurface } from './MotionPrimitives';
import { useTheme } from '../utils/theme';

interface ServiceCardsProps {
  onSelectService: (id: ServiceId) => void;
}

const renderServiceIcon = (theme: 'social' | 'web' | 'growth') => {
  switch (theme) {
    case 'social':
      return <SocialChatHeartIcon className="w-[42px] h-[42px]" />;
    case 'web':
      return <CodeBracketsIcon className="w-[42px] h-[42px]" />;
    case 'growth':
      return <GrowthChartIcon className="w-[42px] h-[42px]" />;
  }
};

const cardOverlayGradient = (theme: 'social' | 'web' | 'growth', isLight: boolean) => {
  if (isLight) {
    switch (theme) {
      case 'social':
        return 'linear-gradient(96deg, #FFFFFF 0%, rgba(255, 255, 255, 0.98) 45%, rgba(242, 251, 250, 0.88) 58%, rgba(16, 86, 90, 0.14) 76%, rgba(8, 42, 52, 0.04) 100%)';
      case 'web':
        return 'linear-gradient(96deg, #FFFFFF 0%, rgba(255, 255, 255, 0.98) 45%, rgba(245, 245, 255, 0.88) 58%, rgba(45, 36, 122, 0.14) 76%, rgba(20, 22, 64, 0.04) 100%)';
      case 'growth':
        return 'linear-gradient(96deg, #FFFFFF 0%, rgba(255, 255, 255, 0.98) 45%, rgba(255, 250, 242, 0.88) 58%, rgba(112, 70, 20, 0.14) 76%, rgba(52, 34, 16, 0.04) 100%)';
    }
  }

  switch (theme) {
    case 'social':
      return 'linear-gradient(96deg, rgba(4, 26, 39, 0.94) 0%, rgba(5, 31, 44, 0.84) 44%, rgba(12, 92, 96, 0.24) 68%, rgba(44, 198, 188, 0.16) 100%)';
    case 'web':
      return 'linear-gradient(96deg, rgba(13, 23, 45, 0.95) 0%, rgba(14, 24, 52, 0.86) 44%, rgba(58, 40, 174, 0.18) 70%, rgba(77, 48, 218, 0.12) 100%)';
    case 'growth':
      return 'linear-gradient(96deg, rgba(30, 25, 20, 0.94) 0%, rgba(36, 28, 21, 0.84) 44%, rgba(146, 92, 32, 0.18) 70%, rgba(214, 146, 56, 0.12) 100%)';
  }
};

const cardHoverGlow = (theme: 'social' | 'web' | 'growth') => {
  switch (theme) {
    case 'social':
      return 'hover:shadow-[0_24px_54px_rgba(32,190,182,0.28)] light:hover:shadow-[0_22px_48px_rgba(6,148,138,0.16)]';
    case 'web':
      return 'hover:shadow-[0_24px_54px_rgba(92,68,236,0.32)] light:hover:shadow-[0_22px_48px_rgba(79,70,229,0.16)]';
    case 'growth':
      return 'hover:shadow-[0_24px_54px_rgba(208,144,54,0.28)] light:hover:shadow-[0_22px_48px_rgba(180,105,14,0.16)]';
  }
};

const cardSpotColor = (theme: 'social' | 'web' | 'growth') => {
  switch (theme) {
    case 'social':
      return 'rgba(54, 250, 230, 0.18)';
    case 'web':
      return 'rgba(130, 120, 255, 0.2)';
    case 'growth':
      return 'rgba(248, 212, 119, 0.18)';
  }
};

export const ServiceCards: React.FC<ServiceCardsProps> = ({ onSelectService }) => {
  const { isLight } = useTheme();

  return (
    <section
      id="services"
      aria-label="Our Services"
      className="relative z-30 mx-auto max-w-[1536px] px-4 sm:px-6 lg:px-[32px]"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 xl:gap-[20px]">
        {SERVICES.map((service, idx) => {
          const isSingleLineTitle = service.titleLines.length === 1;
          return (
            <div
              key={service.id}
              className={idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}
            >
              <SpotlightSurface
                role="article"
                spotColor={cardSpotColor(service.theme)}
                onClick={() => onSelectService(service.id)}
                style={{ borderColor: service.borderColor }}
                className={`ga-service-card group relative rounded-[22px] border overflow-hidden min-h-[252px] sm:min-h-[260px] lg:min-h-[266px] xl:h-[268px] cursor-pointer bg-[#041A27] light:bg-white shadow-[0_16px_42px_rgba(0,10,18,0.45)] light:shadow-[0_14px_34px_rgba(8,42,58,0.08)] ${cardHoverGlow(
                  service.theme
                )}`}
              >
                {/* Full-bleed bespoke 3D product render background (unique per card) */}
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="absolute inset-0 w-full h-full object-cover object-right transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                  loading="eager"
                />

                {/* Micro Dynamic Event Tag on Hover */}
                <div
                  className="pointer-events-none absolute top-4 right-4 z-20 opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                  aria-hidden="true"
                >
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#021722]/85 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-[0.07em] light:bg-white/92 light:border-[#0B4256]/15"
                    style={{ color: service.linkColor }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    {service.deliverables[0]}
                  </span>
                </div>

                {/* Static teal sweep glow on Card 1 */}
                {service.theme === 'social' && !isLight && (
                  <div
                    className="absolute -right-12 -top-14 w-[320px] h-[320px] rounded-full pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(42, 206, 196, 0.24) 0%, transparent 68%)',
                    }}
                    aria-hidden="true"
                  />
                )}

                {/* Directional tonal gradient ensuring crisp readability on left */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: cardOverlayGradient(service.theme, isLight) }}
                  aria-hidden="true"
                />

                {/* Subtle top specular edge */}
                <div
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-white/10 via-white/35 to-white/10 light:from-transparent light:via-[#06948A]/25 light:to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                {/* Card Foreground Content */}
                <div className="relative z-10 h-full flex flex-col justify-between p-6 sm:p-[24px] lg:px-[24px] lg:py-[22px] xl:px-[30px] xl:py-[24px]">
                  <div>
                    <div className="mb-2.5 inline-block transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-translate-y-0.5">
                      {renderServiceIcon(service.theme)}
                    </div>

                    <h2
                      className={`text-[18.5px] sm:text-[19.5px] lg:text-[18px] xl:text-[19px] min-[1420px]:text-[21px] font-bold leading-[1.2] tracking-[-0.015em] text-white light:text-[#082433] ${
                        isSingleLineTitle
                          ? 'max-w-[58%] sm:max-w-[58%] lg:max-w-[60%] min-[1420px]:max-w-none min-[1420px]:whitespace-nowrap'
                          : 'max-w-[58%]'
                      }`}
                    >
                      {service.titleLines.map((line, i) => (
                        <span key={i} className="block">
                          {line}
                        </span>
                      ))}
                    </h2>

                    <p className="mt-2.5 max-w-[56%] sm:max-w-[56%] md:max-w-[55%] lg:max-w-[58%] min-[1420px]:max-w-[60%] text-[13px] sm:text-[13.5px] lg:text-[12.8px] xl:text-[13.2px] min-[1420px]:text-[14.2px] leading-[1.45] text-[#D4E3E9] light:text-[#355464] font-normal">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectService(service.id);
                      }}
                      style={{ color: service.linkColor }}
                      className="inline-flex items-center gap-2 text-[14.5px] xl:text-[15.5px] font-medium light:font-semibold tracking-[0.005em] cursor-pointer focus:outline-none focus-visible:underline"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-1.5" />
                    </button>
                  </div>
                </div>
              </SpotlightSurface>
            </div>
          );
        })}
      </div>
    </section>
  );
};
