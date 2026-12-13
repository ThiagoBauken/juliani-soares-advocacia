interface MonogramProps {
  variant?: 'header' | 'footer';
  className?: string;
}

export function Monogram({ variant = 'header', className = '' }: MonogramProps) {
  const isFooter = variant === 'footer';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <svg
        width={isFooter ? 42 : 38}
        height={isFooter ? 42 : 38}
        viewBox="0 0 46 46"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="0.75"
          y="0.75"
          width="44.5"
          height="44.5"
          stroke="#C8A96E"
          strokeOpacity="0.8"
          strokeWidth="1"
        />
        <rect
          x="3.75"
          y="3.75"
          width="38.5"
          height="38.5"
          stroke="#C8A96E"
          strokeOpacity="0.25"
          strokeWidth="0.75"
        />
        <text
          x="23"
          y="30"
          textAnchor="middle"
          fill="#F5F1EA"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="22"
          fontWeight="500"
          letterSpacing="1.5"
        >
          JS
        </text>
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display tracking-[0.18em] text-[#F5F1EA] uppercase ${
            isFooter ? 'text-lg sm:text-xl' : 'text-[15px] sm:text-[17px]'
          }`}
        >
          Juliani Soares
        </span>
        <span className="mt-1 text-[9px] font-medium tracking-[0.32em] text-[#C8A96E] uppercase">
          Advocacia
        </span>
      </div>
    </div>
  );
}
