import React, { useId } from 'react';
import { useParlour } from '../context/ParlourContext';

interface MehakLogoProps {
  variant?: 'compact' | 'full';
  theme?: 'light' | 'dark';
}

/**
 * High-jewelry couture Mehak Beauty Parlour brand mark:
 * Engraved metallic champagne-gold medallion with royal lotus crown,
 * calligraphic thick-and-thin serif "M" monogram, and refined serif wordmark.
 */
export const MehakLogo: React.FC<MehakLogoProps> = ({
  variant = 'compact',
  theme = 'light',
}) => {
  const { studioTheme } = useParlour();
  const uid = useId().replace(/:/g, '');
  const isDark = theme === 'dark' || studioTheme === 'midnight-velvet';

  const goldGradId = `mehakGold-${uid}`;
  const accentGradId = `mehakAccent-${uid}`;

  const wordmarkColor = isDark ? 'text-[#F6EBDF]' : 'text-[#5E0B20]';
  const subColor = isDark ? 'text-[#E3B86B]' : 'text-[#A67832]';
  const tagColor = isDark ? 'text-[#CCB8AE]' : 'text-[#5C4942]';

  const accentPrimary =
    studioTheme === 'emerald-gold' && !isDark
      ? '#0F4C3A'
      : studioTheme === 'rose-pearl' && !isDark
      ? '#7D2148'
      : isDark
      ? '#E3B86B'
      : '#681026';

  const CrestSvg = ({ className = 'h-10 w-10' }: { className?: string }) => (
    <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={goldGradId} x1="12" y1="8" x2="68" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5DC9C" />
          <stop offset="48%" stopColor="#C99640" />
          <stop offset="100%" stopColor="#9E7022" />
        </linearGradient>
        <linearGradient id={accentGradId} x1="28" y1="8" x2="52" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={accentPrimary} />
          <stop offset="100%" stopColor={isDark ? '#C99640' : accentPrimary} />
        </linearGradient>
      </defs>

      {/* Outer engraved gold medallion ring & subtle inner hairline halo */}
      <circle
        cx="40"
        cy="40"
        r="36.5"
        stroke={`url(#${goldGradId})`}
        strokeWidth="1.5"
      />
      <circle
        cx="40"
        cy="40"
        r="32.5"
        stroke={`url(#${goldGradId})`}
        strokeWidth="0.65"
        strokeOpacity="0.45"
      />

      {/* Symmetrical Royal Lotus Crown */}
      <path
        d="M40 10C37.2 14.5 37.2 19.2 40 23C42.8 19.2 42.8 14.5 40 10Z"
        fill={`url(#${accentGradId})`}
      />
      <path
        d="M38.2 22.8C32.4 20.4 29.8 15.8 31.2 12C34.8 14.2 37.2 18 38.2 22.8Z"
        fill={`url(#${goldGradId})`}
      />
      <path
        d="M41.8 22.8C47.6 20.4 50.2 15.8 48.8 12C45.2 14.2 42.8 18 41.8 22.8Z"
        fill={`url(#${goldGradId})`}
      />

      {/* Couture Didot-Serif Monogram "M" (Crisp thick & thin architectural contrast) */}
      {/* Left hairline vertical pillar + bracketed serifs */}
      <path
        d="M21 29.5H27.2V31.1H25.1V53.9H28.2V55.5H20.4V53.9H23.1V31.1H21V29.5Z"
        fill={`url(#${goldGradId})`}
      />
      {/* Bold left downward diagonal */}
      <path
        d="M24.2 29.5H27.7L41.1 54.4H39.1L24.2 29.5Z"
        fill={`url(#${goldGradId})`}
      />
      {/* Fine right upward diagonal */}
      <path
        d="M39.5 54.4L53.2 29.5H54.9L41.1 54.4H39.5Z"
        fill={`url(#${goldGradId})`}
      />
      {/* Bold right pillar + crisp bracketed serifs */}
      <path
        d="M52.3 29.5H59V31.1H56.6V53.9H59.4V55.5H50.8V53.9H53.4V31.1H52.3V29.5Z"
        fill={`url(#${goldGradId})`}
      />

      {/* Lower Royal Diamond & Micro Petal Finial */}
      <path
        d="M40 60.5L42.3 63.2L40 65.9L37.7 63.2Z"
        fill={`url(#${accentGradId})`}
      />
      <circle cx="32.5" cy="63.2" r="1" fill={`url(#${goldGradId})`} />
      <circle cx="47.5" cy="63.2" r="1" fill={`url(#${goldGradId})`} />
    </svg>
  );

  if (variant === 'compact') {
    return (
      <div className="flex shrink-0 items-center gap-3 text-left select-none">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-xs ${
            isDark ? 'bg-[#1F1218]' : 'bg-[#FDF8F4]'
          }`}
        >
          <CrestSvg className="h-10 w-10" />
        </div>

        <div className="whitespace-nowrap">
          <p
            className={`font-display text-[22px] font-bold leading-none tracking-[0.12em] ${wordmarkColor}`}
          >
            MEHAK
          </p>
          <div className="mt-1 flex items-center gap-1.5">
            <span className="h-[1px] w-2.5 bg-[#C29140]/70" />
            <p
              className={`text-[8.5px] font-semibold leading-none tracking-[0.28em] uppercase ${subColor}`}
            >
              Beauty Parlour
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex flex-col items-center text-center select-none">
      <div
        className={`mb-2.5 flex h-16 w-16 items-center justify-center rounded-full shadow-sm ${
          isDark ? 'bg-[#1F1218]' : 'bg-[#FDF8F4]'
        }`}
      >
        <CrestSvg className="h-16 w-16" />
      </div>

      <p
        className={`font-display text-4xl font-bold leading-none tracking-[0.14em] sm:text-5xl ${wordmarkColor}`}
      >
        MEHAK
      </p>
      <p
        className={`mt-1.5 text-[11px] font-semibold tracking-[0.38em] uppercase ${subColor}`}
      >
        Beauty Parlour
      </p>

      <div className="mt-3 flex w-full max-w-[270px] items-center gap-2">
        <div className="flex flex-1 items-center">
          <span
            className="h-[1px] w-full"
            style={{
              background: 'linear-gradient(to right, transparent, #C29140)',
            }}
          />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#C29140]" />
        </div>

        <svg viewBox="0 0 24 20" className="h-3.5 w-4 shrink-0" fill="none">
          <path d="M12 2C10.2 6.5 10.2 11 12 15.5C13.8 11 13.8 6.5 12 2Z" fill={accentPrimary} />
          <path
            d="M10.7 15.5C7 13 6 9.5 7.2 6.5C9.5 8.5 10.7 11.5 10.7 15.5Z"
            fill="#C29140"
          />
          <path
            d="M13.3 15.5C17 13 18 9.5 16.8 6.5C14.5 8.5 13.3 11.5 13.3 15.5Z"
            fill="#C29140"
          />
        </svg>

        <div className="flex flex-1 items-center">
          <span className="h-1.5 w-1.5 rotate-45 bg-[#C29140]" />
          <span
            className="h-[1px] w-full"
            style={{
              background: 'linear-gradient(to left, transparent, #C29140)',
            }}
          />
        </div>
      </div>

      <p
        className={`mt-2 text-[10px] font-medium tracking-[0.28em] uppercase ${tagColor}`}
      >
        Beauty Begins With Skill
      </p>
    </div>
  );
};
