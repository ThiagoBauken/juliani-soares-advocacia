interface EditorialHeadingProps {
  eyebrow: string;
  primary: string;
  secondary?: string;
  subtitle?: string;
  theme?: 'light' | 'dark';
  align?: 'left' | 'center';
  className?: string;
}

export function EditorialHeading({
  eyebrow,
  primary,
  secondary,
  subtitle,
  theme = 'light',
  align = 'center',
  className = '',
}: EditorialHeadingProps) {
  const isDark = theme === 'dark';
  const isCentered = align === 'center';

  return (
    <div
      className={`${isCentered ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-2xl'} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] uppercase ${
          isDark ? 'text-[#D4BA8B]' : 'text-[#6E2E2D]'
        }`}
      >
        <span
          className={`h-px w-8 ${isDark ? 'bg-[#D4BA8B]/60' : 'bg-[#6E2E2D]/50'}`}
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
        {isCentered && (
          <span
            className={`h-px w-8 ${isDark ? 'bg-[#D4BA8B]/60' : 'bg-[#6E2E2D]/50'}`}
            aria-hidden="true"
          />
        )}
      </div>

      <h2
        className={`mt-4 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.06] tracking-[-0.015em] ${
          isDark ? 'text-[#F7F4EF]' : 'text-[#1A1615]'
        }`}
      >
        <span className="block">{primary}</span>
        {secondary && (
          <span
            className={`block italic font-normal ${
              isDark ? 'text-[#DFC99F]' : 'text-[#6E2E2D]'
            }`}
          >
            {secondary}
          </span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-5 text-sm sm:text-[15px] leading-relaxed font-light ${
            isCentered ? 'mx-auto max-w-2xl' : 'max-w-xl'
          } ${isDark ? 'text-[#F7F4EF]/75' : 'text-[#5C5450]'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
