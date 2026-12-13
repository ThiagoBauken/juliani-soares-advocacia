import { MessageCircle } from 'lucide-react';
import { buildWhatsappUrl } from '../data/siteContent';

export function FloatingConcierge() {
  return (
    <a
      href={buildWhatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Iniciar atendimento confidencial pelo WhatsApp"
      className="group fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex items-center gap-3 border border-[#D4BA8B]/75 bg-[#141110]/95 px-4 py-3.5 text-[#F7F4EF] shadow-[0_14px_38px_rgba(20,17,16,0.45)] backdrop-blur-md transition-all duration-300 hover:border-[#EFE3C8] hover:bg-[#6E2E2D]"
    >
      <MessageCircle className="h-4 w-4 text-[#D4BA8B] transition-colors group-hover:text-[#F7F4EF]" strokeWidth={1.75} />
      <span className="hidden sm:inline text-[11px] font-medium tracking-[0.2em] uppercase text-[#EFE3C8] group-hover:text-white">
        Atendimento WhatsApp
      </span>
    </a>
  );
}
