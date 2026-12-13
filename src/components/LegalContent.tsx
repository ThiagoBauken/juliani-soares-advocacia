import { motion } from 'framer-motion';
import { ArrowRight, BookOpen } from 'lucide-react';
import { LEGAL_ARTICLES, type LegalArticle } from '../data/siteContent';
import { EditorialHeading } from './EditorialHeading';

interface LegalContentProps {
  onSelectArticle: (article: LegalArticle) => void;
}

export function LegalContent({ onSelectArticle }: LegalContentProps) {
  return (
    <section
      id="conteudo"
      className="relative bg-[#EAE2D4] py-16 sm:py-24 lg:py-28 border-b border-[#0F1E1C]/10"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <EditorialHeading
          eyebrow="Publicações & Notas Técnicas"
          primary="Conteúdo jurídico para"
          secondary="decisões patrimoniais seguras."
          subtitle="Artigos informativos sobre usucapião em cartório, impostos imobiliários e regularização de imóveis no Litoral Catarinense, conforme o Provimento nº 205/2021 da OAB."
          theme="light"
          align="center"
        />

        {/* Editorial 3-Column Journal Grid (Distinct from PWA's plain list!) */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {LEGAL_ARTICLES.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group flex flex-col justify-between border border-[#0F1E1C]/12 bg-[#FBF9F5] p-6 sm:p-8 shadow-[0_12px_34px_rgba(15,30,28,0.05)] transition-colors hover:border-[#B8925A]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#0F1E1C]/10 pb-3.5 text-[10.5px] font-semibold tracking-[0.2em] uppercase">
                  <span className="text-[#8A693A]">{article.category}</span>
                  <span className="text-[#525E5B]/80 font-normal">{article.readTime}</span>
                </div>

                <p className="mt-4 text-xs text-[#525E5B]">
                  {article.date} · Por {article.author}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="mt-2.5 text-left cursor-pointer focus:outline-none"
                >
                  <h3 className="font-display text-[1.5rem] sm:text-[1.65rem] font-medium leading-[1.2] text-[#0F1E1C] transition-colors group-hover:text-[#8A693A]">
                    {article.title}
                  </h3>
                </button>

                <p className="mt-3.5 text-sm leading-[1.75] text-[#525E5B] font-light">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-7 pt-4 border-t border-[#0F1E1C]/10">
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="btn-signature inline-flex min-h-[42px] items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#0F1E1C] uppercase group-hover:text-[#8A693A] cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#8A693A]" strokeWidth={1.7} />
                  <span>Ler nota completa</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.7}
                  />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
