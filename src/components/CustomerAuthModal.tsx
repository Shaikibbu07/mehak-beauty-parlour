import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Lock,
  MessageCircle,
  Phone,
  RotateCcw,
  ShieldCheck,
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
    loginOwnerWithPhone,
    wallets,
    logNotification,
    showToast,
  } = useParlour();

  const [step, setStep] = useState<'phone' | 'verify'>('phone');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [resendSeconds, setResendSeconds] = useState(0);
  const [error, setError] = useState('');

  const cleanDigits = phone.replace(/\D/g, '').slice(-10);
  const isOwnerPhone = cleanDigits === PARLOUR_INFO.ownerPhone;
  const existingCustomer = wallets.find((w) => w.phone === cleanDigits);

  useEffect(() => {
    if (resendSeconds <= 0) return;
    const timer = window.setTimeout(() => {
      setResendSeconds((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [resendSeconds]);

  if (!customerAuthModalOpen) return null;

  const issueOtpForCustomer = () => {
    const code = String(Math.floor(1000 + Math.random() * 9000));
    setGeneratedOtp(code);
    setResendSeconds(30);
    setOtpInput('');
    logNotification(
      'WhatsApp',
      `+91 ${cleanDigits}`,
      `Verification OTP ${code} sent for Mehak Beauty Parlour login.`
    );
    showToast(`Mehak SMS/WhatsApp OTP for +91 ${cleanDigits}: ${code}`, 12000);
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (cleanDigits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!isOwnerPhone && !existingCustomer && !name.trim()) {
      setError('Please enter your full name to create your account.');
      return;
    }
    setError('');
    if (isOwnerPhone) {
      setOtpInput('');
      setStep('verify');
      return;
    }
    issueOtpForCustomer();
    setStep('verify');
  };

  const resetAndClose = () => {
    setStep('phone');
    setPhone('');
    setName('');
    setOtpInput('');
    setGeneratedOtp('');
    setResendSeconds(0);
    setError('');
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const entered = otpInput.trim();
    if (isOwnerPhone) {
      if (entered !== PARLOUR_INFO.ownerPin) {
        setError('Incorrect Owner PIN. Please try again.');
        return;
      }
      loginOwnerWithPhone(cleanDigits);
      resetAndClose();
      return;
    }

    if (!generatedOtp || entered !== generatedOtp) {
      setError('Invalid verification code. Please check the 4-digit OTP.');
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
          {step === 'verify' && isOwnerPhone ? (
            <Lock className="h-3.5 w-3.5 text-[#C29140]" />
          ) : (
            <Phone className="h-3.5 w-3.5 text-[#C29140]" />
          )}
          {authPromptReason === 'booking'
            ? 'Warm Welcome · Reserve Your Visit'
            : step === 'verify' && isOwnerPhone
            ? 'Owner Verification'
            : 'Customer Account Login'}
        </span>

        <h2 className="mt-2 font-display text-3xl font-bold text-[#681026]">
          {step === 'verify'
            ? isOwnerPhone
              ? 'Enter Owner Security PIN'
              : 'Verify 4-Digit OTP'
            : authPromptReason === 'booking'
            ? 'Quick Check-In for Your Appointment'
            : 'Sign In With Mobile Number'}
        </h2>
        <p className="mt-1 text-xs text-[#6B5E5A]">
          {step === 'verify'
            ? isOwnerPhone
              ? `Enter the 4-digit Owner Security PIN for +91 ${cleanDigits}.`
              : `Enter the 4-digit verification code sent to +91 ${cleanDigits}.`
            : authPromptReason === 'booking'
            ? 'Please share your mobile number so we can save your preferred slot and send your confirmation kindly on WhatsApp.'
            : 'Sign in with your mobile number to view your bookings, wallet balance & rewards.'}
        </p>

        {step === 'phone' ? (
          <form onSubmit={handleContinue} className="mt-5 space-y-3.5">
            <div>
              <label className="text-xs font-semibold text-[#681026]">
                Mobile Number *
              </label>
              <div className="mt-1 flex items-center overflow-hidden rounded-xl border border-[#EFE4DA] focus-within:border-[#681026]">
                <span className="bg-[#FDF9F4] px-3 py-2.5 text-sm font-semibold text-[#681026]">
                  +91
                </span>
                <input
                  required
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                    setError('');
                  }}
                  placeholder="Enter 10-digit mobile number"
                  className="w-full px-3 py-2.5 text-sm outline-none"
                />
              </div>
            </div>

            {isOwnerPhone && (
              <div className="flex items-center gap-2 rounded-xl border border-[#E3B86B] bg-[#FDF2F4] px-3 py-2 text-xs font-semibold text-[#681026]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#C29140]" />
                Owner account recognized — PIN required on next step
              </div>
            )}

            {!isOwnerPhone && !existingCustomer && cleanDigits.length === 10 && (
              <div>
                <label className="text-xs font-semibold text-[#681026]">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError('');
                  }}
                  placeholder="e.g., Divya Sharma"
                  className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
                />
              </div>
            )}

            {!isOwnerPhone && existingCustomer && (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                Welcome back, {existingCustomer.customerName}
              </div>
            )}

            {error && <p className="text-xs font-semibold text-rose-700">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-full bg-[#681026] py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#4E0B1C]"
            >
              {isOwnerPhone ? 'Continue to Owner PIN' : 'Send Verification OTP'}
            </button>

            <a
              href={`https://wa.me/${PARLOUR_INFO.whatsappNumber}?text=${encodeURIComponent(
                'Hi Mehak Beauty Parlour! I have a question before logging in / booking.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-full border border-[#EFE4DA] bg-white py-2.5 text-[11px] font-semibold text-[#681026] hover:border-[#C29140]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#C29140]" />
              Need Help? Chat on WhatsApp ({PARLOUR_INFO.phone})
            </a>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="mt-5 space-y-4">
            <div>
              <label className="text-xs font-semibold text-[#681026]">
                {isOwnerPhone ? '4-Digit Owner PIN' : 'Enter 4-Digit OTP'}
              </label>
              <input
                required
                autoFocus
                type={isOwnerPhone ? 'password' : 'text'}
                inputMode="numeric"
                maxLength={4}
                value={otpInput}
                onChange={(e) => {
                  setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 4));
                  setError('');
                }}
                placeholder="••••"
                className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-4 py-3 text-center text-lg font-bold tracking-[0.45em] outline-none focus:border-[#681026]"
              />
            </div>

            {error && <p className="text-xs font-semibold text-rose-700">{error}</p>}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setStep('phone');
                  setOtpInput('');
                  setError('');
                }}
                className="rounded-full border border-[#EFE4DA] px-4 py-3 text-xs font-semibold text-[#6B5E5A] hover:text-[#681026]"
              >
                Change Number
              </button>
              <button
                type="submit"
                className="flex-1 rounded-full bg-[#681026] py-3 text-sm font-bold text-white shadow-md hover:bg-[#4E0B1C]"
              >
                {isOwnerPhone ? 'Unlock Owner Portal' : 'Verify & Sign In'}
              </button>
            </div>

            {!isOwnerPhone && (
              <div className="flex items-center justify-between border-t border-[#F3EDE8] pt-3 text-xs">
                <span className="text-[#6B5E5A]">Didn’t receive code?</span>
                <button
                  type="button"
                  disabled={resendSeconds > 0}
                  onClick={issueOtpForCustomer}
                  className="inline-flex items-center gap-1 font-semibold text-[#681026] disabled:text-[#8D7B74]"
                >
                  <RotateCcw className="h-3 w-3" />
                  {resendSeconds > 0
                    ? `Resend in ${resendSeconds}s`
                    : 'Resend OTP'}
                </button>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
};
