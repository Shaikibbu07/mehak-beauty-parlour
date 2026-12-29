import React from 'react';
import { CalendarHeart, Wallet } from 'lucide-react';
import { useParlour } from '../context/ParlourContext';
import { PARLOUR_INFO } from '../data/parlourData';
import { WhatsAppLineIcon } from './BrandIcons';

export const MobileStickyBar: React.FC = () => {
  const { navigate, requestBooking, bookingServices } = useParlour();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#EFE4DA] bg-white/95 px-3 py-2.5 shadow-[0_-6px_20px_rgba(0,0,0,0.06)] backdrop-blur-md sm:hidden">
      <div className="flex items-center gap-2">
        <a
          href={`https://wa.me/${PARLOUR_INFO.whatsappNumber}?text=Hi%20Mehak%20Beauty%20Parlour!%20I%20want%20to%20book%20an%20appointment.`}
          target="_blank"
          rel="noreferrer"
          className="flex flex-1 items-center justify-center gap-1 rounded-full border border-[#EFE4DA] bg-[#FDF9F4] py-3 text-xs font-semibold text-[#681026]"
        >
          <WhatsAppLineIcon className="h-3.5 w-3.5 text-[#C29140]" />
          WhatsApp
        </a>
        <button
          onClick={() => navigate('wallet')}
          className="flex items-center justify-center gap-1 rounded-full border border-[#EFE4DA] bg-[#FDF9F4] px-3 py-3 text-xs font-semibold text-[#681026]"
        >
          <Wallet className="h-3.5 w-3.5 text-[#C29140]" />
          Wallet
        </button>
        <button
          onClick={() => requestBooking()}
          className="flex flex-[1.7] items-center justify-center gap-1.5 rounded-full bg-[#681026] py-3 text-sm font-bold text-white shadow-md"
        >
          <CalendarHeart className="h-4 w-4 text-[#E3B86B]" />
          Book Now {bookingServices.length > 0 ? `(${bookingServices.length})` : ''}
        </button>
      </div>
    </div>
  );
};
