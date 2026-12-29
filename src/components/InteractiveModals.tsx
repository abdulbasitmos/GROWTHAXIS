import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, ExternalLink, Play, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  WHATSAPP_DISPLAY_NUMBER,
  WHATSAPP_PRESETS,
} from '../data/siteContent';
import { BrandMark } from './BrandLogo';
import { WhatsAppIcon } from './Icons';
import {
  DynamicVisualScene,
  DynamicVisualStage,
} from './DynamicVisualStage';

const STORY_SCENES: DynamicVisualScene[] = [
  {
    id: 'story-plan',
    image: '/images/about-pillar-plan.jpg',
    imageAlt: 'Glowing cyan roadmap nodes along an upward translucent glass track',
    badge: '01 · PLAN',
    headline: 'Diagnose Challenges Before Building',
    caption: 'We map audience friction, brand messaging, and digital opportunities into a clear roadmap.',
    tags: ['Channel Audit', 'Goals', 'Roadmap'],
    accent: 'cyan',
  },
  {
    id: 'story-create',
    image: '/images/about-pillar-create.jpg',
    imageAlt: 'Angled dark-glass laptop and floating smartphone displaying modular UI blocks',
    badge: '02 · CREATE',
    headline: 'Design & Engineer With Precision',
    caption: 'Modern websites, custom apps, and brand content built for trust, speed, and usability.',
    tags: ['UI/UX Craft', 'Web & Mobile', 'Brand Content'],
    accent: 'indigo',
  },
  {
    id: 'story-grow',
    image: '/images/about-pillar-grow.jpg',
    imageAlt: 'Luminous emerald and gold waves rising beside crystal progress bars',
    badge: '03 · GROW',
    headline: 'Turn Traffic Into Lasting Growth',
    caption: 'Integrated marketing, conversion tuning, and WhatsApp lead flows working as one system.',
    tags: ['Campaigns', 'Conversions', 'Scale'],
    accent: 'gold',
  },
];

export type ActiveModal =
  | null
  | { type: 'whatsapp'; preset?: string }
  | { type: 'story' };

interface InteractiveModalsProps {
  modal: ActiveModal;
  onClose: () => void;
  onOpenWhatsApp: (preset?: string) => void;
}

