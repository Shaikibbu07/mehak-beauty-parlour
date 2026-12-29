import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarHeart,
  Clock,
  Crown,
  Home,
  Instagram,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Wallet,
} from 'lucide-react';
import { AiSkinCheckModal } from '../components/AiSkinCheckModal';
import { BeautyProducts3D } from '../components/BeautyProducts3D';
import { BeautyQuoteShowcase } from '../components/BeautyQuoteBanner';
import { WhatsAppLineIcon } from '../components/BrandIcons';
import { RotatingBridalShowcase } from '../components/RotatingBridalShowcase';
import { useParlour } from '../context/ParlourContext';
import { PARLOUR_INFO, SERVICE_CATEGORIES } from '../data/parlourData';

export const HomePage: React.FC = () => {
  const {
    navigate,
    navigateToServiceCategory,
    requestBooking,
    services,
    offers,
    offerPosts,
    reviews,
    bookSingleService,
  } = useParlour();

  const activeOffers = offerPosts.filter((o) => o.active);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInitialConcern, setAiInitialConcern] = useState<
    'Glow' | 'Tan & Dullness' | 'Dryness' | 'Sensitive' | undefined
  >(undefined);

  const openAiSkinMatch = (
    concern?: 'Glow' | 'Tan & Dullness' | 'Dryness' | 'Sensitive'
  ) => {
    setAiInitialConcern(concern);
    setAiOpen(true);
  };

  const bridalPackages = services.filter((s) => s.category === 'Bridal Packages');
  const popularServices = services
    .filter((s) => s.popular && s.category !== 'Bridal Packages')
    .slice(0, 6);

  // Customer-friendly category summary with starting prices & representative image
  const categoryCards = SERVICE_CATEGORIES.map((cat) => {
    const items = services.filter((s) => s.category === cat);
    const minPrice = items.length ? Math.min(...items.map((i) => i.price)) : 99;
    const featured = items.find((i) => i.popular) || items[0];
    const image = featured?.image || '/images/facial-glow.jpg';
    const imagePosition = featured?.imagePosition || 'object-top';
    return { category: cat, count: items.length, minPrice, image, imagePosition };
  });

  return (
    <div className="space-y-18 pb-16">
      {/* 1. SERENE HERO */}
      <section className="relative overflow-hidden border-b border-[#EFE4DA] bg-gradient-to-b from-[#FDF2F4]/75 to-[#FDF9F4] py-10 sm:py-14">

        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 md:grid-cols-12 md:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-6"
          >
            <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-[#6B5E5A]">
              <Crown className="h-3.5 w-3.5 text-[#C29140]" />
              4.9 Rated Studio · “Invest in yourself, You are beautiful”
            </p>

            <h1 className="mt-3 font-display text-4xl leading-[1.08] font-bold tracking-tight text-[#681026] sm:text-5xl lg:text-6xl">
              Beauty Begins With{' '}
              <span className="font-normal text-[#8A5D19] italic">
                Skill &amp; Confidence
              </span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#6B5E5A] sm:text-base">
              Indulge in bespoke facials, threading, waxing, hair spa, keratin,
              bridal artistry &amp; mehndi at our studio or in your home—crafted
              with transparent pricing and instant wallet privileges.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                onClick={() => requestBooking('At Parlour')}
                className="flex items-center gap-2.5 rounded-full bg-[#681026] px-8 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#4E0B1C] sm:text-base"
              >
                <CalendarHeart className="h-5 w-5 text-[#E3B86B]" />
                Book Now
              </button>

              <button
                onClick={() => requestBooking('At Home')}
                className="flex items-center gap-2 rounded-full border border-[#D8CCC4] bg-white px-6 py-4 text-sm font-semibold text-[#681026] transition hover:border-[#681026]"
              >
                <Home className="h-4 w-4 text-[#C29140]" />
                Book Home Service
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-[#6B5E5A]">
              <a
                href={`https://wa.me/${PARLOUR_INFO.whatsappNumber}?text=Hi%20Mehak%20Beauty%20Parlour!%20I%20would%20like%20to%20book%20an%20appointment.`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#681026] transition hover:text-[#C29140]"
              >
                <WhatsAppLineIcon className="h-3.5 w-3.5 text-[#C29140]" />
                WhatsApp Concierge
              </a>
              <a
                href={`tel:${PARLOUR_INFO.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 font-medium text-[#681026] transition hover:text-[#C29140]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C29140]" />
                {PARLOUR_INFO.phone}
              </a>
              <button
                onClick={() => openAiSkinMatch('Glow')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C29140]/70 bg-[#FDF2F4] px-3.5 py-1.5 font-semibold text-[#681026] shadow-2xs transition hover:-translate-y-0.5 hover:border-[#681026]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#C29140]" />
                Free AI Skin Match
              </button>
              <a
                href={PARLOUR_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#681026] transition hover:text-[#C29140]"
              >
                <Instagram className="h-3.5 w-3.5 text-[#C29140]" />
                {PARLOUR_INFO.instagram}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-6"
          >
            <RotatingBridalShowcase />
            {/* 5 Signature Beauty Pillars Strip */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-[10.5px] font-semibold tracking-wider text-[#681026] uppercase">
              {[
                'Skin Care',
                'Makeup',
                'Hair Styling',
                'Bridal Looks',
                'Personal Grooming',
              ].map((pillar) => (
                <span
                  key={pillar}
                  className="whitespace-nowrap rounded-full border border-[#EFE4DA] bg-white px-2.5 py-1"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. MOST POPULAR BOOKING: SIGNATURE BRIDAL PACKAGES */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#8A5D19] uppercase">
                <Star className="h-3.5 w-3.5 fill-[#E3B86B] text-[#C29140]" />
                Most Popular Booking
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#681026] sm:text-4xl">
                Signature Bridal Packages
              </h2>
              <p className="mt-1 max-w-xl text-xs text-[#6B5E5A] sm:text-sm">
                Curated HD &amp; Airbrush bridal looks by MD Fatimah—available at
                our parlour, home, or wedding venue.
              </p>
            </div>
            <button
              onClick={() => navigate('bridal')}
              className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#EFE4DA] bg-[#FDF9F4] px-4 py-2 text-xs font-semibold text-[#681026] transition hover:border-[#681026] sm:self-auto"
            >
              Bridal Countdown &amp; Saving Plan <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {bridalPackages.map((pkg, idx) => (
              <div
                key={pkg.id}
                className={`group flex flex-col justify-between overflow-hidden rounded-2xl border bg-[#FDF9F4]/60 transition hover:shadow-md ${
                  idx === 1
                    ? 'border-[#C29140] ring-1 ring-[#C29140]/30'
                    : 'border-[#EFE4DA] hover:border-[#C29140]'
                }`}
              >
                <div>
                  <div className="relative h-60 overflow-hidden bg-[#F8F1EA]">
                    <img
                      src={pkg.image}
                      alt={pkg.name}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full object-cover ${
                        pkg.imagePosition || 'object-top'
                      } transition duration-500 group-hover:scale-105`}
                    />
                    <span
                      className={`absolute top-3 left-3 rounded-full px-3 py-1 text-[10px] font-bold tracking-wide uppercase shadow-xs ${
                        idx === 1
                          ? 'bg-[#681026] text-[#E3B86B]'
                          : 'bg-white/95 text-[#681026]'
                      }`}
                    >
                      {idx === 1 ? '★ Most Booked' : 'Parlour, Home & Venue'}
                    </span>
                  </div>
                  <div className="p-5 pb-0">
                    <div className="flex items-center justify-between text-[11px] text-[#8D7B74]">
                      <span className="font-semibold text-[#8A5D19] uppercase">
                        Bridal Atelier
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {pkg.durationMins} min
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl font-bold leading-snug text-[#681026]">
                      {pkg.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#6B5E5A]">
                      {pkg.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#EFE4DA] bg-white px-5 py-4">
                  <div>
                    <p className="text-[10px] font-medium text-[#8D7B74] uppercase">
                      Package Price
                    </p>
                    <p className="text-xl font-bold text-[#681026] tabular-nums">
                      ₹{pkg.price.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <button
                    onClick={() => bookSingleService(pkg)}
                    className="rounded-full bg-[#681026] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#4E0B1C]"
                  >
                    Book Bridal
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ALL 8 SERVICES WE PROVIDE (Customer-First Overview) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A5D19] uppercase">
              Services We Provide
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#681026] sm:text-4xl">
              Everything You Need, With Clear Prices
            </h2>
          </div>
          <button
            onClick={() => navigate('services')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#681026] hover:text-[#C29140]"
          >
            View Full Rate Card <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {categoryCards.map((c) => (
            <button
              key={c.category}
              onClick={() => navigateToServiceCategory(c.category)}
              className="group flex h-full flex-col justify-start overflow-hidden rounded-2xl border border-[#EFE4DA] bg-white text-left transition hover:border-[#C29140] hover:shadow-xs"
            >
              <div className="relative h-28 w-full shrink-0 overflow-hidden bg-[#F8F1EA]">
                <img
                  src={c.image}
                  alt={c.category}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full object-cover ${c.imagePosition} transition duration-500 group-hover:scale-105`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1015]/20 via-transparent to-transparent" />
              </div>
              <div className="flex flex-1 flex-col justify-between p-3.5">
                <p className="font-display text-xl font-bold leading-snug text-[#681026]">
                  {c.category}
                </p>
                <div className="mt-2 flex items-center justify-between gap-2 text-[11px]">
                  <span className="shrink-0 text-[#6B5E5A]">
                    {`${c.count} services`}
                  </span>
                  <span className="shrink-0 font-bold text-[#681026]">
                    {`From ₹${c.minPrice.toLocaleString('en-IN')} →`}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. POPULAR SERVICES (Instant Book) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A5D19] uppercase">
              Most Booked by Guests
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#681026] sm:text-4xl">
              Popular Services
            </h2>
          </div>
          <button
            onClick={() => navigate('home-service')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#681026] hover:text-[#C29140]"
          >
            Home Service Rules (Min ₹999) <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {popularServices.map((srv) => (
            <div
              key={srv.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EFE4DA] bg-white transition hover:border-[#C29140] hover:shadow-sm"
            >
              <div>
                <div className="relative h-44 overflow-hidden bg-[#F8F1EA]">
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
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#681026] backdrop-blur-xs">
                    {srv.availability === 'Both'
                      ? 'Parlour & Home'
                      : `${srv.availability} Only`}
                  </span>
                </div>
                <div className="p-5 pb-0">
                  <div className="flex items-center justify-between text-[11px] text-[#8D7B74]">
                    <span className="font-medium uppercase">{srv.category}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {srv.durationMins} min
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#681026]">
                    {srv.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6B5E5A]">
                    {srv.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#F3EDE8] px-5 py-4">
                <p className="text-lg font-bold text-[#681026] tabular-nums">
                  ₹{srv.price.toLocaleString('en-IN')}
                </p>
                <button
                  onClick={() => bookSingleService(srv)}
                  className="rounded-full bg-[#681026] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#4E0B1C]"
                >
                  Book
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3B. SIGNATURE HIGHLIGHT: AI SKIN MATCH */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-[#C29140]/55 bg-gradient-to-br from-[#2E0914] via-[#4E0B1C] to-[#2E0914] p-7 text-white shadow-xl sm:p-10">
          <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#C29140]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-60 w-60 rounded-full bg-[#E3B86B]/10 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E3B86B]/45 bg-white/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.14em] text-[#E3B86B] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Signature Smart Tool · Free 15-Second Match
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                AI Skin Match — Find Your{' '}
                <span className="font-normal text-[#E3B86B] italic">
                  Ideal Facial &amp; Glow Ritual
                </span>
              </h2>
              <p className="mt-3 max-w-xl text-xs leading-relaxed text-white/80 sm:text-sm">
                Not sure whether to pick Fruit Clean-Up, Signature Glow, De-Tan,
                or Korean Glass Hydra Facial? Upload a private selfie (stays on
                your phone only) or tap your skin goal to get an instant
                studio recommendation &amp; budget match.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-[11px] font-medium text-white/85">
                <span className="rounded-full bg-white/10 px-3 py-1">
                  1. Upload Selfie or Pick Goal
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1">
                  2. Select Budget
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1">
                  3. Book Matched Treatment
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => openAiSkinMatch('Glow')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E3B86B] px-6 py-3.5 text-xs font-bold text-[#2E0914] shadow-md transition hover:-translate-y-0.5 hover:bg-[#F3CFA0] sm:text-sm"
                >
                  <Sparkles className="h-4 w-4" />
                  Try Free AI Skin Match
                </button>
                <span className="text-[11px] text-white/70">
                  100% private · Selfie stays in your browser
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E3B86B]/30 bg-black/25 p-5 backdrop-blur-xs">
                <p className="text-[11px] font-semibold tracking-wider text-[#E3B86B] uppercase">
                  Quick Start — Tap Your Skin Goal
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {(
                    [
                      {
                        goal: 'Glow',
                        hint: 'Bridal & party radiance',
                      },
                      {
                        goal: 'Tan & Dullness',
                        hint: 'Brightening de-tan',
                      },
                      {
                        goal: 'Dryness',
                        hint: 'Deep hydration boost',
                      },
                      {
                        goal: 'Sensitive',
                        hint: 'Gentle calming care',
                      },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.goal}
                      type="button"
                      onClick={() => openAiSkinMatch(item.goal)}
                      className="rounded-xl border border-white/15 bg-white/8 p-3 text-left transition hover:border-[#E3B86B] hover:bg-white/15"
                    >
                      <span className="block text-xs font-bold text-white">
                        {item.goal}
                      </span>
                      <span className="mt-0.5 block text-[10px] text-white/70">
                        {item.hint}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ROTATING CUSTOMER-ATTRACTION QUOTES */}
      <BeautyQuoteShowcase />

      {/* 5. SIGNATURE SERVICE PILLARS WITH 3D BEAUTY PRODUCT BACKGROUND POP */}
      <BeautyProducts3D />

      {/* 5. WALLET SUPER CARD BANNER */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-[#2E0914] p-7 text-white sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E3B86B] uppercase">
              Apple Wallet &amp; Google Wallet Pass
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              {offers.heroBannerOffer}
            </h2>
            <p className="mt-2 text-sm text-white/70">
              Usable at our Parlour or Home Visits. Includes visit stamps (5th
              visit Free Threading, 10th visit Free Clean-Up) and birthday
              gifts.
            </p>
          </div>
          <button
            onClick={() => navigate('wallet')}
            className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-[#E3B86B] px-6 py-3.5 text-xs font-bold text-[#681026] transition hover:bg-[#F3CFA0] sm:self-center"
          >
            <Wallet className="h-4 w-4" />
            Get My Wallet Card
          </button>
        </div>
      </section>

      {/* 6. LIVE STUDIO OFFERS & ADVERTISEMENTS (Posted by MD Fatimah) */}
      {activeOffers.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#8A5D19] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#C29140]" />
                Curated Promotions
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#681026] sm:text-4xl">
                Exclusive Studio Offers
              </h2>
            </div>
            <p className="text-xs text-[#6B5E5A]">
              Tap any offer below to reserve or ask on WhatsApp
            </p>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {activeOffers.map((ad) => (
              <div
                key={ad.id}
                className="flex flex-col justify-between rounded-3xl border border-[#C29140]/45 bg-white p-6 shadow-xs transition hover:border-[#C29140] hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#681026] px-3 py-1 text-[10px] font-bold tracking-wide text-[#E3B86B] uppercase">
                      {ad.badge}
                    </span>
                    <span className="rounded-full bg-[#FDF2F4] px-3 py-1 text-[11px] font-semibold text-[#681026]">
                      {ad.validUntil}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#681026]">
                    {ad.title}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-emerald-700">
                    {ad.promoTag}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6B5E5A]">
                    {ad.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#F3EDE8] pt-4">
                  <button
                    onClick={() => {
                      if (ad.category === 'Wallet Bonus') {
                        navigate('wallet');
                      } else if (ad.category === 'All Services') {
                        requestBooking('At Parlour');
                      } else {
                        navigateToServiceCategory(ad.category);
                      }
                    }}
                    className="rounded-full bg-[#681026] px-5 py-2 text-xs font-semibold text-white hover:bg-[#4E0B1C]"
                  >
                    Claim &amp; Book Offer
                  </button>
                  <a
                    href={`https://wa.me/${PARLOUR_INFO.whatsappNumber}?text=${encodeURIComponent(
                      `Hi Mehak Beauty Parlour! I would like to claim the "${ad.title}" (${ad.promoTag}) offer.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#EFE4DA] bg-[#FDF9F4] px-4 py-2 text-xs font-semibold text-[#681026] hover:border-[#C29140]"
                  >
                    <WhatsAppLineIcon className="h-3.5 w-3.5 text-[#C29140]" />
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. BRIDAL & SEASONAL OFFERS */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="grid overflow-hidden rounded-3xl border border-[#EFE4DA] bg-white sm:grid-cols-5">
            <div className="sm:col-span-2">
              <img
                src="/images/mehak-atelier-props.jpg"
                alt="Mehak Bridal & Studio Artistry"
                className="h-56 w-full object-cover sm:h-full"
              />
            </div>
            <div className="flex flex-col justify-between p-6 sm:col-span-3">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-[#C29140] uppercase">
                  30 / 60 / 90-Day Pre-Bridal
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold text-[#681026]">
                  Bridal Countdown &amp; Saving Plan
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6B5E5A]">
                  Enter your wedding date to plan every facial, waxing, trial
                  makeup &amp; mehndi—plus save ₹2,000 × 5 months = ₹11,000
                  bridal credit.
                </p>
              </div>
              <div className="mt-5 flex gap-2.5">
                <button
                  onClick={() => navigate('bridal')}
                  className="rounded-full bg-[#681026] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#4E0B1C]"
                >
                  Plan Bridal Glow
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#EFE4DA] bg-[#FDF2F4]/70 p-7">
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-[#C29140] uppercase">
                Memberships &amp; Home Care
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold text-[#681026]">
                {offers.festivalBannerTitle}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6B5E5A]">
                {offers.festivalBannerSubtitle}
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-2xl border border-[#EFE4DA] bg-white p-3.5">
                  <p className="font-semibold text-[#681026]">
                    Mon–Thu Happy Hours
                  </p>
                  <p className="mt-0.5 text-[#6B5E5A]">
                    {offers.happyHourDiscountPercent}% off 12 PM – 4 PM
                  </p>
                </div>
                <div className="rounded-2xl border border-[#EFE4DA] bg-white p-3.5">
                  <p className="font-semibold text-[#681026]">
                    Refer &amp; Earn ₹{offers.referralRewardAmount}
                  </p>
                  <p className="mt-0.5 text-[#6B5E5A]">
                    Both you &amp; friend rewarded
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-6">
              <button
                onClick={() => navigate('memberships')}
                className="rounded-full border border-[#D8CCC4] bg-white px-5 py-2.5 text-xs font-semibold text-[#681026] hover:border-[#681026]"
              >
                Explore Memberships &amp; Mother Care
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. REAL BRIDAL BEFORE & AFTER GLOW */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-[#EFE4DA] bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A5D19] uppercase">
                Client Consent Verified
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#681026] sm:text-4xl">
                Before &amp; After Glow
              </h2>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#6B5E5A] sm:text-sm">
                Real bridal skin-prep to finished HD makeup transformations.
                Every transformation is shared with client permission.
              </p>
            </div>
            <button
              onClick={() => navigate('gallery')}
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-[#681026] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#4E0B1C] sm:self-auto"
            >
              Open Full Gallery <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              {
                src: '/images/real/ba-1.jpg',
                title: 'HD Bridal Glow & Maang Tikka',
                tag: 'Luminous Satin Finish',
              },
              {
                src: '/images/real/ba-2.jpg',
                title: 'Royal Jhoomar & Smokey Eyes',
                tag: 'Bronze-Gold Sculpt',
              },
              {
                src: '/images/real/ba-4.jpg',
                title: 'Haldi & Mehndi Soft Bridal Glam',
                tag: 'Fresh Dewy Base',
              },
            ].map((item) => (
              <div
                key={item.src}
                className="overflow-hidden rounded-2xl border border-[#EFE4DA] bg-[#FDF9F4] transition hover:border-[#C29140] hover:shadow-sm"
              >
                <div className="relative h-52 overflow-hidden bg-[#F8F1EA]">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-black/65 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
                    Before
                  </span>
                  <span className="absolute top-2.5 right-2.5 rounded-full bg-[#681026]/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#E3B86B] backdrop-blur-xs">
                    After Glow
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-semibold tracking-wider text-[#8A5D19] uppercase">
                    {item.tag}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-[#681026]">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. REVIEWS */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-[#8A5D19] uppercase">
              Google Reviews
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#681026]">
              Trusted by {PARLOUR_INFO.googleReviewCount}+ Local Guests
            </h2>
          </div>
          <button
            onClick={() => navigate('reviews')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#681026] hover:text-[#C29140]"
          >
            Leave a Review (+₹{offers.reviewRewardAmount} Credit){' '}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {reviews.slice(0, 4).map((r) => (
            <div
              key={r.id}
              className="flex flex-col justify-between rounded-2xl border border-[#EFE4DA] bg-white p-5"
            >
              <div>
                <div className="flex gap-0.5">
                  {Array.from({ length: r.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-[#C29140] text-[#C29140]"
                    />
                  ))}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#524944]">
                  “{r.comment}”
                </p>
              </div>
              <div className="mt-4 border-t border-[#F3EDE8] pt-3">
                <p className="text-xs font-bold text-[#681026]">{r.customerName}</p>
                <p className="text-[11px] text-[#8D7B74]">{r.serviceTag}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. STUDIO LOCATION */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#EFE4DA] bg-white p-7 sm:flex-row sm:items-center sm:p-10">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold tracking-wider text-[#C29140] uppercase">
              Visit Our Studio · Call {PARLOUR_INFO.phone}
            </p>
            <h2 className="font-display text-3xl font-bold text-[#681026]">
              {PARLOUR_INFO.address}
            </h2>
            <p className="text-xs text-[#6B5E5A]">
              {PARLOUR_INFO.timings} · Home Service within 3–10 km
            </p>
          </div>
          <a
            href="https://maps.google.com/?q=MG+Road+Bengaluru"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#D8CCC4] bg-[#FDF9F4] px-5 py-3 text-xs font-semibold text-[#681026] hover:border-[#681026] sm:self-center"
          >
            <MapPin className="h-4 w-4 text-[#C29140]" />
            Open Google Maps
          </a>
        </div>
      </section>

      <AiSkinCheckModal
        open={aiOpen}
        onClose={() => setAiOpen(false)}
        initialConcern={aiInitialConcern}
      />
    </div>
  );
};
