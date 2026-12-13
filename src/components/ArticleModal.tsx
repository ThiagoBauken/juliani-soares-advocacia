import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { buildWhatsappUrl, type LegalArticle } from '../data/siteContent';

interface ArticleModalProps {
  article: LegalArticle | null;
  onClose: () => void;
}

export function ArticleModal({ article, onClose }: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-[#0B1926]/75 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] sm:max-h-[88vh] w-full sm:max-w-3xl flex-col rounded-t-2xl sm:rounded-none bg-white text-[#0B1926] shadow-2xl border border-[#0B1926]/15 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center pt-2.5 pb-1 bg-[#F5F1EA] sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-[#0B1926]/25" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#0B1926]/12 bg-[#F5F1EA] px-5 sm:px-9 py-4 sm:py-5">
          <div className="text-[10.5px] font-semibold tracking-[0.2em] text-[#8E6E3A] uppercase">
            {article.category} · {article.date}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar nota jurídica"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#0B1926]/22 text-[#0B1926] transition-colors hover:bg-[#0B1926] hover:text-[#E4CFA3] cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.7} />
          </button>
        </div>

        {/* Body */}
        <article className="flex-1 overflow-y-auto px-5 sm:px-9 py-6 sm:py-9">
          <p className="text-xs text-[#52606E]">
            Por <strong className="font-semibold text-[#0B1926]">{article.author}</strong> ·{' '}
            {article.readTime}
          </p>

          <h3
            id="article-modal-title"
            className="mt-2.5 font-display text-[1.75rem] sm:text-[2.25rem] font-normal leading-[1.15] text-[#0B1926]"
          >
            {article.title}
          </h3>

          <div className="mt-5 h-px w-16 bg-[#C8A96E]" />

          <div className="mt-6 space-y-4 text-[14.5px] sm:text-[15px] leading-[1.85] text-[#32404E] font-light">
            {article.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7 border-l-2 border-[#C8A96E] bg-[#F5F1EA] p-5 sm:p-6">
            <h4 className="text-[10.5px] font-semibold tracking-[0.22em] text-[#8E6E3A] uppercase">
              Pontos de Atenção
            </h4>
            <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[#1F2C38] font-light">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#8E6E3A]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 text-[11px] leading-relaxed text-[#52606E] italic">
            Nota informativa elaborada em caráter educacional, nos termos do Provimento nº 205/2021
            da OAB. Cada situação imobiliária ou sucessória exige análise documental individualizada.
          </p>
        </article>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#0B1926]/12 bg-[#0B1926] px-5 sm:px-9 pt-4 pb-safe sm:py-5 text-[#F5F1EA]">
          <span className="text-xs text-[#F5F1EA]/75 font-light">
            Precisa avaliar a documentação do seu imóvel?
          </span>
          <a
            href={buildWhatsappUrl(
              `Olá, Dra. Juliani! Li a nota sobre ${article.whatsappTopic} no site e gostaria de agendar uma análise do meu caso.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#C8A96E] px-5 py-3 text-[11px] font-semibold tracking-[0.18em] text-[#0B1926] uppercase hover:bg-[#E4CFA3]"
          >
            <span>Agendar Análise</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.85} />
          </a>
        </div>
      </div>
    </div>
  );
}
