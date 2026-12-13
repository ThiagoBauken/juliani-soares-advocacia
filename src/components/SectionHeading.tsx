import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  primaryLine: string;
  accentLine: string;
  subtitle?: string;
  tone?: 'light' | 'dark' | 'bordeaux';
  align?: 'left' | 'center';
  className?: string;
}

/**
 * Two-tone stacked editorial serif title lockup inspired by pwa.adv.br,
 * modernized with crisp contrast, graceful italic rhythm, and hairline balance.
 */
export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  primaryLine,
  accentLine,
  subtitle,
  tone = 'light',
  align = 'left',
  className = '',
}) => {
  const isCentered = align === 'center';

  const eyebrowColor =
    tone === 'light' ? 'text-[#7A3432]' : 'text-[#D6BE93]';
  const primaryColor =
    tone === 'light' ? 'text-[#1A1514]' : 'text-[#F7F4EE]';
  const accentColor =
    tone === 'light'
      ? 'text-[#7A3432]'
      : tone === 'bordeaux'
        ? 'text-[#EAD7B7]'
        : 'text-[#D6BE93]';
  const subtitleColor =
    tone === 'light' ? 'text-[#564D4A]' : 'text-[#E7E0D5]/80';
  const ruleColor =
    tone === 'light' ? 'bg-[#7A3432]/40' : 'bg-[#D6BE93]/50';

  return (
    <div
      className={`${isCentered ? 'text-center mx-auto max-w-3xl' : 'text-left'} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-3 ${isCentered ? 'justify-center' : ''}`}
      >
        <span className={`h-px w-8 ${ruleColor}`} aria-hidden="true" />
        <span
          className={`text-[11px] font-semibold tracking-[0.28em] uppercase ${eyebrowColor}`}
        >
          {eyebrow}
        </span>
        {isCentered && (
          <span className={`h-px w-8 ${ruleColor}`} aria-hidden="true" />
        )}
      </div>

      <h2 className="mt-4 font-editorial text-[42px] sm:text-[52px] lg:text-[60px] font-medium leading-[0.98] tracking-[-0.015em]">
        <span className={`block ${primaryColor}`}>{primaryLine}</span>
        <span className={`block italic font-normal ${accentColor} mt-0.5`}>
          {accentLine}
        </span>
      </h2>

      {subtitle && (
        <p
          className={`mt-5 text-[15.5px] sm:text-[16.5px] leading-[1.72] font-light ${subtitleColor} ${
            isCentered ? 'mx-auto max-w-2xl' : 'max-w-xl'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
