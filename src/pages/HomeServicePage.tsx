import React, { useState } from 'react';
import {
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Home,
  MapPin,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useParlour } from '../context/ParlourContext';
import { PageQuote } from '../components/BeautyQuoteBanner';
import { HOME_KIT_CHECKLIST, PARLOUR_INFO } from '../data/parlourData';

export const HomeServicePage: React.FC = () => {
  const { services, staffMembers, bookSingleService, requestBooking, navigate } =
    useParlour();
  const [showAllHome, setShowAllHome] = useState(false);

  const homeEligible = services.filter(
    (s) => s.availability === 'At Home' || s.availability === 'Both'
  );
  const parlourOnly = services.filter((s) => s.availability === 'At Parlour');
  const displayedHomeServices = showAllHome ? homeEligible : homeEligible.slice(0, 9);

  const startHomeBooking = () => {
    requestBooking('At Home');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 pt-6 pb-10 sm:px-6 sm:pt-7">
      {/* Hero Banner */}
      <section className="grid items-center gap-8 rounded-3xl border border-[#EFE4DA] bg-gradient-to-br from-[#FDF2F4]/80 via-white to-[#FDF9F4] p-6 sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#681026] px-3.5 py-1 text-xs font-semibold text-white">
            <Home className="h-3.5 w-3.5 text-[#EFE4DA]" />
            Verified Female Staff · Salon Comfort at Home
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-[#681026] sm:text-5xl">
            Safe, Hygienic Home Beauty Service at Your Doorstep
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#6B5E5A] sm:text-base">
            Enjoy facials, Rica waxing, threading, hair spa, manicure-pedicure,
            bridal makeup &amp; mehndi at home. Our certified female beautician
            arrives in uniform with ID card, sealed products &amp; disposable
            kit—and you track live arrival status!
          </p>
          <PageQuote quote="“Luxury salon care, delivered gently to the comfort and privacy of your own home.”" />

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={startHomeBooking}
              className="flex items-center gap-2 rounded-full bg-[#681026] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#4E0B1C]"
            >
              <CalendarCheck className="h-4 w-4 text-[#EFE4DA]" />
              Book Home Service Now
            </button>
            <button
              onClick={() => navigate('wallet')}
              className="rounded-full border border-[#C29140] bg-white px-5 py-3.5 text-sm font-semibold text-[#681026] hover:bg-[#FDF9F4]"
            >
              Use Wallet Card at Home
            </button>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-[#EFE4DA] bg-white p-6 lg:col-span-5">
          <h2 className="font-display text-2xl font-bold text-[#681026]">
            Home Visit Charges &amp; Rules
          </h2>
          <div className="space-y-2.5 text-xs text-[#681026]">
            <div className="flex justify-between rounded-xl bg-[#FDF9F4] px-3.5 py-2.5">
              <span>Minimum Home Booking</span>
              <strong className="text-[#681026]">₹{PARLOUR_INFO.minHomeBooking}</strong>
            </div>
            <div className="flex justify-between rounded-xl bg-emerald-50 px-3.5 py-2.5 text-emerald-900">
              <span>Within 0–3 km (above ₹999)</span>
              <strong>FREE Visit</strong>
            </div>
            <div className="flex justify-between rounded-xl bg-[#FDF9F4] px-3.5 py-2.5">
              <span>3–5 km Distance</span>
              <strong>₹100 Visit Charge</strong>
            </div>
            <div className="flex justify-between rounded-xl bg-[#FDF9F4] px-3.5 py-2.5">
              <span>5–10 km Distance</span>
              <strong>₹200 Visit Charge</strong>
            </div>
            <div className="flex justify-between rounded-xl bg-[#FDF2F4]/60 px-3.5 py-2.5 text-[#681026]">
              <span>Above 10 km</span>
              <strong>Bridal &amp; Group Only</strong>
            </div>
          </div>
          <p className="text-[11px] text-[#6B5E5A]">
            30–50% advance confirms home slot · Free reschedule up to 4 hours
            before service.
          </p>
        </div>
      </section>

      {/* Service Areas & Trust Checklist */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6 sm:p-8">
          <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-[#681026]">
            <MapPin className="h-6 w-6 text-[#C29140]" />
            Active Home Service Areas
          </h2>
          <p className="mt-1 text-xs text-[#6B5E5A]">
            Started carefully within 3–5 km around MG Road so our staff always
            arrives fresh and punctual:
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {PARLOUR_INFO.homeServiceAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-[#EFE4DA] bg-[#FDF9F4] px-3.5 py-1.5 text-xs font-semibold text-[#681026]"
              >
                {area}
              </span>
            ))}
          </div>

          <h3 className="mt-7 font-display text-2xl font-bold text-[#681026]">
            7 Trust Guarantees at Your Home
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-[#6B5E5A]">
            {[
              '100% Female Certified Staff',
              'Photo ID & Clean Uniform',
              'Sanitized Steel Tools',
              'Fresh Disposable Items',
              'Sealed Product Pouches',
              'Live Staff Arrival Tracking',
              'Instant WhatsApp Bill',
              'Direct Owner Support',
            ].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#681026]" />
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Ready Kit Checklist */}
        <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6 sm:p-8">
          <h2 className="flex items-center gap-2 font-display text-3xl font-bold text-[#681026]">
            <BadgeCheck className="h-6 w-6 text-[#681026]" />
            Staff Home-Visit Ready Kit Checklist
          </h2>
          <p className="mt-1 text-xs text-[#6B5E5A]">
            Every beautician verifies these 6 items before clicking “Started”
            for your home appointment:
          </p>
          <ul className="mt-4 space-y-2.5">
            {HOME_KIT_CHECKLIST.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 rounded-xl bg-[#FDF9F4] px-4 py-2.5 text-xs font-semibold text-[#681026]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Female Staff Available for Home Service */}
      <section>
        <h2 className="font-display text-3xl font-bold text-[#681026]">
          Verified Female Home Beauticians
        </h2>
        <p className="mt-1 text-xs text-[#6B5E5A]">
          Before arrival, you receive her name, photo, and expected time on
          WhatsApp.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {staffMembers.map((st, idx) => {
            const initials = st.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2);
            return (
              <div
                key={st.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EFE4DA] bg-white p-4"
              >
                {idx === 0 ? (
                  <img
                    src={st.image}
                    alt={st.name}
                    className="h-40 w-full rounded-xl object-cover object-top"
                  />
                ) : (
                  <div className="flex h-40 w-full flex-col items-center justify-center rounded-xl border border-[#C29140]/30 bg-gradient-to-br from-[#4E0B1C] via-[#681026] to-[#2E0914] p-3 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#E3B86B]/70 bg-[#2E0914]/70 font-display text-2xl font-bold text-[#E3B86B] shadow-md">
                      {initials}
                    </div>
                    <span className="mt-2.5 text-[10px] font-semibold tracking-wider text-[#F6EBDF]/90 uppercase">
                      {st.experience} · Verified Staff
                    </span>
                  </div>
                )}
                <div className="mt-3">
                  <div className="flex items-center justify-between gap-1">
                    <h3 className="font-display text-xl font-bold text-[#681026]">
                      {st.name}
                    </h3>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      <UserCheck className="h-3 w-3" /> ID Verified
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#681026]">{st.role}</p>
                  <p className="mt-1 text-[11px] text-[#6B5E5A]">{st.specialty}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Home-Eligible Services vs Parlour-Only */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#681026]">
              Services Available at Home ({homeEligible.length})
            </h2>
            <p className="text-xs text-[#6B5E5A]">
              Combine any services to cross the ₹{PARLOUR_INFO.minHomeBooking} home
              minimum.
            </p>
          </div>
          <span className="rounded-full bg-[#FDF2F4] px-3 py-1 text-xs font-semibold text-[#681026]">
            {parlourOnly.length} Heavy-Machine Services marked “Parlour Only”
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {displayedHomeServices.map((srv) => (
            <div
              key={srv.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EFE4DA] bg-white"
            >
              <div>
                <div className="relative h-40 overflow-hidden bg-[#F8F1EA]">
                  <img
                    src={srv.image}
                    alt={srv.name}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover ${
                      srv.imagePosition || 'object-top'
                    } transition duration-500 group-hover:scale-105`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1015]/25 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-800">
                    {srv.availability === 'Both' ? 'Parlour & Home' : srv.availability}
                  </span>
                </div>
                <div className="p-5 pb-0">
                  <div className="flex items-center justify-between text-xs text-[#6B5E5A]">
                    <span className="font-medium text-[#8D7B74] uppercase">{srv.category}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {srv.durationMins} min
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#681026]">
                    {srv.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#6B5E5A]">{srv.description}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#F8F1EA] px-5 py-3.5">
                <span className="text-lg font-bold text-[#681026]">
                  ₹{srv.price.toLocaleString('en-IN')}
                </span>
                <button
                  onClick={() => bookSingleService(srv, 'At Home')}
                  className="flex items-center gap-1 rounded-full bg-[#681026] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4E0B1C]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#EFE4DA]" />
                  Book Home Visit
                </button>
              </div>
            </div>
          ))}
        </div>

        {homeEligible.length > 9 && (
          <div className="text-center">
            <button
              onClick={() => setShowAllHome((v) => !v)}
              className="rounded-full border border-[#D8CCC4] bg-white px-6 py-2.5 text-xs font-semibold text-[#681026] transition hover:border-[#681026]"
            >
              {showAllHome
                ? 'Show Top 9 Home Services'
                : `View All ${homeEligible.length} Home Services`}
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
