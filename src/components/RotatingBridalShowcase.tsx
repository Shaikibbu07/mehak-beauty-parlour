import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useParlour } from '../context/ParlourContext';

interface RotatingBridalShowcaseProps {
  heightClass?: string;
  autoPlayMs?: number;
}

export const RotatingBridalShowcase: React.FC<RotatingBridalShowcaseProps> = ({
  heightClass = 'h-[260px] sm:h-[340px] lg:h-[400px]',
  autoPlayMs = 3600,
}) => {
  const { bridalSlides } = useParlour();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const safeIndex = index % Math.max(1, bridalSlides.length);
  const current = bridalSlides[safeIndex];

  useEffect(() => {
    if (paused || bridalSlides.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % bridalSlides.length);
    }, autoPlayMs);
    return () => window.clearInterval(timer);
  }, [paused, bridalSlides.length, autoPlayMs]);

  if (!current) return null;

  const goPrev = () =>
    setIndex((prev) => (prev - 1 + bridalSlides.length) % bridalSlides.length);
  const goNext = () => setIndex((prev) => (prev + 1) % bridalSlides.length);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="group relative overflow-hidden rounded-3xl border border-[#EFE4DA] bg-white p-2 shadow-sm"
    >
      <div className={`relative w-full overflow-hidden rounded-2xl bg-[#F8F1EA] ${heightClass}`}>
        <AnimatePresence mode="wait">
          <motion.img
            key={current.id}
            src={current.image}
            alt={current.title}
            initial={{ opacity: 0.25, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.55 }}
            className="h-full w-full object-cover object-top"
          />
        </AnimatePresence>

        {/* Subtle gradient & caption */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-4 pt-12 text-white">
          <p className="font-display text-lg font-bold leading-tight sm:text-xl">
            {current.title}
          </p>
          <p className="mt-0.5 text-[11px] text-white/85">{current.subtitle}</p>
        </div>

        {/* Left / Right arrows */}
        {bridalSlides.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous bridal photo"
              className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-white/85 p-1.5 text-[#681026] opacity-90 shadow-md backdrop-blur-xs transition hover:bg-white sm:opacity-0 sm:group-hover:opacity-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next bridal photo"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-white/85 p-1.5 text-[#681026] opacity-90 shadow-md backdrop-blur-xs transition hover:bg-white sm:opacity-0 sm:group-hover:opacity-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        {/* Dots */}
        {bridalSlides.length > 1 && (
          <div className="absolute right-4 bottom-4 flex items-center gap-1.5">
            {bridalSlides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`View bridal look ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === safeIndex
                    ? 'w-5 bg-[#E3B86B]'
                    : 'w-1.5 bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
