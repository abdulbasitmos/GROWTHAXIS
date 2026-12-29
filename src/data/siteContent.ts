export type ServiceId = 'social-media' | 'web-app' | 'business-growth';

export type PackageId =
  | 'social-growth'
  | 'website-build'
  | 'web-app-product'
  | 'integrated-growth';

export type MeetingFormatId = 'video' | 'whatsapp-call' | 'whatsapp-chat';

export type NavKey =
  | 'home'
  | 'about'
  | 'what-we-do'
  | 'our-work'
  | 'book'
  | 'contact';

export type BrandTheme = 'social' | 'web' | 'growth';
export type VisualAccentTone = 'cyan' | 'emerald' | 'indigo' | 'gold';

export interface ServiceItem {
  id: ServiceId;
  title: string;
  titleLines: string[];
  description: string;
  image: string;
  showcaseImage: string;
  imageAlt: string;
  showcaseAlt: string;
  stageBadge: string;
  stageCaption: string;
  theme: BrandTheme;
  accentTone: VisualAccentTone;
  linkColor: string;
  borderColor: string;
  highlights: string[];
  deliverables: string[];
  idealFor: string;
}

export interface ApproachStep {
  number: number;
  titleLines: string[];
  icon: 'search' | 'lightbulb' | 'rocket' | 'chart';
  summary: string;
  phaseBadge: string;
  image: string;
  imageAlt: string;
  outcome: string;
}

