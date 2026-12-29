import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Hero } from './Hero';
import { ServiceCards } from './ServiceCards';
import { ApproachSection } from './ApproachSection';
import { CtaBanner, SectionEyebrow } from './PagePrimitives';
import { SpotlightSurface } from './MotionPrimitives';
import {
  DynamicVisualScene,
  DynamicVisualStage,
} from './DynamicVisualStage';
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
  const [activePillarId, setActivePillarId] = useState<string>(
    HOME_VALUE_PILLARS[0].id
  );
  const [userLockedPillar, setUserLockedPillar] = useState(false);

  const pillarScenes: DynamicVisualScene[] = useMemo(
    () =>
      HOME_VALUE_PILLARS.map((pillar) => ({
        id: pillar.id,
        image: pillar.image,
        imageAlt: pillar.imageAlt,
        badge: pillar.badge,
        headline: pillar.title,
        caption: pillar.caption,
        tags: pillar.tags,
        accent: pillar.accent,
      })),
    []
  );

  return (
    <div>
      {/* Band 1: Signature Hero */}
      <Hero onOpenWhatsApp={onOpenWhatsApp} onWatchStory={onWatchStory} />

      {/* Band 2: Core Service Cards */}
      <ServiceCards onSelectService={onSelectService} />

      {/* Band 3: 4-Step Approach */}
      <ApproachSection />

      {/* Band 4: Interactive Partnership Showcase */}
      <section
        aria-labelledby="why-growthaxis-heading"
        className="relative py-12 sm:py-16 border-t border-white/[0.06] light:border-[#0B4256]/10"
      >
        <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[52px] xl:px-[68px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <SectionEyebrow label="WHY GROWTHAXIS" />
              <h2
                id="why-growthaxis-heading"
                className="mt-3 text-[26px] sm:text-[34px] font-bold leading-[1.16] tracking-[-0.02em] text-white light:text-[#082433]"
              >
                Strategy, Design &amp; Engineering Working Together
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onSelectNav('about')}
              className="ga-outline-btn self-start md:self-auto inline-flex items-center gap-2 h-[44px] px-5 rounded-full text-sm font-semibold text-[#EAF8FB] light:text-[#082433] cursor-pointer group"
            >
              <span>About GrowthAxis</span>
              <ArrowRight className="w-4 h-4 text-[#4EECE0] light:text-[#057D74] transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              {HOME_VALUE_PILLARS.map((pillar, idx) => {
                const isActive = activePillarId === pillar.id;
                return (
                  <SpotlightSurface
                    key={pillar.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isActive}
                    onClick={() => {
                      setActivePillarId(pillar.id);
                      setUserLockedPillar(true);
                    }}
                    onMouseEnter={() => setActivePillarId(pillar.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActivePillarId(pillar.id);
                        setUserLockedPillar(true);
                      }
                    }}
                    spotColor="rgba(54, 250, 230, 0.16)"
                    className={`ga-glass-panel group rounded-[20px] p-5 sm:p-6 cursor-pointer transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ga-cyan-bright)] ${
                      isActive
                        ? 'border-[#36FAE6]/65 ring-1 ring-[#36FAE6]/35 shadow-[0_18px_42px_rgba(0,12,20,0.48)] light:border-[#06897F]/60 light:ring-[#06897F]/25 light:bg-[#F3FBFA]'
                        : 'hover:border-white/25 light:hover:border-[#0B4256]/25'
                    }`}
                  >
                    <div
                      className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 light:via-[#06948A]/25 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    <div className="relative z-10 flex items-start gap-4">
                      <div
                        className={`ga-step-circle inline-flex items-center justify-center w-10 h-10 rounded-full text-xs font-bold shrink-0 mt-0.5 transition-transform duration-300 ${
                          isActive
                            ? 'scale-110 border-[#36FAE6] text-[#36FAE6] light:border-[#06897F] light:text-[#057D74]'
                            : 'text-[#7EF9F6] light:text-[#057D74] group-hover:scale-105'
                        }`}
                      >
                        0{idx + 1}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-[17.5px] font-bold text-white light:text-[#082433] leading-snug">
                            {pillar.title}
                          </h3>
                          <ArrowRight
                            className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                              isActive
                                ? 'text-[#36FAE6] light:text-[#057D74] translate-x-0.5 opacity-100'
                                : 'text-[#7FB6C4] opacity-40 group-hover:opacity-90'
                            }`}
                          />
                        </div>
                        <p className="mt-1.5 text-[14px] leading-[1.58] text-[#C2D9E2] light:text-[#355464]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </SpotlightSurface>
                );
              })}
            </div>

            <div className="lg:col-span-6">
              <DynamicVisualStage
                scenes={pillarScenes}
                activeId={activePillarId}
                onSelectScene={setActivePillarId}
                pauseAutoCycle={userLockedPillar}
                autoAdvanceMs={4800}
                variant="panel"
                className="h-full min-h-[340px]"
              />
            </div>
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
