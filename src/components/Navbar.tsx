import React, { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  ChevronDown,
  Menu,
  Phone,
  User,
  Wallet,
  X,
} from 'lucide-react';
import { useParlour } from '../context/ParlourContext';
import { PARLOUR_INFO } from '../data/parlourData';
import { PageId } from '../types';
import { MehakLogo } from './MehakLogo';

export const Navbar: React.FC = () => {
  const {
    currentPage,
    navigate,
    requestBooking,
    bookingServices,
    loggedInCustomerWallet,
    openCustomerAuthModal,
  } = useParlour();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!moreOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [moreOpen]);

  const primaryLinks: { id: PageId; label: string }[] = [
    { id: 'services', label: 'Services' },
    { id: 'home-service', label: 'Home Service' },
    { id: 'bridal', label: 'Bridal' },
    { id: 'wallet', label: 'Wallet' },
    { id: 'memberships', label: 'Plans' },
  ];

  const moreLinks: { id: PageId; label: string }[] = [
    { id: 'gallery', label: 'Gallery' },
    { id: 'reviews', label: 'Reviews (4.9★)' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact & Map' },
    { id: 'account', label: 'My Account & Bookings' },
  ];

  const go = (id: PageId) => {
    navigate(id);
    setMobileOpen(false);
    setMoreOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#EFE4DA] bg-white/90 backdrop-blur-md">
      {/* Subtle minimal announcement bar */}
      <div className="border-b border-[#F1EAE4] bg-[#FDF2F4] px-4 py-1.5 text-[11px] text-[#5C4942]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <button
            onClick={() => go('wallet')}
            className="truncate font-medium transition hover:text-[#681026]"
          >
            Wallet Offer: Pay ₹2,000, Get ₹2,200 Parlour Credit →
          </button>

          <div className="hidden items-center gap-4 sm:flex">
            <a
              href={`tel:${PARLOUR_INFO.phone.replace(/\s+/g, '')}`}
              className="text-[#6B5E5A] transition hover:text-[#681026]"
            >
              {PARLOUR_INFO.phone}
            </a>
            <span className="text-[#D8CCC4]">|</span>
            {loggedInCustomerWallet ? (
              <button
                onClick={() => go('account')}
                className="flex items-center gap-1 font-semibold text-[#681026] hover:text-[#C29140]"
              >
                <User className="h-3 w-3" />
                {loggedInCustomerWallet.customerName}
              </button>
            ) : (
              <button
                onClick={() => openCustomerAuthModal('general')}
                className="flex items-center gap-1 font-semibold text-[#681026] hover:text-[#C29140]"
              >
                <Phone className="h-3 w-3" />
                Customer Login
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main clean single-line navbar */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Clean Brand Wordmark */}
        <button
          onClick={() => go('home')}
          className="transition hover:opacity-90"
        >
          <MehakLogo variant="compact" />
        </button>

        {/* Nav links visible cleanly from lg (1024px+) so 800px split-pane never clips */}
        <nav className="hidden items-center gap-0.5 lg:flex">
          {primaryLinks.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium transition lg:px-3 ${
                  active
                    ? 'bg-[#FDF2F4] font-semibold text-[#681026]'
                    : 'text-[#6B5E5A] hover:text-[#681026]'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <div ref={moreRef} className="relative">
            <button
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              className="flex items-center gap-0.5 rounded-full px-2.5 py-1.5 text-xs font-medium text-[#6B5E5A] transition hover:text-[#681026]"
            >
              More <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {moreOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-[#EFE4DA] bg-white p-1.5 shadow-lg">
                {moreLinks.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => go(m.id)}
                    className={`block w-full rounded-xl px-3 py-2 text-left text-xs transition ${
                      currentPage === m.id
                        ? 'bg-[#FDF2F4] font-semibold text-[#681026]'
                        : 'text-[#6B5E5A] hover:bg-[#FDF9F4] hover:text-[#681026]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Minimal 2-Action Right Cluster */}
        <div className="hidden items-center gap-2 sm:flex">
          {loggedInCustomerWallet ? (
            <button
              onClick={() => go('account')}
              className="flex items-center gap-1.5 rounded-full border border-[#EFE4DA] bg-[#FDF9F4] px-3 py-1.5 text-xs font-semibold text-[#681026] transition hover:border-[#C29140]"
            >
              <Wallet className="h-3.5 w-3.5 text-[#C29140]" />
              <span>₹{loggedInCustomerWallet.balance.toLocaleString('en-IN')}</span>
            </button>
          ) : (
            <button
              onClick={() => openCustomerAuthModal('general')}
              className="rounded-full border border-[#EFE4DA] px-3.5 py-2 text-xs font-medium text-[#681026] transition hover:border-[#681026]"
            >
              Login
            </button>
          )}

          <button
            onClick={() => requestBooking('At Parlour')}
            className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#681026] px-6 py-2.5 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#4E0B1C]"
          >
            <Calendar className="h-4 w-4 text-[#E3B86B]" />
            Book Now
            {bookingServices.length > 0 && (
              <span className="ml-0.5 rounded-full bg-[#C29140] px-2 py-0.5 text-[11px] text-white">
                {bookingServices.length}
              </span>
            )}
          </button>
        </div>

        {/* Mobile / iPad compact actions + menu toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => requestBooking('At Parlour')}
            className="flex items-center gap-1 rounded-full bg-[#681026] px-3.5 py-2 text-xs font-bold text-white shadow-xs sm:hidden"
          >
            <Calendar className="h-3.5 w-3.5 text-[#E3B86B]" />
            Book
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-lg border border-[#EFE4DA] p-2 text-[#681026]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / tablet menu */}
      {mobileOpen && (
        <div className="border-t border-[#EFE4DA] bg-white px-4 py-4 lg:hidden">
          <div className="mb-3">
            {loggedInCustomerWallet ? (
              <button
                onClick={() => go('account')}
                className="w-full rounded-xl bg-[#681026] px-3.5 py-2.5 text-left text-xs font-semibold text-white"
              >
                {loggedInCustomerWallet.customerName} · Wallet ₹
                {loggedInCustomerWallet.balance.toLocaleString('en-IN')}
              </button>
            ) : (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  openCustomerAuthModal('general');
                }}
                className="w-full rounded-xl border border-[#EFE4DA] bg-[#FDF9F4] px-3.5 py-2.5 text-left text-xs font-semibold text-[#681026]"
              >
                Customer Login With Phone Number
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {[{ id: 'home' as PageId, label: 'Home' }, ...primaryLinks, ...moreLinks].map(
              (item) => (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  className={`rounded-xl px-3 py-2 text-left text-xs font-medium ${
                    currentPage === item.id
                      ? 'bg-[#FDF2F4] font-semibold text-[#681026]'
                      : 'text-[#6B5E5A] hover:bg-[#FDF9F4]'
                  }`}
                >
                  {item.label}
                </button>
              )
            )}
          </div>
        </div>
      )}
    </header>
  );
};
