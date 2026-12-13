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
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#141110]/75 backdrop-blur-xs p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col bg-white text-[#1A1615] shadow-2xl border border-[#1A1615]/15"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1A1615]/12 bg-[#F7F4EF] px-6 sm:px-10 py-5">
          <div className="text-[11px] font-medium tracking-[0.24em] text-[#6E2E2D] uppercase">
            {article.category} · {article.date}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar artigo"
            className="inline-flex h-9 w-9 items-center justify-center border border-[#1A1615]/25 text-[#1A1615] transition-colors hover:border-[#6E2E2D] hover:bg-[#6E2E2D] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Body */}
        <article className="flex-1 overflow-y-auto px-6 sm:px-10 py-8 sm:py-10">
          <p className="text-xs text-[#5C5450]">
            Por <strong className="font-medium text-[#1A1615]">{article.author}</strong> ·{' '}
            {article.readTime}
          </p>

          <h3
            id="article-modal-title"
            className="mt-3 font-display text-3xl sm:text-[2.35rem] font-normal leading-[1.14] text-[#1A1615]"
          >
            {article.title}
          </h3>

          <div className="mt-6 h-px w-20 bg-[#6E2E2D]" />

          <div className="mt-7 space-y-5 text-[15px] leading-[1.88] text-[#35302D] font-light">
            {article.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Key Takeaways Box */}
          <div className="mt-9 border-l-2 border-[#6E2E2D] bg-[#F7F4EF] p-6 sm:p-7">
            <h4 className="text-[11px] font-semibold tracking-[0.24em] text-[#6E2E2D] uppercase">
              Pontos de Atenção
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#2B2523] font-light">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#6E2E2D]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-8 text-[11px] leading-relaxed text-[#5C5450]/85 italic">
            Nota informativa elaborada em caráter educacional, nos termos do Provimento nº 205/2021
            da OAB. Cada situação imobiliária ou sucessória exige análise documental individualizada.
          </p>
        </article>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#1A1615]/12 bg-[#141110] px-6 sm:px-10 py-5 text-[#F7F4EF]">
          <span className="text-xs text-[#F7F4EF]/75 font-light">
            Precisa avaliar a documentação do seu imóvel?
          </span>
          <a
            href={buildWhatsappUrl(
              `Olá, Dra. Juliani! Li a nota sobre ${article.whatsappTopic} no site e gostaria de agendar uma análise do meu caso.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#D4BA8B] px-5 py-3 text-[11px] font-semibold tracking-[0.2em] text-[#141110] uppercase hover:bg-[#EFE3C8]"
          >
            <span>Agendar Análise</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </div>
  );
}
