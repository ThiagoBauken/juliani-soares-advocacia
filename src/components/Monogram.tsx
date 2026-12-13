interface MonogramProps {
  variant?: 'hero' | 'compact' | 'footer';
  className?: string;
}

export function Monogram({ variant = 'hero', className = '' }: MonogramProps) {
  if (variant === 'compact') {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <svg
          width="34"
          height="34"
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect
            x="0.75"
            y="0.75"
            width="42.5"
            height="42.5"
            stroke="#D4BA8B"
            strokeOpacity="0.65"
            strokeWidth="1"
          />
          <text
            x="22"
            y="29"
            textAnchor="middle"
            fill="#F7F4EF"
            fontFamily="'Cormorant Garamond', Georgia, serif"
            fontSize="21"
            fontWeight="500"
            letterSpacing="1.5"
          >
            JS
          </text>
        </svg>
        <div className="flex flex-col leading-none">
          <span className="font-display text-base tracking-[0.22em] text-[#F7F4EF] uppercase">
            Juliani Soares
          </span>
          <span className="mt-1 text-[9px] font-medium tracking-[0.32em] text-[#D4BA8B] uppercase">
            Advocacia
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className={`flex flex-col items-start ${className}`}>
        <svg
          width="68"
          height="52"
          viewBox="0 0 88 64"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10 6H78M10 58H78"
            stroke="#EFE3C8"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <text
            x="44"
            y="45"
            textAnchor="middle"
            fill="#F7F4EF"
            fontFamily="'Cormorant Garamond', Georgia, serif"
            fontSize="44"
            fontWeight="400"
            letterSpacing="4"
          >
            JS
          </text>
        </svg>
        <span className="mt-2 font-display text-lg tracking-[0.26em] text-[#F7F4EF] uppercase">
          Juliani Soares
        </span>
        <span className="mt-0.5 text-[10px] tracking-[0.3em] text-[#EFE3C8]/85 uppercase">
          Advocacia Imobiliária &amp; Patrimonial
        </span>
      </div>
    );
  }

  // Hero monumental centered architectural crest (PWA-inspired)
  return (
    <div className={`flex flex-col items-center text-center select-none ${className}`}>
      <svg
        width="84"
        height="58"
        viewBox="0 0 110 74"
        fill="none"
        aria-hidden="true"
        className="transition-transform duration-500"
      >
        <line x1="20" y1="6" x2="90" y2="6" stroke="#D4BA8B" strokeOpacity="0.55" strokeWidth="1" />
        <text
          x="55"
          y="53"
          textAnchor="middle"
          fill="#F7F4EF"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="54"
          fontWeight="400"
          letterSpacing="6"
        >
          JS
        </text>
        <line x1="20" y1="68" x2="90" y2="68" stroke="#D4BA8B" strokeOpacity="0.55" strokeWidth="1" />
      </svg>
      <span className="mt-2 font-display text-[15px] tracking-[0.3em] text-[#F7F4EF] uppercase leading-tight">
        Juliani Soares
      </span>
      <span className="mt-0.5 text-[9px] font-medium tracking-[0.34em] text-[#D4BA8B] uppercase">
        Advocacia Imobiliária
      </span>
    </div>
  );
}
