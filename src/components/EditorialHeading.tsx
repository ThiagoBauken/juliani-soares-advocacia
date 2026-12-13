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
  align = 'left',
  className = '',
}: EditorialHeadingProps) {
  const isDark = theme === 'dark';
  const isCentered = align === 'center';

  return (
    <div
      className={`${isCentered ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-2xl'} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 text-[10.5px] sm:text-[11px] font-semibold tracking-[0.26em] uppercase ${
          isDark ? 'text-[#DEC292]' : 'text-[#8A693A]'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rotate-45 ${isDark ? 'bg-[#DEC292]' : 'bg-[#B8925A]'}`}
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
      </div>

      <h2
        className={`mt-3.5 font-display text-[2.1rem] sm:text-4xl lg:text-[3.35rem] font-normal leading-[1.06] tracking-[-0.015em] ${
          isDark ? 'text-[#F4EFE6]' : 'text-[#0F1E1C]'
        }`}
      >
        <span>{primary}</span>
        {secondary && (
          <>
            {' '}
            <span
              className={`italic font-normal ${
                isDark ? 'text-[#DEC292]' : 'text-[#8A693A]'
              }`}
            >
              {secondary}
            </span>
          </>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-sm sm:text-[15px] leading-[1.78] font-light ${
            isCentered ? 'mx-auto max-w-2xl' : 'max-w-xl'
          } ${isDark ? 'text-[#F4EFE6]/76' : 'text-[#525E5B]'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
