import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BellRing,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Home,
  MapPin,
  Phone,
  Sparkles,
  Store,
  Trash2,
  UserCheck,
  Wallet,
} from 'lucide-react';
import { useParlour } from '../context/ParlourContext';
import { PARLOUR_INFO } from '../data/parlourData';
import { WhatsAppLineIcon } from '../components/BrandIcons';
import { PhoneNumberInput } from '../components/PhoneNumberInput';
import { isValidStoredPhone } from '../utils/phone';
import { Appointment } from '../types';

const TIME_SLOTS = [
  { label: '10:00 AM', happyHour: false },
  { label: '11:30 AM', happyHour: false },
  { label: '01:00 PM', happyHour: true },
  { label: '02:30 PM', happyHour: true },
  { label: '04:30 PM', happyHour: false },
  { label: '06:00 PM', happyHour: false },
  { label: '07:15 PM', happyHour: false },
];

const DISTANCE_OPTIONS = [
  { id: '0-3 km', label: '0–3 km (Free above ₹999)', charge: 0 },
  { id: '3-5 km', label: '3–5 km (₹100 Visit Charge)', charge: 100 },
  { id: '5-10 km', label: '5–10 km (₹200 Visit Charge)', charge: 200 },
  { id: '10+ km', label: '10+ km (Bridal & Group Only · ₹350)', charge: 350 },
] as const;

