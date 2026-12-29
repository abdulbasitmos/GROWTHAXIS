import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Loader2,
  RefreshCw,
  Send,
} from 'lucide-react';
import {
  FAQS,
  NavKey,
  SERVICES,
  ServiceId,
  WHATSAPP_DISPLAY_NUMBER,
} from '../data/siteContent';
import {
  EmailDeliveryStatus,
  sendContactInquiryEmail,
} from '../utils/emailDelivery';
import { WhatsAppIcon } from './Icons';
import { PageHero, SectionEyebrow } from './PagePrimitives';
import { SpotlightSurface } from './MotionPrimitives';
import {
  DynamicVisualScene,
  DynamicVisualStage,
} from './DynamicVisualStage';

interface ContactPageProps {
  onOpenWhatsApp: (preset?: string) => void;
  onSelectNav?: (key: NavKey) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onOpenWhatsApp,
  onSelectNav,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [selectedServices, setSelectedServices] = useState<ServiceId[]>([
    'business-growth',
  ]);
  const [goal, setGoal] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deliveryStatus, setDeliveryStatus] =
    useState<EmailDeliveryStatus | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [focusedSceneId, setFocusedSceneId] = useState<string>('direct-hub');
  const [userLockedScene, setUserLockedScene] = useState(false);

  const toggleService = (id: ServiceId) => {
    setSelectedServices((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
    setFocusedSceneId(id);
    setUserLockedScene(true);
  };

  const selectedServiceNames = SERVICES.filter((s) =>
    selectedServices.includes(s.id)
  )
    .map((s) => s.title)
    .join(', ');

  const contactScenes: DynamicVisualScene[] = useMemo(() => {
    const baseScene: DynamicVisualScene = {
      id: 'direct-hub',
      image: '/images/contact-studio-connect.jpg',
      imageAlt: '3D emerald chat speech bubble and glowing cyan message wave',
      badge: submitted ? 'INQUIRY LOGGED · NEXT STEPS' : 'DIRECT ACCESS · WHATSAPP & BRIEF',
      headline: submitted
        ? 'Your Brief Is Ready With GrowthAxis'
        : 'Fast, Direct Project Conversations',
      caption: submitted
        ? `Selected focus: ${selectedServiceNames}`
        : 'Share a project brief or message our strategists directly on WhatsApp.',
      tags: ['WhatsApp Direct', 'Brief Review', 'Discovery Call'],
      accent: 'emerald',
    };

    const serviceScenes: DynamicVisualScene[] = SERVICES.map((svc) => ({
      id: svc.id,
      image: svc.showcaseImage,
      imageAlt: svc.showcaseAlt,
      badge: `INQUIRY FOCUS · ${svc.stageBadge}`,
      headline: svc.title,
      caption: svc.stageCaption,
      tags: svc.deliverables.slice(0, 2),
      accent: svc.accentTone,
    }));

    return [baseScene, ...serviceScenes];
  }, [submitted, selectedServiceNames]);

  const briefWhatsappText = `Hi GrowthAxis! My name is ${name || 'there'}${
    company ? ` (${company})` : ''
  }. Services of interest: ${selectedServiceNames}. Details: ${
    goal || 'Looking to discuss digital growth solutions.'
  }`;

  const dispatchInquiryEmail = async () => {
    setIsSubmitting(true);
    const result = await sendContactInquiryEmail({
      name,
      email,
      company,
      services: selectedServiceNames,
      goal,
      honeypot,
    });
    setDeliveryStatus(result.status);
    setSubmitted(true);
    setFocusedSceneId('direct-hub');
    setIsSubmitting(false);
  };

  return (
    <div>
      <PageHero
        badge="Contact Us"
        title="Let’s Plan, Create &"
        highlight="Grow Together."
        description="Share your goals using the inquiry form below or start a direct WhatsApp conversation with the GrowthAxis team."
        visualStage={
          <DynamicVisualStage
            scenes={contactScenes}
            activeId={userLockedScene ? focusedSceneId : undefined}
            onSelectScene={(id) => {
              setFocusedSceneId(id);
              setUserLockedScene(true);
            }}
            pauseAutoCycle={userLockedScene}
            autoAdvanceMs={4600}
            variant="hero"
          />
        }
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[52px] xl:px-[68px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Direct WhatsApp & Process */}
            <div className="lg:col-span-5 space-y-5">
              {/* Instant WhatsApp Card */}
              <SpotlightSurface
                spotColor="rgba(22, 196, 124, 0.2)"
                className="rounded-[22px] border border-[#16C47C]/40 bg-gradient-to-br from-[#06383B]/85 to-[#03202E]/95 p-6 sm:p-7 shadow-[0_16px_44px_rgba(14,196,120,0.14)] light:border-[#10B981]/35 light:from-[#ECFBF4] light:to-white light:shadow-[0_14px_36px_rgba(16,185,129,0.10)]"
              >
                <div
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#66F4B4]/45 light:via-[#10B981]/40 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative z-10">
                  <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#66F4B4] light:text-[#057A4B]">
                    Direct Messaging
                  </span>
                  <h2 className="mt-2.5 text-[22px] font-bold text-white light:text-[#082433]">
                    Chat With Us on WhatsApp
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#CDE3E8] light:text-[#355464]">
                    Prefer a direct conversation? Open our WhatsApp concierge on{' '}
                    <span className="text-white light:text-[#082433] font-medium light:font-semibold whitespace-nowrap">
                      {WHATSAPP_DISPLAY_NUMBER}
                    </span>{' '}
                    to tell us what you are looking to build or improve.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenWhatsApp()}
                    className="ga-whatsapp-btn mt-5 w-full h-[48px] px-6 rounded-full text-white font-semibold text-sm inline-flex items-center justify-center gap-2.5 cursor-pointer group"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    <span>Open WhatsApp Chat</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </SpotlightSurface>

              {/* What Happens Next with Live Team Preview */}
              <SpotlightSurface
                spotColor="rgba(54, 250, 230, 0.14)"
                className="ga-glass-panel rounded-[22px] overflow-hidden"
              >
                <div className="relative h-[138px] overflow-hidden border-b border-white/[0.08] light:border-[#0B4256]/10">
                  <img
                    src="/images/about-team-strategy.jpg"
                    alt="GrowthAxis team reviewing digital strategy and analytics"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#031B28] via-[#031B28]/45 to-transparent light:from-[#06202E]/75 light:via-transparent" />
                  <div className="absolute inset-x-5 bottom-3 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.09em] text-[#4EECE0] light:text-[#86FAF2]">
                      What Happens Next
                    </span>
                    <span className="text-[11px] font-medium text-[#D6ECF2] light:text-white">
                      3-Step Review
                    </span>
                  </div>
                </div>

                <div className="relative z-10 p-6">
                  <ol className="space-y-3.5 text-sm">
                    {[
                      'We review your business context, goals, and current digital challenges.',
                      'We follow up to schedule an introductory conversation or clarify details.',
                      'Together we outline a focused plan aligned with your priorities.',
                    ].map((step, i) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 text-[#CFE3EA] light:text-[#335364]"
                      >
                        <span className="ga-step-circle w-7 h-7 rounded-full text-[#7EF9F6] light:text-[#057D74] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                  {onSelectNav && (
                    <div className="mt-5 pt-4 border-t border-white/[0.08] light:border-[#0B4256]/10">
                      <button
                        type="button"
                        onClick={() => onSelectNav('book')}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#52EEE1] hover:text-[#86FAF2] light:text-[#057D74] light:hover:text-[#045E57] transition-colors cursor-pointer group"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Prefer to pick a package &amp; time slot? Go to Book Us</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  )}
                </div>
              </SpotlightSurface>
            </div>

            {/* Right Column: Project Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-[24px] border border-[#4AE6D8]/30 bg-gradient-to-b from-[#062C3E]/90 to-[#031B28]/95 p-6 sm:p-9 shadow-[0_20px_56px_rgba(0,10,18,0.48)] light:border-[#0B4256]/14 light:from-white light:to-[#F8FBFD] light:shadow-[0_18px_46px_rgba(8,42,58,0.08)]">
                <div
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#52EEE1]/45 light:via-[#06948A]/30 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                {submitted ? (
                  <div className="py-8 text-center space-y-5">
                    <div
                      className={`ga-check-bounce mx-auto w-14 h-14 rounded-full flex items-center justify-center ${
                        deliveryStatus === 'sent'
                          ? 'bg-[#16C47C]/20 border border-[#36FAE6]/45 text-[#36FAE6] shadow-[0_0_26px_rgba(54,250,230,0.28)] light:bg-[#10B981]/15 light:border-[#10B981]/40 light:text-[#057A4B] light:shadow-none'
                          : 'bg-[#F8D477]/15 border border-[#F8D477]/45 text-[#F8D477] light:bg-[#FEF3C7] light:border-[#D97706]/35 light:text-[#B45309]'
                      }`}
                    >
                      {deliveryStatus === 'sent' ? (
                        <CheckCircle2 className="w-8 h-8" />
                      ) : (
                        <AlertCircle className="w-8 h-8" />
                      )}
                    </div>

                    <div>
                      <h2 className="text-2xl sm:text-3xl font-bold text-white light:text-[#082433]">
                        {deliveryStatus === 'sent'
                          ? `Inquiry Sent${name ? `, ${name}` : ''}!`
                          : `Inquiry Prepared${name ? `, ${name}` : ''}`}
                      </h2>

                      {deliveryStatus === 'sent' && (
                        <p className="mt-2 text-[15px] text-[#CBE3EA] light:text-[#355464] max-w-md mx-auto">
                          Your message has been delivered to our team, and we will follow up via{' '}
                          <span className="text-white light:text-[#082433] font-semibold">
                            {email}
                          </span>
                          . You can also message us on WhatsApp anytime.
                        </p>
                      )}

                      {deliveryStatus === 'not-configured' && (
                        <p className="mt-2 text-[14.5px] text-[#E6DEC5] light:text-[#7C520B] max-w-md mx-auto">
                          Automated email dispatch is not enabled on this server yet. Please use <strong>Send via WhatsApp</strong> below so our team receives your message right away.
                        </p>
                      )}

                      {deliveryStatus === 'error' && (
                        <p className="mt-2 text-[14.5px] text-[#E6DEC5] light:text-[#7C520B] max-w-md mx-auto">
                          Direct email delivery could not complete right now. Please click <strong>Send via WhatsApp</strong> below or retry email delivery.
                        </p>
                      )}
                    </div>

                    <div className="max-w-lg mx-auto rounded-2xl bg-[#021722]/85 border border-white/10 light:bg-[#F4F9FB] light:border-[#0B4256]/12 p-5 text-left text-sm space-y-2">
                      <div>
                        <span className="text-[#8BB7C5] light:text-[#527282]">
                          Services of Interest:{' '}
                        </span>
                        <span className="text-white light:text-[#082433] font-medium">
                          {selectedServiceNames}
                        </span>
                      </div>
                      {company && (
                        <div>
                          <span className="text-[#8BB7C5] light:text-[#527282]">
                            Company / Website:{' '}
                          </span>
                          <span className="text-white light:text-[#082433] font-medium">
                            {company}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenWhatsApp(briefWhatsappText)}
                        className="ga-whatsapp-btn inline-flex items-center gap-2.5 h-[46px] px-6 rounded-full text-white font-semibold text-sm cursor-pointer"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Send via WhatsApp</span>
                      </button>

                      {deliveryStatus !== 'sent' && (
                        <button
                          type="button"
                          disabled={isSubmitting}
                          onClick={dispatchInquiryEmail}
                          className="ga-outline-btn inline-flex items-center gap-2 h-[46px] px-5 rounded-full text-sm font-medium text-[#EAF8FB] light:text-[#082433] cursor-pointer disabled:opacity-60"
                        >
                          {isSubmitting ? (
                            <Loader2 className="w-4 h-4 animate-spin text-[#4EECE0] light:text-[#057D74]" />
                          ) : (
                            <RefreshCw className="w-4 h-4 text-[#4EECE0] light:text-[#057D74]" />
                          )}
                          <span>Retry Email Send</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="ga-outline-btn h-[46px] px-5 rounded-full text-sm font-medium text-[#EAF8FB] light:text-[#082433] cursor-pointer"
                      >
                        Edit Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    id="ga-contact-form"
                    onSubmit={(e) => {
                      e.preventDefault();
                      void dispatchInquiryEmail();
                    }}
                    className="space-y-5"
                  >
                    <div>
                      <SectionEyebrow label="PROJECT INQUIRY" />
                      <h2 className="mt-2.5 text-[24px] sm:text-[28px] font-bold text-white light:text-[#082433]">
                        Tell Us About Your Goals
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="text-xs font-medium text-[#9CC7D4] light:text-[#2E4F5F]">
                          Your Name *
                        </span>
                        <input
                          type="text"
                          name="name"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your full name"
                          className="ga-input mt-1.5 w-full rounded-xl border border-white/15 bg-[#021722] px-4 py-3 text-sm text-white placeholder-[#628592] light:border-[#0B4256]/18 light:bg-[#F8FBFD] light:text-[#082433] light:placeholder-[#7A98A6]"
                        />
                      </label>

                      <label className="block">
                        <span className="text-xs font-medium text-[#9CC7D4] light:text-[#2E4F5F]">
                          Work Email *
                        </span>
                        <input
                          type="email"
                          name="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="ga-input mt-1.5 w-full rounded-xl border border-white/15 bg-[#021722] px-4 py-3 text-sm text-white placeholder-[#628592] light:border-[#0B4256]/18 light:bg-[#F8FBFD] light:text-[#082433] light:placeholder-[#7A98A6]"
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span className="text-xs font-medium text-[#9CC7D4] light:text-[#2E4F5F]">
                        Company Name or Website (Optional)
                      </span>
                      <input
                        type="text"
                        name="company"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="https://yourcompany.com"
                        className="ga-input mt-1.5 w-full rounded-xl border border-white/15 bg-[#021722] px-4 py-3 text-sm text-white placeholder-[#628592] light:border-[#0B4256]/18 light:bg-[#F8FBFD] light:text-[#082433] light:placeholder-[#7A98A6]"
                      />
                    </label>

                    <div>
                      <span className="block text-xs font-medium text-[#9CC7D4] light:text-[#2E4F5F] mb-2">
                        Which Services Are You Interested In?
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {SERVICES.map((svc) => {
                          const active = selectedServices.includes(svc.id);
                          return (
                            <button
                              key={svc.id}
                              type="button"
                              onClick={() => toggleService(svc.id)}
                              className={`px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-semibold border transition-all cursor-pointer ${
                                active
                                  ? 'border-[#36FAE6] bg-[#36FAE6]/15 text-[#98FCF3] light:border-[#06897F] light:bg-[#E5F7F5] light:text-[#046C64]'
                                  : 'border-white/12 bg-[#021722]/75 text-[#C5DCE4] hover:border-white/30 light:border-[#0B4256]/15 light:bg-[#F4F9FB] light:text-[#2C4D5D] light:hover:border-[#0B4256]/35'
                              }`}
                            >
                              {svc.title}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <label className="block">
                      <span className="text-xs font-medium text-[#9CC7D4] light:text-[#2E4F5F]">
                        How Can We Help? *
                      </span>
                      <textarea
                        rows={4}
                        name="goal"
                        required
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        placeholder="Tell us about your website, app, social media, or business growth goals..."
                        className="ga-input mt-1.5 w-full rounded-xl border border-white/15 bg-[#021722] px-4 py-3 text-sm text-white placeholder-[#628592] light:border-[#0B4256]/18 light:bg-[#F8FBFD] light:text-[#082433] light:placeholder-[#7A98A6]"
                      />
                    </label>

                    <input
                      type="text"
                      name="_honey"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      className="hidden"
                    />

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onOpenWhatsApp(briefWhatsappText)}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#52EEE1] light:text-[#057D74] hover:underline cursor-pointer"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Or send directly via WhatsApp</span>
                      </button>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="ga-whatsapp-btn inline-flex items-center gap-2.5 h-[48px] px-7 rounded-full text-white font-semibold text-sm cursor-pointer disabled:opacity-70 disabled:cursor-wait"
                      >
                        {isSubmitting ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Send className="w-4 h-4" />
                        )}
                        <span>{isSubmitting ? 'Sending Inquiry...' : 'Send Inquiry'}</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Practical FAQ Accordion (only on Contact Us) */}
          <div className="mt-14 pt-12 border-t border-white/[0.08] light:border-[#0B4256]/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <SectionEyebrow label="FREQUENT QUESTIONS" />
              <h2 className="mt-3 text-[24px] sm:text-[30px] font-bold leading-[1.2] text-white light:text-[#082433]">
                Common Questions
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#C2D9E2] light:text-[#355464]">
                Helpful answers before getting started. If you have a specific question, reach out directly on WhatsApp.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={faq.question}
                    className={`rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? 'border-[#4AE6D8]/45 bg-[#063245]/75 shadow-[0_12px_32px_rgba(0,14,24,0.34)] light:border-[#06948A]/38 light:bg-white light:shadow-[0_12px_30px_rgba(8,42,58,0.08)]'
                        : 'border-white/10 bg-[#042333]/65 hover:border-white/25 hover:bg-[#052B3F]/75 light:border-[#0B4256]/12 light:bg-white/85 light:hover:border-[#0B4256]/28 light:hover:bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-[15.5px] font-semibold text-white light:text-[#082433]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#4EECE0] light:text-[#057D74] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div className="ga-accordion-body" data-open={isOpen}>
                      <div className="ga-accordion-inner">
                        <div className="px-5 pb-4 text-[14px] leading-[1.65] text-[#C8DEE6] light:text-[#355464]">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
