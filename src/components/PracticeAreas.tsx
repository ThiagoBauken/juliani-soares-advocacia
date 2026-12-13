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
      id="especialidades"
      className="relative bg-[#FCFBF8] architectural-surface py-16 sm:py-24 lg:py-28 border-b border-[#0B1926]/10"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <EditorialHeading
          eyebrow="Áreas de Atuação"
          primary="Especialidades construídas sobre"
          secondary="o patrimônio dos nossos clientes."
          subtitle="Toque em qualquer especialidade para consultar as situações atendidas, os caminhos em cartório ou judiciais e falar diretamente com a Dra. Juliani."
          theme="light"
          align="center"
        />

        {/* Mobile-Friendly Horizontal Scrollable Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filtrar áreas de atuação"
          className="mt-9 sm:mt-11 flex items-center sm:justify-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-1"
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
                className={`btn-editorial shrink-0 min-h-[42px] px-4 sm:px-5 text-[11px] font-semibold tracking-[0.16em] uppercase border cursor-pointer ${
                  isActive
                    ? 'border-[#0B1926] bg-[#0B1926] text-[#E4CFA3]'
                    : 'border-[#0B1926]/18 bg-[#F5F1EA] text-[#52606E] hover:border-[#C8A96E] hover:text-[#0B1926]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Architectural Practice Grid */}
        <div className="mt-8 sm:mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#0B1926]/14 bg-[#FCFBF8]">
          {filteredAreas.map((area, idx) => (
            <motion.button
              key={area.id}
              type="button"
              onClick={() => onSelectArea(area)}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: idx * 0.03 }}
              className="group relative flex flex-col justify-between text-left border-r border-b border-[#0B1926]/14 bg-[#FCFBF8] p-6 sm:p-7 transition-all duration-300 hover:bg-[#0B1926] hover:text-[#F5F1EA] active:bg-[#0B1926] active:text-[#F5F1EA] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96E]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-2xl italic text-[#8E6E3A] transition-colors group-hover:text-[#E4CFA3]">
                    {area.roman}.
                  </span>
                  {area.featured ? (
                    <span className="border border-[#C8A96E]/60 bg-[#F5F1EA] px-2.5 py-0.5 text-[9.5px] font-semibold tracking-[0.18em] text-[#8E6E3A] uppercase transition-colors group-hover:bg-[#12263A] group-hover:text-[#E4CFA3]">
                      Mais Procurada
                    </span>
                  ) : (
                    <span className="text-[9.5px] font-medium tracking-[0.18em] text-[#52606E]/80 uppercase transition-colors group-hover:text-[#F5F1EA]/60">
                      {area.categoryLabel.split(' ')[0]}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 sm:mt-5 font-display text-[1.45rem] sm:text-[1.55rem] font-medium leading-[1.18] text-[#0B1926] transition-colors group-hover:text-[#F5F1EA]">
                  {area.title}
                </h3>

                <p className="mt-3 text-[13.5px] leading-[1.68] text-[#52606E] font-light transition-colors group-hover:text-[#F5F1EA]/78">
                  {area.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#0B1926]/10 pt-3.5 text-[11px] font-semibold tracking-[0.16em] text-[#8E6E3A] uppercase transition-colors group-hover:border-[#F5F1EA]/15 group-hover:text-[#E4CFA3]">
                <span>Ver escopo detalhado</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
