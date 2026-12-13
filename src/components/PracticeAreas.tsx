import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  PRACTICE_AREAS,
  PRACTICE_CATEGORIES,
  type PracticeArea,
  type PracticeCategory,
} from '../data/siteContent';
import { EditorialHeading } from './EditorialHeading';

interface PracticeAreasProps {
  onSelectArea: (area: PracticeArea) => void;
}

export function PracticeAreas({ onSelectArea }: PracticeAreasProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | PracticeCategory>('all');

  const filteredAreas =
    activeCategory === 'all'
      ? PRACTICE_AREAS
      : PRACTICE_AREAS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="atuacao"
      className="relative bg-[#F7F4EF] architectural-grid-light py-24 sm:py-28 lg:py-36 border-b border-[#1A1615]/10"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <EditorialHeading
          eyebrow="Áreas de Atuação"
          primary="Especialidades construídas"
          secondary="sobre o patrimônio dos clientes."
          subtitle="Selecione uma área abaixo para visualizar as situações atendidas, os caminhos extrajudiciais e judiciais cabíveis e solicitar uma triagem personalizada."
          theme="light"
          align="center"
        />

        {/* Refined Architectural Category Tabs */}
        <div
          role="tablist"
          aria-label="Filtrar áreas de atuação"
          className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-b border-[#1A1615]/12 pb-4"
        >
          {PRACTICE_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative pb-3 text-xs font-medium tracking-[0.2em] uppercase transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#6E2E2D]'
                    : 'text-[#5C5450] hover:text-[#1A1615]'
                }`}
              >
                {cat.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#6E2E2D]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Architectural Ledger Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#1A1615]/14 bg-[#F7F4EF]/85">
          {filteredAreas.map((area, idx) => (
            <motion.button
              key={area.id}
              type="button"
              onClick={() => onSelectArea(area)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: idx * 0.04 }}
              className="group relative flex flex-col justify-between text-left border-r border-b border-[#1A1615]/14 bg-[#FAF8F4]/90 p-7 sm:p-8 transition-all duration-300 hover:bg-[#141110] hover:text-[#F7F4EF] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6E2E2D]"
            >
              {/* Top Bar: Roman Numeral + Category */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-2xl italic text-[#6E2E2D] transition-colors group-hover:text-[#D4BA8B]">
                    {area.roman}.
                  </span>
                  {area.featured ? (
                    <span className="border border-[#6E2E2D]/35 px-2.5 py-0.5 text-[9px] font-medium tracking-[0.2em] text-[#6E2E2D] uppercase transition-colors group-hover:border-[#D4BA8B]/50 group-hover:text-[#DFC99F]">
                      Destaque
                    </span>
                  ) : (
                    <span className="text-[9px] font-medium tracking-[0.2em] text-[#5C5450]/80 uppercase transition-colors group-hover:text-[#F7F4EF]/55">
                      {area.categoryLabel.split(' ')[0]}
                    </span>
                  )}
                </div>

                <h3 className="mt-6 font-display text-[1.6rem] font-medium leading-[1.18] text-[#1A1615] transition-colors group-hover:text-[#F7F4EF]">
                  {area.title}
                </h3>

                <p className="mt-3.5 text-[13.5px] leading-[1.7] text-[#5C5450] font-light transition-colors group-hover:text-[#F7F4EF]/75">
                  {area.summary}
                </p>
              </div>

              {/* Bottom Trigger */}
              <div className="mt-8 flex items-center justify-between border-t border-[#1A1615]/10 pt-4 text-[11px] font-medium tracking-[0.18em] text-[#6E2E2D] uppercase transition-colors group-hover:border-[#F7F4EF]/15 group-hover:text-[#DFC99F]">
                <span>Ver escopo detalhado</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.6}
                />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
