import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useParlour } from '../context/ParlourContext';

export const BEAUTY_QUOTES = [
  {
    quote: '“Invest in yourself, you are already beautiful—we just help your glow shine through.”',
    tag: 'Self-Care Philosophy',
  },
  {
    quote: '“Confidence is the loveliest glow a woman can wear, every single day.”',
    tag: 'Skin & Radiance',
  },
  {
    quote: '“Good hair, calm skin, and an hour just for yourself can brighten your entire week.”',
    tag: 'Everyday Pampering',
  },
  {
    quote: '“On your big day, look timelessly like yourself—only more radiant and unforgettable.”',
    tag: 'Bridal Artistry · MD Fatimah',
  },
  {
    quote: '“True beauty begins with skill, gentle hands, and clean care you can trust.”',
    tag: 'Mehak Promise',
  },
];

export const BeautyQuoteShowcase: React.FC = () => {
  const { requestBooking } = useParlour();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % BEAUTY_QUOTES.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, []);

  const current = BEAUTY_QUOTES[index];

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="relative overflow-hidden rounded-3xl border border-[#EFE4DA] bg-gradient-to-r from-[#FDF2F4]/80 via-white to-[#FDF9F4] px-6 py-9 text-center sm:px-12 sm:py-11">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#C29140] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            {current.tag}
          </span>

          <div className="mt-3 min-h-[76px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.quote}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="font-display text-2xl leading-snug font-semibold text-[#681026] italic sm:text-3xl"
              >
                {current.quote}
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Interactive quote dots + quiet CTA */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-1.5">
              {BEAUTY_QUOTES.map((q, idx) => (
                <button
                  key={q.tag}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Show quote ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === index
                      ? 'w-6 bg-[#681026]'
                      : 'w-2 bg-[#DFCFC2] hover:bg-[#C29140]'
                  }`}
                />
              ))}
            </div>
            <span className="text-[#DFCFC2]">|</span>
            <button
              onClick={() => requestBooking('At Parlour')}
              className="text-xs font-bold text-[#681026] underline decoration-[#C29140] underline-offset-4 transition hover:text-[#4E0B1C]"
            >
              Treat Yourself Today →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export const PageQuote: React.FC<{ quote: string; author?: string }> = ({
  quote,
  author,
}) => (
  <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-2xl border border-[#EFE4DA] bg-[#FDF2F4]/65 px-4 py-2 text-xs text-[#681026]">
    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C29140]" />
    <span className="font-display text-base italic">{quote}</span>
    {author && (
      <span className="text-[11px] font-medium text-[#8D7B74]">— {author}</span>
    )}
  </div>
);
