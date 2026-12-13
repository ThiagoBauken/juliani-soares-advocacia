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
      className="fixed inset-0 z-[70] flex justify-end bg-[#141110]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="practice-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-2xl flex-col bg-[#F7F4EF] text-[#1A1615] shadow-2xl border-l border-[#1A1615]/15"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#1A1615]/14 px-6 sm:px-9 py-5 bg-[#EDE8DF]">
          <div className="flex items-center gap-3">
            <span className="font-display text-2xl italic text-[#6E2E2D]">{area.roman}.</span>
            <span className="h-4 w-px bg-[#1A1615]/20" aria-hidden="true" />
            <span className="text-[11px] font-medium tracking-[0.24em] text-[#6E2E2D] uppercase">
              {area.categoryLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar dossiê da área de atuação"
            className="inline-flex h-9 w-9 items-center justify-center border border-[#1A1615]/25 text-[#1A1615] transition-colors hover:border-[#6E2E2D] hover:bg-[#6E2E2D] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-9 py-8 sm:py-10 space-y-8">
          <div>
            <h3
              id="practice-modal-title"
              className="font-display text-3xl sm:text-4xl font-normal leading-[1.12] text-[#1A1615]"
            >
              {area.title}
            </h3>
            <div className="mt-5 h-px w-16 bg-[#6E2E2D]" />
            <p className="mt-5 text-[15px] leading-[1.82] text-[#3F3936] font-light">
              {area.overview}
            </p>
          </div>

          {/* Concrete Situations */}
          <div className="border-t border-[#1A1615]/12 pt-7">
            <h4 className="text-[11px] font-semibold tracking-[0.24em] text-[#6E2E2D] uppercase">
              Situações frequentemente solucionadas
            </h4>
            <ul className="mt-5 space-y-3.5">
              {area.situations.map((situation) => (
                <li key={situation} className="flex items-start gap-3.5 text-sm text-[#2B2523]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-[#6E2E2D]/40 text-[#6E2E2D]">
                    <Check className="h-3 w-3" strokeWidth={2} />
                  </span>
                  <span className="leading-relaxed font-light">{situation}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pathways */}
          <div className="border-t border-[#1A1615]/12 pt-7">
            <h4 className="text-[11px] font-semibold tracking-[0.24em] text-[#6E2E2D] uppercase">
              Frentes e vias de atuação
            </h4>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {area.pathways.map((pathway) => (
                <span
                  key={pathway}
                  className="border border-[#1A1615]/18 bg-white px-3.5 py-2 text-xs text-[#2B2523]"
                >
                  {pathway}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="border-t border-[#1A1615]/14 bg-[#141110] px-6 sm:px-9 py-6 text-[#F7F4EF]">
          <p className="text-xs text-[#F7F4EF]/75 font-light">
            Atendimento confidencial diretamente com a Dra. Juliani Soares.
          </p>
          <a
            href={buildWhatsappUrl(
              `Olá, Dra. Juliani! Gostaria de agendar uma consulta sobre ${area.whatsappTopic}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-full items-center justify-center gap-2.5 bg-[#D4BA8B] px-6 py-4 text-xs font-semibold tracking-[0.2em] text-[#141110] uppercase transition-colors hover:bg-[#EFE3C8]"
          >
            <span>Consultar sobre {area.shortTitle}</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </div>
  );
}
