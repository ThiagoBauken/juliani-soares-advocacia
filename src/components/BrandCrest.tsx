import React from 'react';

interface BrandCrestProps {
  variant?: 'hero' | 'compact' | 'footer';
  className?: string;
}

/**
 * Bespoke architectural SVG monogram crest inspired by classic
 * Brazilian private-client law firms (tall slender serif geometry).
 */
export const BrandCrest: React.FC<BrandCrestProps> = ({
  variant = 'hero',
  className = '',
}) => {
  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center gap-3.5 ${className}`}>
        <div className="relative flex h-10 w-10 items-center justify-center border border-[#D6BE93]/45 bg-[#1B1413]/70">
          <svg
            viewBox="0 0 44 44"
            className="h-7 w-7"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M17.5 8.5V27.2C17.5 31.8 14.9 34.5 11 34.5C9.4 34.5 8 34 7.2 33.2"
              stroke="#F7F4EE"
              strokeWidth="1.45"
              strokeLinecap="square"
            />
            <line x1="14" y1="8.5" x2="21" y2="8.5" stroke="#D6BE93" strokeWidth="1.2" />
            <line x1="22.5" y1="9.5" x2="22.5" y2="34.5" stroke="#D6BE93" strokeOpacity="0.45" strokeWidth="0.9" />
            <path
              d="M35.5 12.2C34.2 9.9 31.9 8.7 29.3 8.7C26.1 8.7 24.3 10.7 24.3 13.4C24.3 16.5 26.8 17.8 30.2 19.3C33.8 20.9 36.2 22.8 36.2 26.8C36.2 31.4 33 34.5 28.6 34.5C25.5 34.5 23.4 33.1 22.4 31"
              stroke="#F7F4EE"
              strokeWidth="1.45"
              strokeLinecap="square"
            />
          </svg>
        </div>
        <div className="flex flex-col text-left leading-none">
          <span className="font-editorial text-[19px] font-medium tracking-[0.2em] text-[#F7F4EE] uppercase">
            Juliani Soares
          </span>
          <span className="mt-1 text-[9.5px] font-medium tracking-[0.3em] text-[#D6BE93] uppercase">
            Advocacia
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className={`inline-flex flex-col items-start ${className}`}>
        <div className="flex items-center gap-4">
          <svg
            viewBox="0 0 64 56"
            className="h-12 w-14"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M25.5 7V36.5C25.5 43.2 21.8 47.5 15.8 47.5C13.2 47.5 11.1 46.6 9.8 45.2"
              stroke="#F7F4EE"
              strokeWidth="1.8"
            />
            <line x1="20" y1="7" x2="31" y2="7" stroke="#E8D7B7" strokeWidth="1.4" />
            <line x1="33.5" y1="8" x2="33.5" y2="47.5" stroke="#E8D7B7" strokeOpacity="0.45" strokeWidth="1" />
            <path
              d="M52.5 12.8C50.6 9.1 47.1 7.2 43.1 7.2C38.4 7.2 35.6 10.2 35.6 14.4C35.6 19.2 39.4 21.2 44.5 23.5C49.9 25.9 53.6 28.8 53.6 35C53.6 42.1 48.8 47.5 42.2 47.5C37.6 47.5 34.4 45.3 33 42.1"
              stroke="#F7F4EE"
              strokeWidth="1.8"
            />
          </svg>
          <div className="flex flex-col leading-none">
            <span className="font-editorial text-[24px] font-medium tracking-[0.22em] text-[#F7F4EE] uppercase">
              Juliani Soares
            </span>
            <span className="mt-1.5 text-[10px] font-medium tracking-[0.32em] text-[#E8D7B7]/90 uppercase">
              Advocacia Imobiliária &amp; Patrimonial
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Hero ceremonial centered monumental crest (echoing PWA's iconic tall crest)
  return (
    <div className={`inline-flex flex-col items-center text-center select-none ${className}`}>
      <svg
        viewBox="0 0 84 62"
        className="h-12 w-16 md:h-14 md:w-20"
        fill="none"
        aria-hidden="true"
      >
        {/* Sculpted architectural J */}
        <path
          d="M34 7V41C34 49 29.5 54 22.3 54C19.2 54 16.5 52.8 14.8 51"
          stroke="#F7F4EE"
          strokeWidth="1.9"
        />
        <line x1="27.5" y1="7" x2="40.5" y2="7" stroke="#D6BE93" strokeWidth="1.5" />
        {/* Center vertical architectural axis */}
        <line x1="43.5" y1="8" x2="43.5" y2="54" stroke="#D6BE93" strokeOpacity="0.55" strokeWidth="1" />
        {/* Sculpted architectural S */}
        <path
          d="M66.2 13.5C63.8 9.2 59.8 7.2 55 7.2C49.4 7.2 46 10.8 46 15.6C46 21.3 50.6 23.6 56.8 26.3C63.3 29.1 67.6 32.6 67.6 39.8C67.6 48.1 61.9 54 54.1 54C48.6 54 44.8 51.4 43.2 47.6"
          stroke="#F7F4EE"
          strokeWidth="1.9"
        />
        {/* Delicate horizontal corner accents */}
        <line x1="8" y1="30.5" x2="17" y2="30.5" stroke="#D6BE93" strokeOpacity="0.45" strokeWidth="0.9" />
        <line x1="71" y1="30.5" x2="80" y2="30.5" stroke="#D6BE93" strokeOpacity="0.45" strokeWidth="0.9" />
      </svg>
      <span className="mt-1 font-editorial text-[15px] md:text-[17px] font-medium tracking-[0.28em] text-[#F7F4EE] uppercase leading-none">
        Juliani Soares
      </span>
      <span className="mt-1 text-[8.5px] md:text-[9px] font-medium tracking-[0.34em] text-[#D6BE93] uppercase leading-none">
        Advocacia
      </span>
    </div>
  );
};
