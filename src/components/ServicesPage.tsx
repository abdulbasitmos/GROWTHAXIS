import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Calendar, CheckCircle2, Layers, Target } from 'lucide-react';
import {
  BrandTheme,
  getDefaultPackageForService,
  NavKey,
  PackageId,
  SERVICES,
  ServiceId,
} from '../data/siteContent';
import {
  CodeBracketsIcon,
  GrowthChartIcon,
  SocialChatHeartIcon,
  WhatsAppIcon,
} from './Icons';
import { CtaBanner, PageHero } from './PagePrimitives';
import { SpotlightSurface } from './MotionPrimitives';
import {
  DynamicVisualScene,
  DynamicVisualStage,
} from './DynamicVisualStage';

const serviceSpotColor = (theme: BrandTheme) => {
  switch (theme) {
    case 'social':
      return 'rgba(54, 250, 230, 0.16)';
    case 'web':
      return 'rgba(130, 120, 255, 0.18)';
    case 'growth':
      return 'rgba(248, 212, 119, 0.16)';
  }
};

interface ServicesPageProps {
  focusedServiceId?: ServiceId | null;
  onOpenWhatsApp: (preset?: string) => void;
  onSelectNav: (key: NavKey) => void;
  onBookPackage: (packageId?: PackageId) => void;
}

const renderServiceIcon = (theme: 'social' | 'web' | 'growth') => {
  switch (theme) {
    case 'social':
      return <SocialChatHeartIcon className="w-10 h-10" />;
    case 'web':
      return <CodeBracketsIcon className="w-10 h-10" />;
    case 'growth':
      return <GrowthChartIcon className="w-10 h-10" />;
  }
};

