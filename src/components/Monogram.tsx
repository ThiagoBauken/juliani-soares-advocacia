interface MonogramProps {
  variant?: 'header' | 'footer';
  className?: string;
}

export function Monogram({ variant = 'header', className = '' }: MonogramProps) {
  const isFooter = variant === 'footer';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Sculpted Architectural Corner-Bracket Monogram (Uniquely Original) */}
      <svg
        width={isFooter ? 46 : 40}
        height={isFooter ? 46 : 40}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M2 11V2H11M37 2H46V11M46 37V46H37M11 46H2V37"
          stroke="#DEC292"
          strokeWidth="1.2"
        />
        <rect
          x="6"
          y="6"
          width="36"
          height="36"
          stroke="#DEC292"
          strokeOpacity="0.22"
          strokeWidth="0.75"
        />
        <text
          x="24"
          y="31"
          textAnchor="middle"
          fill="#F4EFE6"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="22"
          fontWeight="500"
          letterSpacing="2"
        >
          JS
        </text>
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display tracking-[0.2em] text-[#F4EFE6] uppercase ${
            isFooter ? 'text-xl' : 'text-[15px] sm:text-[17px]'
          }`}
        >
          Juliani Soares
        </span>
        <span className="mt-1 text-[9px] font-medium tracking-[0.32em] text-[#DEC292] uppercase">
          Advocacia Patrimonial
        </span>
      </div>
    </div>
  );
}
