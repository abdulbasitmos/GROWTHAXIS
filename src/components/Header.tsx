import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Moon, Sun, X, ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './Icons';
import { NAV_ITEMS, NavKey, SERVICES, ServiceId } from '../data/siteContent';
import { useTheme } from '../utils/theme';

interface HeaderProps {
  activeNav: NavKey;
  onSelectNav: (key: NavKey) => void;
  onOpenWhatsApp: (preset?: string) => void;
  onSelectService: (id: ServiceId) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeNav,
  onSelectNav,
  onOpenWhatsApp,
  onSelectService,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { isLight, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 18;
      setScrolled((prev) => (prev === next ? prev : next));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navLinkClass = (key: NavKey) =>
    `relative py-2 whitespace-nowrap text-[13.5px] xl:text-[15px] min-[1360px]:text-[15.5px] font-medium tracking-[0.005em] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ga-cyan-bright)] rounded ${
      activeNav === key
        ? 'text-[#52EEE1] light:text-[#057D74] light:font-semibold'
        : 'text-[#EDF6F9] hover:text-[#52EEE1] light:text-[#123546] light:hover:text-[#057D74]'
    }`;

  const renderActiveUnderline = (isActive: boolean) =>
    isActive ? (
      <span
        className="ga-panel-pop absolute inset-x-0 -bottom-[4px] h-[2px] rounded-full bg-gradient-to-r from-[#2EF5DF] via-[#7AF9F0] to-[#16C47C] shadow-[0_0_12px_rgba(76,223,204,0.85)] light:from-[#068E83] light:via-[#0D9488] light:to-[#16C47C] light:shadow-none"
        aria-hidden="true"
      />
    ) : null;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#021C29]/92 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_12px_36px_rgba(0,10,18,0.48)] light:bg-white/92 light:border-[#0B4256]/10 light:shadow-[0_10px_30px_rgba(8,42,58,0.08)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-7 xl:px-[52px] min-[1420px]:px-[68px] py-3.5 lg:py-[16px]">
        <div className="flex items-center justify-between gap-3 xl:gap-4">
          {/* Left: Brand Logo */}
          <BrandLogo onClick={() => onSelectNav('home')} />

          {/* Center: Desktop Navigation Links */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-7 min-[1360px]:gap-[32px]"
          >
            {NAV_ITEMS.map((item) => {
              if (item.key === 'what-we-do') {
                return (
                  <div
                    key={item.key}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={dropdownOpen}
                      aria-haspopup="menu"
                      onClick={() => {
                        setDropdownOpen(false);
                        onSelectNav('what-we-do');
                      }}
                      className={`${navLinkClass('what-we-do')} inline-flex items-center gap-1.5`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#DCECF0] light:text-[#355464] transition-transform duration-200 ${
                          dropdownOpen ? 'rotate-180 text-[#52EEE1] light:text-[#057D74]' : ''
                        }`}
                      />
                      {renderActiveUnderline(activeNav === 'what-we-do')}
                    </button>

                    {dropdownOpen && (
                      <div
                        role="menu"
                        className="ga-dropdown-in absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[328px] z-50"
                      >
                        <div className="rounded-2xl border border-[#45E8DD]/25 bg-[#042434]/98 backdrop-blur-xl p-2 shadow-[0_24px_56px_rgba(0,8,16,0.72)] light:border-[#0B4256]/15 light:bg-white/98 light:shadow-[0_20px_50px_rgba(8,42,58,0.16)]">
                          <button
                            role="menuitem"
                            type="button"
                            onClick={() => {
                              setDropdownOpen(false);
                              onSelectNav('what-we-do');
                            }}
                            className="w-full text-left px-3.5 py-2.5 mb-1 rounded-xl bg-[#36FAE6]/[0.08] hover:bg-[#36FAE6]/[0.15] border border-[#36FAE6]/20 light:bg-[#06948A]/[0.08] light:hover:bg-[#06948A]/[0.14] light:border-[#06948A]/20 transition-colors flex items-center justify-between gap-2 cursor-pointer group"
                          >
                            <span className="text-[13px] font-semibold text-[#66F4E7] light:text-[#057D74]">
                              View All Services
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#52EEE1] light:text-[#057D74] transition-transform duration-200 group-hover:translate-x-0.5" />
                          </button>

                          {SERVICES.map((service) => (
                            <button
                              key={service.id}
                              role="menuitem"
                              type="button"
                              onClick={() => {
                                setDropdownOpen(false);
                                onSelectService(service.id);
                              }}
                              className="w-full text-left px-3.5 py-3 rounded-xl hover:bg-white/[0.06] light:hover:bg-[#F0F7F9] transition-colors flex items-start justify-between gap-3 group cursor-pointer"
                            >
                              <div>
                                <div className="text-[14.5px] font-semibold text-white group-hover:text-[#52EEE1] light:text-[#082433] light:group-hover:text-[#057D74] transition-colors">
                                  {service.title}
                                </div>
                                <div className="text-[12.5px] text-[#A8C4CE] light:text-[#4B6B7B] leading-snug mt-0.5 line-clamp-2">
                                  {service.description}
                                </div>
                              </div>
                              <ArrowRight className="w-4 h-4 shrink-0 mt-1 text-[#52EEE1] light:text-[#057D74] opacity-70 group-hover:translate-x-1 group-hover:opacity-100 transition-all" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onSelectNav(item.key)}
                  className={navLinkClass(item.key)}
                >
                  {item.label}
                  {renderActiveUnderline(activeNav === item.key)}
                </button>
              );
            })}
          </nav>

          {/* Right: Theme Toggle + Emerald WhatsApp CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
              title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
              className="inline-flex items-center justify-center gap-1.5 h-[42px] xl:h-[44px] px-3 sm:px-3.5 rounded-full border border-white/15 bg-white/[0.06] text-[#EDF6F9] hover:border-[#4CDFCC]/55 hover:text-[#52EEE1] light:border-[#0B4256]/16 light:bg-white light:text-[#082433] light:hover:border-[#06948A]/50 light:hover:text-[#057D74] light:shadow-sm transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ga-cyan-bright)]"
            >
              {isLight ? (
                <>
                  <Moon className="w-4 h-4 shrink-0" />
                  <span className="hidden sm:inline text-[13px] font-semibold">
                    Dark
                  </span>
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 shrink-0 text-[#F8D477]" />
                  <span className="hidden sm:inline text-[13px] font-semibold">
                    Light
                  </span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenWhatsApp()}
              className="ga-whatsapp-btn hidden sm:inline-flex items-center gap-2.5 h-[44px] xl:h-[46px] px-5 xl:px-[22px] rounded-full text-white font-semibold text-[14px] xl:text-[14.5px] tracking-[0.005em] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ga-cyan-bright)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ga-bg-canvas)] group"
            >
              <WhatsAppIcon className="w-[21px] h-[21px] shrink-0" />
              <span className="whitespace-nowrap">Chat on WhatsApp</span>
              <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/15 bg-white/[0.05] text-white hover:border-[#4CDFCC]/50 hover:text-[#4CDFCC] light:border-[#0B4256]/15 light:bg-white light:text-[#082433] light:hover:border-[#06948A]/50 light:hover:text-[#057D74] transition-all cursor-pointer active:scale-95"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="ga-dropdown-in lg:hidden absolute inset-x-4 top-full mt-1 rounded-2xl border border-[#45E8DD]/25 bg-[#031F2E]/98 backdrop-blur-xl p-5 shadow-[0_24px_60px_rgba(0,0,0,0.72)] light:border-[#0B4256]/15 light:bg-white/98 light:shadow-[0_24px_60px_rgba(8,42,58,0.18)] z-50">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSelectNav(key);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-[15.5px] font-medium transition-colors cursor-pointer ${
                  activeNav === key
                    ? 'bg-[#36FAE6]/12 text-[#52EEE1] light:bg-[#06948A]/10 light:text-[#057D74] light:font-semibold'
                    : 'text-[#EAF4F7] hover:bg-white/[0.05] light:text-[#0E3142] light:hover:bg-[#F0F7F9]'
                }`}
              >
                {label}
              </button>
            ))}

            <div className="my-2 border-t border-white/10 light:border-[#0B4256]/10 pt-3 pl-3 flex flex-col gap-1.5">
              <span className="text-[11px] uppercase tracking-[0.1em] text-[#52EEE1]/80 light:text-[#057D74] font-semibold mb-0.5">
                Services
              </span>
              {SERVICES.map((svc) => (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSelectService(svc.id);
                  }}
                  className="text-left text-[14px] text-[#C8DDE4] hover:text-white light:text-[#3B5B6B] light:hover:text-[#082433] py-1 cursor-pointer transition-colors"
                >
                  {svc.title}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWhatsApp();
              }}
              className="ga-whatsapp-btn mt-3 w-full inline-flex items-center justify-center gap-2.5 h-[46px] px-5 rounded-full text-white font-semibold text-[15px] cursor-pointer"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Chat on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
