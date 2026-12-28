import React, { useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useParlour } from '../context/ParlourContext';
import { PARLOUR_INFO } from '../data/parlourData';

export const CustomerAuthModal: React.FC = () => {
  const {
    customerAuthModalOpen,
    authPromptReason,
    closeCustomerAuthModal,
    loginCustomerWithPhone,
    wallets,
  } = useParlour();

  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  if (!customerAuthModalOpen) return null;

  const cleanDigits = phone.replace(/\D/g, '').slice(-10);
  const isOwnerPhone = cleanDigits === PARLOUR_INFO.ownerPhone;
  const existingCustomer = wallets.find((w) => w.phone === cleanDigits);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (cleanDigits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setStep('otp');
  };

  const resetAndClose = () => {
    setStep('phone');
    setPhone('');
    setName('');
    setOtp('');
    setError('');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.trim() !== '1234') {
      setError('Enter OTP 1234 to verify (demo mode).');
      return;
    }
    loginCustomerWithPhone(cleanDigits, name);
    resetAndClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
        <button
          onClick={() => {
            resetAndClose();
            closeCustomerAuthModal();
          }}
          className="absolute top-4 right-4 rounded-full p-1.5 text-[#6B5E5A] hover:bg-[#FDF9F4]"
          aria-label="Close login modal"
        >
          <X className="h-5 w-5" />
        </button>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F4] px-3 py-1 text-xs font-bold text-[#681026]">
          <Phone className="h-3.5 w-3.5 text-[#C29140]" />
          {authPromptReason === 'booking'
            ? 'Login Required to Book'
            : 'Phone Number Login'}
        </span>

        <h2 className="mt-2 font-display text-3xl font-bold text-[#681026]">
          {step === 'otp'
            ? 'Verify 4-Digit OTP'
            : authPromptReason === 'booking'
            ? 'Login First to Book Appointment'
            : 'Login With Your Phone Number'}
        </h2>
        <p className="mt-1 text-xs text-[#6B5E5A]">
          {step === 'otp'
            ? `Enter the 4-digit verification code sent to +91 ${cleanDigits}.`
            : authPromptReason === 'booking'
            ? 'Enter your 10-digit mobile number so we can confirm your slot & send WhatsApp updates.'
            : 'Customers see their own bookings & wallet. Owner phone opens Owner Dashboard.'}
        </p>

        {step === 'phone' ? (
          <form onSubmit={handleSendOtp} className="mt-5 space-y-3.5">
            <div>
              <label className="text-xs font-semibold text-[#681026]">
                Mobile Number *
              </label>
              <div className="mt-1 flex items-center overflow-hidden rounded-xl border border-[#EFE4DA] focus-within:border-[#681026]">
                <span className="bg-[#FDF9F4] px-3 py-2.5 text-sm font-semibold text-[#6B5E5A]">
                  +91
                </span>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter 10-digit mobile number"
                  className="w-full px-3 py-2.5 text-sm outline-none"
                />
              </div>
            </div>

            {isOwnerPhone && (
              <div className="flex items-center gap-2 rounded-xl border border-[#E3B86B] bg-[#FDF2F4] px-3 py-2 text-xs font-semibold text-[#681026]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#C29140]" />
                Default Owner Account Detected ({PARLOUR_INFO.ownerName})
              </div>
            )}

            {!isOwnerPhone && !existingCustomer && cleanDigits.length === 10 && (
              <div>
                <label className="text-xs font-semibold text-[#681026]">
                  Your Name (New Customer)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Divya Sharma"
                  className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
                />
              </div>
            )}

            {!isOwnerPhone && existingCustomer && (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                Customer found: {existingCustomer.customerName}
              </div>
            )}

            {error && <p className="text-xs font-semibold text-rose-700">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-full bg-[#681026] py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#4E0B1C]"
            >
              Continue With OTP
            </button>

            <div className="border-t border-[#F3EDE8] pt-3">
              <p className="text-[11px] font-semibold text-[#6B5E5A]">
                Quick Demo Login:
              </p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPhone('9876501122');
                    setError('');
                  }}
                  className="rounded-full border border-[#EFE4DA] bg-[#FDF9F4] px-3 py-1 text-[11px] font-semibold text-[#681026] hover:bg-[#FDF2F4]"
                >
                  Customer: 9876501122
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPhone(PARLOUR_INFO.ownerPhone);
                    setError('');
                  }}
                  className="rounded-full border border-[#E3B86B] bg-[#FDF2F4] px-3 py-1 text-[11px] font-semibold text-[#681026]"
                >
                  Owner: {PARLOUR_INFO.ownerPhone}
                </button>
              </div>
              <a
                href={`https://wa.me/${PARLOUR_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Hi Mehak Beauty Parlour! I have a question before logging in / booking.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 flex items-center justify-center gap-1.5 rounded-full border border-[#EFE4DA] bg-white py-2 text-[11px] font-semibold text-[#681026] hover:border-[#C29140]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#C29140]" />
                Any Query? Ask Directly on WhatsApp ({PARLOUR_INFO.phone})
              </a>
            </div>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="mt-5 space-y-4">
            <div className="flex items-center gap-2 rounded-xl bg-[#FDF9F4] px-3.5 py-2.5 text-xs text-[#681026]">
              <Sparkles className="h-4 w-4 text-[#C29140]" />
              <span>
                Demo OTP for <strong>+91 {cleanDigits}</strong> is{' '}
                <strong>1234</strong>
              </span>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#681026]">
                Enter 4-Digit OTP
              </label>
              <input
                required
                type="text"
                maxLength={4}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="1234"
                className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-4 py-3 text-center text-lg font-bold tracking-[0.4em] outline-none focus:border-[#681026]"
              />
            </div>

            {error && <p className="text-xs font-semibold text-rose-700">{error}</p>}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setStep('phone');
                  setError('');
                }}
                className="rounded-full border border-[#EFE4DA] px-4 py-3 text-xs font-semibold text-[#6B5E5A]"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 rounded-full bg-[#681026] py-3 text-sm font-bold text-white shadow-md hover:bg-[#4E0B1C]"
              >
                Verify &amp; Continue
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                loginCustomerWithPhone(cleanDigits, name);
                resetAndClose();
              }}
              className="flex w-full items-center justify-center gap-1.5 rounded-full border border-[#C29140] py-2.5 text-xs font-semibold text-[#681026] hover:bg-[#FDF9F4]"
            >
              <ShieldCheck className="h-3.5 w-3.5" /> Instant Demo Verify (1234)
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
