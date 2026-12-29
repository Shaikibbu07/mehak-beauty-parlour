import React, { useMemo, useState } from 'react';
import { Calendar, Check, Clock, Plus, Search, Sparkles } from 'lucide-react';
import { AiSkinCheckModal } from '../components/AiSkinCheckModal';
import { PageQuote } from '../components/BeautyQuoteBanner';
import { useParlour } from '../context/ParlourContext';
import { SERVICE_CATEGORIES } from '../data/parlourData';
import { ServiceLocationMode } from '../types';

export const ServicesPage: React.FC = () => {
  const {
    services,
    bookingServices,
    toggleBookingService,
    bookSingleService,
    requestBooking,
    selectedServiceCategory,
    setSelectedServiceCategory,
  } = useParlour();

  const activeCategory = selectedServiceCategory;
  const setActiveCategory = setSelectedServiceCategory;
  const [locationFilter, setLocationFilter] = useState<'All' | ServiceLocationMode>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [aiOpen, setAiOpen] = useState(false);

  const filtered = useMemo(() => {
    return services.filter((s) => {
      const catMatch = activeCategory === 'All' || s.category === activeCategory;
      const locMatch =
        locationFilter === 'All' ||
        s.availability === locationFilter ||
        (locationFilter === 'At Home' && s.availability === 'Both') ||
        (locationFilter === 'At Parlour' && s.availability === 'Both');
      const q = searchQuery.trim().toLowerCase();
      const searchMatch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return catMatch && locMatch && searchMatch;
    });
  }, [services, activeCategory, locationFilter, searchQuery]);

  const totalSelected = bookingServices.reduce((acc, s) => acc + s.price, 0);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 pb-10 sm:px-6 sm:pt-7">
      <div className="flex flex-col justify-between gap-4 border-b border-[#EFE4DA] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-wider text-[#C29140] uppercase">
            Parlour &amp; Home Rate Card
          </p>
          <h1 className="mt-1 font-display text-4xl font-bold text-[#681026] sm:text-5xl">
            Services &amp; Prices
          </h1>
          <p className="mt-1.5 max-w-xl text-xs text-[#6B5E5A] sm:text-sm">
            Clear prices and time required for every treatment. Select one or
            more services to book at the parlour or at home.
          </p>
          <PageQuote quote="“Take time to pamper your skin and hair—when you feel good, everything glows.”" />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setAiOpen(true)}
            className="flex items-center gap-1.5 rounded-full border border-[#C29140] bg-[#FDF2F4] px-4 py-2 text-xs font-bold text-[#681026] shadow-2xs transition hover:bg-[#681026] hover:text-white"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C29140]" /> Free AI Skin Match (15s)
          </button>
          <div className="relative w-full sm:w-60">
            <Search className="absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8D7B74]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search facial, keratin..."
              className="w-full rounded-full border border-[#EFE4DA] bg-white py-2 pr-4 pl-9 text-xs text-[#681026] outline-none focus:border-[#681026]"
            />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'All', label: 'All Locations' },
            { id: 'At Home', label: 'Available At Home' },
            { id: 'At Parlour', label: 'Available At Parlour' },
          ] as const
        ).map((loc) => (
          <button
            key={loc.id}
            onClick={() => setLocationFilter(loc.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              locationFilter === loc.id
                ? 'bg-[#FDF2F4] font-semibold text-[#681026] ring-1 ring-[#D8CCC4]'
                : 'text-[#6B5E5A] hover:text-[#681026]'
            }`}
          >
            {loc.label}
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <button
          onClick={() => setActiveCategory('All')}
          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
            activeCategory === 'All'
              ? 'bg-[#681026] text-white'
              : 'border border-[#EFE4DA] bg-white text-[#6B5E5A] hover:text-[#681026]'
          }`}
        >
          All ({services.length})
        </button>
        {SERVICE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              activeCategory === cat
                ? 'bg-[#681026] text-white'
                : 'border border-[#EFE4DA] bg-white text-[#6B5E5A] hover:text-[#681026]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {bookingServices.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E3B86B] bg-[#FDF2F4] px-5 py-3">
          <p className="text-xs text-[#681026]">
            <strong>{bookingServices.length} selected</strong> · Total ₹
            {totalSelected.toLocaleString('en-IN')}
          </p>
          <button
            onClick={() => requestBooking()}
            className="flex items-center gap-1.5 rounded-full bg-[#681026] px-4 py-2 text-xs font-semibold text-white"
          >
            <Calendar className="h-3.5 w-3.5 text-[#E3B86B]" />
            Proceed to Book
          </button>
        </div>
      )}

      {/* Clean Grid with Service Photos */}
      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((srv) => {
          const isSelected = bookingServices.some((b) => b.id === srv.id);
          return (
            <div
              key={srv.id}
              className={`group flex flex-col justify-between overflow-hidden rounded-2xl border bg-white transition ${
                isSelected
                  ? 'border-[#681026] ring-1 ring-[#681026]'
                  : 'border-[#EFE4DA] hover:border-[#C29140]'
              }`}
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
                    {srv.availability === 'At Parlour'
                      ? 'Parlour Only'
                      : 'Parlour & Home'}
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
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleBookingService(srv)}
                    className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                      isSelected
                        ? 'bg-[#FDF2F4] text-[#681026]'
                        : 'border border-[#EFE4DA] text-[#6B5E5A] hover:text-[#681026]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-3 w-3" /> Added
                      </>
                    ) : (
                      <>
                        <Plus className="h-3 w-3" /> Add
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => bookSingleService(srv)}
                    className="rounded-full bg-[#681026] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#4E0B1C]"
                  >
                    Book
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="mt-8 rounded-3xl border border-[#EFE4DA] bg-white p-10 text-center">
          <p className="font-display text-2xl font-bold text-[#681026]">
            No matching services found
          </p>
          <p className="mt-1 text-xs text-[#6B5E5A]">
            Try clearing your search or switching back to all services.
          </p>
          <button
            onClick={() => {
              setActiveCategory('All');
              setLocationFilter('All');
              setSearchQuery('');
            }}
            className="mt-4 rounded-full bg-[#681026] px-5 py-2 text-xs font-semibold text-white hover:bg-[#4E0B1C]"
          >
            Reset Filters
          </button>
        </div>
      )}

      <AiSkinCheckModal open={aiOpen} onClose={() => setAiOpen(false)} />
    </div>
  );
};