function formatHumanDate(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export const BookPage: React.FC = () => {
  const {
    services,
    staffMembers,
    bookingMode,
    setBookingMode,
    bookingServices,
    toggleBookingService,
    preferredStaff,
    setPreferredStaff,
    appointments,
    loggedInCustomerPhone,
    loggedInCustomerWallet,
    isOwnerLoggedIn,
    openCustomerAuthModal,
    createAppointment,
    offers,
    navigate,
  } = useParlour();

  const todayIso = useMemo(() => new Date().toLocaleDateString('en-CA'), []);

  const tomorrow = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toLocaleDateString('en-CA');
  }, []);

  const [date, setDate] = useState(tomorrow);
  const [formError, setFormError] = useState('');
  const [timeSlot, setTimeSlot] = useState('11:30 AM');
  const [customerName, setCustomerName] = useState(
    loggedInCustomerWallet?.customerName || ''
  );
  const [phone, setPhone] = useState(loggedInCustomerWallet?.phone || '');

  useEffect(() => {
    if (loggedInCustomerWallet) {
      setCustomerName((prev) => prev || loggedInCustomerWallet.customerName);
      setPhone((prev) => prev || loggedInCustomerWallet.phone);
    }
  }, [loggedInCustomerWallet]);
  const [notes, setNotes] = useState('');
  const [isFirstVisit, setIsFirstVisit] = useState(true);

  // Home service specific fields
  const [homeAddress, setHomeAddress] = useState('');
  const [landmark, setLandmark] = useState('');
  const [areaName, setAreaName] = useState(PARLOUR_INFO.homeServiceAreas[0]);
  const [distanceBand, setDistanceBand] =
    useState<NonNullable<Appointment['distanceBand']>>('0-3 km');

  const [paymentMethod, setPaymentMethod] =
    useState<Appointment['paymentMethod']>('Pay at Parlour');
  const [confirmedApt, setConfirmedApt] = useState<Appointment | null>(null);

  // Staff availability / leave check
  const chosenStaffObj = staffMembers.find((s) => s.name === preferredStaff);
  const staffOnLeave = Boolean(chosenStaffObj?.onLeave);

  // Double-booking prevention: find slots already booked for chosen date & staff
  const bookedSlotsForSelection = useMemo(() => {
    return appointments
      .filter(
        (a) =>
          a.date === date &&
          a.status === 'Confirmed' &&
          (preferredStaff === 'Any Available Stylist'
            ? false
            : a.staffName === preferredStaff)
      )
      .map((a) => a.timeSlot);
  }, [appointments, date, preferredStaff]);

  const isChosenSlotTaken =
    staffOnLeave || bookedSlotsForSelection.includes(timeSlot);

  // Parlour-only items inside Home mode warning
  const parlourOnlyConflicts =
    bookingMode === 'At Home'
      ? bookingServices.filter((s) => s.availability === 'At Parlour')
      : [];

  const selectedSlotMeta = TIME_SLOTS.find((t) => t.label === timeSlot);
  const isHappyHour = Boolean(selectedSlotMeta?.happyHour);

  const servicesSubtotal = bookingServices.reduce((sum, s) => sum + s.price, 0);
  const homeBelowMin =
    bookingMode === 'At Home' && servicesSubtotal < PARLOUR_INFO.minHomeBooking;

  const distanceCharge =
    bookingMode === 'At Home'
      ? DISTANCE_OPTIONS.find((d) => d.id === distanceBand)?.charge ?? 0
      : 0;

  // Profit Protection: cannot combine Happy Hour discount with Wallet Balance
  const happyHourDiscount =
    isHappyHour && paymentMethod !== 'Wallet Balance' && paymentMethod !== 'Split Wallet + UPI'
      ? Math.round((servicesSubtotal * offers.happyHourDiscountPercent) / 100)
      : 0;

  const finalTotal = Math.max(0, servicesSubtotal - happyHourDiscount + distanceCharge);
  const totalDuration = bookingServices.reduce((sum, s) => sum + s.durationMins, 0);

  // Profit Protection: Max 50% wallet cap on Bridal / Discounted services
  const hasBridalOrDiscounted = bookingServices.some(
    (s) => s.isBridalOrDiscounted
  );
  const walletCap = hasBridalOrDiscounted
    ? Math.floor(finalTotal * 0.5)
    : finalTotal;
  const nonBridalOver10Km =
    bookingMode === 'At Home' &&
    distanceBand === '10+ km' &&
    !hasBridalOrDiscounted;
  const upiAdvanceAmount = Math.round(finalTotal * 0.4);

  const handleConfirm = (e: React.FormEvent, asWaitlist = false) => {
    e.preventDefault();
    if (bookingServices.length === 0) {
      setFormError('Please select at least one service to book.');
      return;
    }
    if (!date || date < todayIso) {
      setFormError('Please choose today or an upcoming appointment date.');
      return;
    }
    if (bookingMode === 'At Home' && !homeAddress.trim()) {
      setFormError('Please enter your full house / flat address for home service.');
      return;
    }
    if (!customerName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!isValidStoredPhone(phone)) {
      setFormError('Please enter a valid 10-digit or international mobile number.');
      return;
    }
    if (!asWaitlist && (parlourOnlyConflicts.length > 0 || homeBelowMin || nonBridalOver10Km)) {
      setFormError('Please resolve the service/distance notice above before confirming.');
      return;
    }
    setFormError('');

    const effectivePayment: Appointment['paymentMethod'] =
      hasBridalOrDiscounted && paymentMethod === 'Wallet Balance'
        ? 'Split Wallet + UPI'
        : paymentMethod;

    const advancePaid =
      effectivePayment === 'Wallet Balance' || effectivePayment === 'Split Wallet + UPI'
        ? Math.min(walletCap, loggedInCustomerWallet?.balance || 0)
        : effectivePayment === 'UPI Advance'
        ? upiAdvanceAmount
        : 0;

    const created = createAppointment(
      {
        customerName: customerName.trim(),
        phone: phone.trim(),
        bookingType: bookingMode,
        services: bookingServices.map((s) => ({
          id: s.id,
          name: s.name,
          price: s.price,
          durationMins: s.durationMins,
          isBridalOrDiscounted: s.isBridalOrDiscounted,
        })),
        date,
        timeSlot,
        staffName:
          preferredStaff === 'Any Available Stylist'
            ? staffMembers.find((s) => !s.onLeave)?.name || 'Meera Nair'
            : preferredStaff,
        homeAddress: bookingMode === 'At Home' ? homeAddress.trim() : undefined,
        landmark: bookingMode === 'At Home' ? landmark.trim() : undefined,
        areaName: bookingMode === 'At Home' ? areaName : undefined,
        distanceBand: bookingMode === 'At Home' ? distanceBand : undefined,
        visitCharge: distanceCharge,
        notes: notes.trim() || undefined,
        isFirstVisit,
        isHappyHour: happyHourDiscount > 0,
        totalAmount: finalTotal,
        advancePaid,
        paymentMethod: effectivePayment,
      },
      asWaitlist ? 'Waitlist' : 'Confirmed'
    );

    setConfirmedApt(created);
  };

  if (!loggedInCustomerPhone && !isOwnerLoggedIn) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <div className="rounded-3xl border border-[#EFE4DA] bg-white p-8 shadow-lg">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FDF2F4] text-[#681026]">
            <Phone className="h-7 w-7 text-[#C29140]" />
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold text-[#681026]">
            Welcome! Sign In to Reserve Your Visit
          </h1>
          <p className="mt-2 text-sm text-[#6B5E5A]">
            Please share your mobile number so we can gently save your slot,
            pre-fill your preferences, and send your confirmation on WhatsApp.
          </p>
          <button
            onClick={() => openCustomerAuthModal('booking')}
            className="mt-6 w-full rounded-full bg-[#681026] py-4 text-sm font-bold text-white shadow-md hover:bg-[#4E0B1C]"
          >
            Continue With Mobile Number
          </button>
          <a
            href={`https://wa.me/${PARLOUR_INFO.whatsappNumber}?text=${encodeURIComponent(
              'Hi Mehak Beauty Parlour! I have a query about booking an appointment.'
            )}`}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-[#EFE4DA] bg-[#FDF9F4] py-3 text-xs font-semibold text-[#681026] hover:border-[#C29140]"
          >
            <WhatsAppLineIcon className="h-4 w-4 text-[#C29140]" />
            Any Query? Chat Directly on WhatsApp ({PARLOUR_INFO.phone})
          </a>
        </div>
      </div>
    );
  }

  if (confirmedApt) {
    const waText = encodeURIComponent(
      `Hi Mehak Beauty Parlour! ${
        confirmedApt.status === 'Waitlist' ? 'Waitlist request' : 'Booking'
      } ${confirmedApt.id} (${confirmedApt.bookingType}) on ${confirmedApt.date} at ${
        confirmedApt.timeSlot
      }. Name: ${confirmedApt.customerName}`
    );

    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-[#C29140]/40 bg-white p-7 shadow-xl sm:p-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <p className="mt-4 text-xs font-bold tracking-widest text-[#C29140] uppercase">
            {confirmedApt.bookingType} · Reference {confirmedApt.id}
          </p>
          <h1 className="mt-1 font-display text-4xl font-bold text-[#681026]">
            {confirmedApt.status === 'Waitlist'
              ? `Added to Waiting List, ${confirmedApt.customerName}!`
              : `Appointment Confirmed, ${confirmedApt.customerName}!`}
          </h1>
          <p className="mt-2 text-sm text-[#6B5E5A]">
            Your booking summary is ready below—tap{' '}
            <strong>Open WhatsApp Confirmation</strong> to save it on WhatsApp
            ({confirmedApt.phone}).{' '}
            {confirmedApt.staffName === PARLOUR_INFO.ownerName
              ? `Owner & Lead Artist ${PARLOUR_INFO.ownerName} has been notified.`
              : `Owner ${PARLOUR_INFO.ownerName} and ${confirmedApt.staffName} have been notified.`}
          </p>

          <div className="mt-6 grid gap-3 rounded-2xl bg-[#FDF9F4] p-5 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs text-[#6B5E5A]">Date &amp; Time</p>
              <p className="font-bold text-[#681026]">
                {formatHumanDate(confirmedApt.date)} · {confirmedApt.timeSlot}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6B5E5A]">Assigned Specialist</p>
              <p className="font-bold text-[#681026]">{confirmedApt.staffName}</p>
            </div>
            {confirmedApt.bookingType === 'At Home' && (
              <div className="sm:col-span-2">
                <p className="text-xs text-[#6B5E5A]">Home Service Address</p>
                <p className="font-semibold text-[#681026]">
                  {confirmedApt.homeAddress} ({confirmedApt.areaName} ·{' '}
                  {confirmedApt.distanceBand})
                </p>
              </div>
            )}
            <div>
              <p className="text-xs text-[#6B5E5A]">Total Bill</p>
              <p className="font-bold text-[#681026]">
                ₹{confirmedApt.totalAmount.toLocaleString('en-IN')} ({confirmedApt.paymentMethod})
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6B5E5A]">Services</p>
              <p className="font-semibold text-[#681026]">
                {confirmedApt.services.map((s) => s.name).join(', ')}
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 text-xs sm:grid-cols-2">
            <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-emerald-900">
              <WhatsAppLineIcon className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="font-bold">WhatsApp + Reschedule Link Sent</p>
                <p className="mt-0.5 opacity-85">
                  Free reschedule up to 4 hours before visit.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-xl border border-[#EFE4DA] bg-[#FDF2F4]/60 p-3.5 text-[#681026]">
              <BellRing className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="font-bold">Staff &amp; Owner Notified</p>
                <p className="mt-0.5 opacity-85">
                  Live tracking enabled in Owner &amp; Staff Portals.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${PARLOUR_INFO.whatsappNumber}?text=${waText}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full bg-[#681026] px-5 py-3 text-xs font-semibold text-white"
            >
              <WhatsAppLineIcon className="h-4 w-4" />
              Open WhatsApp Confirmation
            </a>
            <button
              onClick={() => setConfirmedApt(null)}
              className="rounded-full border border-[#C29140] px-5 py-3 text-xs font-semibold text-[#681026]"
            >
              Book Another Slot
            </button>
            <button
              onClick={() => navigate('home')}
              className="rounded-full bg-[#681026] px-5 py-3 text-xs font-semibold text-white"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-10 sm:px-6 sm:pt-7">
      <div className="mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F4] px-3.5 py-1 text-xs font-bold text-[#681026]">
          <CalendarCheck className="h-3.5 w-3.5 text-[#C29140]" />
          Smart Slot &amp; Zero Double-Booking
        </span>
        <h1 className="mt-2 font-display text-4xl font-bold text-[#681026] sm:text-5xl">
          Book Parlour or Home Service
        </h1>
      </div>

      {/* Mode Switch */}
      <div className="mb-8 inline-flex rounded-full border border-[#EFE4DA] bg-white p-1">
        <button
          type="button"
          onClick={() => setBookingMode('At Parlour')}
          className={`flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition ${
            bookingMode === 'At Parlour'
              ? 'bg-[#681026] text-white'
              : 'text-[#6B5E5A] hover:text-[#681026]'
          }`}
        >
          <Store className="h-3.5 w-3.5" />
          At Parlour
        </button>
        <button
          type="button"
          onClick={() => setBookingMode('At Home')}
          className={`flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition ${
            bookingMode === 'At Home'
              ? 'bg-[#681026] text-white'
              : 'text-[#6B5E5A] hover:text-[#681026]'
          }`}
        >
          <Home className="h-3.5 w-3.5" />
          At Home (Min ₹{PARLOUR_INFO.minHomeBooking})
        </button>
      </div>

      <form noValidate onSubmit={(e) => handleConfirm(e, false)} className="grid gap-8 lg:grid-cols-12">
        {/* Left 7 cols */}
        <div className="space-y-6 lg:col-span-7">
          {/* 1. Services */}
          <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-[#681026]">
                1. Selected Services ({bookingServices.length})
              </h2>
              <button
                type="button"
                onClick={() => navigate('services')}
                className="shrink-0 whitespace-nowrap text-xs font-semibold text-[#681026] hover:underline"
              >
                + Full Price List
              </button>
            </div>

            {parlourOnlyConflicts.length > 0 && (
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p className="font-bold">
                    Parlour-Only heavy-machine service selected in Home mode:
                  </p>
                  <p>
                    {parlourOnlyConflicts.map((c) => c.name).join(', ')}. Switch
                    to “At Parlour” or remove it to proceed with Home Service.
                  </p>
                </div>
              </div>
            )}

            {homeBelowMin && (
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Minimum Home Booking is ₹{PARLOUR_INFO.minHomeBooking}. Add ₹
                  {PARLOUR_INFO.minHomeBooking - servicesSubtotal} more in
                  services below.
                </span>
              </div>
            )}

            {bookingServices.length > 0 && (
              <div className="mt-4 space-y-2">
                {bookingServices.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between rounded-xl border border-[#F8F1EA] bg-[#FDF9F4] px-3 py-2 text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={s.image}
                        alt={s.name}
                        className="h-11 w-11 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-semibold text-[#681026]">{s.name}</p>
                        <p className="text-xs text-[#6B5E5A]">
                          {s.durationMins} mins · ₹{s.price.toLocaleString('en-IN')} ·{' '}
                          {s.availability}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleBookingService(s)}
                      className="rounded-full p-1.5 text-[#6B5E5A] hover:bg-white hover:text-rose-700"
                      title="Remove service"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <p className="mt-4 text-xs font-semibold text-[#6B5E5A]">
              Quick Add {bookingMode === 'At Home' ? 'Home-Eligible' : 'Popular'} Services:
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {services
                .filter((s) =>
                  bookingMode === 'At Home' ? s.availability !== 'At Parlour' : true
                )
                .slice(0, 9)
                .map((s) => {
                  const active = bookingServices.some((b) => b.id === s.id);
                  return (
                    <button
                      type="button"
                      key={s.id}
                      onClick={() => toggleBookingService(s)}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? 'bg-[#681026] text-white'
                          : 'border border-[#EFE4DA] bg-white text-[#681026] hover:bg-[#FDF2F4]'
                      }`}
                    >
                      {s.name} (₹{s.price.toLocaleString('en-IN')})
                    </button>
                  );
                })}
            </div>
          </div>

          {/* 2. Home Address Section (when At Home) */}
          {bookingMode === 'At Home' && (
            <div className="rounded-3xl border border-[#C29140]/50 bg-white p-6 space-y-4">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-[#681026]">
                <MapPin className="h-5 w-5" />
                2. Home Address &amp; Service Area Check
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="book-home-area" className="text-xs font-semibold">
                    Service Area *
                  </label>
                  <select
                    id="book-home-area"
                    aria-label="Home service area"
                    value={areaName}
                    onChange={(e) => setAreaName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
                  >
                    {PARLOUR_INFO.homeServiceAreas.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="book-distance-band" className="text-xs font-semibold">
                    Distance from MG Road Studio
                  </label>
                  <select
                    id="book-distance-band"
                    aria-label="Distance from MG Road studio"
                    value={distanceBand}
                    onChange={(e) => {
                      setDistanceBand(
                        e.target.value as NonNullable<Appointment['distanceBand']>
                      );
                      setFormError('');
                    }}
                    className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
                  >
                    {DISTANCE_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              {nonBridalOver10Km && (
                <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Distances above 10 km are reserved for{' '}
                    <strong>Bridal or Group Packages</strong>. Please add a Bridal
                    / Engagement package or choose a 0–10 km zone.
                  </span>
                </div>
              )}
              <div>
                <label className="text-xs font-semibold">
                  Full House / Flat Address *
                </label>
                <input
                  required
                  type="text"
                  value={homeAddress}
                  onChange={(e) => setHomeAddress(e.target.value)}
                  placeholder="House/Flat No, Building, Street Name"
                  className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
                />
              </div>
              <div>
                <label className="text-xs font-semibold">
                  Landmark / Google Map Pin Note
                </label>
                <input
                  type="text"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  placeholder="e.g., Opposite Metro Gate 2"
                  className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
                />
              </div>
            </div>
          )}

          {/* 3. Date, Available Slots & Staff */}
          <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6">
            <h2 className="font-display text-2xl font-bold text-[#681026]">
              {bookingMode === 'At Home' ? '3.' : '2.'} Available Slots &amp; Staff
            </h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="book-date" className="text-xs font-semibold">
                  Appointment Date *
                </label>
                <input
                  id="book-date"
                  required
                  type="date"
                  min={todayIso}
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setFormError('');
                  }}
                  className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
                />
              </div>

              <div>
                <label htmlFor="book-staff" className="text-xs font-semibold">
                  Preferred Beautician / Stylist
                </label>
                <select
                  id="book-staff"
                  value={preferredStaff}
                  onChange={(e) => setPreferredStaff(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
                >
                  <option value="Any Available Stylist">Any Available Stylist</option>
                  {staffMembers.map((st) => (
                    <option key={st.id} value={st.name}>
                      {st.name} {st.onLeave ? '(On Leave)' : `— ${st.role}`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {staffOnLeave && (
              <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs font-semibold text-amber-900">
                {preferredStaff} is marked on leave—her slots are closed
                automatically. Choose “Any Available Stylist” or join the
                waiting list.
              </div>
            )}

            <div className="mt-4">
              <label className="text-xs font-semibold">
                Available Time Slots (Mon–Thu Afternoon = {offers.happyHourDiscountPercent}% Happy Hour)
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {TIME_SLOTS.map((slot) => {
                  const taken =
                    staffOnLeave || bookedSlotsForSelection.includes(slot.label);
                  return (
                    <button
                      type="button"
                      key={slot.label}
                      onClick={() => setTimeSlot(slot.label)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                        taken
                          ? 'border-rose-200 bg-rose-50 text-rose-800'
                          : timeSlot === slot.label
                          ? 'border-[#681026] bg-[#681026] text-white'
                          : 'border-[#EFE4DA] bg-[#FDF9F4] text-[#681026] hover:border-[#C29140]'
                      }`}
                    >
                      <span>{slot.label}</span>
                      <span className="block text-[10px]">
                        {taken
                          ? 'Slot Full (Waitlist)'
                          : slot.happyHour
                          ? '20% Happy Hour'
                          : 'Available'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 4. Customer Details */}
          <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6">
            <h2 className="font-display text-2xl font-bold text-[#681026]">
              {bookingMode === 'At Home' ? '4.' : '3.'} Your Contact Details
            </h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold">Full Name *</label>
                <input
                  required
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">
                  WhatsApp Mobile Number *
                </label>
                <PhoneNumberInput
                  value={phone}
                  onChange={setPhone}
                  placeholder="WhatsApp number (any country)"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="text-xs font-semibold">
                Skin / Hair Notes or Allergies (Saved to Profile)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any sensitive skin preference, bridal trial request, etc."
                className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
              />
            </div>

            <label className="mt-3 flex items-center gap-2 text-xs font-medium text-[#681026]">
              <input
                type="checkbox"
                checked={isFirstVisit}
                onChange={(e) => setIsFirstVisit(e.target.checked)}
                className="accent-[#681026]"
              />
              First visit to Mehak Beauty Parlour (free skin consultation included)
            </label>
          </div>
        </div>

        {/* Right 5 cols: Sticky Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 rounded-3xl border border-[#C29140]/40 bg-white p-6 shadow-lg">
            <h3 className="font-display text-2xl font-bold text-[#681026]">
              {bookingMode} Booking Summary
            </h3>

            <div className="mt-4 space-y-2 border-b border-[#F8F1EA] pb-4 text-sm">
              <div className="flex justify-between text-[#6B5E5A]">
                <span>Date &amp; Time</span>
                <span className="font-semibold text-[#681026]">
                  {formatHumanDate(date)} · {timeSlot}
                </span>
              </div>
              <div className="flex justify-between text-[#6B5E5A]">
                <span>Stylist</span>
                <span className="font-semibold text-[#681026]">{preferredStaff}</span>
              </div>
              <div className="flex justify-between text-[#6B5E5A]">
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> Est. Duration
                </span>
                <span className="font-semibold text-[#681026]">{totalDuration} mins</span>
              </div>
            </div>

            <div className="mt-4 space-y-2 border-b border-[#F8F1EA] pb-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[#6B5E5A]">Services Total</span>
                <span>₹{servicesSubtotal.toLocaleString('en-IN')}</span>
              </div>
              {distanceCharge > 0 && (
                <div className="flex justify-between text-[#6B5E5A]">
                  <span>Home Visit Charge ({distanceBand})</span>
                  <span>+₹{distanceCharge}</span>
                </div>
              )}
              {happyHourDiscount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Happy Hour ({offers.happyHourDiscountPercent}%)</span>
                  <span>-₹{happyHourDiscount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between pt-1 text-lg font-bold text-[#681026]">
                <span>Payable Total</span>
                <span>₹{finalTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {hasBridalOrDiscounted && (
              <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[11px] text-amber-900">
                <strong>Profit Protection Rule:</strong> Bridal &amp;
                discounted packages allow max <strong>50% (₹{walletCap.toLocaleString('en-IN')})</strong>{' '}
                from Wallet Credit; remaining via UPI/Cash.
              </div>
            )}

            <div className="mt-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-[#681026]">Payment Option</p>
                {!loggedInCustomerWallet && (
                  <button
                    type="button"
                    onClick={() => openCustomerAuthModal('general')}
                    className="text-[11px] font-bold text-[#681026] underline"
                  >
                    Login with phone for Wallet
                  </button>
                )}
              </div>
              <div className="mt-2 space-y-2 text-xs">
                {(
                  [
                    {
                      id: 'Pay at Parlour',
                      desc:
                        bookingMode === 'At Home'
                          ? 'Pay after home service via UPI/Cash'
                          : 'Pay after your service via Cash, UPI or Card',
                    },
                    {
                      id: 'Wallet Balance',
                      desc: !loggedInCustomerWallet
                        ? 'Login with phone number to use Wallet Balance'
                        : hasBridalOrDiscounted
                        ? `50% Wallet Cap (₹${walletCap.toLocaleString('en-IN')}) + Remaining Cash/UPI`
                        : `Use your Wallet (Bal: ₹${loggedInCustomerWallet.balance.toLocaleString('en-IN')})`,
                    },
                    {
                      id: 'UPI Advance',
                      desc: `Pay 40% advance (₹${upiAdvanceAmount.toLocaleString('en-IN')}) now; ₹${Math.max(0, finalTotal - upiAdvanceAmount).toLocaleString('en-IN')} on visit`,
                    },
                  ] as const
                ).map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 transition ${
                      paymentMethod === opt.id
                        ? 'border-[#C29140] bg-[#FDF2F4]'
                        : 'border-[#EFE4DA]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === opt.id}
                      onChange={() => setPaymentMethod(opt.id)}
                      className="mt-0.5 accent-[#681026]"
                    />
                    <div>
                      <p className="font-bold text-[#681026]">{opt.id}</p>
                      <p className="text-[11px] text-[#6B5E5A]">{opt.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {paymentMethod === 'UPI Advance' && finalTotal > 0 && (
              <div className="mt-3 rounded-xl border border-[#EFE4DA] bg-[#FDF9F4] p-3 text-xs text-[#681026]">
                <div className="flex justify-between font-bold">
                  <span>40% UPI Advance Now</span>
                  <span>₹{upiAdvanceAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="mt-1 flex justify-between text-[11px] text-[#6B5E5A]">
                  <span>Remaining Balance on Visit</span>
                  <span>
                    ₹{Math.max(0, finalTotal - upiAdvanceAmount).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            )}

            {formError && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-800">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {isChosenSlotTaken ? (
              <button
                type="button"
                onClick={(e) => handleConfirm(e, true)}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-amber-700 py-3.5 text-sm font-bold text-white shadow-md hover:bg-amber-800"
              >
                <BellRing className="h-4 w-4" />
                Join Waiting List (Alert When Slot Opens)
              </button>
            ) : (
              <button
                type="submit"
                disabled={
                  bookingServices.length === 0 ||
                  parlourOnlyConflicts.length > 0 ||
                  homeBelowMin ||
                  nonBridalOver10Km
                }
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#681026] py-3.5 text-xs font-bold text-white transition hover:bg-[#4E0B1C] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Sparkles className="h-4 w-4 text-[#E3B86B]" />
                Confirm Appointment Now
              </button>
            )}

            <div className="mt-3 flex items-center justify-center gap-4 text-[11px] text-[#6B5E5A]">
              <span className="flex items-center gap-1">
                <UserCheck className="h-3.5 w-3.5 text-[#C29140]" /> 4-Hr Free Reschedule
              </span>
              <span className="flex items-center gap-1">
                <Wallet className="h-3.5 w-3.5 text-[#C29140]" /> Earns Stamp + Scratch Card
              </span>
            </div>

            <div className="mt-4 rounded-2xl border border-[#EFE4DA] bg-[#FDF9F4] p-3.5 text-center">
              <p className="text-[11px] text-[#6B5E5A]">
                Have a query while booking? Ask us directly:
              </p>
              <a
                href={`https://wa.me/${PARLOUR_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Hi Mehak Beauty Parlour! I have a query while booking (${bookingMode} on ${date} at ${timeSlot}${
                    bookingServices.length
                      ? ` for ${bookingServices.map((s) => s.name).join(', ')}`
                      : ''
                  }).`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#D8CCC4] bg-white py-2.5 text-xs font-bold text-[#681026] transition hover:border-[#681026]"
              >
                <WhatsAppLineIcon className="h-3.5 w-3.5 text-[#C29140]" />
                Chat Directly on WhatsApp ({PARLOUR_INFO.phone})
              </a>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
