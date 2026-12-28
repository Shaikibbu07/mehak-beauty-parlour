import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useParlour } from '../context/ParlourContext';
import { PARLOUR_INFO } from '../data/parlourData';

export const ContactPage: React.FC = () => {
  const { logNotification, showToast } = useParlour();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Bridal Consultation');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    logNotification(
      'Owner Alert',
      'MD Fatimah (Owner)',
      `New Contact Enquiry (${topic}) from ${name} (${phone}): ${message}`
    );
    showToast('Enquiry sent! We will reply on WhatsApp within 15 minutes.');
    setSent(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <span className="rounded-full bg-[#FDF2F4] px-3.5 py-1 text-xs font-bold text-[#681026]">
          Visit or Message Us Anytime
        </span>
        <h1 className="mt-2 font-display text-4xl font-bold text-[#681026] sm:text-5xl">
          Contact &amp; Studio Location
        </h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Details + Map */}
        <div className="space-y-6 lg:col-span-6">
          <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6 space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#681026]" />
              <div>
                <p className="text-xs font-bold text-[#C29140] uppercase">Address</p>
                <p className="text-sm font-semibold text-[#681026]">
                  {PARLOUR_INFO.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-[#681026]" />
              <div>
                <p className="text-xs font-bold text-[#C29140] uppercase">
                  Opening Hours
                </p>
                <p className="text-sm font-semibold text-[#681026]">
                  {PARLOUR_INFO.timings}
                </p>
                <p className="text-xs text-emerald-700">
                  Happy Hours: {PARLOUR_INFO.happyHours}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-[#681026]" />
              <div>
                <p className="text-xs font-bold text-[#C29140] uppercase">
                  Phone &amp; WhatsApp
                </p>
                <p className="text-sm font-semibold text-[#681026]">
                  {PARLOUR_INFO.phone}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Instagram className="mt-1 h-5 w-5 shrink-0 text-[#681026]" />
              <div>
                <p className="text-xs font-bold text-[#C29140] uppercase">
                  Instagram
                </p>
                <a
                  href={PARLOUR_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold text-[#681026] underline hover:text-[#C29140]"
                >
                  {PARLOUR_INFO.instagram}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`https://wa.me/${PARLOUR_INFO.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full bg-[#681026] px-5 py-2.5 text-xs font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
              <a
                href={`tel:${PARLOUR_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 rounded-full border border-[#681026] px-5 py-2.5 text-xs font-semibold text-[#681026]"
              >
                <Phone className="h-4 w-4" />
                Call Studio
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-[#EFE4DA] bg-gradient-to-br from-[#F8F1EA] to-[#FDF2F4] p-7 text-center">
            <MapPin className="mx-auto h-9 w-9 text-[#681026]" />
            <h3 className="mt-2 font-display text-2xl font-bold text-[#681026]">
              Google Maps Pin Ready
            </h3>
            <p className="mt-1 text-xs text-[#6B5E5A]">
              Connected with Google Business Profile for instant turn-by-turn
              directions.
            </p>
            <a
              href="https://maps.google.com/?q=MG+Road+Bengaluru"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block rounded-full bg-[#681026] px-6 py-2.5 text-xs font-semibold text-white"
            >
              Get Google Map Directions
            </a>
          </div>
        </div>

        {/* Right: Enquiry Form */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6 sm:p-8">
            <h2 className="font-display text-3xl font-bold text-[#681026]">
              Send an Enquiry
            </h2>
            <p className="mt-1 text-xs text-[#6B5E5A]">
              Ask about bridal trial dates, family wallet cards, or skin
              consultation.
            </p>

            {sent ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" />
                <p className="mt-3 font-display text-2xl font-bold text-emerald-900">
                  Enquiry Received!
                </p>
                <p className="mt-1 text-xs text-emerald-800">
                  Our beauty desk will message you on WhatsApp shortly.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-4 rounded-full bg-[#681026] px-5 py-2 text-xs font-semibold text-white"
                >
                  Send Another Question
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="text-xs font-semibold">Your Name *</label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold">
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit number"
                    className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold">Enquiry Topic</label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
                  >
                    <option>Bridal Consultation</option>
                    <option>Prepaid Wallet Card / Family Wallet</option>
                    <option>Hair Treatment / Keratin</option>
                    <option>Festival Group Booking</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold">Message</label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us your preferred date or question..."
                    className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
                  />
                </div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#681026] py-3.5 text-xs font-bold text-white hover:bg-[#4E0B1C]"
                >
                  <Send className="h-4 w-4" />
                  Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
