import React from 'react';
import { ArrowRight, Compass, Layers, ShieldCheck, Users } from 'lucide-react';
import {
  ABOUT_PILLARS,
  ABOUT_PRINCIPLES,
  BrandTheme,
  NavKey,
} from '../data/siteContent';
import { CtaBanner, PageHero, SectionEyebrow } from './PagePrimitives';
import { SpotlightSurface } from './MotionPrimitives';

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

interface AboutPageProps {
  onOpenWhatsApp: (preset?: string) => void;
  onSelectNav: (key: NavKey) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onOpenWhatsApp,
  onSelectNav,
}) => {
  const principleIcons = [Compass, Layers, ShieldCheck, Users];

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
                <div className="relative h-[320px] sm:h-[380px] overflow-hidden">
                  <img
                    src="/images/hero-woman.jpg"
                    alt="GrowthAxis digital strategist holding a tablet"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#021C29] via-[#021C29]/30 to-transparent light:from-[#082433]/35 light:via-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plan · Create · Grow */}
      <section className="py-12 sm:py-16 bg-[#011824]/70 border-y border-white/[0.06] light:bg-[#EAF3F7] light:border-[#0B4256]/10">
        <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[52px] xl:px-[68px]">
          <div className="max-w-2xl">
            <SectionEyebrow label="OUR PHILOSOPHY" />
            <h2 className="mt-3 text-[26px] sm:text-[34px] font-bold leading-[1.16] text-white light:text-[#082433]">
              Plan · Create · Grow
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-5">
            {ABOUT_PILLARS.map((pillar) => (
              <SpotlightSurface
                key={pillar.label}
                spotColor={pillarSpotColor(pillar.theme)}
                style={{ borderColor: pillar.borderColor }}
                className="ga-glass-panel ga-glass-panel-hover h-full rounded-[22px] p-6 sm:p-7"
              >
                <div
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 light:via-[#06948A]/25 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative z-10">
                  <div
                    className="text-[26px] font-extrabold"
                    style={{ color: pillar.linkColor }}
                  >
                    {pillar.label}
                  </div>
                  <h3 className="mt-2 text-[18.5px] font-bold text-white light:text-[#082433]">
                    {pillar.headline}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#C6DCE5] light:text-[#355464]">
                    {pillar.description}
                  </p>
                </div>
              </SpotlightSurface>
            ))}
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
