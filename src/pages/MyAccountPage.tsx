import React from 'react';
import {
  CalendarCheck,
  Home,
  LogOut,
  MessageCircle,
  Phone,
  Sparkles,
  User,
  Wallet,
} from 'lucide-react';
import { DigitalWalletCard } from '../components/DigitalWalletCard';
import { useParlour } from '../context/ParlourContext';
import { PARLOUR_INFO } from '../data/parlourData';
import { formatDisplayPhone } from '../utils/phone';

export const MyAccountPage: React.FC = () => {
  const {
    loggedInCustomerPhone,
    loggedInCustomerWallet,
    openCustomerAuthModal,
    logoutCustomer,
    appointments,
    navigate,
  } = useParlour();

  if (!loggedInCustomerPhone || !loggedInCustomerWallet) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <div className="rounded-3xl border border-[#EFE4DA] bg-white p-8 shadow-md">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FDF2F4] text-[#681026]">
            <Phone className="h-7 w-7" />
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold text-[#681026]">
            Login With Your Phone Number
          </h1>
          <p className="mt-2 text-sm text-[#6B5E5A]">
            View only your own Parlour &amp; Home bookings, Wallet Super Card
            balance, visit stamps, and personal beauty preferences.
          </p>
          <button
            onClick={() => openCustomerAuthModal('general')}
            className="mt-6 rounded-full bg-[#681026] px-7 py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#4E0B1C]"
          >
            Login With Phone Number
          </button>
        </div>
      </div>
    );
  }

  const myBookings = appointments.filter(
    (a) => a.phone === loggedInCustomerPhone
  );

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EFE4DA] pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F4] px-3 py-1 text-xs font-bold text-[#681026]">
            <User className="h-3.5 w-3.5 text-[#C29140]" />
            Logged in with {formatDisplayPhone(loggedInCustomerPhone)}
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold text-[#681026]">
            Welcome, {loggedInCustomerWallet.customerName}
          </h1>
        </div>
        <button
          onClick={logoutCustomer}
          className="flex items-center gap-1.5 rounded-full border border-[#EFE4DA] bg-white px-4 py-2 text-xs font-semibold text-[#6B5E5A] hover:text-[#681026]"
        >
          <LogOut className="h-3.5 w-3.5" /> Logout
        </button>
      </div>

      {/* Wallet + Profile */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {loggedInCustomerWallet.balance > 0 ? (
            <DigitalWalletCard wallet={loggedInCustomerWallet} />
          ) : (
            <div className="rounded-3xl border border-[#C29140]/40 bg-gradient-to-br from-[#681026] to-[#4E0B1C] p-8 text-white">
              <Wallet className="h-9 w-9 text-[#EFE4DA]" />
              <h2 className="mt-3 font-display text-3xl font-bold">
                Get Your Wallet Super Card
              </h2>
              <p className="mt-2 text-sm text-[#FDF2F4]/85">
                Pay ₹2,000 and get ₹2,200 credit straight into your phone—plus
                visit stamps, birthday treats &amp; scratch cards!
              </p>
              <button
                onClick={() => navigate('wallet')}
                className="mt-5 rounded-full bg-[#EFE4DA] px-6 py-3 text-xs font-bold text-[#4E0B1C]"
              >
                Explore Wallet Packs
              </button>
            </div>
          )}
        </div>

        <div className="space-y-4 rounded-3xl border border-[#EFE4DA] bg-white p-6 lg:col-span-5">
          <h2 className="font-display text-2xl font-bold text-[#681026]">
            My Saved Beauty Profile
          </h2>
          <div className="space-y-2.5 text-xs text-[#6B5E5A]">
            <div className="flex justify-between rounded-xl bg-[#FDF9F4] px-3.5 py-2.5">
              <span>Skin Type</span>
              <strong className="text-[#681026]">{loggedInCustomerWallet.skinType}</strong>
            </div>
            <div className="flex justify-between rounded-xl bg-[#FDF9F4] px-3.5 py-2.5">
              <span>Hair Type</span>
              <strong className="text-[#681026]">{loggedInCustomerWallet.hairType}</strong>
            </div>
            <div className="flex justify-between rounded-xl bg-[#FDF9F4] px-3.5 py-2.5">
              <span>Allergies / Notes</span>
              <strong className="text-[#681026]">{loggedInCustomerWallet.allergies}</strong>
            </div>
            <div className="flex justify-between rounded-xl bg-[#FDF9F4] px-3.5 py-2.5">
              <span>Favourite Specialist</span>
              <strong className="text-[#681026]">{loggedInCustomerWallet.favouriteStaff}</strong>
            </div>
            <div className="flex justify-between rounded-xl bg-[#FDF9F4] px-3.5 py-2.5">
              <span>Referral Code (₹200 Both)</span>
              <strong className="text-[#681026]">{loggedInCustomerWallet.referralCode}</strong>
            </div>
          </div>

          <button
            onClick={() => navigate('book')}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#681026] py-3 text-xs font-bold text-white"
          >
            <Sparkles className="h-4 w-4 text-[#EFE4DA]" />
            Book New Appointment
          </button>
        </div>
      </div>

      {/* My Bookings */}
      <section className="rounded-3xl border border-[#EFE4DA] bg-white p-6">
        <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-[#681026]">
          <CalendarCheck className="h-6 w-6 text-[#681026]" />
          My Appointments ({myBookings.length})
        </h2>

        {myBookings.length === 0 ? (
          <div className="mt-4 rounded-2xl bg-[#FDF9F4] p-6 text-center text-sm text-[#6B5E5A]">
            No upcoming bookings yet for {formatDisplayPhone(loggedInCustomerPhone)}.{' '}
            <button
              onClick={() => navigate('book')}
              className="font-bold text-[#681026] underline"
            >
              Book your first appointment
            </button>
            .
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {myBookings.map((apt) => (
              <div
                key={apt.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-[#F8F1EA] bg-[#FDF9F4] p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#681026]">
                      {apt.id}
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#681026]">
                      {apt.bookingType}
                    </span>
                    {apt.homeStatus && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-0.5 text-[10px] font-bold text-indigo-800">
                        <Home className="h-3 w-3" /> Live: {apt.homeStatus}
                      </span>
                    )}
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                      {apt.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#681026]">
                    {apt.services.map((s) => s.name).join(', ')}
                  </p>
                  <p className="text-xs text-[#6B5E5A]">
                    {apt.date} at {apt.timeSlot} · Specialist: {apt.staffName} ·
                    Total ₹{apt.totalAmount.toLocaleString('en-IN')}
                  </p>
                </div>

                <a
                  href={`https://wa.me/${PARLOUR_INFO.whatsappNumber}?text=${encodeURIComponent(
                    `Hi Mehak Beauty Parlour, I want to reschedule my booking ${apt.id} (${apt.date} ${apt.timeSlot}).`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#681026] bg-white px-4 py-2 text-xs font-semibold text-[#681026] sm:self-center"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> Reschedule via WhatsApp
                </a>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
