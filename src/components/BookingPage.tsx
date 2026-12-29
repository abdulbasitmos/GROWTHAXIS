import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  MessageSquare,
  PhoneCall,
  Plus,
  RefreshCw,
  Video,
} from 'lucide-react';
import {
  BOOKING_MEETING_FORMATS,
  BOOKING_PACKAGES,
  BOOKING_TIME_SLOTS,
  BrandTheme,
  MeetingFormatId,
  NavKey,
  PACKAGE_ADDONS,
  PackageId,
} from '../data/siteContent';
import {
  EmailDeliveryStatus,
  sendBookingRequestEmail,
} from '../utils/emailDelivery';
import { WhatsAppIcon } from './Icons';
import { SpotlightSurface } from './MotionPrimitives';
import { SectionEyebrow } from './PagePrimitives';
import {
  DynamicVisualScene,
  DynamicVisualStage,
} from './DynamicVisualStage';

interface BookingPageProps {
  initialPackageId?: PackageId | null;
  onOpenWhatsApp: (preset?: string) => void;
  onSelectNav: (key: NavKey) => void;
}

type BookingStep = 1 | 2 | 3;

interface DayOption {
  iso: string;
  weekday: string;
  dayMonth: string;
}

const packageSpotColor = (theme: BrandTheme) => {
  switch (theme) {
    case 'social':
      return 'rgba(54, 250, 230, 0.16)';
    case 'web':
      return 'rgba(130, 120, 255, 0.18)';
    case 'growth':
      return 'rgba(248, 212, 119, 0.16)';
  }
};

const formatIsoDate = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const formatHumanDate = (iso: string): string => {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const getUpcomingBusinessDays = (count = 6): DayOption[] => {
  const result: DayOption[] = [];
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);

  while (result.length < count) {
    cursor.setDate(cursor.getDate() + 1);
    const day = cursor.getDay();
    if (day === 0 || day === 6) continue;
    result.push({
      iso: formatIsoDate(cursor),
      weekday: cursor.toLocaleDateString('en-US', { weekday: 'short' }),
      dayMonth: cursor.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
    });
  }
  return result;
};

const formatIcon = (id: MeetingFormatId) => {
  switch (id) {
    case 'video':
      return <Video className="w-4 h-4 shrink-0" />;
    case 'whatsapp-call':
      return <PhoneCall className="w-4 h-4 shrink-0" />;
    case 'whatsapp-chat':
      return <MessageSquare className="w-4 h-4 shrink-0" />;
  }
};

const STEPS: {
  id: BookingStep;
  title: string;
  shortTitle: string;
  subtitle: string;
}[] = [
  { id: 1, title: 'Select Package', shortTitle: 'Package', subtitle: 'Choose what you need' },
  { id: 2, title: 'Date & Time', shortTitle: 'Schedule', subtitle: 'Pick your slot' },
  { id: 3, title: 'Your Details', shortTitle: 'Details', subtitle: 'Confirm booking' },
];

