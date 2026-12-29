import React from 'react';
import {
  Award,
  CheckCircle2,
  Heart,
  Instagram,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { MehakLogo } from '../components/MehakLogo';
import { useParlour } from '../context/ParlourContext';
import { PARLOUR_INFO, STAFF_MEMBERS } from '../data/parlourData';

export const AboutPage: React.FC = () => {
  const { setPreferredStaff, navigate } = useParlour();

  const bookWithStaff = (staffName: string) => {
    setPreferredStaff(staffName);
    navigate('book');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 pt-6 pb-10 sm:px-6 sm:pt-7">
      {/* Founder & Parlour Story */}
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-[2rem] border-4 border-white shadow-xl">
            <img
              src="/images/owner-founder.jpg"
              alt="MD Fatimah, Founder & Lead Beautician"
              className="h-[380px] w-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F4] px-3.5 py-1 text-xs font-bold text-[#681026]">
            <Heart className="h-3.5 w-3.5 text-[#C29140]" />
            Beauty Begins With Skill
          </span>
          <div className="mt-4">
            <MehakLogo variant="full" />
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold text-[#681026] sm:text-4xl">
            Meet {PARLOUR_INFO.ownerName} — Founder &amp; Lead Makeup Artist
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#6B5E5A] sm:text-base">
            Mehak Beauty Parlour started with a timeless belief: <em>Beauty Begins With Skill</em>. Every woman walking into our studio or booking a home visit deserves clear pricing, spotless hygiene, genuine products, and artistry tailored to her natural glow.
          </p>
          <a
            href={PARLOUR_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#EFE4DA] bg-white px-4 py-2 text-xs font-semibold text-[#681026] hover:border-[#C29140]"
          >
            <Instagram className="h-4 w-4 text-[#C29140]" />
            Follow {PARLOUR_INFO.instagram} on Instagram
          </a>

          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            <div className="rounded-2xl border border-[#EFE4DA] bg-white p-4">
              <p className="font-display text-3xl font-bold text-[#681026]">12+</p>
              <p className="text-xs text-[#6B5E5A]">Years Experience</p>
            </div>
            <div className="rounded-2xl border border-[#EFE4DA] bg-white p-4">
              <p className="font-display text-3xl font-bold text-[#681026]">250+</p>
              <p className="text-xs text-[#6B5E5A]">Happy Brides</p>
            </div>
            <div className="rounded-2xl border border-[#EFE4DA] bg-white p-4">
              <p className="font-display text-3xl font-bold text-[#681026]">100%</p>
              <p className="text-xs text-[#6B5E5A]">Genuine Products</p>
            </div>
          </div>
        </div>
      </div>

      {/* Hygiene & Trust Promise */}
      <section className="rounded-3xl border border-[#EFE4DA] bg-white p-6 sm:p-10">
        <h2 className="text-center font-display text-3xl font-bold text-[#681026]">
          Our Hygiene &amp; Product Quality Promise
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              title: 'Single-Use & Sterilized Tools',
              desc: 'Fresh disposable waxing spatulas, bed sheets, and UV-sterilized metal tools for every guest.',
              icon: ShieldCheck,
            },
            {
              title: '100% Authentic Brands',
              desc: 'Only sealed genuine Rica, O3+, L’Oréal Professionnel, and dermatologically tested serums.',
              icon: Award,
            },
            {
              title: 'Zero Hidden Charges',
              desc: 'Clear printed & digital rate cards before every service—and instant wallet receipts.',
              icon: CheckCircle2,
            },
          ].map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="rounded-2xl border border-[#F8F1EA] bg-[#FDF9F4] p-5"
              >
                <Icon className="h-7 w-7 text-[#681026]" />
                <h3 className="mt-3 font-display text-2xl font-bold text-[#681026]">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B5E5A]">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Meet the Specialists */}
      <section>
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs font-bold tracking-widest text-[#C29140] uppercase">
              Your Care Team
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#681026] sm:text-4xl">
              Book Directly With Your Favourite Specialist
            </h2>
          </div>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STAFF_MEMBERS.map((st, idx) => {
            const initials = st.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2);
            return (
              <div
                key={st.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#EFE4DA] bg-white shadow-xs"
              >
                <div>
                  {idx === 0 ? (
                    <img
                      src={st.image}
                      alt={st.name}
                      className="h-48 w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-48 w-full flex-col items-center justify-center border-b border-[#C29140]/25 bg-gradient-to-br from-[#4E0B1C] via-[#681026] to-[#2E0914] p-4 text-center">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#E3B86B]/70 bg-[#2E0914]/70 font-display text-3xl font-bold text-[#E3B86B] shadow-md">
                        {initials}
                      </div>
                      <span className="mt-3 text-[10px] font-semibold tracking-wider text-[#F6EBDF]/90 uppercase">
                        Certified Female Specialist
                      </span>
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#8A5D19]">
                        {st.experience}
                      </span>
                      <span className="flex items-center gap-1 font-bold text-[#681026]">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        {st.rating.toFixed(1)}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#681026]">
                      {st.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#681026]">{st.role}</p>
                    <p className="mt-2 text-xs text-[#6B5E5A]">{st.specialty}</p>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <button
                    onClick={() => bookWithStaff(st.name)}
                    className="flex w-full items-center justify-center gap-1.5 rounded-full bg-[#681026] py-2.5 text-xs font-semibold text-white hover:bg-[#4E0B1C]"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#EFE4DA]" />
                    Book with {st.name.split(' ')[0]}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
