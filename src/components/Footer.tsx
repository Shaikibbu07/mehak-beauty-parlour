import React, { useState } from 'react';
import {
  Instagram,
  Lock,
  LogOut,
  MapPin,
  Phone,
} from 'lucide-react';
import { useParlour } from '../context/ParlourContext';
import { PARLOUR_INFO } from '../data/parlourData';
import { WhatsAppLineIcon } from './BrandIcons';
import { LegalPolicyModal, LegalTab } from './LegalPolicyModal';
import { MehakLogo } from './MehakLogo';

export const Footer: React.FC = () => {
  const {
    navigate,
    requestBooking,
    openCustomerAuthModal,
    loggedInCustomerWallet,
    logoutCustomer,
  } = useParlour();
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);

  return (
    <footer className="border-t border-[#EFE4DA] bg-[#F8F1EA] pb-24 text-[#681026] sm:pb-10">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <div className="inline-block">
            <MehakLogo variant="full" />
          </div>
          <p className="mt-4 text-xs leading-relaxed text-[#6B5E5A]">
            Calm, hygienic skin, hair, and bridal artistry by MD Fatimah with
            transparent pricing and effortless phone wallet rewards.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold tracking-wider text-[#8D7B74] uppercase">
            Services &amp; Offers
          </h4>
          <ul className="mt-3 space-y-2 text-xs text-[#524944]">
            <li>
              <button onClick={() => navigate('services')} className="hover:text-[#681026]">
                Services &amp; Price List
              </button>
            </li>
            <li>
              <button onClick={() => navigate('home-service')} className="hover:text-[#681026]">
                Home Beauty Service
              </button>
            </li>
            <li>
              <button onClick={() => navigate('bridal')} className="hover:text-[#681026]">
                Bridal &amp; Pre-Bridal Plans
              </button>
            </li>
            <li>
              <button onClick={() => navigate('wallet')} className="hover:text-[#681026]">
                Wallet Super Card
              </button>
            </li>
            <li>
              <button onClick={() => navigate('memberships')} className="hover:text-[#681026]">
                Memberships &amp; Mother Care
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold tracking-wider text-[#8D7B74] uppercase">
            Studio &amp; Contact
          </h4>
          <ul className="mt-3 space-y-2.5 text-xs text-[#524944]">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C29140]" />
              <span>{PARLOUR_INFO.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#C29140]" />
              <span>{PARLOUR_INFO.phone}</span>
            </li>
            <li className="flex items-center gap-2">
              <WhatsAppLineIcon className="h-3.5 w-3.5 shrink-0 text-[#C29140]" />
              <a
                href={`https://wa.me/${PARLOUR_INFO.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#681026]"
              >
                WhatsApp Booking Desk
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Instagram className="h-3.5 w-3.5 shrink-0 text-[#C29140]" />
              <a
                href={PARLOUR_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#681026] underline"
              >
                {PARLOUR_INFO.instagram}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold tracking-wider text-[#8D7B74] uppercase">
            Guest Sanctuary
          </h4>
          <p className="mt-3 text-xs text-[#6B5E5A]">
            Sign in with your mobile number to view reserved sessions, rewards,
            and wallet privileges.
          </p>
          <div className="mt-4 space-y-2">
            {loggedInCustomerWallet ? (
              <>
                <button
                  onClick={() => navigate('account')}
                  className="w-full rounded-full bg-[#681026] px-4 py-2.5 text-xs font-semibold text-white"
                >
                  My Sanctuary ({loggedInCustomerWallet.customerName})
                </button>
                <button
                  onClick={logoutCustomer}
                  className="flex w-full items-center justify-center gap-1.5 rounded-full border border-[#D8CCC4] bg-white px-4 py-2 text-xs font-semibold text-rose-700"
                >
                  <LogOut className="h-3.5 w-3.5" /> Sign Out
                </button>
              </>
            ) : (
              <button
                onClick={() => openCustomerAuthModal('general')}
                className="w-full rounded-full bg-[#681026] px-4 py-2.5 text-xs font-semibold text-white"
              >
                Guest Sign In
              </button>
            )}
            <button
              onClick={() => requestBooking()}
              className="w-full rounded-full border border-[#D8CCC4] bg-white px-4 py-2.5 text-xs font-semibold text-[#681026]"
            >
              Reserve Appointment
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-[#EFE4DA] px-4 pt-6 text-xs text-[#8D7B74]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 sm:flex-row sm:pr-56">
          <span>
            © {new Date().getFullYear()} {PARLOUR_INFO.name} · Skin · Makeup ·
            Hair · Confidence — A More Beautiful Tomorrow
          </span>
          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px]">
            <button
              type="button"
              onClick={() => setLegalTab('privacy')}
              className="hover:text-[#681026] underline decoration-[#C29140]/60 underline-offset-2"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalTab('refund')}
              className="hover:text-[#681026] underline decoration-[#C29140]/60 underline-offset-2"
            >
              Refund &amp; Expiry Policy
            </button>
            <button
              onClick={() => navigate('staff')}
              className="flex items-center gap-1 hover:text-[#681026]"
            >
              <Lock className="h-3 w-3" /> Staff Login
            </button>
            <button
              onClick={() => navigate('admin')}
              className="flex items-center gap-1 hover:text-[#681026]"
            >
              <Lock className="h-3 w-3" /> Owner Login
            </button>
          </div>
        </div>
      </div>

      <LegalPolicyModal
        tab={legalTab}
        onChangeTab={setLegalTab}
        onClose={() => setLegalTab(null)}
      />
    </footer>
  );
};