export interface WorkScopeItem {
  id: string;
  title: string;
  category: string;
  serviceId: ServiceId;
  theme: BrandTheme;
  accentTone: VisualAccentTone;
  linkColor: string;
  borderColor: string;
  heroImage: string;
  heroImageAlt: string;
  cardImage: string;
  cardImageAlt: string;
  blueprintImage: string;
  blueprintImageAlt: string;
  stageBadge: string;
  stageCaption: string;
  challenge: string;
  solution: string;
  description: string;
  outputs: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServicePackage {
  id: PackageId;
  title: string;
  shortLabel: string;
  serviceId: ServiceId;
  theme: BrandTheme;
  accentTone: VisualAccentTone;
  linkColor: string;
  borderColor: string;
  image: string;
  imageAlt: string;
  stageBadge: string;
  bestFor: string;
  description: string;
  deliverables: string[];
}

export const NAV_ITEMS: { key: NavKey; label: string; path: string }[] = [
  { key: 'home', label: 'Home', path: '/' },
  { key: 'about', label: 'About Us', path: '/about' },
  { key: 'what-we-do', label: 'What We Do', path: '/services' },
  { key: 'our-work', label: 'Our Work', path: '/work' },
  { key: 'book', label: 'Book Us', path: '/book' },
  { key: 'contact', label: 'Contact Us', path: '/contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'social-media',
    title: 'Social Media Management',
    titleLines: ['Social Media Management'],
    description:
      'Build a powerful online presence with strategic content, engagement and performance-driven campaigns.',
    image: '/images/card-social-phone.jpg',
    showcaseImage: '/images/work-social-showcase.jpg',
    imageAlt: 'Smartphone displaying social media platforms and engagement notifications',
    showcaseAlt: 'Floating mobile video reel frames and social engagement bubbles in a dark teal studio',
    stageBadge: 'SOCIAL & CAMPAIGNS',
    stageCaption: 'Short-form video, editorial cadence, and targeted campaigns built to spark qualified engagement.',
    theme: 'social',
    accentTone: 'cyan',
    linkColor: 'var(--ga-theme-social-link)',
    borderColor: 'var(--ga-theme-social-border)',
    highlights: [
      'Cross-platform content strategy tailored to your audience across Instagram, TikTok, LinkedIn, Facebook, and YouTube.',
      'Consistent short-form video, visual storytelling, and active community engagement aligned with your brand voice.',
      'Targeted digital marketing and paid social campaigns structured to attract qualified inquiries rather than vanity clicks.',
    ],
    deliverables: [
      'Content & Editorial Calendar',
      'Short-Form Video & Visual Assets',
      'Community & DM Management',
      'Digital Marketing & Paid Campaigns',
      'Audience & Creative Testing',
      'Regular Performance Reporting',
    ],
    idealFor: 'Growing businesses looking for consistent brand visibility and measurable customer engagement.',
  },
  {
    id: 'web-app',
    title: 'Web & App Development',
    titleLines: ['Web & App Development'],
    description:
      'Get modern, high-performing websites and mobile apps that work for your business goals.',
    image: '/images/card-web-laptop.jpg',
    showcaseImage: '/images/work-web-showcase.jpg',
    imageAlt: 'Laptop displaying modern syntax-highlighted application code',
    showcaseAlt: 'Desktop browser dashboard paired with a responsive mobile app UI mockup',
    stageBadge: 'WEB & APP ENGINEERING',
    stageCaption: 'Responsive websites, custom web portals, and mobile apps built for speed and clear conversion.',
    theme: 'web',
    accentTone: 'indigo',
    linkColor: 'var(--ga-theme-web-cyan-link)',
    borderColor: 'var(--ga-theme-web-border)',
    highlights: [
      'Responsive websites, custom web applications, and mobile apps designed around user clarity and conversion.',
      'Clean, maintainable engineering focused on page speed, accessibility, and technical SEO foundations.',
      'Direct integrations with CRM tools, payment gateways, analytics, and WhatsApp lead capture.',
    ],
    deliverables: [
      'UI/UX Architecture & Visual Design',
      'Website & Web Application Development',
      'Mobile Application Development',
      'Booking, Storefront & Payment Integrations',
      'Technical SEO & Speed Optimization',
      'Analytics & Lead Routing Setup',
    ],
    idealFor: 'Companies ready to upgrade outdated sites or launch custom digital products built for reliability.',
  },
  {
    id: 'business-growth',
    title: 'Business Growth Solutions',
    titleLines: ['Business Growth', 'Solutions'],
    description:
      'From strategy to execution — we help you grow your business with integrated digital solutions.',
    image: '/images/card-growth-target.jpg',
    showcaseImage: '/images/work-growth-showcase.jpg',
    imageAlt: '3D bullseye target hit by an arrow alongside ascending teal growth bars',
    showcaseAlt: '3D conversion funnel connecting trajectory arcs into ascending crystal growth bars',
    stageBadge: 'BUSINESS GROWTH SYSTEMS',
    stageCaption: 'Full-funnel optimization uniting acquisition, landing experiences, and WhatsApp lead routing.',
    theme: 'growth',
    accentTone: 'gold',
    linkColor: 'var(--ga-theme-growth-link)',
    borderColor: 'var(--ga-theme-growth-border)',
    highlights: [
      'Coordinated digital strategy connecting brand messaging, landing experiences, and customer acquisition.',
      'Conversion rate improvements, retention workflows, and practical attribution tracking across channels.',
      'Hands-on execution pairing creative direction, marketing operations, and web improvements under one team.',
    ],
    deliverables: [
      'Digital Channel & Funnel Audit',
      'Integrated Growth Roadmap',
      'Landing Page Conversion Optimization',
      'WhatsApp & CRM Lead Workflows',
      'Campaign & Attribution Tracking',
      'Ongoing Strategy & Optimization',
    ],
    idealFor: 'Organizations seeking one coordinated digital partner instead of managing disconnected vendors.',
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: 1,
    titleLines: ['Understand', 'Your Business'],
    icon: 'search',
    phaseBadge: 'PHASE 01 · DISCOVERY',
    image: '/images/approach-step1-audit.jpg',
    imageAlt: '3D magnifying glass inspecting luminous teal wireframes and analytics sparklines',
    outcome: 'Clear bottleneck map & prioritized goals',
    summary:
      'We review your business goals, target audience, current digital channels, and friction points to identify practical opportunities.',
  },
  {
    number: 2,
    titleLines: ['Design Smart', 'Solutions'],
    icon: 'lightbulb',
    phaseBadge: 'PHASE 02 · ARCHITECTURE',
    image: '/images/approach-step2-design.jpg',
    imageAlt: 'Glowing cyan lightbulb beside glass prototype wireframes and connector curves',
    outcome: 'Aligned UX flows, creative direction & scope',
    summary:
      'We put together a focused roadmap combining brand storytelling, user-friendly digital products, and targeted campaigns.',
  },
  {
    number: 3,
    titleLines: ['Implement &', 'Optimize'],
    icon: 'rocket',
    phaseBadge: 'PHASE 03 · EXECUTION',
    image: '/images/approach-step3-launch.jpg',
    imageAlt: 'Futuristic glass rocket launching through glowing speed rings and telemetry tiles',
    outcome: 'Live launch with fast performance & tracking',
    summary:
      'Our team builds and launches efficiently, monitors real-world performance, and refines what works best.',
  },
  {
    number: 4,
    titleLines: ['Grow Together'],
    icon: 'chart',
    phaseBadge: 'PHASE 04 · EXPANSION',
    image: '/images/approach-step4-scale.jpg',
    imageAlt: 'Ascending crystal milestone pillars connected by a cyan-to-gold energy ribbon',
    outcome: 'Compounding audience reach & inquiries',
    summary:
      'We work alongside your team as a reliable digital partner—supporting and scaling the channels that bring lasting value.',
  },
];

export const HOME_VALUE_PILLARS = [
  {
    id: 'connected-team',
    badge: '01 · UNIFIED DIGITAL STUDIO',
    title: 'One Connected Digital Team',
    description:
      'Strategy, design, web engineering, and social campaigns work together seamlessly instead of sitting in separate silos.',
    image: '/images/home-pillar-team.jpg',
    imageAlt: 'GrowthAxis specialists collaborating around a dark glass table with UI mockups',
    caption: 'No handoff gaps—your brand story, product UX, and campaigns move in lockstep.',
    tags: ['Shared Roadmap', 'Design + Code', 'Brand Consistency'],
    accent: 'cyan' as VisualAccentTone,
  },
  {
    id: 'business-goals',
    badge: '02 · OUTCOME-ORIENTED CRAFT',
    title: 'Focused on Real Business Goals',
    description:
      'Every website, campaign, and workflow is structured to support clarity, customer trust, and qualified inquiries.',
    image: '/images/home-pillar-goals.jpg',
    imageAlt: '3D crystalline compass framing a golden-emerald target prism',
    caption: 'Every touchpoint is engineered to turn attention into clear customer action.',
    tags: ['Conversion Clarity', 'Funnel Flows', 'Action Tracking'],
    accent: 'gold' as VisualAccentTone,
  },
  {
    id: 'direct-collaboration',
    badge: '03 · ACCESSIBLE PARTNERSHIP',
    title: 'Direct, Practical Collaboration',
    description:
      'Clear communication, straightforward priorities, and accessible WhatsApp collaboration keep projects moving smoothly.',
    image: '/images/contact-studio-connect.jpg',
    imageAlt: 'Modern communication hub with emerald chat bubble and message wave',
    caption: 'Fast feedback loops via scheduled check-ins and direct WhatsApp access.',
    tags: ['WhatsApp Direct', 'Clear Milestones', 'Rapid Iteration'],
    accent: 'emerald' as VisualAccentTone,
  },
];

export const ABOUT_PILLARS = [
  {
    label: 'Plan',
    headline: 'Clarity Before Execution',
    description:
      'We audit existing channels, understand your customers, and define realistic priorities before building.',
    theme: 'social' as BrandTheme,
    accent: 'cyan' as VisualAccentTone,
    linkColor: 'var(--ga-theme-social-link)',
    borderColor: 'var(--ga-theme-social-border)',
    image: '/images/about-pillar-plan.jpg',
    imageAlt: 'Glowing cyan roadmap nodes along an upward translucent glass track',
    tags: ['Channel Audit', 'Audience Mapping', 'Clear Priorities'],
  },
  {
    label: 'Create',
    headline: 'Craft Built for Trust',
    description:
      'From brand content to custom websites and mobile apps, we focus on clean execution and thoughtful user experience.',
    theme: 'web' as BrandTheme,
    accent: 'indigo' as VisualAccentTone,
    linkColor: 'var(--ga-theme-web-link)',
    borderColor: 'var(--ga-theme-web-border)',
    image: '/images/about-pillar-create.jpg',
    imageAlt: 'Angled dark-glass laptop and floating smartphone displaying modular UI blocks',
    tags: ['UI/UX Systems', 'Clean Engineering', 'Brand Content'],
  },
  {
    label: 'Grow',
    headline: 'Consistent Refinement',
    description:
      'We monitor real performance, improve conversion paths, and help your digital presence mature alongside your business.',
    theme: 'growth' as BrandTheme,
    accent: 'gold' as VisualAccentTone,
    linkColor: 'var(--ga-theme-growth-link)',
    borderColor: 'var(--ga-theme-growth-border)',
    image: '/images/about-pillar-grow.jpg',
    imageAlt: 'Luminous emerald and gold waves rising beside crystal progress bars',
    tags: ['Conversion Tuning', 'Campaign Scaling', 'Ongoing Support'],
  },
];

export const ABOUT_PRINCIPLES = [
  {
    title: 'Practical Strategy',
    description: 'Recommendations grounded in your actual market, resources, and customer journey.',
  },
  {
    title: 'Clean Craftsmanship',
    description: 'Modern interfaces and resilient engineering built for speed, clarity, and everyday usability.',
  },
  {
    title: 'Unified Execution',
    description: 'Marketing messages and product experiences stay aligned from first click to inquiry.',
  },
  {
    title: 'Long-Term Partnership',
    description: 'We aim to be a dependable extension of your team rather than a short-term vendor.',
  },
];

export const WORK_SCOPES: WorkScopeItem[] = [
  {
    id: 'social-campaigns',
    title: 'Social Presence & Campaign Systems',
    category: 'Social Media Management',
    serviceId: 'social-media',
    theme: 'social',
    accentTone: 'cyan',
    linkColor: 'var(--ga-theme-social-link)',
    borderColor: 'var(--ga-theme-social-border)',
    heroImage: '/images/work-social-showcase.jpg',
    heroImageAlt: 'Floating mobile video reel frames and engagement icons on a dark teal stage',
    cardImage: '/images/card-social-phone.jpg',
    cardImageAlt: 'Smartphone displaying social media channels and engagement notifications',
    blueprintImage: '/images/approach-step1-audit.jpg',
    blueprintImageAlt: 'Analytics and audience channel inspection grid under a glass lens',
    stageBadge: 'SOCIAL & CAMPAIGNS',
    stageCaption: 'Multi-platform reels, branded visuals, and targeted campaigns linked directly to WhatsApp.',
    challenge: 'Inconsistent posting and scattered visuals fail to convert audience attention into real conversations.',
    solution: 'Structured editorial calendars, high-retention short-form video, and intent-driven paid campaigns.',
    description:
      'Structured content calendars, short-form video production, and paid social funnels designed to attract and engage the right audience.',
    outputs: [
      'Platform-native reels, carousels, and brand visuals',
      'Consistent publishing cadence & community interaction',
      'Paid acquisition campaigns linked directly to landing pages or WhatsApp',
    ],
  },
  {
    id: 'web-platforms',
    title: 'Custom Websites & Digital Products',
    category: 'Web & App Development',
    serviceId: 'web-app',
    theme: 'web',
    accentTone: 'indigo',
    linkColor: 'var(--ga-theme-web-link)',
    borderColor: 'var(--ga-theme-web-border)',
    heroImage: '/images/work-web-showcase.jpg',
    heroImageAlt: 'Glass desktop dashboard frame alongside an overlapping smartphone app UI',
    cardImage: '/images/about-pillar-create.jpg',
    cardImageAlt: 'Responsive laptop and smartphone product interface build',
    blueprintImage: '/images/about-create-craft.jpg',
    blueprintImageAlt: 'Glass tablet and floating UI system architecture blocks',
    stageBadge: 'WEB & APP BUILDS',
    stageCaption: 'Fast responsive interfaces, interactive booking/commerce flows, and clean full-stack architecture.',
    challenge: 'Outdated websites and clunky user journeys lose visitor trust before inquiries happen.',
    solution: 'Modern mobile-first architecture, crisp visual hierarchy, and streamlined WhatsApp & booking flows.',
    description:
      'Fast, mobile-first websites, web applications, and cross-platform mobile apps engineered to represent your brand and simplify user actions.',
    outputs: [
      'Custom responsive frontend architecture & clean UI design',
      'Interactive inquiry, booking, and e-commerce user flows',
      'Analytics instrumentation, SEO hygiene, and WhatsApp integration',
    ],
  },
  {
    id: 'integrated-growth',
    title: 'End-to-End Funnel & Growth Execution',
    category: 'Business Growth Solutions',
    serviceId: 'business-growth',
    theme: 'growth',
    accentTone: 'gold',
    linkColor: 'var(--ga-theme-growth-link)',
    borderColor: 'var(--ga-theme-growth-border)',
    heroImage: '/images/work-growth-showcase.jpg',
    heroImageAlt: '3D conversion funnel and ascending crystal bars under an emerald prism',
    cardImage: '/images/approach-step4-scale.jpg',
    cardImageAlt: 'Ascending crystal milestone pillars with cyan-to-gold growth ribbon',
    blueprintImage: '/images/about-pillar-grow.jpg',
    blueprintImageAlt: 'Stepped crystal growth bars with emerald and gold trajectory waves',
    stageBadge: 'GROWTH SYSTEMS',
    stageCaption: 'Connected acquisition funnels, conversion tuning, and CRM-ready WhatsApp routing.',
    challenge: 'Disconnected ads, landing pages, and manual follow-ups create leakage across the customer journey.',
    solution: 'Unified messaging from first impression to landing page conversion and automated lead routing.',
    description:
      'Coordinated digital initiatives uniting audience acquisition, landing experience improvements, and streamlined customer follow-up.',
    outputs: [
      'Full-funnel bottleneck diagnostics and prioritized action plans',
      'Conversion-oriented landing refinements and messaging clarity',
      'Connected CRM, analytics, and WhatsApp lead routing',
    ],
  },
];

export const WHATSAPP_PRESETS = [
  'I want to grow my social media presence & campaigns',
  'I need a modern website or mobile application',
  'I want a complete digital growth strategy for my business',
  'I would like to schedule a GrowthAxis discovery call',
];

export const FAQS: FaqItem[] = [
  {
    question: 'Can we start with one service before expanding?',
    answer:
      'Yes. You can begin with a focused website build, social media management, or a broader digital growth engagement and expand as your needs evolve.',
  },
  {
    question: 'How do we collaborate day-to-day with GrowthAxis?',
    answer:
      'We keep communication direct and accessible—combining scheduled check-ins with WhatsApp access so reviews and updates move smoothly.',
  },
  {
    question: 'Can you work with our existing website, brand assets, or tools?',
    answer:
      'Yes. We can build upon your existing brand identity and integrate with your current analytics, CRM, or payment workflows.',
  },
  {
    question: 'How do we request relevant examples of your work?',
    answer:
      'Reach out through our WhatsApp concierge or the Contact Us form and let us know your industry or goal—we will share relevant samples directly.',
  },
];

export const BOOKING_PACKAGES: ServicePackage[] = [
  {
    id: 'social-growth',
    title: 'Social Media & Marketing Package',
    shortLabel: 'Grow Audience & Campaigns',
    serviceId: 'social-media',
    theme: 'social',
    accentTone: 'cyan',
    linkColor: 'var(--ga-theme-social-link)',
    borderColor: 'var(--ga-theme-social-border)',
    image: '/images/work-social-showcase.jpg',
    imageAlt: 'Floating mobile video reel frames and social engagement icons',
    stageBadge: 'PACKAGE · SOCIAL & MARKETING',
    bestFor:
      'Businesses focused on consistent brand content, community engagement, and digital marketing.',
    description:
      'Structured social media management and campaign execution tailored to build trust and attract qualified inquiries.',
    deliverables: [
      'Audience & channel strategy with editorial calendar',
      'Short-form video concepts & branded visual assets',
      'Active community & DM engagement across platforms',
      'Targeted paid social setup & regular performance reporting',
    ],
  },
  {
    id: 'website-build',
    title: 'Business Website Package',
    shortLabel: 'Launch or Redesign a Website',
    serviceId: 'web-app',
    theme: 'web',
    accentTone: 'indigo',
    linkColor: 'var(--ga-theme-web-cyan-link)',
    borderColor: 'var(--ga-theme-web-border)',
    image: '/images/work-web-showcase.jpg',
    imageAlt: 'Modern responsive web browser and mobile app interface mockup',
    stageBadge: 'PACKAGE · BUSINESS WEBSITE',
    bestFor:
      'Businesses ready for a modern, responsive website engineered to convert visitors into customers.',
    description:
      'Custom-designed website built for speed, visual clarity, and straightforward customer conversion.',
    deliverables: [
      'Custom UI/UX layout & responsive desktop/mobile design',
      'Clean frontend engineering with technical SEO setup',
      'Inquiry forms, analytics & direct WhatsApp capture',
      'Clear service pages tailored around your goals',
    ],
  },
  {
    id: 'web-app-product',
    title: 'Web & Mobile App Package',
    shortLabel: 'Build a Custom App or Platform',
    serviceId: 'web-app',
    theme: 'web',
    accentTone: 'indigo',
    linkColor: 'var(--ga-theme-web-link)',
    borderColor: 'var(--ga-theme-web-border)',
    image: '/images/card-web-laptop.jpg',
    imageAlt: 'Laptop displaying modern syntax-highlighted application engineering code',
    stageBadge: 'PACKAGE · WEB & MOBILE APP',
    bestFor:
      'Teams launching custom web portals, interactive booking or storefront platforms, or mobile apps.',
    description:
      'Full-cycle architecture, UI design, and engineering for custom digital products and mobile applications.',
    deliverables: [
      'Product architecture, user flows & interactive UI design',
      'Custom web application or cross-platform mobile build',
      'Booking, storefront, dashboard & payment integrations',
      'Connected CRM, webhooks & WhatsApp workflow alerts',
    ],
  },
  {
    id: 'integrated-growth',
    title: 'Complete Business Growth Package',
    shortLabel: 'Full Strategy + Web + Marketing',
    serviceId: 'business-growth',
    theme: 'growth',
    accentTone: 'gold',
    linkColor: 'var(--ga-theme-growth-link)',
    borderColor: 'var(--ga-theme-growth-border)',
    image: '/images/work-growth-showcase.jpg',
    imageAlt: 'Conversion funnel and ascending crystal growth bars',
    stageBadge: 'PACKAGE · INTEGRATED GROWTH',
    bestFor:
      'Organizations seeking one coordinated digital partner uniting strategy, web/app builds, and marketing.',
    description:
      'End-to-end digital growth partnership connecting customer acquisition, web conversion, and marketing operations.',
    deliverables: [
      'Full-funnel channel audit & prioritized growth roadmap',
      'Aligned brand messaging across campaigns & landing pages',
      'Conversion improvements, CRM routing & WhatsApp workflows',
      'Ongoing strategy check-ins & cross-channel optimization',
    ],
  },
];

export const PACKAGE_ADDONS: string[] = [
  'Short-Form Video / Reels Production',
  'Paid Social Ad Campaigns',
  'E-Commerce & Payment Setup',
  'WhatsApp & CRM Lead Automation',
  'Landing Page Conversion Audit',
  'Technical SEO & Analytics Setup',
];

export const BOOKING_TIME_SLOTS: string[] = [
  '09:30 AM',
  '11:00 AM',
  '01:00 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
];

export const BOOKING_MEETING_FORMATS: {
  id: MeetingFormatId;
  label: string;
  detail: string;
}[] = [
  {
    id: 'video',
    label: 'Google Meet / Video Call',
    detail: 'Best for project walkthroughs & screen sharing',
  },
  {
    id: 'whatsapp-call',
    label: 'WhatsApp Voice / Video Call',
    detail: 'Direct consultation call with the GrowthAxis team',
  },
  {
    id: 'whatsapp-chat',
    label: 'WhatsApp Guided Chat',
    detail: 'Flexible scope review directly on WhatsApp',
  },
];

export const WHATSAPP_NUMBER_E164 = '2348155741248';
export const WHATSAPP_DISPLAY_NUMBER = '+234 815 574 1248 (0815 574 1248)';

export const buildWhatsAppUrl = (message: string): string =>
  `https://wa.me/${WHATSAPP_NUMBER_E164}?text=${encodeURIComponent(message)}`;

export const getDefaultPackageForService = (serviceId: ServiceId): PackageId => {
  switch (serviceId) {
    case 'social-media':
      return 'social-growth';
    case 'web-app':
      return 'website-build';
    case 'business-growth':
      return 'integrated-growth';
  }
};
