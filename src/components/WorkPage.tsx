import React, { useEffect, useState } from 'react';
import { ArrowRight, Calendar, CheckCircle2 } from 'lucide-react';
import {
  BrandTheme,
  getDefaultPackageForService,
  NavKey,
  PackageId,
  ServiceId,
  WORK_SCOPES,
} from '../data/siteContent';
import { WhatsAppIcon } from './Icons';
import { CtaBanner, PageHero, SectionEyebrow } from './PagePrimitives';
import { SpotlightSurface } from './MotionPrimitives';

const scopeSpotColor = (theme: BrandTheme) => {
  switch (theme) {
    case 'social':
      return 'rgba(54, 250, 230, 0.17)';
    case 'web':
      return 'rgba(130, 120, 255, 0.2)';
    case 'growth':
      return 'rgba(248, 212, 119, 0.17)';
  }
};

interface WorkPageProps {
  initialScopeId?: string | null;
  onOpenWhatsApp: (preset?: string) => void;
  onSelectNav: (key: NavKey) => void;
  onSelectService: (id: ServiceId) => void;
  onBookPackage: (packageId?: PackageId) => void;
}

export const WorkPage: React.FC<WorkPageProps> = ({
  initialScopeId,
  onOpenWhatsApp,
  onSelectNav,
  onSelectService,
  onBookPackage,
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | ServiceId>('all');

  useEffect(() => {
    if (initialScopeId) {
      const match = WORK_SCOPES.find((w) => w.id === initialScopeId);
      if (match) setActiveFilter(match.serviceId);
    }
  }, [initialScopeId]);

  const filteredScopes =
    activeFilter === 'all'
      ? WORK_SCOPES
      : WORK_SCOPES.filter((item) => item.serviceId === activeFilter);

  const filters: { id: 'all' | ServiceId; label: string }[] = [
    { id: 'all', label: 'All Focus Areas' },
    { id: 'social-media', label: 'Social & Campaigns' },
    { id: 'web-app', label: 'Web & App Builds' },
    { id: 'business-growth', label: 'Growth Solutions' },
  ];

  return (
    <div>
      <PageHero
        badge="Our Work"
        title="How We Deliver Practical"
        highlight="Digital Solutions."
        description="Every business requires its own approach. Rather than reusing cookie-cutter templates, we design and build tailored social campaigns, websites, apps, and growth systems around your specific goals."
        primaryCtaLabel="Request Relevant Work Samples"
        onPrimaryCta={() =>
          onOpenWhatsApp('I would like to request relevant GrowthAxis work samples for my industry')
        }
        secondaryCtaLabel="View Services"
        onSecondaryCta={() => onSelectNav('what-we-do')}
      />

      {/* Project Execution & Delivery Focus */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[52px] xl:px-[68px]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-white/[0.08] light:border-[#0B4256]/10">
            <div className="flex flex-wrap items-center gap-2.5">
              {filters.map((f) => {
                const active = activeFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveFilter(f.id)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      active
                        ? 'bg-[#36FAE6] text-[#021C29] shadow-[0_0_22px_rgba(54,250,230,0.32)] light:bg-[#06897F] light:text-white light:shadow-[0_6px_18px_rgba(6,137,127,0.28)]'
                        : 'bg-white/[0.05] text-[#D7E9EF] border border-white/10 hover:border-[#4EECE0]/45 hover:bg-white/[0.08] light:bg-white light:text-[#284A5A] light:border-[#0B4256]/15 light:hover:border-[#06948A]/45 light:hover:bg-[#F0FAF9]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-[#9AB8C4] light:text-[#527282]">
              Core project deliverables built across client engagements
            </span>
          </div>

          <div
            key={activeFilter}
            className={`ga-panel-pop mt-9 grid grid-cols-1 gap-6 ${
              filteredScopes.length === 1 ? 'max-w-3xl' : 'lg:grid-cols-3'
            }`}
          >
            {filteredScopes.map((scope) => (
              <SpotlightSurface
                key={scope.id}
                role="article"
                spotColor={scopeSpotColor(scope.theme)}
                style={{ borderColor: scope.borderColor }}
                className="ga-glass-panel ga-glass-panel-hover group rounded-[22px] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 light:via-[#06948A]/25 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative z-10">
                  <span
                    className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-white/[0.06] light:bg-[#0B4256]/[0.06]"
                    style={{ color: scope.linkColor }}
                  >
                    {scope.category}
                  </span>

                  <h2 className="mt-4 text-[21px] font-bold text-white light:text-[#082433] leading-snug">
                    {scope.title}
                  </h2>

                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#C8DEE6] light:text-[#355464]">
                    {scope.description}
                  </p>

                  <ul className="mt-5 pt-5 border-t border-white/[0.08] light:border-[#0B4256]/10 space-y-2.5">
                    {scope.outputs.map((output) => (
                      <li
                        key={output}
                        className="flex items-start gap-2.5 text-[13.5px] text-[#DCEEF3] light:text-[#264656]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: scope.linkColor }}
                        />
                        <span>{output}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 mt-6 pt-4 border-t border-white/[0.08] light:border-[#0B4256]/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectService(scope.serviceId)}
                    style={{ color: scope.linkColor }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline cursor-pointer group/link"
                  >
                    <span>Service Details</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onBookPackage(getDefaultPackageForService(scope.serviceId))
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-full bg-[#16C47C]/16 border border-[#16C47C]/35 text-[#66F4B4] hover:bg-[#16C47C]/26 light:bg-[#10B981]/12 light:border-[#10B981]/35 light:text-[#057A4B] light:hover:bg-[#10B981]/20 transition-colors cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Package</span>
                  </button>
                </div>
              </SpotlightSurface>
            ))}
          </div>

          {/* Private Walkthrough Note */}
          <div className="mt-12">
            <SpotlightSurface
              spotColor="rgba(54, 250, 230, 0.14)"
              className="ga-glass-panel rounded-[22px] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#52EEE1]/35 light:via-[#06948A]/25 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative z-10 max-w-2xl">
                <SectionEyebrow label="PORTFOLIO WALKTHROUGHS" />
                <h3 className="mt-2.5 text-[22px] font-bold text-white light:text-[#082433]">
                  Looking for Examples in Your Industry?
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#C4DCE4] light:text-[#355464]">
                  Because client strategy, creative assets, and product architecture vary by business model, we share tailored examples directly during discovery conversations. Tell us what you are building and we will walk you through relevant work.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenWhatsApp('I would like a private walkthrough of relevant GrowthAxis work')
                }
                className="relative z-10 ga-whatsapp-btn shrink-0 inline-flex items-center justify-center gap-2.5 h-[48px] px-6 rounded-full text-white font-semibold text-sm cursor-pointer group"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Request a Walkthrough</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </SpotlightSurface>
          </div>
        </div>
      </section>

      <CtaBanner
        onOpenWhatsApp={onOpenWhatsApp}
        onNavigateContact={() => onSelectNav('contact')}
        onBookNow={() => onSelectNav('book')}
        heading="Have an Upcoming Project or Digital Bottleneck?"
      />
    </div>
  );
};
