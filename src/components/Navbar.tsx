import React, { useEffect, useRef, useState } from 'react';
import {
  CalendarHeart,
  Check,
  ChevronDown,
  Crown,
  LogOut,
  Menu,
  Palette,
  Phone,
  Sparkles,
  UserCheck,
  Wallet,
  X,
} from 'lucide-react';
import { STUDIO_THEMES, useParlour } from '../context/ParlourContext';
import { PARLOUR_INFO } from '../data/parlourData';
import { PageId } from '../types';
import { formatDisplayPhone } from '../utils/phone';
import { MehakLogo } from './MehakLogo';

export const Navbar: React.FC = () => {
  const {
    currentPage,
    navigate,
    requestBooking,
    bookingServices,
    loggedInCustomerWallet,
    openCustomerAuthModal,
    logoutCustomer,
    studioTheme,
    setStudioTheme,
    offers,
    offerPosts,
  } = useParlour();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const moreRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!moreOpen && !themeOpen && !accountOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (moreRef.current && !moreRef.current.contains(target)) {
        setMoreOpen(false);
      }
      if (themeRef.current && !themeRef.current.contains(target)) {
        setThemeOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(target)) {
        setAccountOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        setThemeOpen(false);
        setAccountOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [moreOpen, themeOpen, accountOpen]);

  const primaryLinks: { id: PageId; label: string }[] = [
    { id: 'services', label: 'Services' },
    { id: 'home-service', label: 'Home Service' },
    { id: 'bridal', label: 'Bridal Atelier' },
    { id: 'wallet', label: 'Wallet' },
    { id: 'memberships', label: 'Memberships' },
  ];

  const moreLinks: { id: PageId; label: string }[] = [
    { id: 'gallery', label: 'Lookbook Gallery' },
    { id: 'reviews', label: 'Guest Reviews (4.9★)' },
    { id: 'about', label: 'About Our Studio' },
    { id: 'contact', label: 'Concierge & Map' },
    { id: 'account', label: 'My Sanctuary & Bookings' },
  ];

  const go = (id: PageId) => {
    navigate(id);
    setMobileOpen(false);
    setMoreOpen(false);
    setThemeOpen(false);
    setAccountOpen(false);
  };

  const handleSignOut = () => {
    setAccountOpen(false);
    setMobileOpen(false);
    logoutCustomer();
  };

  const firstName =
    loggedInCustomerWallet?.customerName.split(' ')[0] || 'Guest';

  const activeOfferAds = offerPosts.filter((o) => o.active);
  const tickerItems: { label: string; tag: string; page: PageId }[] = [
    { label: offers.heroBannerOffer, tag: 'WALLET', page: 'wallet' },
    { label: offers.festivalBannerTitle, tag: 'SEASON', page: 'bridal' },
    ...activeOfferAds.map((ad) => ({
      label: `${ad.title} — ${ad.promoTag}`,
      tag: ad.badge.toUpperCase(),
      page: (ad.category === 'Wallet Bonus'
        ? 'wallet'
        : ad.category === 'Bridal Packages'
        ? 'bridal'
        : 'services') as PageId,
    })),
    {
      label: `Mon–Thu Happy Hours: ${offers.happyHourDiscountPercent}% Off (12 PM – 4 PM)`,
      tag: 'HAPPY HR',
      page: 'book',
    },
    {
      label: `Refer a Friend & Both Earn ₹${offers.referralRewardAmount} Credit`,
      tag: 'REFER',
      page: 'wallet',
    },
    {
      label: `Share a Google Review for +₹${offers.reviewRewardAmount} Wallet Credit`,
      tag: 'REWARD',
      page: 'reviews',
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#EFE4DA] bg-white/90 backdrop-blur-md">
      {/* Live stock-market style scrolling banner synced with Owner Dashboard */}
      <div className="border-b border-[#F1EAE4] bg-[#2E0914] text-[11px] text-[#F6EBDF]">
        <div className="mx-auto flex max-w-6xl items-center gap-2.5 overflow-hidden px-3 py-1.5 sm:px-4">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#681026] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#E3B86B] uppercase ring-1 ring-[#C29140]/40">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live
          </span>

          <div
            className="mehak-ticker-wrap min-w-0 flex-1 overflow-hidden"
            aria-label="Live studio offers ticker"
          >
            <div className="mehak-ticker-track">
              {[0, 1].map((loopIdx) => (
                <div
                  key={loopIdx}
                  className="flex shrink-0 items-center gap-6 pr-6"
                  aria-hidden={loopIdx === 1}
                >
                  {tickerItems.map((item, idx) => (
                    <button
                      key={`${loopIdx}-${idx}`}
                      type="button"
                      onClick={() => go(item.page)}
                      className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[11px] font-medium text-[#F6EBDF] transition hover:text-[#E3B86B]"
                    >
                      <span className="rounded bg-[#C29140]/25 px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-[#E3B86B]">
                        {item.tag}
                      </span>
                      <span>{item.label}</span>
                      <Sparkles className="h-3 w-3 shrink-0 text-[#E3B86B]/80" />
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="hidden shrink-0 items-center gap-2.5 border-l border-white/15 pl-3 text-[11px] md:flex">
            <span className="text-[#CCB8AE]">10 AM – 8:30 PM</span>
            <a
              href={`tel:${PARLOUR_INFO.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1 font-semibold text-[#E3B86B] transition hover:text-white"
            >
              <Phone className="h-3 w-3" />
              {PARLOUR_INFO.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main clean single-line navbar */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          onClick={() => go('home')}
          className="transition hover:opacity-90"
        >
          <MehakLogo variant="compact" />
        </button>

        {/* Nav links visible cleanly from lg (1024px+) */}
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
              onClick={() => {
                setMoreOpen((v) => !v);
                setThemeOpen(false);
                setAccountOpen(false);
              }}
              aria-expanded={moreOpen}
              className="flex items-center gap-0.5 rounded-full px-2.5 py-1.5 text-xs font-medium text-[#6B5E5A] transition hover:text-[#681026]"
            >
              More <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {moreOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded-2xl border border-[#EFE4DA] bg-white p-1.5 shadow-xl">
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

        {/* Luxury Right Cluster: Theme Switcher + Account/Sign In + Reserve CTA */}
        <div className="hidden items-center gap-2 sm:flex">
          {/* Customer Studio Theme Picker */}
          <div ref={themeRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setThemeOpen((v) => !v);
                setAccountOpen(false);
                setMoreOpen(false);
              }}
              aria-label="Choose studio colour theme"
              title="Studio Theme"
              className="flex items-center gap-1.5 rounded-full border border-[#EFE4DA] bg-white px-3 py-2 text-xs font-medium text-[#681026] transition hover:border-[#C29140]"
            >
              <Palette className="h-3.5 w-3.5 text-[#C29140]" />
              <span className="hidden xl:inline">Theme</span>
            </button>

            {themeOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-[#EFE4DA] bg-white p-2.5 shadow-2xl">
                <p className="px-2 pb-1.5 text-[10px] font-bold tracking-wider text-[#8D7B74] uppercase">
                  Studio Aesthetic
                </p>
                <div className="space-y-1">
                  {STUDIO_THEMES.map((t) => {
                    const active = studioTheme === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setStudioTheme(t.id);
                          setThemeOpen(false);
                        }}
                        className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition ${
                          active
                            ? 'bg-[#FDF2F4] font-semibold text-[#681026]'
                            : 'text-[#6B5E5A] hover:bg-[#FDF9F4] hover:text-[#681026]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="flex -space-x-1">
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-white shadow-xs"
                              style={{ backgroundColor: t.swatchPrimary }}
                            />
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-black/10 shadow-xs"
                              style={{ backgroundColor: t.swatchBg }}
                            />
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-white shadow-xs"
                              style={{ backgroundColor: t.swatchGold }}
                            />
                          </span>
                          <span>
                            <span className="block leading-tight text-[#681026]">
                              {t.name}
                            </span>
                            <span className="block text-[10px] font-normal text-[#8D7B74]">
                              {t.tagline}
                            </span>
                          </span>
                        </span>
                        {active && (
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#C29140]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {loggedInCustomerWallet ? (
            <div ref={accountRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setAccountOpen((v) => !v);
                  setThemeOpen(false);
                  setMoreOpen(false);
                }}
                aria-expanded={accountOpen}
                className="flex items-center gap-2 rounded-full border border-[#EFE4DA] bg-[#FDF9F4] py-1.5 pr-3 pl-2 text-xs font-semibold text-[#681026] transition hover:border-[#C29140]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#681026] text-[10px] font-bold text-[#E3B86B]">
                  {firstName.charAt(0).toUpperCase()}
                </span>
                <span className="max-w-[84px] truncate">{firstName}</span>
                <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-[#8A5D19]">
                  ₹{loggedInCustomerWallet.balance.toLocaleString('en-IN')}
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-[#8D7B74]" />
              </button>

              {accountOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-[#EFE4DA] bg-white p-2 shadow-2xl">
                  <div className="rounded-xl bg-[#FDF9F4] px-3 py-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-xs font-bold text-[#681026]">
                        {loggedInCustomerWallet.customerName}
                      </p>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF2F4] px-2 py-0.5 text-[10px] font-bold text-[#681026]">
                        <Crown className="h-2.5 w-2.5 text-[#C29140]" />
                        {loggedInCustomerWallet.vipTier}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#6B5E5A]">
                      {formatDisplayPhone(loggedInCustomerWallet.phone)}
                    </p>
                  </div>

                  <div className="mt-1.5 space-y-1">
                    <button
                      onClick={() => go('account')}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#681026] transition hover:bg-[#FDF9F4]"
                    >
                      <UserCheck className="h-3.5 w-3.5 text-[#C29140]" />
                      My Sanctuary &amp; Bookings
                    </button>
                    <button
                      onClick={() => go('wallet')}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium text-[#681026] transition hover:bg-[#FDF9F4]"
                    >
                      <span className="flex items-center gap-2.5">
                        <Wallet className="h-3.5 w-3.5 text-[#C29140]" />
                        Phone Wallet Pass
                      </span>
                      <span className="font-bold text-[#8A5D19]">
                        ₹{loggedInCustomerWallet.balance.toLocaleString('en-IN')}
                      </span>
                    </button>
                    <button
                      onClick={handleSignOut}
                      className="flex w-full items-center gap-2.5 rounded-xl border-t border-[#F3EDE8] px-3 pt-2.5 pb-2 text-left text-xs font-semibold text-rose-700 transition hover:bg-rose-50"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => openCustomerAuthModal('general')}
              className="rounded-full border border-[#EFE4DA] px-4 py-2 text-xs font-semibold text-[#681026] transition hover:border-[#681026]"
            >
              Sign In
            </button>
          )}

          <button
            onClick={() => requestBooking('At Parlour')}
            className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#681026] px-6 py-2.5 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#4E0B1C]"
          >
            <CalendarHeart className="h-4 w-4 text-[#E3B86B]" />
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
            <CalendarHeart className="h-3.5 w-3.5 text-[#E3B86B]" />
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
          <div className="mb-3 space-y-2">
            {loggedInCustomerWallet ? (
              <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#681026] px-3.5 py-2.5 text-xs text-white">
                <button
                  onClick={() => go('account')}
                  className="flex items-center gap-2 text-left font-semibold"
                >
                  <Crown className="h-4 w-4 text-[#E3B86B]" />
                  <span>
                    {loggedInCustomerWallet.customerName} · ₹
                    {loggedInCustomerWallet.balance.toLocaleString('en-IN')}
                  </span>
                </button>
                <button
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white hover:bg-white/25"
                >
                  <LogOut className="h-3 w-3" /> Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  openCustomerAuthModal('general');
                }}
                className="w-full rounded-xl border border-[#EFE4DA] bg-[#FDF9F4] px-3.5 py-2.5 text-left text-xs font-semibold text-[#681026]"
              >
                Guest Sign In With Mobile Number
              </button>
            )}

            {/* Mobile Studio Theme Bar */}
            <div className="flex items-center justify-between rounded-xl border border-[#EFE4DA] bg-[#FDF9F4] px-3 py-2">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#681026]">
                <Palette className="h-3.5 w-3.5 text-[#C29140]" /> Studio Theme
              </span>
              <div className="flex items-center gap-1.5">
                {STUDIO_THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-label={t.name}
                    onClick={() => setStudioTheme(t.id)}
                    className={`h-5 w-5 rounded-full border-2 transition ${
                      studioTheme === t.id
                        ? 'scale-110 border-[#C29140]'
                        : 'border-white'
                    }`}
                    style={{ backgroundColor: t.swatchPrimary }}
                  />
                ))}
              </div>
            </div>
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
