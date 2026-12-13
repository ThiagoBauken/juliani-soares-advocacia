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
      className="relative bg-white py-24 sm:py-28 lg:py-36 border-b border-[#1A1615]/10"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 lg:px-12">
        <EditorialHeading
          eyebrow="Publicações & Notas Técnicas"
          primary="Nosso"
          secondary="Conteúdo"
          subtitle="Análises informativas sobre regularização imobiliária, tributos e planejamento sucessório no Litoral Catarinense, redigidas em conformidade com o Provimento nº 205/2021 da OAB."
          theme="light"
          align="center"
        />

        {/* Print-Editorial Monograph List (Direct Homage to PWA's Nosso Conteúdo) */}
        <div className="mt-16 divide-y divide-[#1A1615]/14 border-y border-[#1A1615]/14">
          {LEGAL_ARTICLES.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group py-9 sm:py-11 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              {/* Meta Column */}
              <div className="lg:col-span-3 space-y-1.5">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6E2E2D] uppercase">
                  {article.category}
                </p>
                <p className="text-xs text-[#5C5450]">
                  {article.date} · {article.readTime}
                </p>
                <p className="text-xs text-[#5C5450]/80">Por {article.author}</p>
              </div>

              {/* Headline & Excerpt */}
              <div className="lg:col-span-6">
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="text-left cursor-pointer focus:outline-none"
                >
                  <h3 className="font-display text-2xl sm:text-[1.85rem] font-medium leading-[1.2] text-[#1A1615] transition-colors group-hover:text-[#6E2E2D]">
                    {article.title}
                  </h3>
                </button>
                <p className="mt-3 text-sm leading-[1.78] text-[#5C5450] font-light">
                  {article.excerpt}
                </p>
              </div>

              {/* Sharp Outlined Action Button */}
              <div className="lg:col-span-3 flex lg:justify-end lg:pt-2">
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="btn-architectural inline-flex items-center gap-2.5 border border-[#6E2E2D] px-6 py-3 text-[11px] font-medium tracking-[0.2em] text-[#6E2E2D] uppercase hover:bg-[#6E2E2D] hover:text-white cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>Ler Nota</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.6}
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
