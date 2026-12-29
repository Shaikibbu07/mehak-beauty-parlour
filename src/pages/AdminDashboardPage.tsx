import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  ArrowLeft,
  BarChart3,
  Bell,
  Cake,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Edit3,
  Home,
  ImagePlus,
  Lock,
  Megaphone,
  PlusCircle,
  QrCode,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
  Wallet,
  XCircle,
} from 'lucide-react';
import { useParlour } from '../context/ParlourContext';
import { WhatsAppLineIcon } from '../components/BrandIcons';
import { PARLOUR_INFO, SERVICE_CATEGORIES } from '../data/parlourData';
import { verifyOwnerCredentials } from '../utils/auth';
import { OwnerOfferPost } from '../types';

type AdminTab =
  | 'appointments'
  | 'wallets'
  | 'retention'
  | 'reports'
  | 'offers'
  | 'growth'
  | 'logs';

export const AdminDashboardPage: React.FC = () => {
  const {
    navigate,
    isOwnerLoggedIn,
    loginOwnerWithPhone,
    logoutOwner,
    appointments,
    updateAppointmentStatus,
    wallets,
    walletRequests,
    approveWalletTopupRequest,
    rejectWalletTopupRequest,
    adjustWalletByOwner,
    exportCustomersCsv,
    exportStudioBackup,
    services,
    addService,
    updateService,
    deleteService,
    updateServicePrice,
    staffMembers,
    addStaffMember,
    removeStaffMember,
    toggleStaffLeave,
    offers,
    updateOffers,
    offerPosts,
    addOfferPost,
    toggleOfferPostActive,
    removeOfferPost,
    bridalSlides,
    addBridalSlide,
    removeBridalSlide,
    notifications,
    logNotification,
    showToast,
  } = useParlour();

  const [ownerPhone, setOwnerPhone] = useState('');
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('appointments');

  const [adjustWalletId, setAdjustWalletId] = useState(wallets[0]?.id || '');
  const [adjustAmount, setAdjustAmount] = useState('200');
  const [adjustReason, setAdjustReason] = useState('Owner Goodwill / Cash Top-up');
  const [offerDraft, setOfferDraft] = useState(offers);
  const [adBadge, setAdBadge] = useState('Festive Special');
  const [adTitle, setAdTitle] = useState('');
  const [adPromoTag, setAdPromoTag] = useState('');
  const [adCategory, setAdCategory] =
    useState<OwnerOfferPost['category']>('All Services');
  const [adValidUntil, setAdValidUntil] = useState('Limited Time Offer');
  const [adDescription, setAdDescription] = useState('');
  const [newSlideTitle, setNewSlideTitle] = useState('');
  const [newSlideSubtitle, setNewSlideSubtitle] = useState('Royal HD Bridal Look by MD Fatimah');
  const [newSrvName, setNewSrvName] = useState('');
  const [newSrvCategory, setNewSrvCategory] = useState<(typeof SERVICE_CATEGORIES)[number]>('Facial & Clean-Up');
  const [newSrvPrice, setNewSrvPrice] = useState('799');
  const [newSrvDuration, setNewSrvDuration] = useState('45');
  const [newSrvAvail, setNewSrvAvail] = useState<'Both' | 'At Parlour' | 'At Home'>('Both');
  const [newSrvDesc, setNewSrvDesc] = useState('');
  const [newSrvImage, setNewSrvImage] = useState('');
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffRole, setNewStaffRole] = useState('Senior Beautician');
  const [newStaffExp, setNewStaffExp] = useState('4 Years');
  const [newStaffSpec, setNewStaffSpec] = useState('Facials, Waxing & Threading');
  const [newStaffComm, setNewStaffComm] = useState('12');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await verifyOwnerCredentials(ownerPhone, pin);
    if (!ok) {
      setPinError('Invalid portal credentials. Please check your mobile number and security PIN.');
      return;
    }
    const unlocked = await loginOwnerWithPhone(ownerPhone, true);
    if (unlocked) {
      setPinError('');
    } else {
      setPinError('Invalid portal credentials. Please check your mobile number and security PIN.');
    }
  };

  if (!isOwnerLoggedIn) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-3xl border border-[#EFE4DA] bg-white p-8 text-center shadow-xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#681026] text-[#EFE4DA]">
            <Lock className="h-7 w-7" />
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold text-[#681026]">
            Owner Portal Sign In
          </h1>
          <p className="mt-1 text-xs text-[#6B5E5A]">
            Restricted to <strong>{PARLOUR_INFO.ownerName}</strong> — view
            customer bookings, wallet totals &amp; reports.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-3 text-left">
            <div>
              <label className="text-xs font-semibold text-[#681026]">
                Registered Owner Mobile Number
              </label>
              <input
                required
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={ownerPhone}
                onChange={(e) => {
                  setOwnerPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                  setPinError('');
                }}
                placeholder="Enter 10-digit owner mobile"
                className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-4 py-2.5 text-sm font-semibold outline-none focus:border-[#681026]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#681026]">
                Owner Security PIN
              </label>
              <input
                required
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value.replace(/\D/g, '').slice(0, 4));
                  setPinError('');
                }}
                placeholder="••••"
                className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-4 py-3 text-center text-lg tracking-widest outline-none focus:border-[#681026]"
              />
            </div>
            {pinError && <p className="text-xs font-semibold text-rose-700">{pinError}</p>}
            <button
              type="submit"
              className="w-full rounded-full bg-[#681026] py-3 text-sm font-bold text-white hover:bg-[#4E0B1C]"
            >
              Sign In to Owner Dashboard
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

  // Computed metrics
  const totalWalletPending = wallets.reduce((sum, w) => sum + w.balance, 0);
  const totalWalletUsed = wallets.reduce(
    (sum, w) =>
      sum +
      w.transactions
        .filter((t) => t.amount < 0)
        .reduce((s, t) => s + Math.abs(t.amount), 0),
    0
  );
  const totalAdvanceCollected = appointments.reduce(
    (sum, a) => sum + a.advancePaid,
    0
  );
  const homeAppointments = appointments.filter((a) => a.bookingType === 'At Home');
  const homeRevenue = homeAppointments.reduce((sum, a) => sum + a.totalAmount, 0);
  const newCustomersCount = appointments.filter((a) => a.isFirstVisit).length;
  const repeatCustomersCount = wallets.filter((w) => w.transactions.length >= 1).length;
  const inactiveCustomers = wallets.filter((w) => w.inactiveDays >= 45);
  const expiringWallets = wallets.filter((w) => w.daysToExpiry <= 30);
  const birthdayCustomers = wallets.filter(
    (w) => w.birthdayMonth === 'December' || w.birthdayMonth === 'January'
  );

  const sendWhatsAppCampaign = (
    recipientName: string,
    phone: string,
    offerText: string,
    optedIn = true
  ) => {
    if (!optedIn) {
      showToast(`${recipientName} opted out of promotional WhatsApp messages.`);
      return;
    }
    logNotification('WhatsApp', `${recipientName} (${phone})`, offerText);
    showToast(`WhatsApp offer sent to ${recipientName}!`);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EFE4DA] pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#681026] px-3 py-1 text-xs font-semibold text-white">
            <ShieldCheck className="h-3.5 w-3.5 text-[#EFE4DA]" />
            Owner Ultimate Portal · {PARLOUR_INFO.ownerName}
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold text-[#681026]">
            Parlour + Home + Wallet Control Center
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={exportCustomersCsv}
            className="flex items-center gap-1.5 rounded-full border border-[#681026] bg-white px-4 py-2 text-xs font-bold text-[#681026] hover:bg-[#FDF2F4]"
          >
            <Download className="h-3.5 w-3.5" /> Export CSV
          </button>
          <button
            onClick={exportStudioBackup}
            className="flex items-center gap-1.5 rounded-full border border-[#C29140] bg-[#FDF9F4] px-4 py-2 text-xs font-bold text-[#681026] hover:bg-[#FDF2F4]"
          >
            <Download className="h-3.5 w-3.5 text-[#C29140]" /> Backup JSON
          </button>
          <button
            onClick={logoutOwner}
            className="rounded-full border border-[#EFE4DA] bg-white px-4 py-2 text-xs font-semibold text-[#6B5E5A] hover:text-[#681026]"
          >
            Logout Owner
          </button>
          <button
            onClick={() => navigate('home')}
            className="flex items-center gap-1 rounded-full bg-[#681026] px-4 py-2 text-xs font-semibold text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Customer Site
          </button>
        </div>
      </div>

      {/* 5 Weekly Numbers Owner Must Check */}
      <div className="rounded-3xl border border-[#C29140]/40 bg-gradient-to-r from-[#681026] to-[#4E0B1C] p-5 text-white">
        <p className="text-[11px] font-bold tracking-wider text-[#EFE4DA] uppercase">
          5 Weekly Numbers Every Parlour Owner Must Check
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { label: '1. New Customers', val: String(newCustomersCount), sub: 'First-visit guests' },
            { label: '2. Repeat Customers', val: String(repeatCustomersCount), sub: 'Wallet & regulars' },
            {
              label: '3. Advance & Wallet',
              val: `₹${(totalAdvanceCollected + totalWalletPending).toLocaleString('en-IN')}`,
              sub: 'Prepaid + booking advance',
            },
            {
              label: '4. Home Bookings',
              val: `${homeAppointments.length} (₹${homeRevenue.toLocaleString('en-IN')})`,
              sub: 'Doorstep income',
            },
            {
              label: '5. Missing 45+ Days',
              val: String(inactiveCustomers.length),
              sub: 'Need win-back offer',
            },
          ].map((k) => (
            <div key={k.label} className="rounded-2xl bg-white/10 p-3.5">
              <p className="text-[11px] text-[#EFE4DA]">{k.label}</p>
              <p className="mt-1 font-display text-2xl font-bold text-white">
                {k.val}
              </p>
              <p className="text-[10px] text-[#FDF2F4]/80">{k.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'appointments', label: 'Parlour & Home Bookings', icon: Calendar },
            { id: 'wallets', label: 'Customer Database & Wallets', icon: Wallet },
            { id: 'retention', label: 'Expiring, Inactive & Birthdays', icon: Cake },
            { id: 'reports', label: 'Staff Commission & Areas', icon: BarChart3 },
            { id: 'offers', label: `Post Ads, Offers & Prices (${offerPosts.filter((o) => o.active).length})`, icon: Megaphone },
            { id: 'growth', label: 'Bridal Photos & QR Stand', icon: QrCode },
            { id: 'logs', label: `WhatsApp Logs (${notifications.length})`, icon: Bell },
          ] as const
        ).map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeTab === t.id
                  ? 'bg-[#681026] text-white'
                  : 'border border-[#EFE4DA] bg-white text-[#681026] hover:bg-[#FDF2F4]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Appointments */}
      {activeTab === 'appointments' && (
        <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-2xl font-bold text-[#681026]">
              Today’s &amp; Upcoming Appointments ({appointments.length})
            </h2>
            <span className="text-xs text-[#6B5E5A]">
              Balance Used: ₹{totalWalletUsed.toLocaleString('en-IN')} · Pending: ₹
              {totalWalletPending.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="mt-4 space-y-3">
            {appointments.map((apt) => (
              <div
                key={apt.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#F8F1EA] bg-[#FDF9F4] p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#681026]">
                      {apt.id}
                    </span>
                    <span className="font-bold text-[#681026]">
                      {apt.customerName}
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#681026]">
                      {apt.bookingType}
                    </span>
                    {apt.homeStatus && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-0.5 text-[10px] font-bold text-indigo-800">
                        <Home className="h-3 w-3" /> {apt.homeStatus}
                      </span>
                    )}
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        apt.status === 'Confirmed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : apt.status === 'Waitlist'
                          ? 'bg-amber-100 text-amber-800'
                          : apt.status === 'Completed'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {apt.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#6B5E5A]">
                    <strong>{apt.date}</strong> · <strong>{apt.timeSlot}</strong> ·
                    Staff: <strong>{apt.staffName}</strong> ·{' '}
                    {apt.services.map((s) => s.name).join(', ')}
                  </p>
                  {apt.homeAddress && (
                    <p className="mt-0.5 text-[11px] text-[#681026]">
                      Home: {apt.homeAddress} ({apt.areaName} · {apt.distanceBand})
                    </p>
                  )}
                  <p className="mt-0.5 text-xs font-semibold text-[#681026]">
                    Total: ₹{apt.totalAmount.toLocaleString('en-IN')} · Advance: ₹
                    {apt.advancePaid.toLocaleString('en-IN')} ({apt.paymentMethod})
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => updateAppointmentStatus(apt.id, 'Completed')}
                    className="flex items-center gap-1 rounded-full bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Complete
                  </button>
                  <button
                    onClick={() => updateAppointmentStatus(apt.id, 'Cancelled')}
                    className="flex items-center gap-1 rounded-full border border-rose-300 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700"
                  >
                    <XCircle className="h-3.5 w-3.5" /> Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Permanent Customer Database & Owner Balance Control */}
      {activeTab === 'wallets' && (
        <div className="space-y-6">
          {/* Pending Wallet Top-Up Payment Verification Queue */}
          <div className="rounded-3xl border border-amber-300 bg-amber-50/70 p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#681026]">
                  Pending Wallet Payment Requests (
                  {walletRequests.filter((r) => r.status === 'Pending Verification').length}
                  )
                </h2>
                <p className="text-xs text-amber-900">
                  Verify UPI / Counter / Card payment before clicking Approve. No
                  balance is added automatically.
                </p>
              </div>
            </div>

            {walletRequests.length === 0 ? (
              <p className="mt-3 text-xs text-[#6B5E5A]">
                No payment requests yet. When customers submit a Wallet Pack
                request, it will appear here for Owner verification.
              </p>
            ) : (
              <div className="mt-4 space-y-2">
                {walletRequests.map((req) => (
                  <div
                    key={req.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-[#EFE4DA] bg-white p-4 text-xs sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-bold text-[#681026]">
                        {req.customerName} ({req.phone}) — {req.packName}
                      </p>
                      <p className="mt-0.5 text-[#6B5E5A]">
                        {req.id} · Pay{' '}
                        <strong>₹{req.payAmount.toLocaleString('en-IN')}</strong> →
                        Credit{' '}
                        <strong>₹{req.creditAmount.toLocaleString('en-IN')}</strong> ·{' '}
                        {req.paymentMode}
                        {req.utrRef ? ` · UTR: ${req.utrRef}` : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {req.status === 'Pending Verification' ? (
                        <>
                          <button
                            type="button"
                            onClick={() => approveWalletTopupRequest(req.id)}
                            className="rounded-full bg-emerald-700 px-4 py-1.5 font-bold text-white hover:bg-emerald-800"
                          >
                            Approve &amp; Credit ₹{req.creditAmount.toLocaleString('en-IN')}
                          </button>
                          <button
                            type="button"
                            onClick={() => rejectWalletTopupRequest(req.id)}
                            className="rounded-full border border-rose-300 bg-rose-50 px-3.5 py-1.5 font-bold text-rose-800 hover:bg-rose-100"
                          >
                            Reject
                          </button>
                        </>
                      ) : (
                        <span
                          className={`rounded-full px-3 py-1 font-bold ${
                            req.status === 'Approved'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {req.status}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-bold text-[#681026]">
                Permanent Customer Profiles ({wallets.length})
              </h2>
              <button
                onClick={exportCustomersCsv}
                className="flex items-center gap-1 rounded-full bg-[#FDF9F4] px-3 py-1.5 text-xs font-bold text-[#681026] border border-[#EFE4DA]"
              >
                <Download className="h-3.5 w-3.5" /> Download CSV
              </button>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#EFE4DA] text-[#6B5E5A]">
                    <th className="py-2">Customer &amp; Phone</th>
                    <th className="py-2">Skin / Hair / Allergies</th>
                    <th className="py-2">Fav Staff</th>
                    <th className="py-2">VIP / Stamps</th>
                    <th className="py-2">Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F8F1EA]">
                  {wallets.map((w) => (
                    <tr key={w.id}>
                      <td className="py-3 font-bold text-[#681026]">
                        {w.customerName}
                        <span className="block font-normal text-[#6B5E5A]">
                          {w.phone} · {w.id}
                        </span>
                      </td>
                      <td className="py-3 text-[11px] text-[#6B5E5A]">
                        {w.skinType} · {w.hairType}
                        <span className="block text-rose-700">
                          Allergy: {w.allergies}
                        </span>
                      </td>
                      <td className="py-3">{w.favouriteStaff}</td>
                      <td className="py-3">
                        <span className="rounded-full bg-[#FDF2F4] px-2 py-0.5 font-semibold text-[#681026]">
                          {w.vipTier}
                        </span>
                        <span className="block text-[10px] text-[#6B5E5A]">
                          {w.stamps}/10 stamps · {w.points} pts
                        </span>
                      </td>
                      <td className="py-3 font-bold text-[#681026]">
                        ₹{w.balance.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6 lg:col-span-4">
            <h3 className="font-display text-2xl font-bold text-[#681026]">
              Owner-Only Balance Adjust
            </h3>
            <p className="mt-1 text-xs text-[#6B5E5A]">
              Staff cannot adjust balances. Only Owner can add/adjust credit.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                adjustWalletByOwner({
                  walletId: adjustWalletId,
                  delta: Number(adjustAmount),
                  reason: adjustReason,
                });
              }}
              className="mt-4 space-y-3"
            >
              <select
                value={adjustWalletId}
                onChange={(e) => setAdjustWalletId(e.target.value)}
                className="w-full rounded-xl border border-[#EFE4DA] px-3 py-2 text-xs"
              >
                {wallets.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.customerName} (₹{w.balance})
                  </option>
                ))}
              </select>
              <input
                type="number"
                value={adjustAmount}
                onChange={(e) => setAdjustAmount(e.target.value)}
                placeholder="Amount (+200 or -100)"
                className="w-full rounded-xl border border-[#EFE4DA] px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={adjustReason}
                onChange={(e) => setAdjustReason(e.target.value)}
                placeholder="Reason"
                className="w-full rounded-xl border border-[#EFE4DA] px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#681026] py-2.5 text-xs font-bold text-white"
              >
                Apply Owner Adjustment
              </button>
            </form>
          </div>
        </div>
        </div>
      )}

      {/* TAB 3: Expiring Balances (30/7/1 days), Inactive & Birthdays */}
      {activeTab === 'retention' && (
        <div className="grid gap-6 md:grid-cols-3">
          {/* Expiring Balances */}
          <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6">
            <h3 className="flex items-center gap-2 font-display text-2xl font-bold text-[#681026]">
              <Clock className="h-5 w-5 text-amber-700" />
              Expiring Balances (≤30 Days)
            </h3>
            <p className="mt-1 text-xs text-[#6B5E5A]">
              Auto alerts scheduled 30, 7 &amp; 1 day before expiry.
            </p>
            <div className="mt-4 space-y-3">
              {expiringWallets.map((c) => (
                <div key={c.id} className="rounded-2xl bg-[#FDF9F4] p-4 text-xs">
                  <p className="font-bold text-[#681026]">
                    {c.customerName} (₹{c.balance})
                  </p>
                  <p className="text-amber-800 font-semibold">
                    Expires in {c.daysToExpiry} days ({c.expiryDate})
                  </p>
                  <button
                    onClick={() =>
                      sendWhatsAppCampaign(
                        c.customerName,
                        c.phone,
                        `Reminder: Your ₹${c.balance} Mehak Beauty Parlour wallet credit expires in ${c.daysToExpiry} days (${c.expiryDate}). Book your visit today!`,
                        c.whatsappOptIn
                      )
                    }
                    className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#681026] px-3 py-1.5 font-semibold text-white"
                  >
                    <WhatsAppLineIcon className="h-3 w-3" /> Send Expiry Alert
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Inactive 45+ Days */}
          <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6">
            <h3 className="flex items-center gap-2 font-display text-2xl font-bold text-[#681026]">
              <Users className="h-5 w-5 text-[#681026]" />
              Missing 45–60+ Days
            </h3>
            <p className="mt-1 text-xs text-[#6B5E5A]">
              Win back quiet guests with ₹150 credit.
            </p>
            <div className="mt-4 space-y-3">
              {inactiveCustomers.map((c) => (
                <div key={c.id} className="rounded-2xl bg-[#FDF9F4] p-4 text-xs">
                  <p className="font-bold text-[#681026]">{c.customerName}</p>
                  <p className="text-[#6B5E5A]">
                    Missing {c.inactiveDays} days · Due: {c.nextDueService}
                  </p>
                  <button
                    onClick={() =>
                      sendWhatsAppCampaign(
                        c.customerName,
                        c.phone,
                        `We miss you! Enjoy ₹150 win-back credit on your ${c.nextDueService} this week (Reply STOP to opt out).`,
                        c.whatsappOptIn
                      )
                    }
                    className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#681026] px-3 py-1.5 font-semibold text-white"
                  >
                    <WhatsAppLineIcon className="h-3 w-3" /> Send Win-Back
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Birthday Month */}
          <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6">
            <h3 className="flex items-center gap-2 font-display text-2xl font-bold text-[#681026]">
              <Cake className="h-5 w-5 text-[#C29140]" />
              Birthday &amp; Due Service Alerts
            </h3>
            <p className="mt-1 text-xs text-[#6B5E5A]">
              Celebrate birthdays &amp; remind 15–30 day service cycles.
            </p>
            <div className="mt-4 space-y-3">
              {birthdayCustomers.map((c) => (
                <div key={c.id} className="rounded-2xl bg-[#FDF9F4] p-4 text-xs">
                  <p className="font-bold text-[#681026]">
                    {c.customerName} · {c.birthdayMonth}
                  </p>
                  <p className="text-[#6B5E5A]">
                    Next Due: {c.nextDueService} ({c.nextDueDate})
                  </p>
                  <button
                    onClick={() =>
                      sendWhatsAppCampaign(
                        c.customerName,
                        c.phone,
                        `Happy Birthday Month ${c.customerName}! Claim your complimentary Clean-Up or 20% off at Mehak Beauty Parlour.`,
                        c.whatsappOptIn
                      )
                    }
                    className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#681026] px-3 py-1.5 font-semibold text-white"
                  >
                    <WhatsAppLineIcon className="h-3 w-3" /> Send Birthday Offer
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Staff Commission, Leave & Best Home Areas */}
      {activeTab === 'reports' && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6">
            <h3 className="font-display text-2xl font-bold text-[#681026]">
              Staff Performance, Commission &amp; Leave
            </h3>
            <div className="mt-4 space-y-3">
              {staffMembers.map((st) => {
                const comm = Math.round(
                  (st.monthlyRevenue * st.commissionRate) / 100
                );
                return (
                  <div
                    key={st.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#FDF9F4] p-4 text-xs"
                  >
                    <div>
                      <p className="font-bold text-[#681026]">
                        {st.name} ·{' '}
                        <span className="text-[#681026]">
                          ₹{st.monthlyRevenue.toLocaleString('en-IN')}
                        </span>
                      </p>
                      <p className="text-[#6B5E5A]">
                        {st.completedServices} services · Commission: ₹
                        {comm.toLocaleString('en-IN')} · Wallets sold:{' '}
                        {st.walletCardsSold}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleStaffLeave(st.id)}
                        className={`rounded-full px-3 py-1 font-bold ${
                          st.onLeave
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {st.onLeave ? 'On Leave' : 'Active'}
                      </button>
                      {st.id !== 'stf-1' && (
                        <button
                          type="button"
                          onClick={() => removeStaffMember(st.id)}
                          aria-label={`Remove ${st.name}`}
                          className="rounded-full border border-rose-200 p-1.5 text-rose-700 hover:bg-rose-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Add New Specialist Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newStaffName.trim()) return;
                addStaffMember({
                  name: newStaffName,
                  role: newStaffRole,
                  experience: newStaffExp,
                  specialty: newStaffSpec,
                  commissionRate: Number(newStaffComm),
                });
                setNewStaffName('');
              }}
              className="mt-5 space-y-2.5 border-t border-[#EFE4DA] pt-4 text-xs"
            >
              <p className="font-bold text-[#681026]">+ Add New Staff Specialist</p>
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  required
                  type="text"
                  value={newStaffName}
                  onChange={(e) => setNewStaffName(e.target.value)}
                  placeholder="Full Name *"
                  className="rounded-xl border border-[#EFE4DA] px-3 py-2"
                />
                <input
                  type="text"
                  value={newStaffRole}
                  onChange={(e) => setNewStaffRole(e.target.value)}
                  placeholder="Role (e.g., Hair Stylist)"
                  className="rounded-xl border border-[#EFE4DA] px-3 py-2"
                />
                <input
                  type="text"
                  value={newStaffExp}
                  onChange={(e) => setNewStaffExp(e.target.value)}
                  placeholder="Experience (e.g., 4 Years)"
                  className="rounded-xl border border-[#EFE4DA] px-3 py-2"
                />
                <input
                  type="number"
                  min={0}
                  max={50}
                  value={newStaffComm}
                  onChange={(e) => setNewStaffComm(e.target.value)}
                  placeholder="Commission %"
                  className="rounded-xl border border-[#EFE4DA] px-3 py-2"
                />
              </div>
              <input
                type="text"
                value={newStaffSpec}
                onChange={(e) => setNewStaffSpec(e.target.value)}
                placeholder="Specialty"
                className="w-full rounded-xl border border-[#EFE4DA] px-3 py-2"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#681026] py-2 font-bold text-white"
              >
                Add Specialist to Team
              </button>
            </form>
          </div>

          <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6">
            <h3 className="font-display text-2xl font-bold text-[#681026]">
              Best Home Service Areas &amp; Service Income
            </h3>
            <div className="mt-4 space-y-3 text-xs">
              {[
                { name: 'Indiranagar (3–5 km Home Visits)', rev: 48200, pct: 38 },
                { name: 'MG Road & Richmond Town (0–3 km Free)', rev: 41600, pct: 33 },
                { name: 'Ulsoor & Frazer Town (3–5 km)', rev: 22900, pct: 18 },
                { name: 'Koramangala (Bridal & Group >10 km)', rev: 14500, pct: 11 },
              ].map((row) => (
                <div key={row.name}>
                  <div className="flex justify-between font-semibold">
                    <span>{row.name}</span>
                    <span className="text-[#681026]">
                      ₹{row.rev.toLocaleString('en-IN')} ({row.pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#F8F1EA]">
                    <div
                      className="h-full rounded-full bg-[#681026]"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: Owner Advertisement Studio, Offers & Prices */}
      {activeTab === 'offers' && (
        <div className="space-y-6">
          {/* Post & Manage Live Promotional Ads */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#C29140]/40 bg-white p-6 shadow-xs lg:col-span-5">
              <div className="flex items-center gap-2">
                <Megaphone className="h-5 w-5 text-[#C29140]" />
                <h3 className="font-display text-2xl font-bold text-[#681026]">
                  Post New Offer / Advertisement
                </h3>
              </div>
              <p className="mt-1 text-xs text-[#6B5E5A]">
                Publish festive promos, flash deals, or seasonal packages—shows
                instantly on the Customer Home Page!
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!adTitle.trim() || !adPromoTag.trim()) return;
                  addOfferPost({
                    badge: adBadge.trim() || 'Special Studio Offer',
                    title: adTitle.trim(),
                    promoTag: adPromoTag.trim(),
                    category: adCategory,
                    validUntil: adValidUntil.trim() || 'Limited Time',
                    description:
                      adDescription.trim() ||
                      'Reserve online or message MD Fatimah on WhatsApp to claim this exclusive offer.',
                  });
                  setAdTitle('');
                  setAdPromoTag('');
                  setAdDescription('');
                }}
                className="mt-4 space-y-3 text-xs"
              >
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-[#681026]">
                      Promo Badge
                    </label>
                    <input
                      type="text"
                      value={adBadge}
                      onChange={(e) => setAdBadge(e.target.value)}
                      placeholder="e.g., Festive Special"
                      className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-[#681026]">
                      Discount / Price Tag *
                    </label>
                    <input
                      required
                      type="text"
                      value={adPromoTag}
                      onChange={(e) => setAdPromoTag(e.target.value)}
                      placeholder="e.g., Flat 25% Off"
                      className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3 py-2"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-[#681026]">
                    Advertisement Title *
                  </label>
                  <input
                    required
                    type="text"
                    value={adTitle}
                    onChange={(e) => setAdTitle(e.target.value)}
                    placeholder="e.g., Weekend Hydra Facial + Free Threading"
                    className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3 py-2"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-[#681026]">
                      Target Category
                    </label>
                    <select
                      value={adCategory}
                      onChange={(e) =>
                        setAdCategory(
                          e.target.value as OwnerOfferPost['category']
                        )
                      }
                      className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3 py-2"
                    >
                      <option value="All Services">All Services</option>
                      <option value="Wallet Bonus">Wallet Bonus</option>
                      {SERVICE_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold text-[#681026]">
                      Valid Until
                    </label>
                    <input
                      type="text"
                      value={adValidUntil}
                      onChange={(e) => setAdValidUntil(e.target.value)}
                      placeholder="e.g., Valid till Sunday"
                      className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3 py-2"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-[#681026]">
                    Short Details
                  </label>
                  <textarea
                    rows={2}
                    value={adDescription}
                    onChange={(e) => setAdDescription(e.target.value)}
                    placeholder="Describe who it's for & what's included..."
                    className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3 py-2"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#681026] py-3 font-bold text-white shadow-sm hover:bg-[#4E0B1C]"
                >
                  <PlusCircle className="h-4 w-4 text-[#E3B86B]" />
                  Publish Live Advertisement
                </button>
              </form>
            </div>

            <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-bold text-[#681026]">
                  Live &amp; Scheduled Advertisements ({offerPosts.length})
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF2F4] px-3 py-1 text-[11px] font-bold text-[#681026]">
                  <Sparkles className="h-3 w-3 text-[#C29140]" />
                  Synced to Customer Home Page
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {offerPosts.map((post) => {
                  const shareText = encodeURIComponent(
                    `✨ *${post.badge}* at Mehak Beauty Parlour!\n*${post.title}* — *${post.promoTag}*\n${post.description}\n(${post.validUntil})\nBook now or call +91 90145 67206`
                  );
                  return (
                    <div
                      key={post.id}
                      className={`rounded-2xl border p-4 text-xs transition ${
                        post.active
                          ? 'border-[#C29140]/50 bg-[#FDF9F4]'
                          : 'border-[#EFE4DA] bg-stone-50 opacity-75'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded-full bg-[#681026] px-2.5 py-0.5 text-[10px] font-bold text-[#E3B86B]">
                              {post.badge}
                            </span>
                            <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#681026]">
                              {post.category}
                            </span>
                            <span className="text-[10px] text-[#6B5E5A]">
                              · {post.validUntil}
                            </span>
                          </div>
                          <h4 className="mt-1.5 font-display text-xl font-bold text-[#681026]">
                            {post.title}
                          </h4>
                          <p className="mt-0.5 font-bold text-emerald-700">
                            {post.promoTag}
                          </p>
                          <p className="mt-1 text-[#6B5E5A]">
                            {post.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleOfferPostActive(post.id)}
                            className={`rounded-full px-3 py-1.5 text-[11px] font-bold ${
                              post.active
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-stone-200 text-stone-700'
                            }`}
                          >
                            {post.active ? 'Live' : 'Paused'}
                          </button>
                          <a
                            href={`https://wa.me/?text=${shareText}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-[#681026] px-3 py-1.5 text-[11px] font-semibold text-white"
                          >
                            <WhatsAppLineIcon className="h-3 w-3" /> Share Ad
                          </a>
                          <button
                            type="button"
                            onClick={() => removeOfferPost(post.id)}
                            className="rounded-full border border-rose-200 p-1.5 text-rose-700 hover:bg-rose-50"
                            title="Delete offer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6 lg:col-span-5">
              <h3 className="font-display text-2xl font-bold text-[#681026]">
                Edit Main Banners Live
              </h3>
            <div className="mt-4 space-y-3 text-xs">
              <div>
                <label className="font-semibold">Main Wallet Banner Text</label>
                <input
                  type="text"
                  value={offerDraft.heroBannerOffer}
                  onChange={(e) =>
                    setOfferDraft({ ...offerDraft, heroBannerOffer: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3 py-2"
                />
              </div>
              <div>
                <label className="font-semibold">Festival Title</label>
                <input
                  type="text"
                  value={offerDraft.festivalBannerTitle}
                  onChange={(e) =>
                    setOfferDraft({
                      ...offerDraft,
                      festivalBannerTitle: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold">Happy Hour % Off</label>
                  <input
                    type="number"
                    value={offerDraft.happyHourDiscountPercent}
                    onChange={(e) =>
                      setOfferDraft({
                        ...offerDraft,
                        happyHourDiscountPercent: Number(e.target.value),
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold">Review Reward (₹)</label>
                  <input
                    type="number"
                    value={offerDraft.reviewRewardAmount}
                    onChange={(e) =>
                      setOfferDraft({
                        ...offerDraft,
                        reviewRewardAmount: Number(e.target.value),
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3 py-2"
                  />
                </div>
              </div>
              <button
                onClick={() => updateOffers(offerDraft)}
                className="w-full rounded-full bg-[#681026] py-2.5 font-bold text-white"
              >
                Save Offer Changes
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6 lg:col-span-7">
            <h3 className="font-display text-2xl font-bold text-[#681026]">
              All Services Editor ({services.length}) — Edit, Add or Delete
            </h3>

            {/* Add New Service Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newSrvName.trim()) return;
                addService({
                  name: newSrvName.trim(),
                  category: newSrvCategory,
                  price: Number(newSrvPrice) || 499,
                  durationMins: Number(newSrvDuration) || 45,
                  availability: newSrvAvail,
                  description:
                    newSrvDesc.trim() ||
                    'Performed by certified female beauticians with genuine salon products.',
                  image: newSrvImage.trim() || '/images/facial-glow.jpg',
                });
                setNewSrvName('');
                setNewSrvDesc('');
                setNewSrvImage('');
              }}
              className="mt-4 space-y-2.5 rounded-2xl border border-dashed border-[#C29140] bg-[#FDF9F4] p-4 text-xs"
            >
              <p className="font-bold text-[#681026]">+ Add Brand-New Service</p>
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  required
                  type="text"
                  value={newSrvName}
                  onChange={(e) => setNewSrvName(e.target.value)}
                  placeholder="Service Name *"
                  className="rounded-xl border border-[#EFE4DA] bg-white px-3 py-2"
                />
                <select
                  value={newSrvCategory}
                  onChange={(e) =>
                    setNewSrvCategory(e.target.value as (typeof SERVICE_CATEGORIES)[number])
                  }
                  className="rounded-xl border border-[#EFE4DA] bg-white px-3 py-2"
                >
                  {SERVICE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={0}
                  value={newSrvPrice}
                  onChange={(e) => setNewSrvPrice(e.target.value)}
                  placeholder="Price (₹)"
                  className="rounded-xl border border-[#EFE4DA] bg-white px-3 py-2"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    min={5}
                    value={newSrvDuration}
                    onChange={(e) => setNewSrvDuration(e.target.value)}
                    placeholder="Mins"
                    className="rounded-xl border border-[#EFE4DA] bg-white px-3 py-2"
                  />
                  <select
                    value={newSrvAvail}
                    onChange={(e) =>
                      setNewSrvAvail(e.target.value as 'Both' | 'At Parlour' | 'At Home')
                    }
                    className="rounded-xl border border-[#EFE4DA] bg-white px-2 py-2"
                  >
                    <option value="Both">Both</option>
                    <option value="At Parlour">Parlour</option>
                    <option value="At Home">Home</option>
                  </select>
                </div>
              </div>
              <input
                type="text"
                value={newSrvDesc}
                onChange={(e) => setNewSrvDesc(e.target.value)}
                placeholder="Short description (optional)"
                className="w-full rounded-xl border border-[#EFE4DA] bg-white px-3 py-2"
              />
              <input
                type="text"
                value={newSrvImage}
                onChange={(e) => setNewSrvImage(e.target.value)}
                placeholder="Image URL (optional — defaults to studio photo)"
                className="w-full rounded-xl border border-[#EFE4DA] bg-white px-3 py-2"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#681026] py-2 font-bold text-white"
              >
                Add Service Live
              </button>
            </form>

            <div className="mt-4 max-h-96 space-y-2 overflow-y-auto pr-1">
              {services.map((s) => (
                <div
                  key={s.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FDF9F4] px-3.5 py-2 text-xs"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold text-[#681026]">{s.name}</p>
                    <p className="text-[11px] text-[#6B5E5A]">
                      {s.category} · {s.durationMins} min · {s.availability}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      aria-label={`Availability for ${s.name}`}
                      value={s.availability}
                      onChange={(e) =>
                        updateService(s.id, {
                          availability: e.target.value as 'Both' | 'At Parlour' | 'At Home',
                        })
                      }
                      className="rounded-lg border border-[#EFE4DA] bg-white px-1.5 py-1 text-[11px]"
                    >
                      <option value="Both">Both</option>
                      <option value="At Parlour">Parlour</option>
                      <option value="At Home">Home</option>
                    </select>
                    <span>₹</span>
                    <input
                      type="number"
                      aria-label={`Price for ${s.name}`}
                      defaultValue={s.price}
                      onBlur={(e) =>
                        updateServicePrice(s.id, Number(e.target.value))
                      }
                      className="w-20 rounded-lg border border-[#EFE4DA] bg-white px-2 py-1 font-bold text-[#681026]"
                    />
                    <button
                      type="button"
                      onClick={() => deleteService(s.id)}
                      aria-label={`Delete ${s.name}`}
                      className="rounded-lg border border-rose-200 p-1.5 text-rose-700 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          </div>
        </div>
      )}

      {/* TAB 6: Bridal Rotating Photos, Counter QR Stand & Launch Plan */}
      {activeTab === 'growth' && (
        <div className="space-y-6">
          {/* Rotating Bridal Showcase Manager */}
          <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#681026]">
                  Rotating Indian Bridal Showcase Photos ({bridalSlides.length})
                </h3>
                <p className="text-xs text-[#6B5E5A]">
                  These photos auto-rotate in the Home Hero and Bridal page.
                  Upload your saved bridal photos anytime!
                </p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#681026] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4E0B1C]">
                <ImagePlus className="h-4 w-4 text-[#E3B86B]" />
                Upload Bridal Photo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => {
                      if (typeof reader.result === 'string') {
                        addBridalSlide({
                          title: newSlideTitle.trim() || 'Indian Bridal Showcase',
                          subtitle:
                            newSlideSubtitle.trim() ||
                            'Bridal Artistry · Mehak Beauty Parlour',
                          image: reader.result,
                        });
                        setNewSlideTitle('');
                      }
                    };
                    reader.readAsDataURL(file);
                  }}
                />
              </label>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={newSlideTitle}
                onChange={(e) => setNewSlideTitle(e.target.value)}
                placeholder="Optional next photo title (e.g. Royal Red Bride)"
                className="rounded-xl border border-[#EFE4DA] px-3 py-2 text-xs outline-none focus:border-[#681026]"
              />
              <input
                type="text"
                value={newSlideSubtitle}
                onChange={(e) => setNewSlideSubtitle(e.target.value)}
                placeholder="Optional subtitle"
                className="rounded-xl border border-[#EFE4DA] px-3 py-2 text-xs outline-none focus:border-[#681026]"
              />
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {bridalSlides.map((slide) => (
                <div
                  key={slide.id}
                  className="overflow-hidden rounded-2xl border border-[#EFE4DA] bg-[#FDF9F4]"
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="h-28 w-full object-cover object-top"
                  />
                  <div className="flex items-center justify-between gap-1 p-2.5 text-[11px]">
                    <span className="truncate font-semibold text-[#681026]">
                      {slide.title}
                    </span>
                    {bridalSlides.length > 1 && (
                      <button
                        onClick={() => removeBridalSlide(slide.id)}
                        className="text-[#8D7B74] hover:text-rose-700"
                        title="Remove photo"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#C29140]/40 bg-gradient-to-b from-[#681026] to-[#2E0914] p-7 text-center text-white lg:col-span-5">
              <p className="text-xs font-bold tracking-widest text-[#EFE4DA] uppercase">
                Reception Counter QR Standee
              </p>
              <h3 className="mt-1 font-display text-3xl font-bold">
                Scan to Get ₹2,200 for ₹2,000
              </h3>
              <div className="mx-auto mt-5 inline-block rounded-2xl bg-white p-4">
                <QRCodeSVG
                  value={`https://${PARLOUR_INFO.domain}/wallet`}
                  size={150}
                  fgColor="#4E0B1C"
                />
              </div>
              <p className="mt-4 text-xs text-[#FDF2F4]">
                Place at reception counter for instant Wallet Card signup, Online
                Booking &amp; Google Reviews (+₹50 Credit).
              </p>
              <button
                onClick={() => window.print()}
                className="mt-4 rounded-full bg-[#EFE4DA] px-5 py-2.5 text-xs font-bold text-[#4E0B1C]"
              >
                Print Counter QR Stand
              </button>
            </div>

            <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6 lg:col-span-7">
              <h3 className="font-display text-2xl font-bold text-[#681026]">
                4-Phase Rollout Plan (Launch Smoothly)
              </h3>
              <div className="mt-4 space-y-3 text-xs">
                {[
                  {
                    phase: 'Phase 1 — Launch (Active)',
                    desc: 'Website, Clear Prices, Parlour & Home Booking, WhatsApp, Google Map, Reviews & Gallery.',
                  },
                  {
                    phase: 'Phase 2 — Money System (Active)',
                    desc: 'Wallet Super Card (₹1,000 / ₹2,000 / ₹5,000), Counter QR Stand, Staff Scanner & Owner Dashboard.',
                  },
                  {
                    phase: 'Phase 3 — Retention (Active)',
                    desc: 'Stamps (5/10 visits), Points, ₹200 Referrals, Birthday Offers, Family Wallet, Gift Card & Win-Back.',
                  },
                  {
                    phase: 'Phase 4 — Ultimate Scale (Ready)',
                    desc: 'Subscriptions, Bridal Saving Plan, AI Skin Check, VIP Silver/Gold/Diamond & Multi-Branch ready.',
                  },
                ].map((p) => (
                  <div
                    key={p.phase}
                    className="rounded-2xl border border-[#F8F1EA] bg-[#FDF9F4] p-4"
                  >
                    <p className="font-bold text-[#681026]">{p.phase}</p>
                    <p className="mt-1 text-[#6B5E5A]">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: WhatsApp Logs */}
      {activeTab === 'logs' && (
        <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6">
          <h3 className="font-display text-2xl font-bold text-[#681026]">
            WhatsApp Automation &amp; Staff/Owner Notifications Log
          </h3>
          <div className="mt-4 space-y-2.5">
            {notifications.map((n) => (
              <div
                key={n.id}
                className="flex flex-col justify-between gap-2 rounded-xl bg-[#FDF9F4] px-4 py-3 text-xs sm:flex-row sm:items-center"
              >
                <div>
                  <span className="rounded-full bg-[#FDF2F4] px-2.5 py-0.5 text-[10px] font-bold text-[#681026]">
                    {n.channel}
                  </span>
                  <span className="ml-2 font-bold text-[#681026]">
                    {n.recipient}
                  </span>
                  <p className="mt-1 text-[#6B5E5A]">{n.message}</p>
                </div>
                <span className="shrink-0 text-[11px] text-[#6B5E5A]">
                  {n.timestamp}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