export const ServicesPage: React.FC<ServicesPageProps> = ({
  focusedServiceId,
  onOpenWhatsApp,
  onSelectNav,
  onBookPackage,
}) => {
  const [selectedTab, setSelectedTab] = useState<'all' | ServiceId>(
    focusedServiceId || 'all'
  );
  const [viewModeByService, setViewModeByService] = useState<
    Record<string, 'core' | 'showcase'>
  >({});

  useEffect(() => {
    setSelectedTab(focusedServiceId || 'all');
  }, [focusedServiceId]);

  const heroScenes: DynamicVisualScene[] = useMemo(
    () =>
      SERVICES.map((svc) => ({
        id: svc.id,
        image: svc.showcaseImage,
        imageAlt: svc.showcaseAlt,
        badge: svc.stageBadge,
        headline: svc.title,
        caption: svc.stageCaption,
        tags: svc.deliverables.slice(0, 3),
        accent: svc.accentTone,
      })),
    []
  );

  const visibleServices =
    selectedTab === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.id === selectedTab);

  const toggleServiceVisual = (id: ServiceId, mode: 'core' | 'showcase') => {
    setViewModeByService((prev) => ({ ...prev, [id]: mode }));
  };

  return (
    <div>
      <PageHero
        badge="What We Do"
        title="Integrated Digital Services Built for"
        highlight="Your Business Goals."
        description="Explore our core service areas across social media management and digital marketing, website and application development, and end-to-end business growth solutions."
        primaryCtaLabel="Discuss Your Needs on WhatsApp"
        onPrimaryCta={() =>
          onOpenWhatsApp('I would like help choosing the right GrowthAxis service')
        }
        secondaryCtaLabel="Explore Our Work"
        onSecondaryCta={() => onSelectNav('our-work')}
        visualStage={
          <DynamicVisualStage
            scenes={heroScenes}
            activeId={selectedTab === 'all' ? undefined : selectedTab}
            pauseAutoCycle={selectedTab !== 'all'}
            autoAdvanceMs={4300}
            variant="hero"
          />
        }
      />

      {/* Interactive Service Filter Tabs */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[52px] xl:px-[68px]">
          <div
            role="tablist"
            aria-label="Filter GrowthAxis services"
            className="flex flex-wrap items-center gap-2.5 pb-8 border-b border-white/[0.08] light:border-[#0B4256]/10"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedTab === 'all'}
              onClick={() => setSelectedTab('all')}
              className={`px-4 sm:px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                selectedTab === 'all'
                  ? 'bg-[#36FAE6] text-[#021C29] shadow-[0_0_22px_rgba(54,250,230,0.32)] light:bg-[#06897F] light:text-white light:shadow-[0_6px_18px_rgba(6,137,127,0.28)]'
                  : 'bg-white/[0.05] text-[#D7E9EF] border border-white/10 hover:border-[#4EECE0]/45 hover:bg-white/[0.08] light:bg-white light:text-[#284A5A] light:border-[#0B4256]/15 light:hover:border-[#06948A]/45 light:hover:bg-[#F0FAF9]'
              }`}
            >
              All Services
            </button>

            {SERVICES.map((svc) => {
              const active = selectedTab === svc.id;
              return (
                <button
                  key={svc.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTab(svc.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#36FAE6] text-[#021C29] shadow-[0_0_22px_rgba(54,250,230,0.32)] light:bg-[#06897F] light:text-white light:shadow-[0_6px_18px_rgba(6,137,127,0.28)]'
                      : 'bg-white/[0.05] text-[#D7E9EF] border border-white/10 hover:border-[#4EECE0]/45 hover:bg-white/[0.08] light:bg-white light:text-[#284A5A] light:border-[#0B4256]/15 light:hover:border-[#06948A]/45 light:hover:bg-[#F0FAF9]'
                  }`}
                >
                  {svc.title}
                </button>
              );
            })}
          </div>

          {/* Focused Service Breakdown Cards */}
          <div key={selectedTab} className="ga-panel-pop mt-10 space-y-10">
            {visibleServices.map((service) => {
              const mode = viewModeByService[service.id] || 'core';
              const isShowcase = mode === 'showcase';
              return (
                <SpotlightSurface
                  key={service.id}
                  role="article"
                  spotColor={serviceSpotColor(service.theme)}
                  style={{ borderColor: service.borderColor }}
                  className="group rounded-[24px] border bg-gradient-to-br from-[#05293B]/92 via-[#031F2E]/96 to-[#021824] overflow-hidden shadow-[0_20px_54px_rgba(0,10,18,0.48)] transition-shadow duration-300 hover:shadow-[0_26px_64px_rgba(0,10,18,0.6)] light:from-white light:via-white light:to-[#F8FBFD] light:shadow-[0_16px_42px_rgba(8,42,58,0.08)] light:hover:shadow-[0_22px_54px_rgba(8,42,58,0.13)]"
                >
                  <div
                    className="absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/30 light:via-[#06948A]/25 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
                    {/* Service Visual Column (Unique Per Card, No Duplication with Hero) */}
                    <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-[350px] overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        className="w-full h-full object-cover object-right transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#031E2C]/15 via-[#031E2C]/25 to-[#042435]/90 light:from-[#06202E]/25 light:via-transparent light:to-white/90" />

                      {/* Top Focus Mode Switcher */}
                      <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#021926]/82 border border-white/15 backdrop-blur-md text-[10.5px] font-bold uppercase tracking-[0.08em] light:bg-white/92 light:border-[#0B4256]/15"
                          style={{ color: service.linkColor }}
                        >
                          <Layers className="w-3 h-3" />
                          <span>{service.stageBadge}</span>
                        </span>

                        <div className="inline-flex rounded-full border border-white/15 bg-[#021824]/82 backdrop-blur-md p-0.5 light:border-[#0B4256]/15 light:bg-white/92">
                          <button
                            type="button"
                            onClick={() => toggleServiceVisual(service.id, 'core')}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                              !isShowcase
                                ? 'bg-[#36FAE6] text-[#021C29] light:bg-[#06897F] light:text-white'
                                : 'text-[#C6DCE5] hover:text-white light:text-[#355464] light:hover:text-[#082433]'
                            }`}
                          >
                            Core Focus
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleServiceVisual(service.id, 'showcase')}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                              isShowcase
                                ? 'bg-[#36FAE6] text-[#021C29] light:bg-[#06897F] light:text-white'
                                : 'text-[#C6DCE5] hover:text-white light:text-[#355464] light:hover:text-[#082433]'
                            }`}
                          >
                            Key Scope
                          </button>
                        </div>
                      </div>

                      {/* Bottom Dynamic Little Text */}
                      <div
                        key={`${service.id}-${mode}`}
                        className="ga-panel-pop absolute inset-x-4 bottom-4 z-20 rounded-xl border border-white/14 bg-[#021722]/82 backdrop-blur-md px-3.5 py-2.5 light:border-white/55 light:bg-white/92"
                      >
                        <div className="text-[11px] font-semibold text-white light:text-[#082433]">
                          {isShowcase ? 'Core Deliverables' : 'Service Capability'}
                        </div>
                        {isShowcase ? (
                          <p className="mt-0.5 text-[12px] leading-snug text-[#C8DEE6] light:text-[#355464]">
                            {service.deliverables.slice(0, 3).join(' • ')}
                          </p>
                        ) : (
                          <p className="mt-0.5 text-[12px] leading-snug text-[#C8DEE6] light:text-[#355464]">
                            {service.idealFor}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Overview & Highlights */}
                    <div className="lg:col-span-7 p-6 sm:p-9 lg:p-10 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-3">
                          <div className="transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5">
                            {renderServiceIcon(service.theme)}
                          </div>
                          <h2 className="text-[24px] sm:text-[30px] font-bold text-white light:text-[#082433] leading-tight">
                            {service.title}
                          </h2>
                        </div>

                        <p className="mt-3 text-[15.5px] leading-relaxed text-[#CFE2EA] light:text-[#355464]">
                          {service.description}
                        </p>

                        <ul className="mt-5 space-y-2.5">
                          {service.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#DCEEF3] light:text-[#264656]"
                            >
                              <CheckCircle2
                                className="w-4 h-4 shrink-0 mt-1"
                                style={{ color: service.linkColor }}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 flex items-start gap-2 text-[13.5px] text-[#AED0DC] light:text-[#4B6B7B]">
                          <Target className="w-4 h-4 text-[#4EECE0] light:text-[#057D74] shrink-0 mt-0.5" />
                          <span>
                            <strong className="text-white light:text-[#082433]">
                              Best suited for:
                            </strong>{' '}
                            {service.idealFor}
                          </span>
                        </div>
                      </div>

                      <div className="mt-7 pt-6 border-t border-white/[0.08] light:border-[#0B4256]/10 flex flex-wrap items-center gap-3.5">
                        <button
                          type="button"
                          onClick={() =>
                            onBookPackage(getDefaultPackageForService(service.id))
                          }
                          className="ga-whatsapp-btn inline-flex items-center gap-2.5 h-[46px] px-6 rounded-full text-white font-semibold text-sm cursor-pointer group/btn"
                        >
                          <Calendar className="w-4 h-4" />
                          <span>Book This Package</span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            onOpenWhatsApp(
                              `I would like to explore ${service.title} with GrowthAxis`
                            )
                          }
                          className="ga-outline-btn inline-flex items-center gap-2 h-[46px] px-5 rounded-full text-sm font-medium text-[#E5F4F8] light:text-[#082433] cursor-pointer group/btn"
                        >
                          <WhatsAppIcon className="w-4 h-4 text-[#4DF2A9] light:text-[#0FA968]" />
                          <span>Chat on WhatsApp</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onSelectNav('contact')}
                          className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#9AC5D2] hover:text-[#4EECE0] light:text-[#456777] light:hover:text-[#057D74] transition-colors cursor-pointer"
                        >
                          <span>Send Brief</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Key Deliverables Strip */}
                  <div className="relative z-10 border-t border-white/[0.08] bg-[#021926]/85 light:border-[#0B4256]/10 light:bg-[#F3F8FA] p-6 sm:px-9 lg:px-10 py-6">
                    <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#4EECE0] light:text-[#057D74] mb-4">
                      Key Deliverables
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 -mx-2.5 text-[13.5px] text-[#D8EBF1] hover:bg-white/[0.04] light:text-[#264656] light:hover:bg-[#06948A]/[0.06] transition-colors duration-200"
                        >
                          <CheckCircle2
                            className="w-4 h-4 shrink-0"
                            style={{ color: service.linkColor }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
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
        heading="Not Sure Which Service Fits Best?"
        subheading="Share where your business currently stands and we will recommend a clear, practical starting point."
      />
    </div>
  );
};
