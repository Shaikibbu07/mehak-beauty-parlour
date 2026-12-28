import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { CustomerAuthModal } from './components/CustomerAuthModal';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Navbar } from './components/Navbar';
import { WhatsAppHelpFloat } from './components/WhatsAppHelpFloat';
import { ParlourProvider, useParlour } from './context/ParlourContext';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { BookPage } from './pages/BookPage';
import { BridalPage } from './pages/BridalPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { HomeServicePage } from './pages/HomeServicePage';
import { MembershipsPage } from './pages/MembershipsPage';
import { MyAccountPage } from './pages/MyAccountPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ServicesPage } from './pages/ServicesPage';
import { StaffScannerPage } from './pages/StaffScannerPage';
import { WalletPage } from './pages/WalletPage';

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
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            {renderPage()}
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
