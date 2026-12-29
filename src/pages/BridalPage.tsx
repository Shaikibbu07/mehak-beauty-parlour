import React, { useMemo, useState } from 'react';
import {
  CalendarHeart,
  CheckCircle2,
  Clock,
  Crown,
  Sparkles,
  Star,
  Wallet,
} from 'lucide-react';
import { useParlour } from '../context/ParlourContext';
import { PageQuote } from '../components/BeautyQuoteBanner';
import { RotatingBridalShowcase } from '../components/RotatingBridalShowcase';
import { BRIDAL_PRE_PLANS } from '../data/parlourData';

export const BridalPage: React.FC = () => {
  const { services, reviews, bookSingleService, requestBooking, navigate } = useParlour();

  const todayIso = useMemo(() => new Date().toLocaleDateString('en-CA'), []);

  const defaultWedding = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 60);
    return d.toLocaleDateString('en-CA');
  }, []);

  const [weddingDate, setWeddingDate] = useState(defaultWedding);
  const [countdownType, setCountdownType] = useState<30 | 60 | 90>(60);
  const isPastWeddingDate = Boolean(weddingDate && weddingDate < todayIso);

  const bridalServices = services.filter(
    (s) => s.category === 'Bridal Packages' || s.category === 'Makeup'
  );
  const bridalReviews = reviews.filter(
    (r) => r.source === 'Bridal' || r.serviceTag.toLowerCase().includes('bridal')
  );

  // Generate dated pre-bridal countdown milestones
  const countdownSchedule = useMemo(() => {
    if (!weddingDate || weddingDate < todayIso) return [];
    const base = new Date(weddingDate);
    if (Number.isNaN(base.getTime())) return [];

    const offsetDate = (daysBefore: number) => {
      const copy = new Date(base);
      copy.setDate(copy.getDate() - daysBefore);
      return copy.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    };

    const steps = [
      {
        daysBefore: countdownType,
        title: 'Consultation, Skin Analysis & First Glow Facial',
        place: 'At Parlour',
      },
      {
        daysBefore: Math.round(countdownType * 0.65),
        title: 'Deep Nourishing Hair Spa + De-Tan + Rica Waxing',
        place: 'Parlour or Home',
      },
      {
        daysBefore: 15,
        title: 'Complimentary Bridal Trial Makeup & Hairdo Test',
        place: 'At Parlour with MD Fatimah',
      },
      {
        daysBefore: 3,
        title: 'Final Radiance Facial, Full Body Rica Wax & Nail Gel',
        place: 'Parlour or Home',
      },
      {
        daysBefore: 2,
        title: 'Bridal Full-Arm Organic Mehndi Session',
        place: 'Home or Parlour',
      },
      {
        daysBefore: 0,
        title: 'Wedding Day HD/Airbrush Bridal Makeup & Lehenga Draping',
        place: 'Parlour, Home, or Venue',
      },
    ];

    return steps.map((st) => ({
      ...st,
      dateLabel: offsetDate(st.daysBefore),
    }));
  }, [weddingDate, countdownType, todayIso]);

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 pt-6 pb-10 sm:px-6 sm:pt-7">
      {/* Bridal Hero */}
      <section className="grid items-center gap-8 overflow-hidden rounded-3xl border border-[#EFE4DA] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F4] px-3.5 py-1 text-xs font-bold text-[#681026]">
            <Crown className="h-3.5 w-3.5 text-[#C29140]" />
            Bridal Atelier · Parlour, Home &amp; Venue
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-[#681026] sm:text-5xl">
            Timeless Bridal Glow, Planned Day by Day
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#6B5E5A] sm:text-base">
            From 30/60/90-day Pre-Bridal skin prep to Trial Makeup, Family
            Packages, and Wedding Day HD/Airbrush artistry—save gently with our{' '}
            <strong>₹2,000 × 5 months = ₹11,000 Bridal Saving Plan</strong>.
          </p>
          <PageQuote
            quote="“On your wedding day, look timelessly like yourself—only more radiant and unforgettable.”"
            author="MD Fatimah"
          />

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => bookSingleService(bridalServices[2] || bridalServices[0])}
              className="rounded-full bg-[#681026] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#4E0B1C]"
            >
              Book Wedding Date / Trial
            </button>
            <button
              onClick={() => navigate('memberships')}
              className="flex items-center gap-1.5 rounded-full border border-[#C29140] px-5 py-3.5 text-sm font-semibold text-[#681026] hover:bg-[#FDF9F4]"
            >
              <Wallet className="h-4 w-4 text-[#C29140]" />
              Bridal Saving Plan
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <RotatingBridalShowcase heightClass="h-80 sm:h-96" autoPlayMs={3200} />
        </div>
      </section>

      {/* Signature Bridal & Engagement Packages */}
      <section>
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#8A5D19] uppercase">
              <Star className="h-3.5 w-3.5 fill-[#E3B86B] text-[#C29140]" />
              Most Popular Bookings
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#681026] sm:text-4xl">
              Signature Bridal &amp; Makeup Packages
            </h2>
          </div>
          <p className="text-xs text-[#6B5E5A]">
            Transparent pricing · Parlour, Home &amp; Wedding Venue
          </p>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {bridalServices.map((srv) => (
            <div
              key={srv.id}
              className={`group flex flex-col justify-between overflow-hidden rounded-3xl border bg-white transition hover:shadow-md ${
                srv.id === 'srv-br-2'
                  ? 'border-[#C29140] ring-1 ring-[#C29140]/30'
                  : 'border-[#EFE4DA] hover:border-[#C29140]'
              }`}
            >
              <div>
                <div className="relative h-60 overflow-hidden bg-[#F8F1EA]">
                  <img
                    src={srv.image}
                    alt={srv.name}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover ${
                      srv.imagePosition || 'object-top'
                    } transition duration-500 group-hover:scale-105`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1015]/25 via-transparent to-transparent" />
                  <span
                    className={`absolute top-3 left-3 rounded-full px-3 py-1 text-[10px] font-bold uppercase ${
                      srv.id === 'srv-br-2'
                        ? 'bg-[#681026] text-[#E3B86B]'
                        : 'bg-white/95 text-[#681026]'
                    }`}
                  >
                    {srv.id === 'srv-br-2' ? '★ Most Popular' : srv.category}
                  </span>
                </div>
                <div className="p-5 pb-0">
                  <div className="flex items-center justify-between text-[11px] text-[#8D7B74]">
                    <span className="font-semibold text-[#8A5D19] uppercase">
                      {srv.availability === 'Both'
                        ? 'Parlour & Home'
                        : `${srv.availability} Only`}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {srv.durationMins} min
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#681026]">
                    {srv.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6B5E5A]">
                    {srv.description}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#F3EDE8] px-5 py-4">
                <p className="text-xl font-bold text-[#681026] tabular-nums">
                  ₹{srv.price.toLocaleString('en-IN')}
                </p>
                <button
                  onClick={() => bookSingleService(srv)}
                  className="rounded-full bg-[#681026] px-5 py-2 text-xs font-semibold text-white hover:bg-[#4E0B1C]"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Bridal Countdown Planner */}
      <section className="rounded-3xl border border-[#C29140]/40 bg-gradient-to-br from-[#681026] to-[#2E0914] p-6 text-white sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#EFE4DA]">
              <CalendarHeart className="h-3.5 w-3.5" />
              Smart Bridal Countdown Plan
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              Enter Your Wedding Date
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#FDF2F4]/85 sm:text-sm">
              Choose your wedding date and prep window (30, 60, or 90 days) to
              generate your complete pre-bridal beauty timeline automatically.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label htmlFor="bridal-wedding-date" className="text-xs font-semibold text-[#EFE4DA]">
                  Wedding Date
                </label>
                <input
                  id="bridal-wedding-date"
                  type="date"
                  min={todayIso}
                  value={weddingDate}
                  onChange={(e) => setWeddingDate(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white outline-none"
                />
                {isPastWeddingDate && (
                  <p className="mt-1.5 text-xs font-semibold text-amber-300">
                    Please pick today or an upcoming wedding date to generate your
                    pre-bridal schedule.
                  </p>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-[#EFE4DA]">
                  Pre-Bridal Plan Duration
                </label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {([30, 60, 90] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setCountdownType(d)}
                      className={`rounded-xl py-2 text-xs font-bold transition ${
                        countdownType === d
                          ? 'bg-[#EFE4DA] text-[#4E0B1C]'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      {d} Days
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {countdownSchedule.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between gap-2 rounded-2xl bg-white/10 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-xs font-bold text-[#EFE4DA]">
                    {item.dateLabel} ·{' '}
                    {item.daysBefore === 0
                      ? 'WEDDING DAY'
                      : `${item.daysBefore} Days Before`}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    {item.title}
                  </p>
                </div>
                <span className="self-start rounded-full bg-black/30 px-3 py-1 text-[11px] font-medium text-[#FDF2F4] sm:self-center">
                  {item.place}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 30/60/90-Day Pre-Bridal Plans */}
      <section>
        <h2 className="font-display text-3xl font-bold text-[#681026] sm:text-4xl">
          30 / 60 / 90-Day Pre-Bridal &amp; Family Packages
        </h2>
        <p className="mt-1 text-xs text-[#6B5E5A]">
          Note (Wallet Rule): Up to 50% of bridal packages can be paid using
          Wallet Bonus Credit; remaining via UPI/Card/Cash.
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {BRIDAL_PRE_PLANS.map((plan) => (
            <div
              key={plan.days}
              className="flex flex-col justify-between rounded-3xl border border-[#EFE4DA] bg-white p-6"
            >
              <div>
                <span className="rounded-full bg-[#FDF2F4] px-3 py-1 text-[11px] font-bold text-[#681026]">
                  {plan.sessions}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#681026]">
                  {plan.days}
                </h3>
                <p className="mt-1 text-2xl font-bold text-[#681026]">
                  {plan.price}
                </p>
                <ul className="mt-4 space-y-2 border-t border-[#F8F1EA] pt-4 text-xs text-[#6B5E5A]">
                  {plan.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C29140]" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => requestBooking('At Parlour')}
                className="mt-6 flex w-full items-center justify-center gap-1.5 rounded-full bg-[#681026] py-3 text-xs font-semibold text-white hover:bg-[#4E0B1C]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#EFE4DA]" />
                Block Wedding Date
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Real Bride Reviews */}
      <section className="rounded-3xl border border-[#EFE4DA] bg-white p-6 sm:p-8">
        <h2 className="font-display text-3xl font-bold text-[#681026]">
          Real Bride Reviews
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {(bridalReviews.length > 0 ? bridalReviews : reviews.slice(0, 2)).map(
            (rev) => (
              <div
                key={rev.id}
                className="rounded-2xl bg-[#FDF9F4] p-5 text-sm"
              >
                <div className="flex gap-0.5">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="mt-3 text-[#681026]">“{rev.comment}”</p>
                <p className="mt-3 text-xs font-bold text-[#681026]">
                  {rev.customerName} · {rev.serviceTag}
                </p>
              </div>
            )
          )}
        </div>
      </section>
    </div>
  );
};