export const InteractiveModals: React.FC<InteractiveModalsProps> = ({
  modal,
  onClose,
  onOpenWhatsApp,
}) => {
  const [message, setMessage] = useState(WHATSAPP_PRESETS[0]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (modal?.type === 'whatsapp') {
      setMessage(modal.preset || WHATSAPP_PRESETS[0]);
      setCopied(false);
    }
  }, [modal]);

  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [modal, onClose]);

  if (!modal) return null;

  const fullGreeting = `Hi GrowthAxis team! ${message}`;
  const whatsappUrl = buildWhatsAppUrl(fullGreeting);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullGreeting);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="ga-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#01121B]/82 light:bg-[#082433]/45 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="ga-modal-panel relative w-full max-w-[600px] max-h-[88vh] overflow-y-auto rounded-[24px] border border-[#4AECE0]/35 bg-gradient-to-b from-[#062B3D] to-[#031B28] p-6 sm:p-8 shadow-[0_28px_80px_rgba(0,0,0,0.75),0_0_40px_rgba(54,250,230,0.08)] text-white light:border-[#0B4256]/15 light:from-white light:to-[#F8FBFD] light:text-[#082433] light:shadow-[0_28px_72px_rgba(8,42,58,0.22)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-5 right-5 w-9 h-9 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] flex items-center justify-center text-[#D6E8EE] hover:text-white light:border-[#0B4256]/15 light:bg-[#F4F9FB] light:text-[#335364] light:hover:bg-[#E5EFF4] light:hover:text-[#082433] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* WhatsApp Launcher Modal */}
        {modal.type === 'whatsapp' && (
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#16C47C]/15 border border-[#16C47C]/35 text-[#4DF2A9] light:bg-[#10B981]/12 light:border-[#10B981]/30 light:text-[#057A4B] text-xs font-semibold tracking-wide uppercase">
              <WhatsAppIcon className="w-3.5 h-3.5" />
              Direct GrowthAxis Concierge
            </div>
            <h3 className="mt-3 text-2xl font-bold tracking-tight">
              Chat with GrowthAxis on WhatsApp
            </h3>
            <p className="mt-1.5 text-sm text-[#B8D2DC] light:text-[#355464]">
              Pick a quick topic or customize your message to connect directly with our team on{' '}
              <span className="text-[#98FCF3] light:text-[#057D74] font-medium">
                {WHATSAPP_DISPLAY_NUMBER}
              </span>
              .
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {WHATSAPP_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setMessage(preset)}
                  className={`text-left text-xs sm:text-[13px] px-3 py-2 rounded-xl border transition-colors cursor-pointer ${
                    message === preset
                      ? 'border-[#36FAE6] bg-[#36FAE6]/15 text-[#98FCF3] light:border-[#06897F] light:bg-[#E5F7F5] light:text-[#046C64]'
                      : 'border-white/12 bg-white/[0.04] text-[#D2E4EA] hover:border-white/30 light:border-[#0B4256]/15 light:bg-[#F4F9FB] light:text-[#2C4D5D] light:hover:border-[#0B4256]/35'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>

            <label className="block mt-5">
              <span className="text-xs font-medium uppercase tracking-wider text-[#8FC5D2] light:text-[#3A5B6B]">
                Your Message
              </span>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="ga-input mt-2 w-full rounded-xl border border-white/15 bg-[#021722] px-4 py-3 text-sm text-white placeholder-[#6D8D99] light:border-[#0B4256]/18 light:bg-[#F8FBFD] light:text-[#082433] light:placeholder-[#7A98A6]"
              />
            </label>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A9CAD6] hover:text-white light:text-[#4B6B7B] light:hover:text-[#082433] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#36FAE6] light:text-[#057D74]" />
                    <span className="text-[#36FAE6] light:text-[#057D74]">
                      Message copied!
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy message text</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-full text-sm text-[#B8D2DC] hover:text-white light:text-[#4B6B7B] light:hover:text-[#082433] cursor-pointer"
                >
                  Cancel
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ga-whatsapp-btn inline-flex items-center gap-2.5 h-[46px] px-6 rounded-full text-white font-semibold text-sm"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Open WhatsApp Chat</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Watch Our Story Modal */}
        {modal.type === 'story' && (
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#36FAE6]/12 border border-[#36FAE6]/30 text-[#66F4E7] light:bg-[#E5F7F5] light:border-[#06948A]/28 light:text-[#057D74] text-xs font-semibold uppercase tracking-wider">
              <Play className="w-3.5 h-3.5 fill-current" />
              About GrowthAxis
            </div>
            <h3 className="mt-3 text-2xl font-bold tracking-tight">
              Plan · Create · Grow — Our Story
            </h3>
            <p className="mt-1.5 text-sm text-[#C1D8E0] light:text-[#355464]">
              How GrowthAxis helps businesses address digital challenges with coordinated strategy and execution.
            </p>

            {/* Interactive Story Stage */}
            <div className="mt-5 space-y-4">
              <DynamicVisualStage
                scenes={STORY_SCENES}
                autoAdvanceMs={4200}
                variant="hero"
              />

              <div className="rounded-2xl border border-[#36FAE6]/20 bg-[#021621]/75 px-5 py-4 light:border-[#06948A]/20 light:bg-[#F0F7F9] flex items-center gap-4">
                <BrandMark className="w-10 h-10 shrink-0" />
                <p className="text-[13.5px] font-medium text-[#E4F3F7] light:text-[#082433] leading-relaxed">
                  “Every business has untapped digital potential — our focus is unlocking it with clear strategy, modern engineering, and dedicated execution.”
                </p>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() =>
                  onOpenWhatsApp(
                    'I would like to discuss how GrowthAxis can support my business'
                  )
                }
                className="ga-whatsapp-btn inline-flex items-center gap-2.5 h-[44px] px-6 rounded-full text-white font-semibold text-sm cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
