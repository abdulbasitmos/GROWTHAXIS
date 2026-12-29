import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { ServicesPage } from './components/ServicesPage';
import { WorkPage } from './components/WorkPage';
import { BookingPage } from './components/BookingPage';
import { ContactPage } from './components/ContactPage';
import { ActiveModal, InteractiveModals } from './components/InteractiveModals';
import { NavKey, PackageId, ServiceId } from './data/siteContent';
import { useTheme } from './utils/theme';

interface RouteState {
  nav: NavKey;
  serviceId: ServiceId | null;
  scopeId: string | null;
  packageId: PackageId | null;
}

const VALID_SERVICES: ServiceId[] = ['social-media', 'web-app', 'business-growth'];
const VALID_PACKAGES: PackageId[] = [
  'social-growth',
  'website-build',
  'web-app-product',
  'integrated-growth',
];

const parseHashRoute = (): RouteState => {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  const segments = raw.split('/').filter(Boolean);
  const head = segments[0] || '';
  const sub = segments[1] || null;

  switch (head) {
    case 'about':
      return { nav: 'about', serviceId: null, scopeId: null, packageId: null };
    case 'services': {
      const svc =
        sub && VALID_SERVICES.includes(sub as ServiceId)
          ? (sub as ServiceId)
          : null;
      return { nav: 'what-we-do', serviceId: svc, scopeId: null, packageId: null };
    }
    case 'work':
      return { nav: 'our-work', serviceId: null, scopeId: sub, packageId: null };
    case 'book': {
      const pkg =
        sub && VALID_PACKAGES.includes(sub as PackageId)
          ? (sub as PackageId)
          : null;
      return { nav: 'book', serviceId: null, scopeId: null, packageId: pkg };
    }
    case 'contact':
      return { nav: 'contact', serviceId: null, scopeId: null, packageId: null };
    default:
      return { nav: 'home', serviceId: null, scopeId: null, packageId: null };
  }
};

const ROUTE_TITLES: Record<NavKey, string> = {
  home: 'GROWTHAXIS — Plan · Create · Grow | Digital Growth Agency',
  about: 'About Us — GROWTHAXIS | Digital Growth Agency',
  'what-we-do': 'What We Do — GROWTHAXIS | Digital Growth Agency',
  'our-work': 'Our Work — GROWTHAXIS | Digital Growth Agency',
  book: 'Book Us — GROWTHAXIS | Select Package & Schedule Consultation',
  contact: 'Contact Us — GROWTHAXIS | Digital Growth Agency',
};

