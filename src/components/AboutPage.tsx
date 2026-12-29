import React, { useMemo, useState } from 'react';
import { ArrowRight, Compass, Layers, ShieldCheck, Users } from 'lucide-react';
import {
  ABOUT_PILLARS,
  ABOUT_PRINCIPLES,
  BrandTheme,
  NavKey,
} from '../data/siteContent';
import { CtaBanner, PageHero, SectionEyebrow } from './PagePrimitives';
import { SpotlightSurface } from './MotionPrimitives';
import {
  DynamicVisualScene,
  DynamicVisualStage,
} from './DynamicVisualStage';

const pillarSpotColor = (theme: BrandTheme) => {
  switch (theme) {
    case 'social':
      return 'rgba(54, 250, 230, 0.18)';
    case 'web':
      return 'rgba(130, 120, 255, 0.2)';
    case 'growth':
      return 'rgba(248, 212, 119, 0.18)';
  }
};

const ABOUT_HERO_SCENES: DynamicVisualScene[] = [
  {
    id: 'strategy-studio',
    image: '/images/about-team-strategy.jpg',
    imageAlt: 'GrowthAxis strategists collaborating on wireframes and growth analytics',
    badge: 'STRATEGY STUDIO · COLLABORATION',
    headline: 'Aligned Strategy & Execution',
    caption: 'Designers, engineers, and marketers planning around your customer journey.',
    tags: ['Discovery', 'Brand Alignment', 'Roadmap'],
    accent: 'cyan',
  },
  {
    id: 'craft-systems',
    image: '/images/about-create-craft.jpg',
    imageAlt: 'Floating glass tablet and UI design system layers',
    badge: 'PRODUCT CRAFT · DESIGN & CODE',
    headline: 'Modern Digital Craftsmanship',
    caption: 'Thoughtful interfaces and clean engineering built to earn immediate trust.',
    tags: ['UI/UX Systems', 'Web & Mobile', 'Speed'],
    accent: 'indigo',
  },
  {
    id: 'dedicated-partner',
    image: '/images/home-pillar-team.jpg',
    imageAlt: 'GrowthAxis specialists collaborating around a digital studio screen and tablet',
    badge: 'LONG-TERM PARTNER · GROWTHAXIS',
    headline: 'Plan · Create · Grow Together',
    caption: 'A practical, responsive digital team working directly alongside your business.',
    tags: ['Direct Access', 'Iteration', 'Scale'],
    accent: 'emerald',
  },
];

