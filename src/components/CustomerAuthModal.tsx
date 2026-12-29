import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Lock,
  Phone,
  RotateCcw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useParlour } from '../context/ParlourContext';
import { PARLOUR_INFO } from '../data/parlourData';
import { verifyOwnerCredentials, verifyOwnerPhone } from '../utils/auth';
import { formatDisplayPhone, isValidStoredPhone, normalizePhone } from '../utils/phone';
import { WhatsAppLineIcon } from './BrandIcons';
import { PhoneNumberInput } from './PhoneNumberInput';

interface OtplessIdentity {
  identityType?: string;
  identityValue?: string;
  name?: string;
}

interface OtplessUser {
  token?: string;
  name?: string;
  mobile?: { number?: string; name?: string } | string;
  waNumber?: string;
  waName?: string;
  identities?: OtplessIdentity[];
}

declare global {
  interface Window {
    otpless?: (user: OtplessUser) => void;
  }
}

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

  const [authMethod, setAuthMethod] = useState<'otpless' | 'phone'>(() =>
    (import.meta.env.VITE_OTPLESS_APP_ID || '').trim() ? 'otpless' : 'phone'
  );
  const [step, setStep] = useState<'phone' | 'verify'>('phone');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [liveOtpMode, setLiveOtpMode] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(0);
  const [error, setError] = useState('');

  const apiBase = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
  const otplessAppId = (import.meta.env.VITE_OTPLESS_APP_ID || '').trim();

  const cleanDigits = phone.trim();
  const existingCustomer = wallets.find((w) => w.phone === cleanDigits);
  const formattedPhone = formatDisplayPhone(cleanDigits);

  // Load OTPless v2 SDK when modal is open on the OTPless tab and VITE_OTPLESS_APP_ID is configured
  useEffect(() => {
    if (!customerAuthModalOpen || authMethod !== 'otpless' || !otplessAppId) {
      return;
    }

    const scriptId = 'otpless-sdk';

    window.otpless = async (user: OtplessUser) => {
      try {
        const identityMobile = user?.identities?.find(
          (i) => i.identityType === 'MOBILE' || i.identityType === 'WHATSAPP'
        );
        const rawMobile =
          (typeof user?.mobile === 'object' ? user.mobile?.number : user?.mobile) ||
          user?.waNumber ||
          identityMobile?.identityValue ||
          '';
        const displayName =
          (typeof user?.mobile === 'object' ? user.mobile?.name : undefined) ||
          user?.waName ||
          user?.name ||
          identityMobile?.name ||
          'Guest';

        const normalized = normalizePhone(rawMobile);
        if (!normalized) {
          setError('OTPless did not return a valid mobile number. Please try again.');
          return;
        }

        // Security: never auto-elevate owner dashboard without Owner PIN verification
        if (await verifyOwnerPhone(normalized)) {
          setPhone(normalized);
          setAuthMethod('phone');
          setStep('verify');
          setGeneratedOtp('');
          setLiveOtpMode(false);
          setError('Please enter your 4-digit Owner Security PIN to continue.');
          return;
        }

        await loginCustomerWithPhone(normalized, displayName);
        resetAndClose();
      } catch {
        setError('Could not complete OTPless sign-in. Please try again.');
      }
    };

    const existingScript = document.getElementById(scriptId);
    if (existingScript) existingScript.remove();

    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'text/javascript';
    script.src = 'https://otpless.com/v2/auth.js';
    script.setAttribute('data-appid', otplessAppId);
    script.async = true;
    document.body.appendChild(script);

    return () => {
      const el = document.getElementById(scriptId);
      if (el) el.remove();
      delete window.otpless;
    };
  }, [customerAuthModalOpen, authMethod, otplessAppId]);

  useEffect(() => {
    if (resendSeconds <= 0) return;
    const timer = window.setTimeout(() => {
      setResendSeconds((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [resendSeconds]);

  if (!customerAuthModalOpen) return null;

  const issueOtpForCustomer = async (): Promise<boolean> => {
    // When backend API URL is configured, send REAL SMS/WhatsApp OTP from server
    if (apiBase) {
      setSubmitting(true);
      try {
        const resp = await fetch(`${apiBase}/api/auth/send-otp`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phone: cleanDigits }),
        });
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok) {
          setError(data.error || 'Could not send OTP right now. Please try again.');
          return false;
        }
        setLiveOtpMode(true);
        setGeneratedOtp('');
        setResendSeconds(30);
        setOtpInput('');
        showToast(`OTP sent to ${formattedPhone}. Please check your SMS.`);
        return true;
      } catch {
        setError('Unable to reach OTP server. Please check your connection.');
        return false;
      } finally {
        setSubmitting(false);
      }
    }

    // Fallback when running as static preview without backend API connected
    const code = String(Math.floor(1000 + Math.random() * 9000));
    setLiveOtpMode(false);
    setGeneratedOtp(code);
    setResendSeconds(30);
    setOtpInput('');
    logNotification(
      'WhatsApp',
      formattedPhone,
      `Preview check-in code ${code} generated for ${formattedPhone}.`
    );
    showToast(`Preview Check-In Code (no backend SMS): ${code}`, 12000);
    return true;
  };

  const handleContinue = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cleanDigits) {
      setError('Please enter your mobile number first.');
      return;
    }
    if (!isValidStoredPhone(cleanDigits)) {
      setError('Please enter a valid mobile number with country code.');
      return;
    }
    const ownerMatch = await verifyOwnerPhone(cleanDigits);
    if (!ownerMatch && !existingCustomer && !name.trim()) {
      setError('Please enter your full name to create your account.');
      return;
    }
    setError('');
    if (ownerMatch) {
      setLiveOtpMode(false);
      setGeneratedOtp('');
      setOtpInput('');
      setStep('verify');
      return;
    }
    const sent = await issueOtpForCustomer();
    if (sent) {
      setStep('verify');
    }
  };

  const resetAndClose = () => {
    setStep('phone');
    setPhone('');
    setName('');
    setOtpInput('');
    setGeneratedOtp('');
    setLiveOtpMode(false);
    setSubmitting(false);
    setResendSeconds(0);
    setError('');
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const entered = otpInput.trim();
    if (entered.length < 4 || entered.length > 6) {
      setError('Please enter the verification code.');
      return;
    }
    const ownerValid = await verifyOwnerCredentials(cleanDigits, entered);
    if (ownerValid) {
      await loginOwnerWithPhone(cleanDigits, true);
      resetAndClose();
      return;
    }

    // Live server OTP verification when backend API is configured
    if (apiBase && liveOtpMode) {
      setSubmitting(true);
      try {
        const resp = await fetch(`${apiBase}/api/auth/verify-otp`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phone: cleanDigits, otp: entered }),
        });
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok) {
          setError(data.error || 'Invalid verification code.');
          return;
        }
        await loginCustomerWithPhone(cleanDigits, name);
        resetAndClose();
        return;
      } catch {
        setError('Unable to verify OTP with server. Please try again.');
        return;
      } finally {
        setSubmitting(false);
      }
    }

    if (!generatedOtp || entered !== generatedOtp) {
      setError('Invalid verification code. Please check your 4-digit code.');
      return;
    }
    await loginCustomerWithPhone(cleanDigits, name);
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
            ? 'Warm Welcome · Reserve Your Visit'
            : step === 'verify'
            ? 'Studio Verification'
            : 'Customer Account Login'}
        </span>

        <h2 className="mt-2 font-display text-3xl font-bold text-[#681026]">
          {step === 'verify'
            ? 'Verify 4-Digit Code'
            : authPromptReason === 'booking'
            ? 'Quick Check-In for Your Appointment'
            : 'Sign In With Mobile Number'}
        </h2>
        <p className="mt-1 text-xs text-[#6B5E5A]">
            {step === 'verify'
            ? liveOtpMode
              ? `Enter the 6-digit SMS OTP sent to ${formattedPhone}.`
              : generatedOtp
              ? `Preview check-in code (${generatedOtp}) — connect SMS backend API for real OTP delivery.`
              : `Enter your 4-digit security code for ${formattedPhone}.`
            : authPromptReason === 'booking'
            ? 'Please share your mobile number from any country so we can save your slot and send confirmation kindly on WhatsApp.'
            : 'Sign in with your mobile number (India & all countries supported) to view bookings, wallet & rewards.'}
        </p>

        {step === 'phone' && (
          <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-full border border-[#EFE4DA] bg-[#FDF9F4] p-1">
            <button
              type="button"
              onClick={() => {
                setAuthMethod('otpless');
                setError('');
              }}
              className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-semibold transition ${
                authMethod === 'otpless'
                  ? 'bg-[#681026] text-white shadow-xs'
                  : 'text-[#681026] hover:bg-white'
              }`}
            >
              <WhatsAppLineIcon className="h-3.5 w-3.5" />
              OTPless Instant
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMethod('phone');
                setError('');
              }}
              className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-semibold transition ${
                authMethod === 'phone'
                  ? 'bg-[#681026] text-white shadow-xs'
                  : 'text-[#681026] hover:bg-white'
              }`}
            >
              <Phone className="h-3.5 w-3.5" />
              Mobile / PIN
            </button>
          </div>
        )}

        {step === 'phone' && authMethod === 'otpless' ? (
          <div className="mt-4 space-y-3">
            {otplessAppId ? (
              <div
                id="otpless-login-page"
                className="min-h-[180px] overflow-hidden rounded-2xl border border-[#EFE4DA] bg-[#FDF9F4] p-2"
              />
            ) : (
              <div className="rounded-2xl border border-dashed border-[#C29140] bg-[#FDF9F4] p-4 text-xs text-[#524944]">
                <p className="font-bold text-[#681026]">
                  OTPless Ready — Add Your App ID to Go Live
                </p>
                <ol className="mt-2 list-decimal space-y-1 pl-4 text-[11px]">
                  <li>
                    Sign up at{' '}
                    <a
                      href="https://otpless.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-[#681026] underline"
                    >
                      otpless.com
                    </a>{' '}
                    and copy your <strong>App ID</strong>.
                  </li>
                  <li>
                    Add <code className="font-semibold">VITE_OTPLESS_APP_ID</code>{' '}
                    to your Render site Environment Variables.
                  </li>
                  <li>
                    Redeploy — the live WhatsApp / OTPless button will render
                    right here with zero Meta approval needed!
                  </li>
                </ol>
              </div>
            )}
            {error && <p className="text-xs font-semibold text-rose-700">{error}</p>}
            <button
              type="button"
              onClick={() => {
                setAuthMethod('phone');
                setError('');
              }}
              className="w-full rounded-full border border-[#EFE4DA] bg-white py-2.5 text-xs font-semibold text-[#681026] hover:border-[#C29140]"
            >
              Use Mobile Number / Owner PIN Instead
            </button>
          </div>
        ) : step === 'phone' ? (
          <form noValidate onSubmit={handleContinue} className="mt-4 space-y-3.5">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#681026]">
                Country &amp; Mobile Number *
              </label>
              <PhoneNumberInput
                value={phone}
                onChange={(val) => {
                  setPhone(val);
                  setError('');
                }}
              />
            </div>

            {!existingCustomer && cleanDigits.replace(/\D/g, '').length >= 7 && (
              <div>
                <label className="text-xs font-semibold text-[#681026]">
                  Full Name *
                </label>
                <input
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

            {existingCustomer && (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                Welcome back, {existingCustomer.customerName}
              </div>
            )}

            {error && <p className="text-xs font-semibold text-rose-700">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-[#681026] py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#4E0B1C] disabled:opacity-60"
            >
              {submitting ? 'Sending OTP...' : 'Continue'}
            </button>

            <a
              href={`https://wa.me/${PARLOUR_INFO.whatsappNumber}?text=${encodeURIComponent(
                'Hi Mehak Beauty Parlour! I have a question before logging in / booking.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-full border border-[#EFE4DA] bg-white py-2.5 text-[11px] font-semibold text-[#681026] hover:border-[#C29140]"
            >
              <WhatsAppLineIcon className="h-3.5 w-3.5 text-[#C29140]" />
              Need Help? Chat on WhatsApp ({PARLOUR_INFO.phone})
            </a>
          </form>
        ) : (
          <form noValidate onSubmit={handleVerify} className="mt-5 space-y-4">
            <div>
              <label className="text-xs font-semibold text-[#681026]">
                Enter 4-Digit Verification Code
              </label>
              <input
                required
                autoFocus
                type={generatedOtp ? 'text' : 'password'}
                inputMode="numeric"
                maxLength={liveOtpMode ? 6 : 4}
                value={otpInput}
                onChange={(e) => {
                  setOtpInput(e.target.value.replace(/\D/g, '').slice(0, liveOtpMode ? 6 : 4));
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
                disabled={submitting}
                className="flex-1 rounded-full bg-[#681026] py-3 text-sm font-bold text-white shadow-md hover:bg-[#4E0B1C] disabled:opacity-60"
              >
                {submitting ? 'Verifying...' : 'Verify & Sign In'}
              </button>
            </div>

            {(generatedOtp || liveOtpMode) && (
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
                    : 'Resend Code'}
                </button>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
};
