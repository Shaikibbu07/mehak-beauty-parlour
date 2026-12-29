import React, { Suspense, lazy } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Home } from 'lucide-react';
import { CustomerAuthModal } from './components/CustomerAuthModal';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Navbar } from './components/Navbar';
import { WhatsAppHelpFloat } from './components/WhatsAppHelpFloat';
import { ParlourProvider, useParlour } from './context/ParlourContext';
import { HomePage } from './pages/HomePage';
import { PageId } from './types';

const PAGE_LABELS: Record<PageId, string> = {
  home: 'Home',
  services: 'Services & Prices',
  'home-service': 'Home Service',
  bridal: 'Bridal Atelier',
  wallet: 'Wallet Super Card',
  memberships: 'Memberships & Plans',
  book: 'Book Appointment',
  gallery: 'Lookbook Gallery',
  reviews: 'Guest Reviews',
  about: 'About Our Studio',
  contact: 'Concierge & Map',
  account: 'My Sanctuary',
  staff: 'Staff Portal',
  admin: 'Owner Portal',
};

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const AdminDashboardPage = lazy(() =>
  import('./pages/AdminDashboardPage').then((m) => ({
    default: m.AdminDashboardPage,
  }))
);
const BookPage = lazy(() =>
  import('./pages/BookPage').then((m) => ({ default: m.BookPage }))
);
const BridalPage = lazy(() =>
  import('./pages/BridalPage').then((m) => ({ default: m.BridalPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const HomeServicePage = lazy(() =>
  import('./pages/HomeServicePage').then((m) => ({ default: m.HomeServicePage }))
);
const MembershipsPage = lazy(() =>
  import('./pages/MembershipsPage').then((m) => ({ default: m.MembershipsPage }))
);
const MyAccountPage = lazy(() =>
  import('./pages/MyAccountPage').then((m) => ({ default: m.MyAccountPage }))
);
const ReviewsPage = lazy(() =>
  import('./pages/ReviewsPage').then((m) => ({ default: m.ReviewsPage }))
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const StaffScannerPage = lazy(() =>
  import('./pages/StaffScannerPage').then((m) => ({
    default: m.StaffScannerPage,
  }))
);
const WalletPage = lazy(() =>
  import('./pages/WalletPage').then((m) => ({ default: m.WalletPage }))
);

const PageLoader: React.FC = () => (
  <div className="mx-auto flex min-h-[50vh] max-w-6xl items-center justify-center px-4 py-16">
    <div className="flex items-center gap-3 rounded-full border border-[#EFE4DA] bg-white px-5 py-2.5 text-xs font-semibold text-[#681026] shadow-xs">
      <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#C29140]" />
      Loading Mehak Studio...
    </div>
  </div>
);

const AppShell: React.FC = () => {
  const { currentPage, navigate, previousPage, goBack, toast } = useParlour();

  const isInternalPortal = currentPage === 'admin' || currentPage === 'staff';
  const backLabel = previousPage ? PAGE_LABELS[previousPage] : 'Home';

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'services':
        return <ServicesPage />;
      case 'home-service':
        return <HomeServicePage />;
      case 'bridal':
        return <BridalPage />;
      case 'wallet':
        return <WalletPage />;
      case 'memberships':
        return <MembershipsPage />;
      case 'book':
        return <BookPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'reviews':
        return <ReviewsPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'account':
        return <MyAccountPage />;
      case 'staff':
        return <StaffScannerPage />;
      case 'admin':
        return <AdminDashboardPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FDF9F4] text-[#681026]">
      {!isInternalPortal && <Navbar />}

      <main className="flex-1 pb-12">
        {!isInternalPortal && currentPage !== 'home' && (
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 pt-5 pb-1 sm:px-6">
            <button
              type="button"
              onClick={goBack}
              className="inline-flex items-center gap-2 rounded-full border border-[#EFE4DA] bg-white px-4 py-1.5 text-xs font-semibold text-[#681026] shadow-2xs transition hover:-translate-x-0.5 hover:border-[#C29140]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#C29140]" />
              Back to {backLabel}
            </button>

            <div className="hidden items-center gap-1.5 text-[11px] text-[#8D7B74] sm:flex">
              <button
                type="button"
                onClick={() => navigate('home')}
                className="inline-flex items-center gap-1 hover:text-[#681026]"
              >
                <Home className="h-3 w-3 text-[#C29140]" />
                Home
              </button>
              <span>/</span>
              <span className="font-semibold text-[#681026]">
                {PAGE_LABELS[currentPage]}
              </span>
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <Suspense fallback={<PageLoader />}>{renderPage()}</Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      {!isInternalPortal && <Footer />}
      {!isInternalPortal && <MobileStickyBar />}
      {!isInternalPortal && <WhatsAppHelpFloat />}
      <CustomerAuthModal />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed top-24 right-4 z-50 flex max-w-sm items-center gap-2.5 rounded-2xl bg-[#4E0B1C] px-4 py-3 text-xs font-semibold text-white shadow-2xl ring-1 ring-[#C29140]/50"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ParlourProvider>
        <AppShell />
      </ParlourProvider>
    </MotionConfig>
  );
}
