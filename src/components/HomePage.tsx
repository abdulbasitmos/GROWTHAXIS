import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Hero } from './Hero';
import { ServiceCards } from './ServiceCards';
import { ApproachSection } from './ApproachSection';
import { CtaBanner, SectionEyebrow } from './PagePrimitives';
import { Reveal, SpotlightSurface } from './MotionPrimitives';
import { HOME_VALUE_PILLARS, NavKey, ServiceId } from '../data/siteContent';

interface HomePageProps {
  onOpenWhatsApp: (preset?: string) => void;
  onWatchStory: () => void;
  onSelectService: (id: ServiceId) => void;
  onSelectNav: (key: NavKey) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenWhatsApp,
  onWatchStory,
  onSelectService,
  onSelectNav,
}) => {
  return (
    <div>
      {/* Band 1: Signature Hero */}
      <Hero onOpenWhatsApp={onOpenWhatsApp} onWatchStory={onWatchStory} />

      {/* Band 2: Core Service Cards */}
      <ServiceCards onSelectService={onSelectService} />

      {/* Band 3: 4-Step Approach */}
      <ApproachSection />

      {/* Band 4: Focused Partnership Value */}
      <section
        aria-labelledby="why-growthaxis-heading"
        className="relative py-12 sm:py-16 border-t border-white/[0.06]"
      >
        <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[52px] xl:px-[68px]">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <SectionEyebrow label="WHY GROWTHAXIS" />
                <h2
                  id="why-growthaxis-heading"
                  className="mt-3 text-[26px] sm:text-[34px] font-bold leading-[1.16] tracking-[-0.02em] text-white"
                >
                  Strategy, Design &amp; Engineering Working Together
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onSelectNav('about')}
                className="ga-outline-btn self-start md:self-auto inline-flex items-center gap-2 h-[44px] px-5 rounded-full text-sm font-semibold text-[#EAF8FB] cursor-pointer group"
              >
                <span>About GrowthAxis</span>
                <ArrowRight className="w-4 h-4 text-[#4EECE0] transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-5">
            {HOME_VALUE_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 100} variant="scale">
                <SpotlightSurface
                  spotColor="rgba(54, 250, 230, 0.16)"
                  className="ga-glass-panel ga-glass-panel-hover group h-full rounded-[22px] p-6 sm:p-7"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative z-10">
                    <div className="ga-step-circle inline-flex items-center justify-center w-10 h-10 rounded-full text-[#7EF9F6] text-xs font-bold mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5">
                      0{idx + 1}
                    </div>
                    <h3 className="text-[18px] font-bold text-white leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.6] text-[#C2D9E2]">
                      {pillar.description}
                    </p>
                  </div>
                </SpotlightSurface>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Band 5: Clean Conversion Banner */}
      <CtaBanner
        onOpenWhatsApp={onOpenWhatsApp}
        onNavigateContact={() => onSelectNav('contact')}
        onBookNow={() => onSelectNav('book')}
      />
    </div>
  );
};