interface AboutPageProps {
  onOpenWhatsApp: (preset?: string) => void;
  onSelectNav: (key: NavKey) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onOpenWhatsApp,
  onSelectNav,
}) => {
  const principleIcons = [Compass, Layers, ShieldCheck, Users];
  const [activePillarLabel, setActivePillarLabel] = useState<string>(
    ABOUT_PILLARS[0].label
  );
  const [pillarLocked, setPillarLocked] = useState(false);

  const pillarScenes: DynamicVisualScene[] = useMemo(
    () =>
      ABOUT_PILLARS.map((pillar, idx) => ({
        id: pillar.label,
        image: pillar.image,
        imageAlt: pillar.imageAlt,
        badge: `PILLAR 0${idx + 1} · ${pillar.label.toUpperCase()}`,
        headline: `${pillar.label}: ${pillar.headline}`,
        caption: pillar.description,
        tags: pillar.tags,
        accent: pillar.accent,
      })),
    []
  );

  return (
    <div>
      <PageHero
        badge="About GrowthAxis"
        title="A Digital Partner Built for"
        highlight="Strategy, Craft & Growth."
        description="GrowthAxis is a digital growth agency built for businesses that want strategy, web & app engineering, and digital marketing aligned under one team."
        primaryCtaLabel="Chat on WhatsApp"
        onPrimaryCta={() =>
          onOpenWhatsApp('I would like to learn more about working with GrowthAxis')
        }
        secondaryCtaLabel="Explore What We Do"
        onSecondaryCta={() => onSelectNav('what-we-do')}
        visualStage={
          <DynamicVisualStage
            scenes={ABOUT_HERO_SCENES}
            variant="hero"
            autoAdvanceMs={4400}
          />
        }
      />

      {/* Who We Are */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[52px] xl:px-[68px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionEyebrow label="WHO WE ARE" />
              <h2 className="text-[28px] sm:text-[34px] font-bold leading-[1.16] tracking-[-0.02em] text-white light:text-[#082433]">
                Where Strategy Meets Craft &amp;{' '}
                <span className="text-[#36FAE6] light:text-[#057D74]">
                  Practical Execution
                </span>
              </h2>
              <p className="text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#CFE2EA] light:text-[#355464]">
                Many businesses end up splitting their digital presence across separate vendors—one team for social media, another for web development, and another for marketing. When those pieces are disconnected, customers experience the gaps.
              </p>
              <p className="text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#CFE2EA] light:text-[#355464]">
                GrowthAxis brings those disciplines together. We diagnose digital bottlenecks, design clean websites and applications, manage brand storytelling, and refine campaigns so every part of your online presence works toward the same goal.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onSelectNav('our-work')}
                  className="ga-outline-btn inline-flex items-center gap-2 h-[44px] px-5 rounded-full text-sm font-semibold text-[#EAF8FB] light:text-[#082433] cursor-pointer group"
                >
                  <span>See How We Deliver</span>
                  <ArrowRight className="w-4 h-4 text-[#4EECE0] light:text-[#057D74] transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="group relative rounded-[22px] overflow-hidden border border-[#4AE6D8]/30 bg-[#042333] shadow-[0_20px_54px_rgba(0,10,18,0.48)] light:border-[#0B4256]/15 light:bg-white light:shadow-[0_18px_44px_rgba(8,42,58,0.10)]">
                <div
                  className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#52EEE1]/50 light:via-[#06948A]/35 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative h-[380px] sm:h-[440px] overflow-hidden">
                  <img
                    src="/images/hero-woman.jpg"
                    alt="GrowthAxis digital strategist holding a tablet"
                    className="w-full h-full object-cover object-[center_20%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#021C29]/90 via-transparent to-transparent light:from-[#082433]/65 light:via-transparent" />
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-[#031B28]/82 backdrop-blur-md px-4 py-3 light:border-white/50 light:bg-white/92">
                    <div className="text-[11px] font-bold uppercase tracking-[0.09em] text-[#4EECE0] light:text-[#057D74]">
                      One Cohesive Team
                    </div>
                    <p className="mt-0.5 text-[13.5px] font-medium text-white light:text-[#082433]">
                      Brand storytelling, custom product engineering &amp; growth strategy aligned from day one.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Plan · Create · Grow Philosophy */}
      <section className="py-12 sm:py-16 bg-[#011824]/70 border-y border-white/[0.06] light:bg-[#EAF3F7] light:border-[#0B4256]/10">
        <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[52px] xl:px-[68px]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <SectionEyebrow label="OUR PHILOSOPHY" />
              <h2 className="mt-3 text-[26px] sm:text-[34px] font-bold leading-[1.16] text-white light:text-[#082433]">
                Plan · Create · Grow
              </h2>
            </div>
            <span className="text-xs text-[#9AB8C4] light:text-[#527282]">
              Select a pillar to inspect its focus
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              {ABOUT_PILLARS.map((pillar) => {
                const isActive = activePillarLabel === pillar.label;
                return (
                  <SpotlightSurface
                    key={pillar.label}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isActive}
                    onClick={() => {
                      setActivePillarLabel(pillar.label);
                      setPillarLocked(true);
                    }}
                    onMouseEnter={() => setActivePillarLabel(pillar.label)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActivePillarLabel(pillar.label);
                        setPillarLocked(true);
                      }
                    }}
                    spotColor={pillarSpotColor(pillar.theme)}
                    style={{
                      borderColor: isActive ? pillar.linkColor : pillar.borderColor,
                    }}
                    className={`ga-glass-panel rounded-[20px] p-5 sm:p-6 cursor-pointer transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ga-cyan-bright)] ${
                      isActive
                        ? 'ring-1 ring-[#36FAE6]/35 shadow-[0_18px_42px_rgba(0,12,20,0.48)] light:ring-[#06897F]/25 light:bg-white'
                        : 'opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div
                      className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 light:via-[#06948A]/25 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span
                            className="text-[22px] font-extrabold"
                            style={{ color: pillar.linkColor }}
                          >
                            {pillar.label}
                          </span>
                          <span className="text-[15.5px] font-bold text-white light:text-[#082433]">
                            — {pillar.headline}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#C6DCE5] light:text-[#355464]">
                          {pillar.description}
                        </p>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 mt-1.5 transition-transform duration-200 ${
                          isActive ? 'translate-x-0.5' : 'opacity-45'
                        }`}
                        style={{ color: pillar.linkColor }}
                      />
                    </div>
                  </SpotlightSurface>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <DynamicVisualStage
                scenes={pillarScenes}
                activeId={activePillarLabel}
                onSelectScene={setActivePillarLabel}
                pauseAutoCycle={pillarLocked}
                autoAdvanceMs={4600}
                variant="panel"
                className="h-full min-h-[340px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[52px] xl:px-[68px]">
          <div className="max-w-2xl">
            <SectionEyebrow label="HOW WE WORK" />
            <h2 className="mt-3 text-[26px] sm:text-[34px] font-bold text-white light:text-[#082433]">
              Principles That Guide Every Engagement
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ABOUT_PRINCIPLES.map((item, idx) => {
              const IconComp = principleIcons[idx % principleIcons.length];
              return (
                <SpotlightSurface
                  key={item.title}
                  spotColor="rgba(54, 250, 230, 0.14)"
                  className="ga-glass-panel ga-glass-panel-hover group h-full rounded-[20px] p-5 sm:p-6"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 light:via-[#06948A]/25 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative z-10">
                    <div className="ga-step-circle w-11 h-11 rounded-full flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5">
                      <IconComp className="w-5 h-5 text-[#7EF9F6] light:text-[#057D74]" />
                    </div>
                    <h3 className="text-[16.5px] font-bold text-white light:text-[#082433]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#BFD7E0] light:text-[#355464]">
                      {item.description}
                    </p>
                  </div>
                </SpotlightSurface>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner
        onOpenWhatsApp={onOpenWhatsApp}
        onNavigateContact={() => onSelectNav('contact')}
        onBookNow={() => onSelectNav('book')}
        heading="Let’s Talk About Your Digital Goals"
      />
    </div>
  );
};
