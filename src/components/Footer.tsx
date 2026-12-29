import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './Icons';
import {
  NAV_ITEMS,
  NavKey,
  SERVICES,
  ServiceId,
  WHATSAPP_DISPLAY_NUMBER,
} from '../data/siteContent';

interface FooterProps {
  onSelectNav: (key: NavKey) => void;
  onSelectService: (id: ServiceId) => void;
  onOpenWhatsApp: (preset?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectNav,
  onSelectService,
  onOpenWhatsApp,
}) => {
  return (
    <footer className="relative z-20 border-t border-white/[0.08] bg-[#01131D] light:border-[#0B4256]/12 light:bg-[#E8F1F5] transition-colors duration-200">
      {/* Subtle luminous cyan-emerald hairline along footer top */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#36FAE6]/45 light:via-[#06948A]/35 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[52px] xl:px-[68px] pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-10 border-b border-white/[0.08] light:border-[#0B4256]/10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo onClick={() => onSelectNav('home')} />
            <p className="text-[14.5px] leading-[1.65] text-[#B5CFD9] light:text-[#3A5A6A] max-w-md">
              A digital growth agency identifying digital challenges and creating innovative solutions across social media management, web &amp; app development, and business growth.
            </p>
            <p className="text-xs font-medium text-[#8BB7C5] light:text-[#4B6B7B]">
              WhatsApp:{' '}
              <span className="text-[#E6F5F8] light:text-[#082433] font-semibold">
                {WHATSAPP_DISPLAY_NUMBER}
              </span>
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onOpenWhatsApp()}
                className="ga-whatsapp-btn inline-flex items-center gap-2.5 h-[44px] px-5 rounded-full text-white font-semibold text-sm cursor-pointer group"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Chat on WhatsApp</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#4EECE0] light:text-[#057D74]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => onSelectNav(item.key)}
                    className="group inline-flex items-center gap-1.5 text-[14.5px] text-[#C6DCE4] hover:text-[#52EEE1] light:text-[#2B4B5B] light:hover:text-[#057D74] transition-colors cursor-pointer"
                  >
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                      {item.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#4EECE0] light:text-[#057D74]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(svc.id)}
                    className="group inline-flex items-center text-[14.5px] text-[#C6DCE4] hover:text-[#52EEE1] light:text-[#2B4B5B] light:hover:text-[#057D74] transition-colors cursor-pointer text-left"
                  >
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                      {svc.title}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Inquiry */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#4EECE0] light:text-[#057D74]">
              Get Started
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectNav('book')}
                  className="group inline-flex items-center gap-1 text-[14.5px] text-[#52EEE1] hover:text-[#86FAF2] light:text-[#057D74] light:hover:text-[#045E57] font-medium transition-colors cursor-pointer text-left"
                >
                  <span>Select Package &amp; Book</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectNav('contact')}
                  className="group inline-flex items-center text-[14.5px] text-[#C6DCE4] hover:text-[#52EEE1] light:text-[#2B4B5B] light:hover:text-[#057D74] transition-colors cursor-pointer text-left"
                >
                  <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                    Send a Project Inquiry
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onOpenWhatsApp('I would like to schedule a GrowthAxis discovery call')
                  }
                  className="group inline-flex items-center gap-1 text-[14.5px] text-[#C6DCE4] hover:text-[#52EEE1] light:text-[#2B4B5B] light:hover:text-[#057D74] transition-colors cursor-pointer text-left"
                >
                  <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                    WhatsApp Consultation
                  </span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Tagline Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-[#8EAAB6] light:text-[#527282]">
          <p>© {new Date().getFullYear()} GrowthAxis. All rights reserved.</p>
          <p className="font-medium tracking-[0.06em] text-[#4EECE0] light:text-[#057D74]">
            Plan • Create • Grow
          </p>
        </div>
      </div>
    </footer>
  );
};
