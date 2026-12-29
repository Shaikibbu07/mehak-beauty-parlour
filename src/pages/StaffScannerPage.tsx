import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Home,
  Lock,
  MessageSquareQuote,
  QrCode,
  ReceiptIndianRupee,
  Search,
  UserCheck,
} from 'lucide-react';
import { DigitalWalletCard } from '../components/DigitalWalletCard';
import { useParlour } from '../context/ParlourContext';
import { HOME_KIT_CHECKLIST } from '../data/parlourData';
import { HomeVisitStatus } from '../types';

const HOME_FLOW: HomeVisitStatus[] = [
  'Started',
  'Reached',
  'Service Started',
  'Completed',
];

export const StaffScannerPage: React.FC = () => {
  const {
    navigate,
    wallets,
    deductWalletByStaff,
    services,
    staffMembers,
    toggleStaffLeave,
    appointments,
    updateHomeVisitStatus,
  } = useParlour();

  const [staffUnlocked, setStaffUnlocked] = useState(false);
  const [staffPin, setStaffPin] = useState('');
  const [staffPinError, setStaffPinError] = useState('');
  const [loggedInStaffName, setLoggedInStaffName] = useState(
    staffMembers[1]?.name || 'Meera Nair'
  );
  const [scanInput, setScanInput] = useState(wallets[0]?.id || '');
  const [billAmount, setBillAmount] = useState('1199');
  const [serviceNote, setServiceNote] = useState('Signature Glow Facial');
  const [isBridalDiscounted, setIsBridalDiscounted] = useState(false);
  const [addStamp, setAddStamp] = useState(true);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(
    null
  );

  const currentStaff =
    staffMembers.find((s) => s.name === loggedInStaffName) || staffMembers[0];

  const myAppointments = appointments.filter(
    (a) => a.staffName === loggedInStaffName && a.status !== 'Cancelled'
  );

  const matchedWallet = wallets.find(
    (w) =>
      w.id.toLowerCase() === scanInput.trim().toLowerCase() ||
      w.phone === scanInput.trim()
  );

  const handleDeduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!matchedWallet) {
      setResult({ ok: false, message: 'No customer wallet matched this QR/ID.' });
      return;
    }
    const amt = Number(billAmount);
    const res = deductWalletByStaff({
      walletId: matchedWallet.id,
      amount: amt,
      serviceNote,
      staffName: loggedInStaffName,
      isBridalOrDiscounted: isBridalDiscounted,
      addStamp,
    });
    setResult({ ok: res.ok, message: res.message });
  };

  const commissionEarned = Math.round(
    (currentStaff.monthlyRevenue * currentStaff.commissionRate) / 100
  );
  const walletIncentive = currentStaff.walletCardsSold * 75;

  if (!staffUnlocked) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-3xl border border-[#EFE4DA] bg-white p-8 text-center shadow-xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#681026] text-[#EFE4DA]">
            <QrCode className="h-7 w-7" />
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold text-[#681026]">
            Staff Portal Login
          </h1>
          <p className="mt-1 text-xs text-[#6B5E5A]">
            Separate staff login for home-visit tracking &amp; counter QR
            billing.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (staffPin.trim() === '2222') {
                setStaffUnlocked(true);
                setStaffPinError('');
              } else {
                setStaffPinError('Incorrect Staff PIN. Please verify with owner.');
              }
            }}
            className="mt-6 space-y-3 text-left"
          >
            <div>
              <label className="text-xs font-semibold">Select Staff Member</label>
              <select
                value={loggedInStaffName}
                onChange={(e) => setLoggedInStaffName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3 py-2.5 text-sm font-semibold text-[#681026]"
              >
                {staffMembers.map((st) => (
                  <option key={st.id} value={st.name}>
                    {st.name} — {st.role}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-[#681026]">
                Staff Security PIN
              </label>
              <input
                required
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={staffPin}
                onChange={(e) => {
                  setStaffPin(e.target.value.replace(/\D/g, '').slice(0, 4));
                  setStaffPinError('');
                }}
                placeholder="••••"
                className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-4 py-2.5 text-center text-lg tracking-widest outline-none focus:border-[#681026]"
              />
            </div>
            {staffPinError && (
              <p className="text-xs font-semibold text-rose-700">{staffPinError}</p>
            )}
            <button
              type="submit"
              className="w-full rounded-full bg-[#681026] py-3 text-sm font-bold text-white"
            >
              Login to Staff Portal
            </button>
            <button
              type="button"
              onClick={() => setStaffUnlocked(true)}
              className="w-full rounded-full border border-[#EFE4DA] py-2.5 text-xs font-semibold text-[#681026] hover:bg-[#FDF9F4]"
            >
              Quick Demo Staff Login (PIN 2222)
            </button>
          </form>

          <button
            onClick={() => navigate('home')}
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B5E5A] hover:text-[#681026]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Customer Website
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6">
      {/* Header + Staff Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EFE4DA] pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#681026] px-3 py-1 text-xs font-semibold text-white">
            <QrCode className="h-3.5 w-3.5 text-[#EFE4DA]" />
            Staff Portal · Parlour &amp; Home Billing
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold text-[#681026]">
            Welcome, {currentStaff.name}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={loggedInStaffName}
            onChange={(e) => setLoggedInStaffName(e.target.value)}
            className="rounded-full border border-[#EFE4DA] bg-white px-4 py-2 text-xs font-bold text-[#681026]"
            aria-label="Select logged in staff member"
          >
            {staffMembers.map((st) => (
              <option key={st.id} value={st.name}>
                Login as: {st.name}
              </option>
            ))}
          </select>

          <button
            onClick={() => toggleStaffLeave(currentStaff.id)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition ${
              currentStaff.onLeave
                ? 'border border-rose-300 bg-rose-100 text-rose-800'
                : 'border border-emerald-300 bg-emerald-100 text-emerald-800'
            }`}
          >
            {currentStaff.onLeave
              ? 'Status: On Leave (Slots Closed)'
              : 'Status: Available for Slots'}
          </button>

          <button
            onClick={() => {
              setStaffUnlocked(false);
              navigate('home');
            }}
            className="flex items-center gap-1 rounded-full border border-[#EFE4DA] bg-white px-4 py-2 text-xs font-semibold text-[#6B5E5A] hover:text-[#681026]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Customer Site
          </button>
        </div>
      </div>

      {/* Staff KPI & Security Row */}
      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-[#EFE4DA] bg-white p-4">
          <p className="text-xs text-[#6B5E5A]">Assigned Bookings</p>
          <p className="mt-1 font-display text-3xl font-bold text-[#681026]">
            {myAppointments.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#EFE4DA] bg-white p-4">
          <p className="text-xs text-[#6B5E5A]">Est. Commission ({currentStaff.commissionRate}%)</p>
          <p className="mt-1 font-display text-3xl font-bold text-[#681026]">
            ₹{commissionEarned.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-2xl border border-[#EFE4DA] bg-white p-4">
          <p className="text-xs text-[#6B5E5A]">Wallet Sale Incentive</p>
          <p className="mt-1 font-display text-3xl font-bold text-emerald-700">
            ₹{walletIncentive.toLocaleString('en-IN')}
          </p>
          <p className="text-[10px] text-[#6B5E5A]">
            {currentStaff.walletCardsSold} cards × ₹75 avg
          </p>
        </div>
        <div className="flex items-start gap-2 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900">
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <span>
            <strong>Security Lock:</strong> Staff can deduct bills only. Balance
            increases require Owner approval.
          </span>
        </div>
      </div>

      {/* Staff Assigned Appointments & Home Live Status */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-3xl border border-[#EFE4DA] bg-white p-6 lg:col-span-7">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-[#681026]">
            <UserCheck className="h-5 w-5 text-[#681026]" />
            My Parlour &amp; Home Appointments
          </h2>
          {myAppointments.length === 0 ? (
            <p className="text-xs text-[#6B5E5A]">
              No active bookings assigned to {currentStaff.name}.
            </p>
          ) : (
            <div className="space-y-3">
              {myAppointments.map((apt) => (
                <div
                  key={apt.id}
                  className="rounded-2xl border border-[#F8F1EA] bg-[#FDF9F4] p-4 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-mono font-bold text-[#681026]">
                        {apt.id}
                      </span>{' '}
                      <strong className="text-sm text-[#681026]">
                        {apt.customerName}
                      </strong>{' '}
                      <span className="rounded-full bg-white px-2 py-0.5 font-semibold text-[#681026]">
                        {apt.bookingType}
                      </span>
                    </div>
                    <span className="font-bold text-[#681026]">
                      {apt.date} · {apt.timeSlot}
                    </span>
                  </div>
                  <p className="mt-1 text-[#6B5E5A]">
                    Services: {apt.services.map((s) => s.name).join(', ')} (₹
                    {apt.totalAmount.toLocaleString('en-IN')})
                  </p>
                  {apt.bookingType === 'At Home' && (
                    <div className="mt-3 rounded-xl bg-white p-3">
                      <p className="flex items-center gap-1 font-semibold text-[#681026]">
                        <Home className="h-3.5 w-3.5" />
                        Address: {apt.homeAddress} ({apt.areaName})
                      </p>
                      <p className="mt-1 text-[11px] text-[#6B5E5A]">
                        Tap live home visit status (notifies customer &amp; owner):
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {HOME_FLOW.map((st) => (
                          <button
                            key={st}
                            onClick={() => updateHomeVisitStatus(apt.id, st)}
                            className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                              apt.homeStatus === st
                                ? 'bg-[#681026] text-white'
                                : 'border border-[#EFE4DA] bg-[#FDF9F4] text-[#681026] hover:bg-[#FDF2F4]'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 20-Second Wallet Pitch Script + Home Ready Kit */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-3xl border border-[#C29140]/40 bg-gradient-to-br from-[#681026] to-[#4E0B1C] p-6 text-white">
            <p className="flex items-center gap-1.5 text-xs font-bold text-[#EFE4DA] uppercase">
              <MessageSquareQuote className="h-4 w-4" />
              20-Second Wallet Pitch (Earn ₹50–₹100 Incentive)
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#FDF2F4] italic">
              “Madam, today your bill is ₹1,200. If you take our ₹2,000 Wallet
              Super Card, you get ₹2,200 credit right in your phone. Today’s
              bill can be adjusted now, and ₹1,000 remains for your next facial
              or threading. No app needed—it stays in Apple/Google Wallet!”
            </p>
          </div>

          <div className="rounded-3xl border border-[#EFE4DA] bg-white p-5">
            <p className="text-xs font-bold text-[#681026] uppercase">
              Home Visit Kit Checklist
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-[11px] text-[#6B5E5A]">
              {HOME_KIT_CHECKLIST.map((item) => (
                <label key={item} className="flex items-center gap-1.5">
                  <input type="checkbox" defaultChecked className="accent-[#681026]" />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* QR Scanner & Billing Section */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6 shadow-xs">
            <label className="text-xs font-bold text-[#681026] uppercase">
              1. Scan Customer Wallet QR or Enter ID / Mobile
            </label>
            <div className="relative mt-2">
              <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B5E5A]" />
              <input
                type="text"
                value={scanInput}
                onChange={(e) => {
                  setScanInput(e.target.value);
                  setResult(null);
                }}
                placeholder="e.g., MBP-WLT-2041 or 9876501122"
                className="w-full rounded-xl border border-[#EFE4DA] py-2.5 pr-4 pl-10 text-sm font-medium outline-none focus:border-[#681026]"
              />
            </div>

            <div className="mt-2.5 flex flex-wrap gap-2">
              {wallets.map((w) => (
                <button
                  type="button"
                  key={w.id}
                  onClick={() => {
                    setScanInput(w.id);
                    setResult(null);
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    matchedWallet?.id === w.id
                      ? 'bg-[#681026] text-white'
                      : 'border border-[#EFE4DA] bg-[#FDF9F4] text-[#681026]'
                  }`}
                >
                  {w.customerName} ({w.id})
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleDeduct}
            className="space-y-4 rounded-3xl border border-[#EFE4DA] bg-white p-6 shadow-xs"
          >
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-[#681026]">
              <ReceiptIndianRupee className="h-5 w-5 text-[#681026]" />
              2. Complete Billing &amp; Deduct Wallet
            </h2>

            <div>
              <label className="text-xs font-semibold">Service Performed</label>
              <select
                value={serviceNote}
                onChange={(e) => {
                  const chosen = services.find((s) => s.name === e.target.value);
                  setServiceNote(e.target.value);
                  if (chosen) {
                    setBillAmount(String(chosen.price));
                    setIsBridalDiscounted(Boolean(chosen.isBridalOrDiscounted));
                  }
                }}
                className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
              >
                {services.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name} (₹{s.price})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold">Total Bill Amount (₹) *</label>
              <input
                required
                min={1}
                type="number"
                value={billAmount}
                onChange={(e) => setBillAmount(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm font-bold text-[#681026] outline-none focus:border-[#681026]"
              />
            </div>

            <div className="space-y-2 text-xs">
              <label className="flex items-center gap-2 font-medium text-[#681026]">
                <input
                  type="checkbox"
                  checked={isBridalDiscounted}
                  onChange={(e) => setIsBridalDiscounted(e.target.checked)}
                  className="accent-[#681026]"
                />
                Bridal / Discounted Package (Applies 50% Max Wallet Cap Rule)
              </label>
              <label className="flex items-center gap-2 font-medium text-[#681026]">
                <input
                  type="checkbox"
                  checked={addStamp}
                  onChange={(e) => setAddStamp(e.target.checked)}
                  className="accent-[#681026]"
                />
                Add +1 Visit Stamp &amp; Unlock Scratch Card
              </label>
            </div>

            {result && (
              <div
                className={`flex items-start gap-2 rounded-xl p-3 text-xs font-semibold ${
                  result.ok
                    ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border border-rose-200 bg-rose-50 text-rose-800'
                }`}
              >
                {result.ok ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{result.message}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={!matchedWallet}
              className="w-full rounded-full bg-[#681026] py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#4E0B1C] disabled:opacity-50"
            >
              {isBridalDiscounted
                ? `Deduct 50% (₹${Math.floor(Number(billAmount || 0) * 0.5).toLocaleString('en-IN')}) from Wallet`
                : `Deduct ₹${Number(billAmount || 0).toLocaleString('en-IN')} from Wallet`}
            </button>
          </form>
        </div>

        <div className="lg:col-span-6">
          {matchedWallet ? (
            <div className="space-y-4">
              <DigitalWalletCard wallet={matchedWallet} compact />
              <div className="rounded-2xl border border-[#EFE4DA] bg-white p-5 text-xs">
                <p className="font-bold text-[#681026] uppercase">
                  Customer Profile Preferences (Remembered Automatically)
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2 text-[#6B5E5A]">
                  <span>
                    <strong>Skin:</strong> {matchedWallet.skinType}
                  </span>
                  <span>
                    <strong>Hair:</strong> {matchedWallet.hairType}
                  </span>
                  <span>
                    <strong>Allergies:</strong> {matchedWallet.allergies}
                  </span>
                  <span>
                    <strong>Fav Staff:</strong> {matchedWallet.favouriteStaff}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-72 flex-col items-center justify-center rounded-3xl border border-dashed border-[#C29140] bg-white p-6 text-center">
              <QrCode className="h-10 w-10 text-[#C29140]" />
              <p className="mt-3 font-display text-2xl font-bold text-[#681026]">
                No Wallet Matched
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
