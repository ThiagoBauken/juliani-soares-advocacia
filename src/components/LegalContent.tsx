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
      className="relative bg-white py-16 sm:py-24 lg:py-28 border-b border-[#0B1926]/10"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-10">
        <EditorialHeading
          eyebrow="Publicações & Notas Técnicas"
          primary="Conteúdo jurídico"
          secondary="para decisões seguras."
          subtitle="Orientações informativas sobre usucapião em cartório, impostos imobiliários e regularização de imóveis em Santa Catarina, conforme o Provimento nº 205/2021 da OAB."
          theme="light"
          align="center"
        />

        {/* Editorial Monograph List */}
        <div className="mt-10 sm:mt-14 divide-y divide-[#0B1926]/12 border-y border-[#0B1926]/12">
          {LEGAL_ARTICLES.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-start"
            >
              <div className="lg:col-span-3 flex flex-wrap lg:flex-col items-center lg:items-start gap-x-3 gap-y-1">
                <p className="text-[10.5px] font-semibold tracking-[0.2em] text-[#8E6E3A] uppercase">
                  {article.category}
                </p>
                <p className="text-xs text-[#52606E]">
                  {article.date} · {article.readTime}
                </p>
                <p className="hidden lg:block text-xs text-[#52606E]/80">Por {article.author}</p>
              </div>

              <div className="lg:col-span-6">
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="text-left cursor-pointer focus:outline-none"
                >
                  <h3 className="font-display text-[1.45rem] sm:text-[1.75rem] font-medium leading-[1.2] text-[#0B1926] transition-colors group-hover:text-[#8E6E3A]">
                    {article.title}
                  </h3>
                </button>
                <p className="mt-2.5 text-sm leading-[1.75] text-[#52606E] font-light">
                  {article.excerpt}
                </p>
              </div>

              <div className="lg:col-span-3 flex lg:justify-end pt-1">
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="btn-editorial inline-flex min-h-[44px] items-center gap-2 border border-[#0B1926]/25 px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#0B1926] uppercase hover:border-[#0B1926] hover:bg-[#0B1926] hover:text-[#E4CFA3] cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>Ler Nota</span>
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
