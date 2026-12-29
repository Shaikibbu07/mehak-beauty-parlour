import React, { useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { PARLOUR_INFO } from '../data/parlourData';

export type LegalTab = 'privacy' | 'refund';

interface LegalPolicyModalProps {
  tab: LegalTab | null;
  onChangeTab: (tab: LegalTab) => void;
  onClose: () => void;
}

export const LegalPolicyModal: React.FC<LegalPolicyModalProps> = ({
  tab,
  onChangeTab,
  onClose,
}) => {
  useEffect(() => {
    if (!tab) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [tab, onClose]);

  if (!tab) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={tab === 'privacy' ? 'Privacy Policy' : 'Refund and Wallet Policy'}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#EFE4DA] bg-white p-6 shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close policy modal"
          className="absolute top-4 right-4 rounded-full p-1.5 text-[#6B5E5A] hover:bg-[#FDF9F4]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F4] px-3 py-1 text-xs font-bold text-[#681026]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#C29140]" />
          {PARLOUR_INFO.name} · Guest Trust &amp; Policies
        </div>

        <div className="mt-4 flex gap-2 border-b border-[#EFE4DA] pb-3">
          <button
            type="button"
            onClick={() => onChangeTab('privacy')}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              tab === 'privacy'
                ? 'bg-[#681026] text-white'
                : 'border border-[#EFE4DA] bg-[#FDF9F4] text-[#681026]'
            }`}
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => onChangeTab('refund')}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              tab === 'refund'
                ? 'bg-[#681026] text-white'
                : 'border border-[#EFE4DA] bg-[#FDF9F4] text-[#681026]'
            }`}
          >
            Refund, Expiry &amp; Reschedule
          </button>
        </div>

        {tab === 'privacy' ? (
          <div className="mt-5 space-y-4 text-xs leading-relaxed text-[#524944] sm:text-sm">
            <h2 className="font-display text-3xl font-bold text-[#681026]">
              Privacy Policy
            </h2>
            <p>
              <strong>{PARLOUR_INFO.name}</strong> respects your privacy. We
              collect only the details needed to manage your appointments,
              optional home visits, Wallet Super Card credits, and beauty
              preferences.
            </p>
            <ul className="space-y-2">
              <li>
                <strong>What we store:</strong> Name, mobile/WhatsApp number,
                chosen services, home address (only for home visits), optional
                skin/hair notes, and birthday month.
              </li>
              <li>
                <strong>Selfie Skin Check:</strong> Optional selfies uploaded in
                AI Skin Check stay strictly inside your browser session and are
                never uploaded to advertising networks.
              </li>
              <li>
                <strong>Client Photography Consent:</strong> Before-and-after or
                bridal gallery photos are published strictly with explicit
                customer permission.
              </li>
              <li>
                <strong>Preview Mode Storage Notice:</strong> On this static web
                preview, bookings and preferences are saved locally in your
                browser (`localStorage`) until connected to our live studio
                server database.
              </li>
              <li>
                <strong>No Third-Party Selling:</strong> We never sell or rent
                customer mobile numbers or personal data. You may stop WhatsApp
                offer messages or request deletion anytime via{' '}
                <a
                  href={`https://wa.me/${PARLOUR_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#681026] underline"
                >
                  WhatsApp ({PARLOUR_INFO.phone})
                </a>
                .
              </li>
            </ul>
          </div>
        ) : (
          <div className="mt-5 space-y-4 text-xs leading-relaxed text-[#524944] sm:text-sm">
            <h2 className="font-display text-3xl font-bold text-[#681026]">
              Refund, Expiry &amp; Reschedule Policy
            </h2>
            <ul className="space-y-2">
              <li>
                <strong>Appointment Rescheduling:</strong> Free reschedule up to
                4 hours before your scheduled parlour or regular home visit.
              </li>
              <li>
                <strong>Home Service Visit Charges:</strong> Minimum home
                booking is ₹{PARLOUR_INFO.minHomeBooking}. Free visit within
                0–3 km, ₹100 for 3–5 km, ₹200 for 5–10 km. Distances above
                10 km are reserved for bridal &amp; group bookings only.
              </li>
              <li>
                <strong>Wallet Super Card Expiry:</strong> ₹1,000 and ₹2,000
                packs remain valid for 6 months; ₹5,000 Family/Bridal packs
                remain valid for 12 months.
              </li>
              <li>
                <strong>Expiry Reminders:</strong> Reminders are scheduled 30
                days, 7 days, and 1 day before card expiry.
              </li>
              <li>
                <strong>Refund Policy:</strong> Unused paid principal is
                refundable within 7 days of purchase. Bonus promotional credit
                cannot be redeemed as cash or stacked with Happy Hour/discounted
                offers. Bridal &amp; discounted packages allow up to 50% payment
                from Wallet Balance.
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
