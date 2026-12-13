import { useEffect } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { buildWhatsappUrl, type PracticeArea } from '../data/siteContent';

interface PracticeModalProps {
  area: PracticeArea | null;
  onClose: () => void;
}

export function PracticeModal({ area, onClose }: PracticeModalProps) {
  useEffect(() => {
    if (!area) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [area, onClose]);

  if (!area) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-stretch sm:justify-end bg-[#0B1926]/72 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="practice-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] sm:max-h-none sm:h-full w-full sm:max-w-xl flex-col rounded-t-2xl sm:rounded-none bg-[#FCFBF8] text-[#0B1926] shadow-2xl border-t sm:border-t-0 sm:border-l border-[#0B1926]/15 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Bottom-Sheet Drag Handle */}
        <div className="flex justify-center pt-2.5 pb-1 bg-[#EAE3D6] sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-[#0B1926]/25" />
        </div>

        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#0B1926]/12 px-5 sm:px-8 py-4 sm:py-5 bg-[#EAE3D6]">
          <div className="flex items-center gap-2.5">
            <span className="font-display text-2xl italic text-[#8E6E3A]">{area.roman}.</span>
            <span className="h-4 w-px bg-[#0B1926]/20" aria-hidden="true" />
            <span className="text-[10.5px] font-semibold tracking-[0.2em] text-[#8E6E3A] uppercase">
              {area.categoryLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar dossiê da especialidade"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#0B1926]/22 text-[#0B1926] transition-colors hover:bg-[#0B1926] hover:text-[#E4CFA3] cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.7} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 sm:py-8 space-y-6 sm:space-y-7">
          <div>
            <h3
              id="practice-modal-title"
              className="font-display text-[1.85rem] sm:text-4xl font-normal leading-[1.12] text-[#0B1926]"
            >
              {area.title}
            </h3>
            <div className="mt-4 h-px w-14 bg-[#C8A96E]" />
            <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.8] text-[#32404E] font-light">
              {area.overview}
            </p>
          </div>

          {/* Concrete Situations */}
          <div className="border-t border-[#0B1926]/12 pt-6">
            <h4 className="text-[10.5px] font-semibold tracking-[0.22em] text-[#8E6E3A] uppercase">
              Situações frequentemente solucionadas
            </h4>
            <ul className="mt-4 space-y-3">
              {area.situations.map((situation) => (
                <li key={situation} className="flex items-start gap-3 text-sm text-[#1F2C38]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-[#C8A96E] bg-[#F5F1EA] text-[#8E6E3A]">
                    <Check className="h-3 w-3" strokeWidth={2.2} />
                  </span>
                  <span className="leading-relaxed font-light">{situation}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pathways */}
          <div className="border-t border-[#0B1926]/12 pt-6">
            <h4 className="text-[10.5px] font-semibold tracking-[0.22em] text-[#8E6E3A] uppercase">
              Frentes e vias de atuação
            </h4>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {area.pathways.map((pathway) => (
                <span
                  key={pathway}
                  className="border border-[#0B1926]/16 bg-[#F5F1EA] px-3 py-1.5 text-xs text-[#1F2C38]"
                >
                  {pathway}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="border-t border-[#0B1926]/14 bg-[#0B1926] px-5 sm:px-8 pt-4 pb-safe sm:py-5 text-[#F5F1EA]">
          <p className="text-xs text-[#F5F1EA]/72 font-light">
            Atendimento confidencial diretamente com a Dra. Juliani Soares.
          </p>
          <a
            href={buildWhatsappUrl(
              `Olá, Dra. Juliani! Gostaria de agendar uma consulta sobre ${area.whatsappTopic}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial mt-3 flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#C8A96E] px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#0B1926] uppercase hover:bg-[#E4CFA3]"
          >
            <span>Consultar sobre {area.shortTitle}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.85} />
          </a>
        </div>
      </div>
    </div>
  );
}
