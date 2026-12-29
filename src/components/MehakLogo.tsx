import React from 'react';
import { useParlour } from '../context/ParlourContext';

interface MehakLogoProps {
  variant?: 'compact' | 'full';
  theme?: 'light' | 'dark';
}

/**
 * Official Mehak Beauty Parlour brand mark & banner using the uploaded
 * crowned-bride golden "M" crest and rose emblem.
 */
export const MehakLogo: React.FC<MehakLogoProps> = ({
  variant = 'compact',
  theme = 'light',
}) => {
  const { studioTheme } = useParlour();
  const isDark = theme === 'dark' || studioTheme === 'midnight-velvet';

  const wordmarkColor = isDark ? 'text-[#F6EBDF]' : 'text-[#5E0B20]';
  const subColor = isDark ? 'text-[#E3B86B]' : 'text-[#A67832]';

  if (variant === 'compact') {
    return (
      <div className="flex shrink-0 items-center gap-2.5 text-left select-none">
        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#C29140]/70 bg-[#FDF8F4] shadow-xs sm:h-11 sm:w-11">
          <img
            src="/images/mehak-logo-mark.jpg"
            alt="Mehak Beauty Parlour Emblem"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div className="leading-none">
          <span
            className={`block font-display text-[21px] font-bold tracking-[0.14em] sm:text-[23px] ${wordmarkColor}`}
          >
            MEHAK
          </span>
          <span
            className={`mt-0.5 flex items-center gap-1.5 text-[9.5px] font-semibold tracking-[0.2em] uppercase sm:text-[10px] ${subColor}`}
          >
            <span className="h-px w-2.5 bg-[#C29140]/70" />
            Beauty Parlour
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[300px] overflow-hidden rounded-2xl border border-[#C29140]/45 bg-[#FDF8F4] shadow-md select-none">
      <img
        src="/images/mehak-logo-full.jpg"
        alt="Mehak Beauty Parlour — Look Beautiful, Feel Confident"
        className="block h-auto w-full object-cover"
      />
    </div>
  );
};
