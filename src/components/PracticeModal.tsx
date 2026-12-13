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
      className="fixed inset-0 z-[70] flex items-end sm:items-stretch sm:justify-end bg-[#0F1E1C]/76 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="practice-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] sm:max-h-none sm:h-full w-full sm:max-w-xl flex-col rounded-t-2xl sm:rounded-none bg-[#FBF9F5] text-[#0F1E1C] shadow-2xl border-t sm:border-t-0 sm:border-l border-[#0F1E1C]/15 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center pt-2.5 pb-1 bg-[#EAE2D4] sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-[#0F1E1C]/25" />
        </div>

        <div className="flex items-center justify-between border-b border-[#0F1E1C]/12 px-5 sm:px-8 py-4 sm:py-5 bg-[#EAE2D4]">
          <div className="flex items-center gap-2.5">
            <span className="font-display text-2xl italic text-[#8A693A]">{area.roman}.</span>
            <span className="h-4 w-px bg-[#0F1E1C]/20" aria-hidden="true" />
            <span className="text-[10.5px] font-semibold tracking-[0.2em] text-[#8A693A] uppercase">
              {area.categoryLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar dossiê"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#0F1E1C]/22 text-[#0F1E1C] transition-colors hover:bg-[#0F1E1C] hover:text-[#DEC292] cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.7} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 sm:py-8 space-y-6">
          <div>
            <h3
              id="practice-modal-title"
              className="font-display text-[1.85rem] sm:text-4xl font-normal leading-[1.12] text-[#0F1E1C]"
            >
              {area.title}
            </h3>
            <div className="mt-4 h-px w-14 bg-[#B8925A]" />
            <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.8] text-[#354441] font-light">
              {area.overview}
            </p>
          </div>

          <div className="border-t border-[#0F1E1C]/12 pt-6">
            <h4 className="text-[10.5px] font-semibold tracking-[0.22em] text-[#8A693A] uppercase">
              Situações que solucionamos
            </h4>
            <ul className="mt-4 space-y-3">
              {area.situations.map((situation) => (
                <li key={situation} className="flex items-start gap-3 text-sm text-[#1E2E2B]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-[#B8925A] bg-[#F4EFE6] text-[#8A693A]">
                    <Check className="h-3 w-3" strokeWidth={2.2} />
                  </span>
                  <span className="leading-relaxed font-light">{situation}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#0F1E1C]/12 pt-6">
            <h4 className="text-[10.5px] font-semibold tracking-[0.22em] text-[#8A693A] uppercase">
              Frentes e vias de atuação
            </h4>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {area.pathways.map((pathway) => (
                <span
                  key={pathway}
                  className="border border-[#0F1E1C]/16 bg-[#F4EFE6] px-3 py-1.5 text-xs text-[#1E2E2B]"
                >
                  {pathway}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#0F1E1C]/14 bg-[#0F1E1C] px-5 sm:px-8 pt-4 pb-safe sm:py-5 text-[#F4EFE6]">
          <p className="text-xs text-[#F4EFE6]/72 font-light">
            Atendimento confidencial diretamente com a Dra. Juliani Soares.
          </p>
          <a
            href={buildWhatsappUrl(
              `Olá, Dra. Juliani! Gostaria de agendar uma consulta sobre ${area.whatsappTopic}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-signature mt-3 flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#DEC292] px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#0F1E1C] uppercase hover:bg-[#F4EFE6]"
          >
            <span>Consultar sobre {area.shortTitle}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.85} />
          </a>
        </div>
      </div>
    </div>
  );
}
