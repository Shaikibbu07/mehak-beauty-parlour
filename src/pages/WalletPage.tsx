import React, { useEffect, useState } from 'react';
import {
  Bell,
  CheckCircle2,
  CreditCard,
  Gift,
  Phone,
  Plus,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';
import { DigitalWalletCard } from '../components/DigitalWalletCard';
import { PageQuote } from '../components/BeautyQuoteBanner';
import { useParlour } from '../context/ParlourContext';
import { PARLOUR_INFO, WALLET_PACKS } from '../data/parlourData';
import { formatDisplayPhone, isValidStoredPhone } from '../utils/phone';
import { PhoneNumberInput } from '../components/PhoneNumberInput';
import { WhatsAppLineIcon } from '../components/BrandIcons';
import { WalletPack, WalletTopupRequest } from '../types';

const SCRATCH_PRIZES = [
  'Free Eyebrow Threading on Next Visit',
  '₹150 Off Next Glow Facial',
  'Complimentary Aloe Hair Serum Spa Boost',
  'Free Upper Lip + Forehead Threading',
];

export const WalletPage: React.FC = () => {
  const {
    loggedInCustomerWallet,
    openCustomerAuthModal,
    walletRequests,
    createWalletTopupRequest,
    addFamilyMemberToWallet,
    applyReferralBonus,
    revealScratchCard,
    toggleWhatsappOptIn,
    offers,
  } = useParlour();

  const [selectedPack, setSelectedPack] = useState<WalletPack | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [birthdayMonth, setBirthdayMonth] = useState('December');
  const [paymentMode, setPaymentMode] = useState<
    'UPI / GPay / PhonePe' | 'Debit / Credit Card' | 'Counter QR'
  >('UPI / GPay / PhonePe');

  const [utrRef, setUtrRef] = useState('');
  const [submittedRequest, setSubmittedRequest] = useState<WalletTopupRequest | null>(null);
  const [newFamilyMember, setNewFamilyMember] = useState('');
  const [friendReferralName, setFriendReferralName] = useState('');
  const [scratched, setScratched] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');

  const myWalletRequests = loggedInCustomerWallet
    ? walletRequests.filter((r) => r.phone === loggedInCustomerWallet.phone)
    : [];

  useEffect(() => {
    if (!selectedPack) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPack(null);
        setCheckoutError('');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPack]);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPack) return;
    if (!customerName.trim()) {
      setCheckoutError('Please enter your full name.');
      return;
    }
    if (!isValidStoredPhone(phone)) {
      setCheckoutError('Please enter a valid 10-digit or international WhatsApp number.');
      return;
    }
    setCheckoutError('');
    const req = createWalletTopupRequest({
      customerName,
      phone,
      pack: selectedPack,
      paymentMode,
      utrRef,
      birthdayMonth,
    });
    setSubmittedRequest(req);
    setSelectedPack(null);
    setCustomerName('');
    setPhone('');
    setUtrRef('');
  };

  const handleScratch = () => {
    if (!loggedInCustomerWallet) return;
    const prize =
      SCRATCH_PRIZES[Math.floor(Math.random() * SCRATCH_PRIZES.length)];
    revealScratchCard(loggedInCustomerWallet.id, prize);
    setScratched(true);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 pt-6 pb-10 sm:px-6 sm:pt-7">
      {/* Header + Customer Pass */}
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-[11px] font-semibold tracking-wider text-[#C29140] uppercase">
            Wallet Super Card · Apple &amp; Google Wallet
          </p>
          <h1 className="mt-2 font-display text-4xl leading-tight font-bold text-[#681026] sm:text-5xl">
            Pay ₹2,000, Get ₹2,200 in Your Phone Wallet
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#6B5E5A] sm:text-base">
            No extra app needed. Your balance, visit stamps, loyalty points,
            birthday perks, and QR code stay inside Apple Wallet or Google
            Wallet—ready at our parlour or at your home.
          </p>
          <PageQuote quote="“Smart beauty is investing once in your glow and enjoying extra care every visit.”" />

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedPack(WALLET_PACKS[1])}
              className="rounded-full bg-[#681026] px-6 py-3 text-xs font-semibold text-white hover:bg-[#4E0B1C] sm:text-sm"
            >
              Get My Wallet Card
            </button>
            {!loggedInCustomerWallet && (
              <button
                onClick={() => openCustomerAuthModal('general')}
                className="flex items-center gap-2 rounded-full border border-[#D8CCC4] bg-white px-5 py-3 text-xs font-semibold text-[#681026] hover:border-[#681026] sm:text-sm"
              >
                <Phone className="h-4 w-4 text-[#C29140]" />
                Login With Phone
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-6">
          {loggedInCustomerWallet ? (
            <div>
              <p className="mb-2 text-xs font-medium text-[#6B5E5A]">
                Signed in as {formatDisplayPhone(loggedInCustomerWallet.phone)}
              </p>
              <DigitalWalletCard wallet={loggedInCustomerWallet} />
            </div>
          ) : (
            <div className="rounded-3xl bg-[#2E0914] p-8 text-white shadow-xl">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-bold">
                  Mehak Beauty Parlour Pass
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] text-[#E3B86B]">
                  Sample Preview
                </span>
              </div>
              <p className="mt-4 font-display text-5xl font-bold text-[#E3B86B]">
                ₹2,200
              </p>
              <p className="mt-1 text-xs text-white/65">
                Stamps · Points · QR Pass · Family Sharing
              </p>

              <div className="mt-6 rounded-2xl bg-white/8 p-5">
                <p className="text-sm font-semibold">
                  Already have a Wallet Card?
                </p>
                <p className="mt-1 text-xs text-white/65">
                  Login with your mobile number to view your personal balance
                  and QR code.
                </p>
                <button
                  onClick={() => openCustomerAuthModal('general')}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-xs font-bold text-[#681026] hover:bg-[#FDF2F4]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Login With Phone Number to View My Card
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 3 Packs */}
      <section>
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-wider text-[#C29140] uppercase">
            Prepaid Packs
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-[#681026] sm:text-4xl">
            Choose Your Wallet Pack
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {WALLET_PACKS.map((pack) => {
            const popular = pack.id === 'pack-2000';
            return (
              <div
                key={pack.id}
                className={`flex flex-col justify-between rounded-3xl border p-7 transition ${
                  popular
                    ? 'border-[#681026] bg-[#2E0914] text-white shadow-lg'
                    : 'border-[#EFE4DA] bg-white text-[#681026] hover:border-[#C29140]'
                }`}
              >
                <div>
                  <p
                    className={`text-[11px] font-semibold uppercase ${
                      popular ? 'text-[#E3B86B]' : 'text-[#8D7B74]'
                    }`}
                  >
                    {pack.tag || pack.name}
                  </p>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-display text-5xl font-bold tabular-nums">
                      ₹{pack.creditAmount.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs opacity-70">Credit</span>
                  </div>
                  <p
                    className={`mt-1 text-xs font-semibold ${
                      popular ? 'text-[#E3B86B]' : 'text-[#C29140]'
                    }`}
                  >
                    Pay ₹{pack.payAmount.toLocaleString('en-IN')} (+₹
                    {pack.bonusAmount} Free)
                  </p>

                  <ul className="mt-5 space-y-2.5 text-xs">
                    {pack.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2">
                        <CheckCircle2
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            popular ? 'text-[#E3B86B]' : 'text-[#C29140]'
                          }`}
                        />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => {
                    if (loggedInCustomerWallet) {
                      setCustomerName(loggedInCustomerWallet.customerName);
                      setPhone(loggedInCustomerWallet.phone);
                    }
                    setSelectedPack(pack);
                  }}
                  className={`mt-6 w-full rounded-full py-3 text-xs font-semibold transition ${
                    popular
                      ? 'bg-[#E3B86B] text-[#681026] hover:bg-[#F3CFA0]'
                      : 'bg-[#681026] text-white hover:bg-[#4E0B1C]'
                  }`}
                >
                  Get My Wallet Card
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pending Payment Requests (Never credited until verified!) */}
      {(submittedRequest || myWalletRequests.length > 0) && (
        <section className="rounded-3xl border border-amber-300 bg-amber-50 p-6 text-amber-950">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-[11px] font-bold tracking-wider text-amber-800 uppercase">
                Payment Verification Status
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#681026]">
                {submittedRequest
                  ? `Request ${submittedRequest.id} — Pending Payment Verification`
                  : 'Your Wallet Top-Up Requests'}
              </h3>
              <p className="mt-1 text-xs text-amber-900">
                No money is added to your wallet until your UPI/Card/Counter
                payment is verified by Owner MD Fatimah (or live payment
                gateway).
              </p>
            </div>
            {submittedRequest && (
              <a
                href={`https://wa.me/${PARLOUR_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Hi MD Fatimah! I submitted Wallet Payment Request ${submittedRequest.id} for ${submittedRequest.packName} (Pay ₹${submittedRequest.payAmount} → Credit ₹${submittedRequest.creditAmount})${
                    submittedRequest.utrRef
                      ? `. UPI UTR: ${submittedRequest.utrRef}`
                      : '. Sending payment screenshot now.'
                  }`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#681026] px-5 py-2.5 text-xs font-bold text-white"
              >
                <WhatsAppLineIcon className="h-4 w-4 text-[#E3B86B]" />
                Send Payment Proof on WhatsApp
              </a>
            )}
          </div>
          {myWalletRequests.length > 0 && (
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {myWalletRequests.slice(0, 4).map((req) => (
                <div
                  key={req.id}
                  className="flex items-center justify-between rounded-2xl border border-amber-200 bg-white px-4 py-3 text-xs"
                >
                  <div>
                    <p className="font-bold text-[#681026]">
                      {req.packName} · ₹{req.creditAmount.toLocaleString('en-IN')}
                    </p>
                    <p className="text-[11px] text-[#6B5E5A]">
                      {req.id} · Pay ₹{req.payAmount.toLocaleString('en-IN')}
                      {req.utrRef ? ` · UTR: ${req.utrRef}` : ''}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      req.status === 'Approved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : req.status === 'Rejected'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {req.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 4 Steps */}
      <section className="rounded-3xl border border-[#EFE4DA] bg-white p-6 sm:p-10">
        <h2 className="text-center font-display text-3xl font-bold text-[#681026]">
          How It Works in 4 Simple Steps
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: '01',
              title: 'Scan QR or Pick Pack',
              desc: 'Choose your pack online or scan our counter QR stand.',
              icon: QrCode,
            },
            {
              step: '02',
              title: 'Pay via UPI / Card',
              desc: 'Quick checkout with your name and mobile number.',
              icon: CreditCard,
            },
            {
              step: '03',
              title: 'Save to Phone Wallet',
              desc: 'Add directly to Apple Wallet or Google Wallet.',
              icon: Smartphone,
            },
            {
              step: '04',
              title: 'Scan on Visit',
              desc: 'Balance, stamps & points update automatically.',
              icon: Sparkles,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="rounded-2xl bg-[#FDF9F4] p-5 border border-[#F1EAE4]">
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-bold text-[#C29140]">
                    {item.step}
                  </span>
                  <Icon className="h-4 w-4 text-[#681026]" />
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#681026]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6B5E5A]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Personal Controls when logged in */}
      {loggedInCustomerWallet && (
        <section className="grid gap-6 lg:grid-cols-3">
          <div className="flex flex-col justify-between rounded-3xl border border-[#EFE4DA] bg-[#FDF2F4] p-6">
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-[#C29140] uppercase">
                Next-Visit Reward
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#681026]">
                Scratch Card
              </h3>
            </div>
            <div className="mt-4 rounded-2xl border border-dashed border-[#D8CCC4] bg-white p-5 text-center">
              {scratched || loggedInCustomerWallet.scratchRewardAvailable ? (
                <div>
                  <p className="text-[11px] font-semibold text-[#C29140] uppercase">
                    Unlocked
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-[#681026]">
                    {loggedInCustomerWallet.scratchRewardAvailable}
                  </p>
                  <button
                    onClick={handleScratch}
                    className="mt-2 text-[11px] text-[#6B5E5A] underline"
                  >
                    Try Another
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleScratch}
                  className="w-full rounded-full bg-[#681026] py-3 text-xs font-semibold text-white"
                >
                  Tap to Scratch
                </button>
              )}
            </div>
          </div>

          <div className="space-y-4 rounded-3xl border border-[#EFE4DA] bg-white p-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#681026]">
                Family Shared Wallet
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {loggedInCustomerWallet.familyMembers.map((m) => (
                  <span
                    key={m}
                    className="rounded-full bg-[#FDF2F4] px-3 py-1 text-[11px] font-medium text-[#681026]"
                  >
                    {m}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={newFamilyMember}
                  onChange={(e) => setNewFamilyMember(e.target.value)}
                  placeholder="Add family member..."
                  className="flex-1 rounded-full border border-[#EFE4DA] px-3.5 py-2 text-xs outline-none focus:border-[#681026]"
                />
                <button
                  onClick={() => {
                    addFamilyMemberToWallet(
                      loggedInCustomerWallet.id,
                      newFamilyMember
                    );
                    setNewFamilyMember('');
                  }}
                  className="flex items-center gap-1 rounded-full bg-[#681026] px-3.5 py-2 text-xs font-semibold text-white"
                >
                  <UserPlus className="h-3.5 w-3.5" /> Add
                </button>
              </div>
            </div>

            <div className="border-t border-[#F3EDE8] pt-4">
              <h3 className="flex items-center gap-1.5 font-display text-xl font-bold text-[#681026]">
                <Gift className="h-4 w-4 text-[#C29140]" />
                Refer &amp; Get ₹{offers.referralRewardAmount}
              </h3>
              <p className="text-[11px] text-[#6B5E5A]">
                Code: <strong>{loggedInCustomerWallet.referralCode}</strong>
              </p>
              <div className="mt-2 flex gap-2">
                <input
                  type="text"
                  value={friendReferralName}
                  onChange={(e) => setFriendReferralName(e.target.value)}
                  placeholder="Friend's name"
                  className="flex-1 rounded-full border border-[#EFE4DA] px-3.5 py-2 text-xs outline-none focus:border-[#681026]"
                />
                <button
                  onClick={() => {
                    if (!friendReferralName.trim()) return;
                    applyReferralBonus(
                      loggedInCustomerWallet.id,
                      friendReferralName
                    );
                    setFriendReferralName('');
                  }}
                  className="flex items-center gap-1 rounded-full border border-[#D8CCC4] px-3 py-2 text-xs font-semibold text-[#681026]"
                >
                  <Plus className="h-3.5 w-3.5" /> ₹200
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#EFE4DA] bg-white p-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#681026]">
                My Wallet Activity
              </h3>
              <div className="mt-3 max-h-44 space-y-2 overflow-y-auto pr-1">
                {loggedInCustomerWallet.transactions.length === 0 ? (
                  <p className="text-xs text-[#6B5E5A]">No transactions yet.</p>
                ) : (
                  loggedInCustomerWallet.transactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between rounded-xl bg-[#FDF9F4] px-3 py-2 text-xs"
                    >
                      <div>
                        <p className="font-medium text-[#681026]">
                          {tx.description}
                        </p>
                        <p className="text-[10px] text-[#8D7B74]">{tx.date}</p>
                      </div>
                      <span className="font-bold text-[#681026]">
                        {tx.amount >= 0
                          ? `+₹${tx.amount}`
                          : `-₹${Math.abs(tx.amount)}`}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl bg-[#FDF9F4] px-3.5 py-2.5 text-xs">
              <span className="flex items-center gap-1.5 text-[#524944]">
                <Bell className="h-3.5 w-3.5 text-[#C29140]" />
                WhatsApp Reminders
              </span>
              <button
                onClick={() => toggleWhatsappOptIn(loggedInCustomerWallet.id)}
                className="rounded-full border border-[#EFE4DA] bg-white px-3 py-1 text-[11px] font-semibold text-[#681026]"
              >
                {loggedInCustomerWallet.whatsappOptIn ? 'Enabled' : 'Stopped'}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Terms */}
      <section className="grid gap-6 rounded-3xl border border-[#EFE4DA] bg-white p-6 sm:grid-cols-2 sm:p-8">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#681026]">
            Fair Usage Rules
          </h3>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#6B5E5A]">
            <li>• Wallet bonus credit cannot be combined with other big discounts.</li>
            <li>
              • On bridal makeup &amp; discounted packs, up to 50% of the bill
              can be paid from wallet balance.
            </li>
          </ul>
        </div>
        <div>
          <h3 className="flex items-center gap-2 font-display text-2xl font-bold text-[#681026]">
            <ShieldCheck className="h-4 w-4 text-[#C29140]" />
            Expiry &amp; Refund Policy
          </h3>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#6B5E5A]">
            <li>• Valid 6 months (₹1k/₹2k) or 12 months (₹5k).</li>
            <li>• Reminders sent 30, 7, and 1 day before expiry.</li>
            <li>• Unused paid principal refundable within 7 days.</li>
          </ul>
        </div>
      </section>

      {/* Checkout Modal */}
      {selectedPack && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Wallet Super Card Checkout"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <button
              onClick={() => {
                setSelectedPack(null);
                setCheckoutError('');
              }}
              className="absolute top-4 right-4 rounded-full p-1.5 text-[#8D7B74] hover:bg-[#FDF9F4]"
              aria-label="Close wallet checkout"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-[11px] font-semibold text-[#C29140] uppercase">
              {selectedPack.name}
            </p>
            <h3 className="mt-1 font-display text-3xl font-bold text-[#681026]">
              Pay ₹{selectedPack.payAmount.toLocaleString('en-IN')} → Get ₹
              {selectedPack.creditAmount.toLocaleString('en-IN')}
            </h3>

            <form noValidate onSubmit={handleCheckout} className="mt-5 space-y-3.5">
              <div>
                <label className="text-xs font-medium text-[#681026]">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    setCheckoutError('');
                  }}
                  placeholder="Your name"
                  className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#681026]">
                  WhatsApp Mobile Number *
                </label>
                <PhoneNumberInput
                  value={phone}
                  onChange={(val) => {
                    setPhone(val);
                    setCheckoutError('');
                  }}
                  placeholder="WhatsApp number (any country)"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#681026]">
                  Birthday Month
                </label>
                <select
                  value={birthdayMonth}
                  onChange={(e) => setBirthdayMonth(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
                >
                  {[
                    'January',
                    'February',
                    'March',
                    'April',
                    'May',
                    'June',
                    'July',
                    'August',
                    'September',
                    'October',
                    'November',
                    'December',
                  ].map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-[#681026]">
                  Payment Method
                </label>
                <div className="mt-1.5 grid grid-cols-3 gap-2 text-[11px]">
                  {(
                    [
                      'UPI / GPay / PhonePe',
                      'Debit / Credit Card',
                      'Counter QR',
                    ] as const
                  ).map((mode) => (
                    <button
                      type="button"
                      key={mode}
                      onClick={() => setPaymentMode(mode)}
                      className={`rounded-xl border px-2 py-2 font-medium transition ${
                        paymentMode === mode
                          ? 'border-[#681026] bg-[#681026] text-white'
                          : 'border-[#EFE4DA] bg-[#FDF9F4] text-[#681026]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="wallet-utr-ref" className="text-xs font-medium text-[#681026]">
                  UPI UTR / Payment Reference (Optional after paying)
                </label>
                <input
                  id="wallet-utr-ref"
                  type="text"
                  value={utrRef}
                  onChange={(e) => setUtrRef(e.target.value)}
                  placeholder="e.g., 12-digit UPI transaction reference"
                  className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
                />
              </div>

              {checkoutError && (
                <p className="text-xs font-semibold text-rose-700">{checkoutError}</p>
              )}

              <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] text-amber-900">
                <strong>No free auto-credit:</strong> Pay via UPI ({PARLOUR_INFO.phone})
                or at our counter. Your ₹{selectedPack.creditAmount.toLocaleString('en-IN')}{' '}
                credit is added <strong>only after payment verification</strong> by
                Owner MD Fatimah.
              </p>

              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-[#681026] py-3.5 text-xs font-bold text-white hover:bg-[#4E0B1C]"
              >
                Submit Payment Request (Pending Verification)
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
