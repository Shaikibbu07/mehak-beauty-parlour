import React from 'react';
import { useParlour } from '../context/ParlourContext';
import { PARLOUR_INFO } from '../data/parlourData';
import { WhatsAppLineIcon } from './BrandIcons';

export const WhatsAppHelpFloat: React.FC = () => {
  const { currentPage, bookingMode, bookingServices } = useParlour();

  const contextMessage = (() => {
    switch (currentPage) {
      case 'book':
        return `Hi Mehak Beauty Parlour! I have a quick query while booking (${bookingMode}${
          bookingServices.length
            ? ` — ${bookingServices.map((s) => s.name).join(', ')}`
            : ''
        }).`;
      case 'home-service':
        return 'Hi Mehak Beauty Parlour! I have a query about Home Beauty Service.';
      case 'bridal':
        return 'Hi MD Fatimah! I have a bridal makeup / pre-bridal package query.';
      case 'wallet':
        return 'Hi Mehak Beauty Parlour! I have a question about the Wallet Super Card.';
      case 'services':
        return 'Hi Mehak Beauty Parlour! I need help choosing a service.';
      default:
        return 'Hi Mehak Beauty Parlour! I have a quick query.';
    }
  })();

  const href = `https://wa.me/${PARLOUR_INFO.whatsappNumber}?text=${encodeURIComponent(
    contextMessage
  )}`;

  if (currentPage === 'book') return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat directly on WhatsApp"
      className="fixed right-4 bottom-4 z-30 hidden items-center gap-2 rounded-full border border-[#EFE4DA] bg-white/95 px-3.5 py-2 text-xs font-semibold text-[#681026] shadow-lg backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#C29140] sm:flex"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#681026] text-white">
        <WhatsAppLineIcon className="h-3.5 w-3.5 text-[#E3B86B]" />
      </span>
      <span className="whitespace-nowrap">WhatsApp Us</span>
    </a>
  );
};
