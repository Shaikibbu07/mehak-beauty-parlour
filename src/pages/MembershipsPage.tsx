import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Crown,
  Gift,
  HeartHandshake,
  Sparkles,
} from 'lucide-react';
import { useParlour } from '../context/ParlourContext';
import { MEMBERSHIP_PLANS } from '../data/parlourData';

export const MembershipsPage: React.FC = () => {
  const { navigate, requestBooking, showToast } = useParlour();
  const [monthlySave, setMonthlySave] = useState(2000);
  const [giftOccasion, setGiftOccasion] = useState('Wedding');
  const [giftAmount, setGiftAmount] = useState(2000);
  const [giftRecipient, setGiftRecipient] = useState('');

  const fiveMonthTotal = monthlySave * 5;
  const bridalBonus = Math.round(fiveMonthTotal * 0.1);

  const handleGiftPurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!giftRecipient.trim()) return;
    showToast(
      `${giftOccasion} Gift Card worth ₹${giftAmount.toLocaleString('en-IN')} created for ${giftRecipient}!`
    );
    setGiftRecipient('');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 pt-6 pb-10 sm:px-6 sm:pt-7">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F4] px-3.5 py-1 text-xs font-bold text-[#681026]">
          <Crown className="h-3.5 w-3.5 text-[#C29140]" />
          Memberships, Mother Care, Home Plans &amp; Bridal Saving
        </span>
        <h1 className="mt-2 font-display text-4xl font-bold text-[#681026] sm:text-5xl">
          Plans Designed for Every Woman &amp; Every Budget
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#6B5E5A]">
          From monthly facials and senior-friendly Mother Care at home to
          student weekday deals and 5-month bridal savings—keep all stamps,
          points, and credit in one place.
        </p>
      </div>

      {/* 8 Membership & Package Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {MEMBERSHIP_PLANS.map((plan) => (
          <div
            key={plan.id}
            className="flex flex-col justify-between rounded-3xl border border-[#EFE4DA] bg-white p-5 shadow-xs transition hover:-translate-y-1 hover:border-[#C29140] hover:shadow-lg"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="rounded-full bg-[#FDF9F4] px-2.5 py-1 text-[10px] font-bold text-[#681026]">
                  {plan.category}
                </span>
                {plan.badge && (
                  <span className="rounded-full bg-[#FDF2F4] px-2.5 py-1 text-[10px] font-bold text-[#681026]">
                    {plan.badge}
                  </span>
                )}
              </div>

              <h2 className="mt-3 min-h-[3.5rem] font-display text-2xl font-bold leading-snug text-[#681026]">
                {plan.title}
              </h2>
              <p className="min-h-[2.25rem] text-xs leading-snug text-[#6B5E5A]">
                {plan.subtitle}
              </p>

              <p className="mt-3 text-xl font-bold text-[#681026]">
                {plan.priceLabel}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-emerald-700">
                {plan.savingsText}
              </p>

              <ul className="mt-4 space-y-2 border-t border-[#F8F1EA] pt-3 text-xs text-[#681026]/85">
                {plan.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C29140]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => requestBooking()}
              className="mt-5 w-full rounded-full bg-[#681026] py-2.5 text-xs font-semibold text-white transition hover:bg-[#4E0B1C]"
            >
              Join or Book
            </button>
          </div>
        ))}
      </div>

      {/* Bridal Saving Calculator & Gift Card */}
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#C29140]/40 bg-gradient-to-br from-[#681026] to-[#4E0B1C] p-7 text-white">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#EFE4DA]">
            <Sparkles className="h-3.5 w-3.5" />
            Bridal Saving Plan (₹2,000 × 5 Months = ₹11,000)
          </span>
          <h3 className="mt-3 font-display text-3xl font-bold">
            Save Monthly for Parlour, Home or Venue Bridal Service
          </h3>
          <p className="mt-1 text-xs text-[#FDF2F4]/80">
            Slide your monthly deposit for 5 months to see your instant bridal
            bonus credit.
          </p>

          <div className="mt-6 rounded-2xl bg-white/10 p-5">
            <div className="flex items-center justify-between text-sm">
              <span>Monthly Saving Deposit</span>
              <span className="font-bold text-[#EFE4DA]">
                ₹{monthlySave.toLocaleString('en-IN')} / month
              </span>
            </div>
            <input
              type="range"
              min={2000}
              max={6000}
              step={500}
              value={monthlySave}
              onChange={(e) => setMonthlySave(Number(e.target.value))}
              className="mt-3 w-full accent-[#EFE4DA]"
            />

            <div className="mt-5 grid grid-cols-3 gap-3 text-center text-xs">
              <div className="rounded-xl bg-black/20 p-3">
                <p className="text-[#EFE4DA]">You Pay (5 mo)</p>
                <p className="mt-1 text-base font-bold">
                  ₹{fiveMonthTotal.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="rounded-xl bg-black/20 p-3">
                <p className="text-[#EFE4DA]">Free Bonus</p>
                <p className="mt-1 text-base font-bold text-emerald-300">
                  +₹{bridalBonus.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="rounded-xl bg-[#EFE4DA] p-3 text-[#4E0B1C]">
                <p className="font-semibold">Bridal Credit</p>
                <p className="mt-1 text-base font-bold">
                  ₹{(fiveMonthTotal + bridalBonus).toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate('bridal')}
            className="mt-5 w-full rounded-full bg-[#EFE4DA] py-3 text-xs font-bold text-[#4E0B1C] hover:bg-white"
          >
            Open Bridal Countdown Planner
          </button>
        </div>

        {/* Gift Card */}
        <div className="rounded-3xl border border-[#EFE4DA] bg-white p-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F4] px-3 py-1 text-xs font-bold text-[#681026]">
            <Gift className="h-3.5 w-3.5 text-[#C29140]" />
            Digital Gift Cards
          </span>
          <h3 className="mt-3 font-display text-3xl font-bold text-[#681026]">
            Gift Parlour Credit for Special Occasions
          </h3>
          <p className="mt-1 text-xs text-[#6B5E5A]">
            Send instant beauty credit for Birthdays, Weddings, Eid, Diwali &amp;
            Mother’s Day.
          </p>

          <form onSubmit={handleGiftPurchase} className="mt-5 space-y-4">
            <div className="flex flex-wrap gap-2">
              {['Birthday', 'Wedding', 'Eid', 'Diwali', 'Mother’s Day'].map(
                (occ) => (
                  <button
                    type="button"
                    key={occ}
                    onClick={() => setGiftOccasion(occ)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                      giftOccasion === occ
                        ? 'bg-[#681026] text-white'
                        : 'border border-[#EFE4DA] bg-[#FDF9F4] text-[#681026]'
                    }`}
                  >
                    {occ}
                  </button>
                )
              )}
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[1000, 2000, 5000].map((amt) => (
                <button
                  type="button"
                  key={amt}
                  onClick={() => setGiftAmount(amt)}
                  className={`rounded-xl border py-2.5 text-xs font-bold ${
                    giftAmount === amt
                      ? 'border-[#681026] bg-[#FDF2F4] text-[#681026]'
                      : 'border-[#EFE4DA] text-[#6B5E5A]'
                  }`}
                >
                  ₹{amt.toLocaleString('en-IN')}
                </button>
              ))}
            </div>

            <input
              required
              type="text"
              value={giftRecipient}
              onChange={(e) => setGiftRecipient(e.target.value)}
              placeholder="Recipient's Name (e.g., Ammi, Sister, Bride)"
              className="w-full rounded-xl border border-[#EFE4DA] px-4 py-2.5 text-sm outline-none focus:border-[#681026]"
            />

            <button
              type="submit"
              className="w-full rounded-full bg-[#681026] py-3 text-xs font-semibold text-white hover:bg-[#4E0B1C]"
            >
              Create ₹{giftAmount.toLocaleString('en-IN')} {giftOccasion} Gift Card
            </button>
          </form>
        </div>
      </div>

      {/* VIP Tiers */}
      <section className="rounded-3xl border border-[#EFE4DA] bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#681026]">
              VIP Loyalty Levels &amp; Automatic Service Reminders
            </h2>
            <p className="text-xs text-[#6B5E5A]">
              Smart cycle reminders: Threading (15–20 days), Waxing (25–30 days),
              Facial (30 days), Root Touch-Up (30–45 days).
            </p>
          </div>
          <HeartHandshake className="h-8 w-8 text-[#C29140]" />
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            {
              tier: 'Silver VIP',
              spend: 'Up to ₹4,999',
              benefits:
                '1 stamp/visit · 5th visit Free Threading · Birthday & Anniversary Treat',
            },
            {
              tier: 'Gold VIP',
              spend: '₹5,000 – ₹9,999',
              benefits:
                '1.5x Loyalty Points · Free Birthday Clean-Up · Priority Festival Slots',
            },
            {
              tier: 'Diamond VIP',
              spend: '₹10,000+ Lifetime',
              benefits:
                '2x Points · Free Home Visit Priority · Direct Bridal & Skin Concierge',
            },
          ].map((v) => (
            <div
              key={v.tier}
              className="rounded-2xl border border-[#F8F1EA] bg-[#FDF9F4] p-5"
            >
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-[#681026]" />
                <h3 className="font-display text-2xl font-bold text-[#681026]">
                  {v.tier}
                </h3>
              </div>
              <p className="mt-1 text-xs font-bold text-[#C29140]">{v.spend}</p>
              <p className="mt-2 text-xs leading-relaxed text-[#6B5E5A]">
                {v.benefits}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
