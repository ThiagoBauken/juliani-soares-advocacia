import { buildWhatsappUrl } from '../data/siteContent';

export function FloatingConcierge() {
  return (
    <a
      href={buildWhatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Dra. Juliani pelo WhatsApp"
      className="group fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.42)] ring-2 ring-white/85 transition-all duration-300 hover:bg-[#1FB858] hover:scale-[1.03] active:scale-95 h-14 w-14 sm:w-auto sm:h-14 sm:px-5 justify-center"
    >
      {/* Subtle attention halo */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping [animation-duration:2.8s]"
      />

      {/* Official WhatsApp Glyph */}
      <svg
        viewBox="0 0 32 32"
        className="relative h-7 w-7 sm:h-6 sm:w-6 fill-current shrink-0"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.667 8.636 2.667 16c0 2.352.615 4.645 1.782 6.668L2.667 29.333l6.835-1.747A13.28 13.28 0 0 0 16.004 29.333C23.364 29.333 29.333 23.364 29.333 16S23.364 2.667 16.004 2.667zm0 24.42c-2.065 0-4.083-.555-5.844-1.604l-.419-.249-4.057 1.037 1.084-3.952-.274-.435A11.044 11.044 0 0 1 4.913 16c0-6.115 4.976-11.087 11.091-11.087 6.112 0 11.083 4.972 11.083 11.087 0 6.114-4.971 11.087-11.083 11.087zm6.082-8.303c-.333-.167-1.972-.973-2.277-1.084-.306-.111-.528-.167-.751.167-.222.333-.861 1.084-1.056 1.306-.195.222-.389.25-.722.083-.333-.167-1.408-.519-2.682-1.655-.991-.884-1.66-1.976-1.855-2.309-.195-.333-.021-.513.146-.68.15-.149.333-.389.5-.583.167-.195.222-.333.333-.556.111-.222.056-.417-.028-.583-.083-.167-.75-1.807-1.028-2.474-.271-.649-.546-.561-.751-.571-.194-.01-.417-.012-.639-.012s-.583.083-.889.417c-.306.333-1.167 1.14-1.167 2.779 0 1.639 1.195 3.224 1.362 3.446.167.222 2.352 3.591 5.698 5.035.796.344 1.417.549 1.901.703.799.254 1.526.218 2.101.132.641-.096 1.972-.806 2.25-1.584.278-.778.278-1.445.195-1.584-.084-.14-.306-.223-.639-.39z" />
      </svg>

      <span className="relative hidden sm:inline text-xs font-semibold tracking-[0.06em] whitespace-nowrap">
        Falar no WhatsApp
      </span>
    </a>
  );
}
