import React, { Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { CustomerAuthModal } from './components/CustomerAuthModal';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Navbar } from './components/Navbar';
import { WhatsAppHelpFloat } from './components/WhatsAppHelpFloat';
import { ParlourProvider, useParlour } from './context/ParlourContext';
import { HomePage } from './pages/HomePage';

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
  const { currentPage, toast } = useParlour();

  const isInternalPortal = currentPage === 'admin' || currentPage === 'staff';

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

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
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
    <ParlourProvider>
      <AppShell />
    </ParlourProvider>
  );
}