export function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());
  const [modal, setModal] = useState<ActiveModal>(null);
  const { isLight } = useTheme();

  useEffect(() => {
    const syncRoute = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route.nav];
  }, [route.nav]);

  const navigateTo = useCallback((nextHash: string) => {
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(parseHashRoute());
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleSelectNav = useCallback(
    (key: NavKey) => {
      switch (key) {
        case 'home':
          navigateTo('#/');
          break;
        case 'about':
          navigateTo('#/about');
          break;
        case 'what-we-do':
          navigateTo('#/services');
          break;
        case 'our-work':
          navigateTo('#/work');
          break;
        case 'book':
          navigateTo('#/book');
          break;
        case 'contact':
          navigateTo('#/contact');
          break;
      }
    },
    [navigateTo]
  );

  const handleSelectService = useCallback(
    (serviceId: ServiceId) => {
      navigateTo(`#/services/${serviceId}`);
    },
    [navigateTo]
  );

  const handleBookPackage = useCallback(
    (packageId?: PackageId) => {
      navigateTo(packageId ? `#/book/${packageId}` : '#/book');
    },
    [navigateTo]
  );

  const handleOpenWhatsApp = useCallback((preset?: string) => {
    setModal({ type: 'whatsapp', preset });
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[var(--ga-bg-canvas)] text-[var(--ga-text-primary)] flex flex-col transition-colors duration-200">
      {/* Global Background Composition */}
      <div
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Subtle radially-masked architectural grid across upper canvas */}
        <div className="ga-bg-grid absolute inset-x-0 top-0 h-[760px]" />

        {/* Upper Hero: Blurred Modern Glass Office Photograph (Home Hero only) */}
        {route.nav === 'home' && (
          <div className="absolute inset-x-0 top-0 h-[620px] xl:h-[660px]">
            <img
              src="/images/hero-bg-office.jpg"
              alt=""
              className={`w-full h-full object-cover object-center ${
                isLight ? 'opacity-[0.11]' : 'opacity-55 mix-blend-lighten'
              }`}
            />
            <div
              className="absolute inset-0"
              style={{
                background: isLight
                  ? 'linear-gradient(90deg, #F4F9FB 0%, rgba(244, 249, 251, 0.92) 38%, rgba(235, 247, 248, 0.72) 72%, rgba(244, 249, 251, 0.88) 100%)'
                  : 'linear-gradient(90deg, #021C29 0%, rgba(2, 28, 41, 0.92) 34%, rgba(3, 30, 44, 0.48) 58%, rgba(2, 34, 48, 0.42) 82%, rgba(2, 28, 41, 0.65) 100%)',
              }}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-[210px]"
              style={{
                background: isLight
                  ? 'linear-gradient(to bottom, rgba(244, 249, 251, 0) 0%, #F4F9FB 92%)'
                  : 'linear-gradient(to bottom, rgba(2, 28, 41, 0) 0%, #021C29 92%)',
              }}
            />
          </div>
        )}

        {/* Far-Right Sweeping Translucent Teal/Emerald Organic Wave Curves */}
        <svg
          viewBox="0 0 720 680"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`absolute right-0 top-0 w-[440px] sm:w-[560px] lg:w-[680px] xl:w-[760px] h-auto ${
            isLight
              ? route.nav === 'home'
                ? 'opacity-75'
                : 'opacity-45'
              : route.nav === 'home'
              ? 'opacity-90'
              : 'opacity-45'
          }`}
        >
          <defs>
            <linearGradient
              id="rightRibbon1"
              x1="360"
              y1="0"
              x2="720"
              y2="520"
              gradientUnits="userSpaceOnUse"
            >
              <stop
                offset="0%"
                stopColor={isLight ? '#0D9488' : '#05A49F'}
                stopOpacity={isLight ? '0.18' : '0.62'}
              />
              <stop
                offset="55%"
                stopColor={isLight ? '#14B8A6' : '#027D84'}
                stopOpacity={isLight ? '0.12' : '0.46'}
              />
              <stop
                offset="100%"
                stopColor={isLight ? '#99F6E4' : '#023648'}
                stopOpacity="0.03"
              />
            </linearGradient>
            <linearGradient
              id="rightRibbon2"
              x1="200"
              y1="80"
              x2="720"
              y2="620"
              gradientUnits="userSpaceOnUse"
            >
              <stop
                offset="0%"
                stopColor={isLight ? '#14B8A6' : '#037B84'}
                stopOpacity={isLight ? '0.11' : '0.34'}
              />
              <stop
                offset="100%"
                stopColor={isLight ? '#CCFBF1' : '#012A3C'}
                stopOpacity="0.02"
              />
            </linearGradient>
          </defs>
          <path
            d="M480 -30 C 620 45, 760 120, 760 280 C 760 440, 560 560, 380 510 C 490 430, 590 325, 585 185 C 580 78, 520 20, 480 -30 Z"
            fill="url(#rightRibbon1)"
          />
          <path
            d="M310 -40 C 470 70, 555 215, 515 390 C 485 525, 370 610, 210 645 L 740 645 L 740 -40 Z"
            fill="url(#rightRibbon2)"
          />
        </svg>

        {/* Static radial ambient glows (zero blur-filter animation for smooth scrolling) */}
        <div
          className="hidden md:block absolute right-[20px] top-[40px] w-[520px] h-[520px] rounded-full"
          style={{
            background: isLight
              ? 'radial-gradient(circle, rgba(20, 184, 166, 0.14) 0%, transparent 68%)'
              : 'radial-gradient(circle, rgba(18, 198, 204, 0.18) 0%, transparent 68%)',
          }}
        />
        <div
          className="hidden lg:block absolute left-[-120px] top-[280px] w-[500px] h-[500px] rounded-full"
          style={{
            background: isLight
              ? 'radial-gradient(circle, rgba(16, 185, 129, 0.10) 0%, transparent 68%)'
              : 'radial-gradient(circle, rgba(22, 196, 124, 0.12) 0%, transparent 68%)',
          }}
        />

        {/* Lower Page Background Wash */}
        <div
          className="absolute inset-x-0 top-[620px] bottom-0"
          style={{
            background: isLight
              ? 'linear-gradient(180deg, #F4F9FB 0%, #EDF5F8 58%, #E5F1F5 100%)'
              : 'linear-gradient(180deg, #021C29 0%, #02202E 58%, #042433 100%)',
          }}
        />
      </div>

      {/* Main Content Stack */}
      <div className="relative z-10 flex-1 flex flex-col">
        <Header
          activeNav={route.nav}
          onSelectNav={handleSelectNav}
          onOpenWhatsApp={handleOpenWhatsApp}
          onSelectService={handleSelectService}
        />

        <main key={route.nav} className="ga-route-fade flex-1">
          {route.nav === 'home' && (
            <HomePage
              onOpenWhatsApp={handleOpenWhatsApp}
              onWatchStory={() => setModal({ type: 'story' })}
              onSelectService={handleSelectService}
              onSelectNav={handleSelectNav}
            />
          )}

          {route.nav === 'about' && (
            <AboutPage
              onOpenWhatsApp={handleOpenWhatsApp}
              onSelectNav={handleSelectNav}
            />
          )}

          {route.nav === 'what-we-do' && (
            <ServicesPage
              focusedServiceId={route.serviceId}
              onOpenWhatsApp={handleOpenWhatsApp}
              onSelectNav={handleSelectNav}
              onBookPackage={handleBookPackage}
            />
          )}

          {route.nav === 'our-work' && (
            <WorkPage
              initialScopeId={route.scopeId}
              onOpenWhatsApp={handleOpenWhatsApp}
              onSelectNav={handleSelectNav}
              onSelectService={handleSelectService}
              onBookPackage={handleBookPackage}
            />
          )}

          {route.nav === 'book' && (
            <BookingPage
              initialPackageId={route.packageId}
              onOpenWhatsApp={handleOpenWhatsApp}
              onSelectNav={handleSelectNav}
            />
          )}

          {route.nav === 'contact' && (
            <ContactPage
              onOpenWhatsApp={handleOpenWhatsApp}
              onSelectNav={handleSelectNav}
            />
          )}
        </main>

        <Footer
          onSelectNav={handleSelectNav}
          onSelectService={handleSelectService}
          onOpenWhatsApp={handleOpenWhatsApp}
        />
      </div>

      {/* Global Interactive Modals (WhatsApp Concierge & Watch Our Story) */}
      <InteractiveModals
        modal={modal}
        onClose={() => setModal(null)}
        onOpenWhatsApp={handleOpenWhatsApp}
      />
    </div>
  );
}

export default App;