export const BookingPage: React.FC<BookingPageProps> = ({
  initialPackageId,
  onOpenWhatsApp,
  onSelectNav,
}) => {
  const workspaceTopRef = useRef<HTMLDivElement>(null);
  const upcomingDays = useMemo(() => getUpcomingBusinessDays(6), []);
  const minDateIso = upcomingDays[0]?.iso || formatIsoDate(new Date());

  const userTimezone = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Time';
    } catch {
      return 'Local Time';
    }
  }, []);

  const [step, setStep] = useState<BookingStep>(1);
  const [selectedPackageId, setSelectedPackageId] = useState<PackageId>(
    initialPackageId || 'integrated-growth'
  );
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [showAddons, setShowAddons] = useState(false);

  const [selectedDateIso, setSelectedDateIso] = useState<string>(minDateIso);
  const [selectedTime, setSelectedTime] = useState<string>(BOOKING_TIME_SLOTS[1]);
  const [meetingFormat, setMeetingFormat] = useState<MeetingFormatId>('video');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deliveryStatus, setDeliveryStatus] =
    useState<EmailDeliveryStatus | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (initialPackageId) {
      setSelectedPackageId(initialPackageId);
      setStep(1);
      setConfirmed(false);
    }
  }, [initialPackageId]);

  const selectedPackage =
    BOOKING_PACKAGES.find((pkg) => pkg.id === selectedPackageId) ||
    BOOKING_PACKAGES[3];

  const selectedFormatObj =
    BOOKING_MEETING_FORMATS.find((f) => f.id === meetingFormat) ||
    BOOKING_MEETING_FORMATS[0];

  const formattedDate = useMemo(
    () => formatHumanDate(selectedDateIso),
    [selectedDateIso]
  );

  const summaryStageScenes: DynamicVisualScene[] = useMemo(() => {
    if (step === 1) {
      return [
        {
          id: 'step-1-package',
          image: '/images/about-pillar-plan.jpg',
          imageAlt: 'Strategic roadmap timeline leading into your GrowthAxis consultation',
          badge: 'STEP 1 · SELECTED PACKAGE',
          headline: selectedPackage.title,
          caption: selectedPackage.bestFor,
          accent: selectedPackage.accentTone,
        },
      ];
    }

    if (step === 2) {
      return [
        {
          id: 'schedule-slot',
          image: '/images/booking-consultation.jpg',
          imageAlt: 'Translucent glass calendar and video consultation icon on dark teal stage',
          badge: 'STEP 2 · CONSULTATION SLOT',
          headline: `${formattedDate} · ${selectedTime}`,
          caption: `${selectedFormatObj.label} — ${selectedFormatObj.detail}`,
          accent: 'emerald',
        },
      ];
    }

    return [
      {
        id: 'confirm-ready',
        image: '/images/contact-studio-connect.jpg',
        imageAlt: '3D emerald chat bubble and luminous message wave',
        badge: 'STEP 3 · READY TO CONFIRM',
        headline: `${selectedPackage.shortLabel}`,
        caption: `Reserved for ${formattedDate} at ${selectedTime} via ${selectedFormatObj.label}.`,
        accent: selectedPackage.accentTone,
      },
    ];
  }, [
    step,
    formattedDate,
    selectedTime,
    selectedFormatObj,
    selectedPackage,
  ]);

  const goToStep = (nextStep: BookingStep) => {
    setFormError(null);
    setStep(nextStep);
    if (workspaceTopRef.current) {
      const top =
        workspaceTopRef.current.getBoundingClientRect().top + window.scrollY - 96;
      if (window.scrollY > top) {
        window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
      }
    }
  };

  const toggleAddon = (addon: string) => {
    setSelectedAddons((prev) =>
      prev.includes(addon) ? prev.filter((item) => item !== addon) : [...prev, addon]
    );
  };

  const bookingSummaryText = [
    `I would like to confirm a GrowthAxis booking${bookingRef ? ` (Ref: ${bookingRef})` : ''}:`,
    `• Package: ${selectedPackage.title}`,
    selectedAddons.length > 0
      ? `• Custom Add-Ons: ${selectedAddons.join(', ')}`
      : null,
    `• Preferred Slot: ${formattedDate} at ${selectedTime} (${userTimezone})`,
    `• Format: ${selectedFormatObj.label}`,
    fullName ? `• Name: ${fullName}` : null,
    email ? `• Email: ${email}` : null,
    phone ? `• Phone/WhatsApp: ${phone}` : null,
    company ? `• Business/Website: ${company}` : null,
    notes ? `• Goals: ${notes}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const dispatchBookingEmail = async (refCode: string) => {
    setIsSubmitting(true);
    const result = await sendBookingRequestEmail({
      bookingRef: refCode,
      packageTitle: selectedPackage.title,
      packageSummary: selectedPackage.shortLabel,
      addons: selectedAddons,
      preferredDate: formattedDate,
      preferredTime: selectedTime,
      timezone: userTimezone,
      meetingFormat: selectedFormatObj.label,
      name: fullName,
      email,
      phone,
      company,
      notes,
      honeypot,
    });
    setDeliveryStatus(result.status);
    setConfirmed(true);
    setCopiedSummary(false);
    setIsSubmitting(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone) {
      setFormError('Please enter your name, email, and phone/WhatsApp number.');
      return;
    }

    setFormError(null);
    const randomCode = Date.now().toString(36).toUpperCase().slice(-5);
    const refCode = `GA-${randomCode}`;
    setBookingRef(refCode);
    void dispatchBookingEmail(refCode);
  };

  const handleCopyBooking = async () => {
    try {
      await navigator.clipboard.writeText(bookingSummaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleResetNewBooking = () => {
    setConfirmed(false);
    setStep(1);
    setDeliveryStatus(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div>
      {/* Compact Header & Step Progress */}
      <section className="relative z-20 pt-7 sm:pt-10 pb-7 border-b border-white/[0.06] light:border-[#0B4256]/10">
        <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[52px] xl:px-[68px]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div
                className="ga-hero-stagger inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#074B4F]/68 border border-[#4AE6D8]/35 backdrop-blur-sm light:bg-[#E5F7F5] light:border-[#06948A]/28"
                style={{ animationDelay: '30ms' }}
              >
                <span
                  className="w-2 h-2 rounded-full bg-[#36FAE6] shadow-[0_0_8px_#36FAE6] light:bg-[#06948A] light:shadow-none"
                  aria-hidden="true"
                />
                <span className="text-[12.5px] font-medium text-[#98F6EE] light:text-[#056D65]">
                  Book Us
                </span>
              </div>

              <h1
                className="ga-hero-stagger mt-3 text-[30px] sm:text-[40px] lg:text-[44px] font-bold leading-[1.1] tracking-[-0.025em] text-white light:text-[#082433]"
                style={{ animationDelay: '90ms' }}
              >
                Book Your Package in{' '}
                <span className="ga-text-gradient">3 Simple Steps.</span>
              </h1>
              <p
                className="ga-hero-stagger mt-2.5 text-[15px] sm:text-[16.5px] leading-[1.55] text-[#CEE1E8] light:text-[#355464]"
                style={{ animationDelay: '150ms' }}
              >
                Select the package that fits your goal, pick a convenient time, and confirm your booking.
              </p>
            </div>

            {/* Clean Stepper Bar */}
            {!confirmed && (
              <nav
                aria-label="Booking steps"
                className="ga-hero-stagger grid grid-cols-3 gap-2 sm:gap-3 w-full lg:w-auto lg:min-w-[470px]"
                style={{ animationDelay: '200ms' }}
              >
                {STEPS.map((item) => {
                  const isActive = step === item.id;
                  const isCompleted = step > item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goToStep(item.id)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`text-left rounded-2xl px-3 sm:px-4 py-2.5 sm:py-3 border transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'border-[#36FAE6]/70 bg-[#073A4C]/90 shadow-[0_0_24px_rgba(54,250,230,0.16)] light:border-[#06897F] light:bg-white light:shadow-[0_8px_22px_rgba(6,137,127,0.14)]'
                          : isCompleted
                          ? 'border-[#16C47C]/45 bg-[#042A37]/75 hover:border-[#36FAE6]/55 light:border-[#10B981]/45 light:bg-[#F2FBF7] light:hover:border-[#06897F]'
                          : 'border-white/10 bg-[#031F2D]/65 hover:border-white/25 light:border-[#0B4256]/12 light:bg-white/75 light:hover:border-[#0B4256]/28'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-bold shrink-0 ${
                            isActive
                              ? 'bg-[#36FAE6] text-[#021C29] light:bg-[#06897F] light:text-white'
                              : isCompleted
                              ? 'bg-[#16C47C] text-white'
                              : 'bg-white/10 text-[#A8C8D4] light:bg-[#0B4256]/10 light:text-[#355464]'
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="w-3 h-3 stroke-[2.8]" />
                          ) : (
                            item.id
                          )}
                        </span>
                        <span
                          className={`text-xs sm:text-[13px] font-semibold whitespace-nowrap ${
                            isActive
                              ? 'text-white light:text-[#082433]'
                              : 'text-[#D3E7EE] light:text-[#355464]'
                          }`}
                        >
                          <span className="sm:hidden">{item.shortTitle}</span>
                          <span className="hidden sm:inline">{item.title}</span>
                        </span>
                      </div>
                      <div className="hidden sm:block mt-1 pl-7 text-[11px] text-[#8BB6C4] light:text-[#527282] truncate">
                        {item.subtitle}
                      </div>
                    </button>
                  );
                })}
              </nav>
            )}
          </div>
        </div>
      </section>

      {/* Main Booking Workspace */}
      <section ref={workspaceTopRef} className="py-8 sm:py-11">
        <div className="mx-auto max-w-[1536px] px-5 sm:px-8 lg:px-[52px] xl:px-[68px]">
          {confirmed ? (
            /* Confirmation Card */
            <div className="ga-panel-pop max-w-2xl mx-auto">
              <SpotlightSurface
                spotColor="rgba(54, 250, 230, 0.16)"
                className="rounded-[24px] border border-[#4AE6D8]/35 bg-gradient-to-b from-[#063144]/95 to-[#031C29]/98 overflow-hidden shadow-[0_24px_64px_rgba(0,10,18,0.56)] light:border-[#06948A]/25 light:from-white light:to-[#F8FBFD] light:shadow-[0_20px_54px_rgba(8,42,58,0.10)]"
              >
                <div className="relative h-[145px] w-full overflow-hidden border-b border-white/[0.08] light:border-[#0B4256]/10">
                  <img
                    src="/images/booking-consultation.jpg"
                    alt="Scheduled GrowthAxis consultation preview"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05293A] via-[#05293A]/40 to-transparent light:from-white light:via-white/30" />
                  <div className="absolute left-6 bottom-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#021722]/85 border border-[#36FAE6]/35 backdrop-blur-md text-[11px] font-bold uppercase tracking-[0.08em] text-[#7EF9F6] light:bg-white/95 light:border-[#06948A]/25 light:text-[#057D74]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#36FAE6] light:bg-[#06948A]" />
                    <span>
                      {formattedDate} · {selectedTime}
                    </span>
                  </div>
                </div>

                <div className="p-7 sm:p-10">
                  <div
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#52EEE1]/55 light:via-[#06948A]/35 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 text-center">
                  <div
                    className={`ga-check-bounce mx-auto w-14 h-14 rounded-full flex items-center justify-center ${
                      deliveryStatus === 'sent'
                        ? 'bg-[#16C47C]/20 border border-[#36FAE6]/50 text-[#36FAE6] shadow-[0_0_26px_rgba(54,250,230,0.28)] light:bg-[#10B981]/15 light:border-[#10B981]/40 light:text-[#057A4B] light:shadow-none'
                        : 'bg-[#F8D477]/15 border border-[#F8D477]/45 text-[#F8D477] light:bg-[#FEF3C7] light:border-[#D97706]/35 light:text-[#B45309]'
                    }`}
                  >
                    {deliveryStatus === 'sent' ? (
                      <CheckCircle2 className="w-8 h-8" />
                    ) : (
                      <AlertCircle className="w-8 h-8" />
                    )}
                  </div>

                  {bookingRef && (
                    <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#36FAE6]/12 border border-[#36FAE6]/30 text-xs font-semibold tracking-wider text-[#7EF9F6] light:bg-[#E5F7F5] light:border-[#06948A]/28 light:text-[#056D65]">
                      REFERENCE: {bookingRef}
                    </div>
                  )}

                  <h2 className="mt-3 text-[24px] sm:text-[32px] font-bold text-white light:text-[#082433] leading-tight">
                    {deliveryStatus === 'sent'
                      ? `Booking Confirmed${fullName ? `, ${fullName}` : ''}!`
                      : `Booking Request Prepared${fullName ? `, ${fullName}` : ''}`}
                  </h2>

                  {deliveryStatus === 'sent' && (
                    <p className="mt-2.5 max-w-lg mx-auto text-[14.5px] leading-relaxed text-[#CBE3EA] light:text-[#355464]">
                      We have received your booking request and will follow up via{' '}
                      <span className="text-white light:text-[#082433] font-semibold">
                        {email}
                      </span>{' '}
                      or WhatsApp shortly.
                    </p>
                  )}

                  {deliveryStatus === 'not-configured' && (
                    <p className="mt-2.5 max-w-lg mx-auto text-[14.5px] leading-relaxed text-[#E6DEC5] light:text-[#7C520B]">
                      Automated email dispatch is not enabled on this server yet. Please click <strong>Send on WhatsApp</strong> below so our team receives your booking right away.
                    </p>
                  )}

                  {deliveryStatus === 'error' && (
                    <p className="mt-2.5 max-w-lg mx-auto text-[14.5px] leading-relaxed text-[#E6DEC5] light:text-[#7C520B]">
                      Direct email delivery could not complete right now. Please click <strong>Send on WhatsApp</strong> or <strong>Retry Email Send</strong> below.
                    </p>
                  )}
                </div>

                {/* Clean Confirmation Receipt */}
                <div className="relative z-10 mt-7 rounded-2xl border border-white/12 bg-[#021722]/85 light:border-[#0B4256]/12 light:bg-[#F4F9FB] p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.09em] text-[#4EECE0] light:text-[#057D74]">
                      Package
                    </div>
                    <div className="mt-1 font-semibold text-white light:text-[#082433]">
                      {selectedPackage.title}
                    </div>
                    {selectedAddons.length > 0 && (
                      <div className="mt-1 text-xs text-[#9CC7D4] light:text-[#4B6B7B]">
                        +{selectedAddons.length} focus area
                        {selectedAddons.length > 1 ? 's' : ''}
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.09em] text-[#4EECE0] light:text-[#057D74]">
                      Session Time
                    </div>
                    <div className="mt-1 font-semibold text-white light:text-[#082433]">
                      {formattedDate} • {selectedTime}
                    </div>
                    <div className="mt-0.5 text-xs text-[#9CC7D4] light:text-[#4B6B7B]">
                      {selectedFormatObj.label}
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.09em] text-[#4EECE0] light:text-[#057D74]">
                      Contact
                    </div>
                    <div className="mt-1 text-white light:text-[#082433] font-medium">
                      {fullName}
                    </div>
                    <div className="text-xs text-[#A9C7D2] light:text-[#4B6B7B]">
                      {email} • {phone}
                    </div>
                  </div>

                  {company && (
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.09em] text-[#4EECE0] light:text-[#057D74]">
                        Company / Website
                      </div>
                      <div className="mt-1 text-white light:text-[#082433] break-words">
                        {company}
                      </div>
                    </div>
                  )}

                  {notes && (
                    <div className="sm:col-span-2 pt-3 border-t border-white/[0.08] light:border-[#0B4256]/10">
                      <div className="text-[11px] font-bold uppercase tracking-[0.09em] text-[#4EECE0] light:text-[#057D74]">
                        Project Notes
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#CDE2EA] light:text-[#355464]">
                        {notes}
                      </p>
                    </div>
                  )}
                </div>

                <div className="relative z-10 mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenWhatsApp(bookingSummaryText)}
                    className="ga-whatsapp-btn inline-flex items-center gap-2.5 h-[46px] px-6 rounded-full text-white font-semibold text-sm cursor-pointer group"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>
                      {deliveryStatus === 'sent'
                        ? 'Also Message on WhatsApp'
                        : 'Send on WhatsApp'}
                    </span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>

                  {deliveryStatus !== 'sent' && (
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => void dispatchBookingEmail(bookingRef)}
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
                    onClick={handleCopyBooking}
                    className="ga-outline-btn inline-flex items-center gap-2 h-[46px] px-5 rounded-full text-sm font-medium text-[#EAF8FB] light:text-[#082433] cursor-pointer"
                  >
                    {copiedSummary ? (
                      <>
                        <Check className="w-4 h-4 text-[#36FAE6] light:text-[#057D74]" />
                        <span className="text-[#36FAE6] light:text-[#057D74]">
                          Copied
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#4EECE0] light:text-[#057D74]" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleResetNewBooking}
                    className="px-4 py-2 text-sm text-[#A9C7D2] hover:text-white light:text-[#4B6B7B] light:hover:text-[#082433] transition-colors cursor-pointer"
                  >
                    Book Another Session
                  </button>
                </div>
                </div>
              </SpotlightSurface>
            </div>
          ) : (
            /* Unified 2-Column Interactive Booking Layout */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              {/* Left 8 Columns: Active Step Card */}
              <div className="lg:col-span-8">
                {/* STEP 1: Choose Package */}
                {step === 1 && (
                  <div key="step-1" className="ga-panel-pop space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <SectionEyebrow label="STEP 1 OF 3" />
                        <h2 className="mt-2 text-[22px] sm:text-[26px] font-bold text-white light:text-[#082433]">
                          Choose Your Package
                        </h2>
                      </div>
                      <span className="text-xs text-[#9ABAC5] light:text-[#527282]">
                        Click a package to select it
                      </span>
                    </div>

                    {/* Clean 2x2 Package Selector Grid */}
                    <div
                      role="radiogroup"
                      aria-label="GrowthAxis service packages"
                      className="grid grid-cols-1 md:grid-cols-2 gap-4"
                    >
                      {BOOKING_PACKAGES.map((pkg) => {
                        const isSelected = selectedPackageId === pkg.id;
                        return (
                          <SpotlightSurface
                            key={pkg.id}
                            role="radio"
                            aria-checked={isSelected}
                            tabIndex={0}
                            spotColor={packageSpotColor(pkg.theme)}
                            onClick={() => setSelectedPackageId(pkg.id)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setSelectedPackageId(pkg.id);
                              }
                            }}
                            style={{
                              borderColor: isSelected
                                ? pkg.linkColor
                                : 'var(--ga-border-card)',
                            }}
                            className={`ga-glass-panel rounded-[20px] overflow-hidden cursor-pointer flex flex-col justify-between transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ga-cyan-bright)] ${
                              isSelected
                                ? 'ring-1 ring-[#36FAE6]/55 bg-[#063144]/90 shadow-[0_18px_44px_rgba(0,12,22,0.55),0_0_24px_rgba(54,250,230,0.12)] light:ring-[#06897F]/45 light:bg-[#F3FBFA] light:shadow-[0_14px_34px_rgba(6,137,127,0.14)]'
                                : 'hover:border-white/28 light:hover:border-[#0B4256]/28'
                            }`}
                          >
                            {/* Compact Event-Matched Visual Header */}
                            <div className="relative h-[108px] w-full overflow-hidden border-b border-white/[0.08] light:border-[#0B4256]/10">
                              <img
                                src={pkg.image}
                                alt={pkg.imageAlt}
                                className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out ${
                                  isSelected ? 'scale-[1.05]' : 'group-hover:scale-[1.04]'
                                }`}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#031B28] via-[#031B28]/35 to-transparent light:from-[#06202E]/70 light:via-transparent" />
                              <div className="absolute inset-x-4 top-3 flex items-center justify-between gap-2">
                                <span
                                  className="text-[10.5px] font-bold uppercase tracking-[0.06em] px-2.5 py-0.5 rounded-full bg-[#021722]/82 backdrop-blur-md border border-white/15 light:bg-white/92 light:border-[#0B4256]/15"
                                  style={{ color: pkg.linkColor }}
                                >
                                  {pkg.shortLabel}
                                </span>

                                <span
                                  className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors shrink-0 ${
                                    isSelected
                                      ? 'bg-[#36FAE6] border-[#36FAE6] text-[#021C29] light:bg-[#06897F] light:border-[#06897F] light:text-white'
                                      : 'border-white/35 bg-[#021722]/65 text-transparent light:border-white/75 light:bg-white/70'
                                  }`}
                                  aria-hidden="true"
                                >
                                  <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                                </span>
                              </div>
                            </div>

                            <div className="relative z-10 p-5 sm:p-6 flex-1 flex flex-col justify-between">
                              <div>
                                <h3 className="text-[18.5px] sm:text-[19.5px] font-bold text-white light:text-[#082433] leading-snug">
                                  {pkg.title}
                                </h3>

                                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#BED6DF] light:text-[#355464]">
                                  {pkg.description}
                                </p>
                              </div>

                              <ul className="mt-4 pt-3.5 border-t border-white/[0.08] light:border-[#0B4256]/10 space-y-1.5">
                                {pkg.deliverables.slice(0, 3).map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2 text-[12.5px] leading-snug text-[#D6EAF0] light:text-[#264656]"
                                  >
                                    <Check
                                      className="w-3.5 h-3.5 shrink-0 mt-0.5"
                                      style={{ color: pkg.linkColor }}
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

                    {/* Discreet Optional Focus Areas Toggle */}
                    <div className="rounded-[18px] border border-white/[0.09] bg-[#031F2D]/75 light:border-[#0B4256]/12 light:bg-white light:shadow-sm px-5 py-4">
                      <button
                        type="button"
                        aria-expanded={showAddons}
                        onClick={() => setShowAddons((prev) => !prev)}
                        className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <div>
                          <span className="text-sm font-semibold text-white light:text-[#082433]">
                            Optional Focus Areas
                          </span>
                          <span className="ml-2 text-xs text-[#8EB7C4] light:text-[#527282]">
                            {selectedAddons.length > 0
                              ? `${selectedAddons.length} selected`
                              : 'Optional add-ons'}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-[#52EEE1] light:text-[#057D74]">
                          {showAddons ? 'Hide options' : '+ Customize'}
                        </span>
                      </button>

                      {showAddons && (
                        <div className="mt-4 pt-3.5 border-t border-white/[0.07] light:border-[#0B4256]/10 flex flex-wrap gap-2">
                          {PACKAGE_ADDONS.map((addon) => {
                            const active = selectedAddons.includes(addon);
                            return (
                              <button
                                key={addon}
                                type="button"
                                aria-pressed={active}
                                onClick={() => toggleAddon(addon)}
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                                  active
                                    ? 'border-[#36FAE6] bg-[#36FAE6]/16 text-[#98FCF3] light:border-[#06897F] light:bg-[#E5F7F5] light:text-[#046C64]'
                                    : 'border-white/12 bg-[#021722]/75 text-[#C5DCE4] hover:border-white/30 light:border-[#0B4256]/15 light:bg-[#F4F9FB] light:text-[#2C4D5D] light:hover:border-[#0B4256]/35'
                                }`}
                              >
                                {active ? (
                                  <Check className="w-3.5 h-3.5 text-[#36FAE6] light:text-[#057D74]" />
                                ) : (
                                  <Plus className="w-3.5 h-3.5 text-[#7BA5B3] light:text-[#527282]" />
                                )}
                                <span>{addon}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Step 1 Footer CTA */}
                    <div className="flex items-center justify-end pt-1">
                      <button
                        type="button"
                        onClick={() => goToStep(2)}
                        className="ga-whatsapp-btn inline-flex items-center gap-2.5 h-[48px] px-7 rounded-full text-white font-semibold text-sm cursor-pointer group"
                      >
                        <span>Continue to Date &amp; Time</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: Schedule Date, Time & Session Format */}
                {step === 2 && (
                  <div key="step-2" className="ga-panel-pop">
                    <div className="ga-glass-panel rounded-[22px] p-6 sm:p-8 space-y-7">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-white/[0.08] light:border-[#0B4256]/10">
                        <div>
                          <SectionEyebrow label="STEP 2 OF 3" />
                          <h2 className="mt-2 text-[22px] sm:text-[26px] font-bold text-white light:text-[#082433]">
                            Choose Date, Time &amp; Format
                          </h2>
                        </div>
                        <span className="text-xs text-[#8BB7C5] light:text-[#527282]">
                          Timezone: {userTimezone}
                        </span>
                      </div>

                      {/* Date Selection */}
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9CC7D4] light:text-[#3A5B6B]">
                            <Calendar className="w-3.5 h-3.5 text-[#4EECE0] light:text-[#057D74]" />
                            <span>Select Day</span>
                          </span>
                          <label className="inline-flex items-center gap-2 text-xs text-[#9CC7D4] light:text-[#3A5B6B]">
                            <span>Other date:</span>
                            <input
                              type="date"
                              min={minDateIso}
                              value={selectedDateIso}
                              onChange={(e) => {
                                if (e.target.value) setSelectedDateIso(e.target.value);
                              }}
                              aria-label="Pick a custom booking date"
                              className="ga-input rounded-lg border border-white/15 bg-[#021722] px-2.5 py-1 text-xs text-white light:border-[#0B4256]/18 light:bg-[#F8FBFD] light:text-[#082433]"
                            />
                          </label>
                        </div>

                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                          {upcomingDays.map((day) => {
                            const active = selectedDateIso === day.iso;
                            return (
                              <button
                                key={day.iso}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setSelectedDateIso(day.iso)}
                                className={`rounded-xl px-3 py-3 border text-center transition-all cursor-pointer ${
                                  active
                                    ? 'border-[#36FAE6] bg-[#36FAE6]/16 shadow-[0_0_16px_rgba(54,250,230,0.2)] light:border-[#06897F] light:bg-[#E5F7F5] light:shadow-[0_6px_16px_rgba(6,137,127,0.14)]'
                                    : 'border-white/12 bg-[#021722]/75 hover:border-white/30 light:border-[#0B4256]/14 light:bg-[#F4F9FB] light:hover:border-[#0B4256]/35'
                                }`}
                              >
                                <div
                                  className={`text-[11px] font-bold uppercase tracking-wider ${
                                    active
                                      ? 'text-[#56ECE3] light:text-[#057D74]'
                                      : 'text-[#8BB7C5] light:text-[#527282]'
                                  }`}
                                >
                                  {day.weekday}
                                </div>
                                <div className="text-sm font-semibold text-white light:text-[#082433] mt-0.5">
                                  {day.dayMonth}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Time Slot Selection */}
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9CC7D4] light:text-[#3A5B6B] mb-3">
                          <Clock className="w-3.5 h-3.5 text-[#4EECE0] light:text-[#057D74]" />
                          <span>Select Time</span>
                        </span>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                          {BOOKING_TIME_SLOTS.map((slot) => {
                            const active = selectedTime === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setSelectedTime(slot)}
                                className={`rounded-xl px-4 py-3 text-sm font-semibold border transition-all cursor-pointer ${
                                  active
                                    ? 'border-[#36FAE6] bg-[#36FAE6]/16 text-[#98FCF3] shadow-[0_0_16px_rgba(54,250,230,0.2)] light:border-[#06897F] light:bg-[#E5F7F5] light:text-[#046C64] light:shadow-[0_6px_16px_rgba(6,137,127,0.14)]'
                                    : 'border-white/12 bg-[#021722]/75 text-[#D2E6EC] hover:border-white/30 light:border-[#0B4256]/14 light:bg-[#F4F9FB] light:text-[#264656] light:hover:border-[#0B4256]/35'
                                }`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Session Format Selection */}
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-[#9CC7D4] light:text-[#3A5B6B] mb-3">
                          How Should We Meet?
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {BOOKING_MEETING_FORMATS.map((fmt) => {
                            const active = meetingFormat === fmt.id;
                            return (
                              <button
                                key={fmt.id}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setMeetingFormat(fmt.id)}
                                className={`rounded-xl p-3.5 border text-left transition-all cursor-pointer ${
                                  active
                                    ? 'border-[#36FAE6] bg-[#36FAE6]/16 shadow-[0_0_16px_rgba(54,250,230,0.18)] light:border-[#06897F] light:bg-[#E5F7F5] light:shadow-[0_6px_16px_rgba(6,137,127,0.14)]'
                                    : 'border-white/12 bg-[#021722]/75 hover:border-white/30 light:border-[#0B4256]/14 light:bg-[#F4F9FB] light:hover:border-[#0B4256]/35'
                                }`}
                              >
                                <div
                                  className={`inline-flex items-center gap-2 text-xs font-bold ${
                                    active
                                      ? 'text-[#56ECE3] light:text-[#057D74]'
                                      : 'text-white light:text-[#082433]'
                                  }`}
                                >
                                  {formatIcon(fmt.id)}
                                  <span>{fmt.label}</span>
                                </div>
                                <div className="mt-1 text-[11.5px] leading-snug text-[#A7C4CF] light:text-[#4B6B7B]">
                                  {fmt.detail}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Step 2 Navigation Bar */}
                      <div className="pt-4 border-t border-white/[0.08] light:border-[#0B4256]/10 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => goToStep(1)}
                          className="ga-outline-btn inline-flex items-center gap-2 h-[46px] px-5 rounded-full text-sm font-medium text-[#EAF8FB] light:text-[#082433] cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4 text-[#4EECE0] light:text-[#057D74]" />
                          <span>Back</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => goToStep(3)}
                          className="ga-whatsapp-btn inline-flex items-center gap-2.5 h-[48px] px-7 rounded-full text-white font-semibold text-sm cursor-pointer group"
                        >
                          <span>Continue to Your Details</span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 3: Client Details & Confirmation */}
                {step === 3 && (
                  <div key="step-3" className="ga-panel-pop">
                    <div className="relative overflow-hidden rounded-[22px] border border-[#4AE6D8]/30 bg-gradient-to-b from-[#062C3E]/90 to-[#031B28]/95 p-6 sm:p-8 shadow-[0_20px_56px_rgba(0,10,18,0.48)] light:border-[#0B4256]/14 light:from-white light:to-[#F8FBFD] light:shadow-[0_18px_46px_rgba(8,42,58,0.08)]">
                      <div
                        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#52EEE1]/45 light:via-[#06948A]/30 to-transparent pointer-events-none"
                        aria-hidden="true"
                      />
                      <form
                        id="ga-booking-form"
                        onSubmit={handleSubmitBooking}
                        className="space-y-5"
                      >
                        <div className="pb-4 border-b border-white/[0.08] light:border-[#0B4256]/10">
                          <SectionEyebrow label="STEP 3 OF 3" />
                          <h2 className="mt-2 text-[22px] sm:text-[26px] font-bold text-white light:text-[#082433]">
                            Enter Your Contact Details
                          </h2>
                          <p className="mt-1 text-sm text-[#B8D2DC] light:text-[#355464]">
                            Where should we send your consultation confirmation?
                          </p>
                        </div>

                        {formError && (
                          <div
                            role="alert"
                            className="rounded-xl border border-[#F8D477]/45 bg-[#F8D477]/10 px-4 py-3 text-sm text-[#FCE6A6] light:border-[#D97706]/40 light:bg-[#FEF6E6] light:text-[#92400E]"
                          >
                            {formError}
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <label className="block">
                            <span className="text-xs font-medium text-[#9CC7D4] light:text-[#2E4F5F]">
                              Your Name *
                            </span>
                            <input
                              type="text"
                              name="name"
                              required
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              placeholder="Full name"
                              className="ga-input mt-1.5 w-full rounded-xl border border-white/15 bg-[#021722] px-4 py-3 text-sm text-white placeholder-[#628592] light:border-[#0B4256]/18 light:bg-[#F8FBFD] light:text-[#082433] light:placeholder-[#7A98A6]"
                            />
                          </label>

                          <label className="block">
                            <span className="text-xs font-medium text-[#9CC7D4] light:text-[#2E4F5F]">
                              Email Address *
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

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <label className="block">
                            <span className="text-xs font-medium text-[#9CC7D4] light:text-[#2E4F5F]">
                              Phone or WhatsApp Number *
                            </span>
                            <input
                              type="tel"
                              name="phone"
                              required
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="Your phone or WhatsApp number"
                              className="ga-input mt-1.5 w-full rounded-xl border border-white/15 bg-[#021722] px-4 py-3 text-sm text-white placeholder-[#628592] light:border-[#0B4256]/18 light:bg-[#F8FBFD] light:text-[#082433] light:placeholder-[#7A98A6]"
                            />
                          </label>

                          <label className="block">
                            <span className="text-xs font-medium text-[#9CC7D4] light:text-[#2E4F5F]">
                              Company / Website (Optional)
                            </span>
                            <input
                              type="text"
                              name="company"
                              value={company}
                              onChange={(e) => setCompany(e.target.value)}
                              placeholder="Business name or URL"
                              className="ga-input mt-1.5 w-full rounded-xl border border-white/15 bg-[#021722] px-4 py-3 text-sm text-white placeholder-[#628592] light:border-[#0B4256]/18 light:bg-[#F8FBFD] light:text-[#082433] light:placeholder-[#7A98A6]"
                            />
                          </label>
                        </div>

                        <label className="block">
                          <span className="text-xs font-medium text-[#9CC7D4] light:text-[#2E4F5F]">
                            Project Goals (Optional)
                          </span>
                          <textarea
                            rows={3}
                            name="notes"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Briefly tell us what you want to achieve..."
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

                        {/* Step 3 Footer Actions */}
                        <div className="pt-4 border-t border-white/[0.08] light:border-[#0B4256]/10 flex flex-wrap items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => goToStep(2)}
                            className="ga-outline-btn inline-flex items-center gap-2 h-[46px] px-5 rounded-full text-sm font-medium text-[#EAF8FB] light:text-[#082433] cursor-pointer"
                          >
                            <ArrowLeft className="w-4 h-4 text-[#4EECE0] light:text-[#057D74]" />
                            <span>Back</span>
                          </button>

                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="ga-whatsapp-btn inline-flex items-center justify-center gap-2.5 h-[50px] px-7 rounded-full text-white font-semibold text-sm cursor-pointer group disabled:opacity-70 disabled:cursor-wait"
                          >
                            {isSubmitting ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Calendar className="w-4 h-4" />
                            )}
                            <span>
                              {isSubmitting
                                ? 'Confirming Booking...'
                                : 'Complete Booking'}
                            </span>
                            {!isSubmitting && (
                              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                            )}
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}
              </div>

              {/* Right 4 Columns: Live Dynamic Visual Preview + Sticky Booking Receipt */}
              <div className="lg:col-span-4 lg:sticky lg:top-[96px] space-y-4">
                <DynamicVisualStage
                  scenes={summaryStageScenes}
                  pauseAutoCycle
                  showControls={false}
                  variant="compact"
                />

                <SpotlightSurface
                  spotColor={packageSpotColor(selectedPackage.theme)}
                  style={{ borderColor: selectedPackage.borderColor }}
                  className="ga-glass-panel rounded-[22px] p-6 shadow-[0_20px_54px_rgba(0,10,18,0.48)] light:shadow-[0_14px_38px_rgba(8,42,58,0.08)]"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#52EEE1]/50 light:via-[#06948A]/35 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 space-y-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#4EECE0] light:text-[#057D74]">
                          Your Booking Summary
                        </span>
                        {step !== 1 && (
                          <button
                            type="button"
                            onClick={() => goToStep(1)}
                            className="text-xs font-medium text-[#52EEE1] light:text-[#057D74] hover:underline cursor-pointer"
                          >
                            Change
                          </button>
                        )}
                      </div>
                      <h3 className="mt-2 text-[19px] font-bold text-white light:text-[#082433] leading-snug">
                        {selectedPackage.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#9CC7D4] light:text-[#527282]">
                        {selectedPackage.shortLabel}
                      </p>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-white/[0.08] light:border-[#0B4256]/10 text-sm">
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-xs text-[#8BB7C5] light:text-[#527282]">
                          Date &amp; Time
                        </span>
                        <div className="text-right">
                          <div className="text-xs sm:text-[13px] font-semibold text-white light:text-[#082433]">
                            {formattedDate}
                          </div>
                          <div className="text-[11.5px] text-[#A9C7D2] light:text-[#4B6B7B]">
                            {selectedTime} ({userTimezone})
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs text-[#8BB7C5] light:text-[#527282]">
                          Format
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-[#56ECE3] light:text-[#057D74]">
                            {selectedFormatObj.label}
                          </span>
                          {step !== 2 && (
                            <button
                              type="button"
                              onClick={() => goToStep(2)}
                              className="text-[11px] text-[#8BB7C5] hover:text-white light:text-[#527282] light:hover:text-[#082433] underline cursor-pointer"
                            >
                              Edit
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {selectedAddons.length > 0 && (
                      <div className="pt-4 border-t border-white/[0.08] light:border-[#0B4256]/10">
                        <div className="text-[11px] font-bold uppercase tracking-[0.09em] text-[#8BB7C5] light:text-[#527282] mb-2">
                          Added Focus Areas ({selectedAddons.length})
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedAddons.map((addon) => (
                            <span
                              key={addon}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#36FAE6]/12 border border-[#36FAE6]/30 text-[11px] text-[#98FCF3] light:bg-[#E5F7F5] light:border-[#06948A]/28 light:text-[#046C64]"
                            >
                              <Check className="w-3 h-3" />
                              {addon}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="pt-4 border-t border-white/[0.08] light:border-[#0B4256]/10 space-y-2.5">
                      {step === 1 && (
                        <button
                          type="button"
                          onClick={() => goToStep(2)}
                          className="ga-whatsapp-btn w-full inline-flex items-center justify-center gap-2 h-[46px] px-5 rounded-full text-white font-semibold text-sm cursor-pointer group"
                        >
                          <span>Next: Date &amp; Time</span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </button>
                      )}

                      {step === 2 && (
                        <button
                          type="button"
                          onClick={() => goToStep(3)}
                          className="ga-whatsapp-btn w-full inline-flex items-center justify-center gap-2 h-[46px] px-5 rounded-full text-white font-semibold text-sm cursor-pointer group"
                        >
                          <span>Next: Your Details</span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onOpenWhatsApp(bookingSummaryText)}
                        className="ga-outline-btn w-full inline-flex items-center justify-center gap-2 h-[44px] px-5 rounded-full text-xs sm:text-sm font-medium text-[#EAF8FB] light:text-[#082433] cursor-pointer"
                      >
                        <WhatsAppIcon className="w-4 h-4 text-[#4DF2A9] light:text-[#0FA968]" />
                        <span>Book via WhatsApp Instead</span>
                      </button>

                      <p className="pt-1 text-center text-[11.5px] text-[#88ABB7] light:text-[#527282]">
                        Have a general question first?{' '}
                        <button
                          type="button"
                          onClick={() => onSelectNav('contact')}
                          className="text-[#52EEE1] light:text-[#057D74] font-medium hover:underline cursor-pointer"
                        >
                          Contact Us
                        </button>
                      </p>
                    </div>
                  </div>
                </SpotlightSurface>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
