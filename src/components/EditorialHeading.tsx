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
        className={`inline-flex items-center gap-2.5 text-[10.5px] sm:text-[11px] font-semibold tracking-[0.24em] uppercase ${
          isDark ? 'text-[#C8A96E]' : 'text-[#8E6E3A]'
        }`}
      >
        <span
          className={`h-px w-6 sm:w-8 ${isDark ? 'bg-[#C8A96E]/65' : 'bg-[#8E6E3A]/55'}`}
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
        {isCentered && (
          <span
            className={`h-px w-6 sm:w-8 ${isDark ? 'bg-[#C8A96E]/65' : 'bg-[#8E6E3A]/55'}`}
            aria-hidden="true"
          />
        )}
      </div>

      <h2
        className={`mt-3.5 font-display text-[2rem] sm:text-4xl lg:text-[3.1rem] font-normal leading-[1.1] tracking-[-0.015em] ${
          isDark ? 'text-[#F5F1EA]' : 'text-[#0B1926]'
        }`}
      >
        <span>{primary}</span>
        {secondary && (
          <>
            {' '}
            <span
              className={`italic font-normal ${
                isDark ? 'text-[#DFC48E]' : 'text-[#8E6E3A]'
              }`}
            >
              {secondary}
            </span>
          </>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-sm sm:text-[15px] leading-relaxed font-light ${
            isCentered ? 'mx-auto max-w-2xl' : 'max-w-xl'
          } ${isDark ? 'text-[#F5F1EA]/76' : 'text-[#52606E]'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
