import React from 'react';
import { useParlour } from '../context/ParlourContext';

interface MehakLogoProps {
  variant?: 'compact' | 'full';
  theme?: 'light' | 'dark';
}

/**
 * Signature Mehak Beauty Parlour crest:
 * Gold serif "M" with delicate female profile silhouette & lotus petals,
 * paired with garnet "MEHAK", gold "BEAUTY PARLOUR", and "BEAUTY BEGINS WITH SKILL".
 */
export const MehakLogo: React.FC<MehakLogoProps> = ({
  variant = 'compact',
  theme = 'light',
}) => {
  const { studioTheme } = useParlour();
  const isDark = theme === 'dark' || studioTheme === 'midnight-velvet';
  const wordmarkColor = isDark ? 'text-white' : 'text-[#5E0B20]';
  const subColor = isDark ? 'text-[#E3B86B]' : 'text-[#A67832]';
  const tagColor = isDark ? 'text-white/75' : 'text-[#4A3B38]';
  const garnet = isDark ? '#E3B86B' : '#681026';
  const gold = isDark ? '#E3B86B' : '#C29140';

  const CrestSvg = ({ className = 'h-9 w-9' }: { className?: string }) => (
    <svg viewBox="0 0 64 58" className={className} fill="none" aria-hidden="true">
      {/* Top Lotus Crown */}
      <path d="M32 3C29.5 8 29.5 13 32 17C34.5 13 34.5 8 32 3Z" fill={garnet} />
      <path
        d="M30.5 17C25.5 14 23.5 9.5 24.5 5.5C28 7.5 30 11.5 30.5 17Z"
        fill={garnet}
        fillOpacity="0.85"
      />
      <path
        d="M33.5 17C38.5 14 40.5 9.5 39.5 5.5C36 7.5 34 11.5 33.5 17Z"
        fill={garnet}
        fillOpacity="0.85"
      />
      {/* Stylized Gold M */}
      <path
        d="M14 47C16 47 18 45 18.5 41L21 21L30 37L39 21L41.5 41C42 45 44 47 46 47"
        stroke={gold}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Delicate Female Profile Silhouette on Right Curve */}
      <path
        d="M44 21C47.5 21 50 23.5 49.5 27C49.2 29 51 30.5 50.5 32C50 33 49 33.5 49.5 34.5C50 35.5 49 37 47.5 37.5C46 38 45.5 40 46 43"
        stroke={gold}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Lower Lotus Accent */}
      <path d="M30 46C28 49 28 53 30 55C32 53 32 49 30 46Z" fill={garnet} />
      <path
        d="M28.8 55C25 53 23.5 50 24.2 47.5C26.8 49 28.2 51.8 28.8 55Z"
        fill={garnet}
        fillOpacity="0.8"
      />
      <path
        d="M31.2 55C35 53 36.5 50 35.8 47.5C33.2 49 31.8 51.8 31.2 55Z"
        fill={garnet}
        fillOpacity="0.8"
      />
    </svg>
  );

  if (variant === 'compact') {
    return (
      <div className="flex shrink-0 items-center gap-2.5 text-left">
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
            isDark
              ? 'border-[#E3B86B]/40 bg-white/5'
              : 'border-[#EBD9C8] bg-[#FDF6F2]'
          }`}
        >
          <CrestSvg className="h-6 w-6" />
        </div>

        <div className="whitespace-nowrap">
          <p
            className={`font-display text-xl font-bold leading-none tracking-[0.06em] ${wordmarkColor}`}
          >
            MEHAK
          </p>
          <p
            className={`mt-0.5 text-[9px] font-semibold tracking-[0.22em] uppercase ${subColor}`}
          >
            Beauty Parlour
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex flex-col items-center text-center select-none">
      <CrestSvg className="mb-1 h-14 w-16" />
      <p
        className={`font-display text-4xl font-bold leading-none tracking-[0.08em] sm:text-5xl ${wordmarkColor}`}
      >
        MEHAK
      </p>
      <p
        className={`mt-1 text-xs font-semibold tracking-[0.34em] uppercase ${subColor}`}
      >
        Beauty Parlour
      </p>

      <div className="mt-2.5 flex w-full max-w-[260px] items-center gap-2">
        <div className="flex flex-1 items-center">
          <span
            className="h-[1px] w-full"
            style={{
              background: `linear-gradient(to right, transparent, ${gold})`,
            }}
          />
          <span
            className="h-1.5 w-1.5 rotate-45"
            style={{ backgroundColor: gold }}
          />
        </div>

        <svg viewBox="0 0 32 24" className="h-4 w-5 shrink-0" fill="none">
          <path d="M16 3C14 8 14 13 16 18C18 13 18 8 16 3Z" fill={garnet} />
          <path
            d="M14.5 18C10.5 15 9.5 11 10.5 7.5C13 9.5 14.5 13 14.5 18Z"
            fill={garnet}
            fillOpacity="0.85"
          />
          <path
            d="M17.5 18C21.5 15 22.5 11 21.5 7.5C19 9.5 17.5 13 17.5 18Z"
            fill={garnet}
            fillOpacity="0.85"
          />
        </svg>

        <div className="flex flex-1 items-center">
          <span
            className="h-1.5 w-1.5 rotate-45"
            style={{ backgroundColor: gold }}
          />
          <span
            className="h-[1px] w-full"
            style={{
              background: `linear-gradient(to left, transparent, ${gold})`,
            }}
          />
        </div>
      </div>

      <p
        className={`mt-1.5 text-[10px] font-medium tracking-[0.28em] uppercase ${tagColor}`}
      >
        Beauty Begins With Skill
      </p>
    </div>
  );
};
