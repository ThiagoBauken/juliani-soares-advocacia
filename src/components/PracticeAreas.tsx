import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  PRACTICE_AREAS,
  PRACTICE_CATEGORIES,
  buildWhatsappUrl,
  type PracticeArea,
  type PracticeCategory,
} from '../data/siteContent';
import { EditorialHeading } from './EditorialHeading';

interface PracticeAreasProps {
  onSelectArea: (area: PracticeArea) => void;
}

export function PracticeAreas({ onSelectArea }: PracticeAreasProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | PracticeCategory>('all');
  const [selectedId, setSelectedId] = useState<string>(PRACTICE_AREAS[0].id);

  const filteredAreas =
    activeCategory === 'all'
      ? PRACTICE_AREAS
      : PRACTICE_AREAS.filter((item) => item.category === activeCategory);

  const activeArea =
    filteredAreas.find((a) => a.id === selectedId) || filteredAreas[0] || PRACTICE_AREAS[0];

  const handleCategoryChange = (cat: 'all' | PracticeCategory) => {
    setActiveCategory(cat);
    const nextList =
      cat === 'all' ? PRACTICE_AREAS : PRACTICE_AREAS.filter((item) => item.category === cat);
    if (nextList.length > 0) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <section
      id="especialidades"
      className="relative bg-[#0F1E1C] py-16 sm:py-24 lg:py-32 text-[#F4EFE6]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-7">
          <EditorialHeading
            eyebrow="Áreas de Atuação"
            primary="Especialidades construídas"
            secondary="sobre o patrimônio dos clientes."
            theme="dark"
            align="left"
          />

          {/* Horizontal Scrollable Category Filter Tabs on Mobile / Full Visible Row on Desktop */}
          <div
            role="tablist"
            aria-label="Filtrar áreas de atuação"
            className="flex items-center gap-2.5 overflow-x-auto lg:overflow-visible lg:flex-wrap no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-1"
          >
            {PRACTICE_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`btn-signature shrink-0 min-h-[42px] px-4 text-[11px] font-semibold tracking-[0.16em] uppercase border cursor-pointer ${
                    isActive
                      ? 'border-[#DEC292] bg-[#DEC292] text-[#0F1E1C]'
                      : 'border-[#F4EFE6]/18 bg-[#162B28]/60 text-[#F4EFE6]/76 hover:border-[#DEC292]/60 hover:text-[#F4EFE6]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* DESKTOP SHOWSTOPPER: Interactive Roman-Numeral Split Index + Live Architectural Dossier Panel */}
        <div className="mt-12 hidden lg:grid lg:grid-cols-12 gap-8 items-start">
          {/* Left 5 Columns: Interactive Index */}
          <div className="lg:col-span-5 border-t border-[#F4EFE6]/14">
            {filteredAreas.map((area) => {
              const isSelected = area.id === activeArea.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setSelectedId(area.id)}
                  onMouseEnter={() => setSelectedId(area.id)}
                  className={`group flex w-full items-center justify-between gap-4 border-b border-[#F4EFE6]/14 px-5 py-5 text-left transition-all duration-250 cursor-pointer ${
                    isSelected
                      ? 'bg-[#162B28] border-l-2 border-l-[#DEC292] pl-6'
                      : 'hover:bg-[#162B28]/45 border-l-2 border-l-transparent'
                  }`}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`font-display text-xl italic shrink-0 transition-colors ${
                        isSelected ? 'text-[#DEC292]' : 'text-[#DEC292]/55 group-hover:text-[#DEC292]'
                      }`}
                    >
                      {area.roman}.
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`font-display text-[1.4rem] leading-snug transition-colors ${
                          isSelected ? 'text-[#F4EFE6]' : 'text-[#F4EFE6]/80 group-hover:text-[#F4EFE6]'
                        }`}
                      >
                        {area.title}
                      </p>
                      <p className="mt-0.5 text-[10px] tracking-[0.2em] text-[#DEC292]/70 uppercase">
                        {area.categoryLabel}
                      </p>
                      <p className="mt-1 text-xs text-[#F4EFE6]/55 font-light line-clamp-1">
                        {area.summary}
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isSelected
                        ? 'text-[#DEC292] translate-x-1'
                        : 'text-[#F4EFE6]/35 group-hover:text-[#DEC292]'
                    }`}
                    strokeWidth={1.6}
                  />
                </button>
              );
            })}
          </div>

          {/* Right 7 Columns: Live Expanded Editorial Dossier Panel */}
          <div className="lg:col-span-7 sticky top-28 border border-[#DEC292]/28 bg-[#152825] shadow-[0_28px_70px_rgba(0,0,0,0.4)] overflow-hidden">
            {/* Editorial Blueprint Banner (Nano Banana) */}
            <div className="relative h-52 w-full overflow-hidden">
              <img
                src="/images/notarial-seal-blueprint.jpg"
                alt="Planta topográfica imobiliária, régua de bronze e dossiê de regularização de imóveis e usucapião em Santa Catarina"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(15,30,28,0.22) 0%, rgba(21,40,37,0.82) 72%, rgba(21,40,37,1) 100%)',
                }}
              />
              <div className="absolute inset-x-0 bottom-0 px-8 pb-5 flex items-end justify-between gap-4">
                <div>
                  <span className="text-[10.5px] font-semibold tracking-[0.26em] text-[#DEC292] uppercase">
                    Especialidade {activeArea.roman} · {activeArea.categoryLabel}
                  </span>
                  <h3 className="mt-1.5 font-display text-3xl xl:text-[2.25rem] font-normal text-[#F4EFE6] leading-tight">
                    {activeArea.title}
                  </h3>
                </div>
                {activeArea.featured && (
                  <span className="shrink-0 border border-[#DEC292]/55 bg-[#0F1E1C]/80 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#DEC292] uppercase">
                    Frente Principal
                  </span>
                )}
              </div>
            </div>

            {/* Live Dossier Body */}
            <div className="px-8 pb-8 pt-2 space-y-6">
              <p className="text-[15px] leading-[1.8] text-[#F4EFE6]/82 font-light">
                {activeArea.overview}
              </p>

              {/* Situations */}
              <div className="border-t border-[#F4EFE6]/12 pt-5">
                <h4 className="text-[10.5px] font-semibold tracking-[0.24em] text-[#DEC292] uppercase">
                  Situações que solucionamos
                </h4>
                <ul className="mt-4 grid grid-cols-1 gap-3">
                  {activeArea.situations.map((sit) => (
                    <li key={sit} className="flex items-start gap-3 text-sm text-[#F4EFE6]/86">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-[#DEC292]/50 text-[#DEC292]">
                        <Check className="h-3 w-3" strokeWidth={2.2} />
                      </span>
                      <span className="font-light leading-relaxed">{sit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pathways + Contextual CTA */}
              <div className="border-t border-[#F4EFE6]/12 pt-5 flex flex-col xl:flex-row xl:items-center justify-between gap-5">
                <div className="flex flex-wrap gap-2">
                  {activeArea.pathways.map((p) => (
                    <span
                      key={p}
                      className="border border-[#F4EFE6]/18 bg-[#0F1E1C]/70 px-3 py-1.5 text-[11px] text-[#DEC292]"
                    >
                      {p}
                    </span>
                  ))}
                </div>

                <a
                  href={buildWhatsappUrl(
                    `Olá, Dra. Juliani! Gostaria de agendar uma consulta sobre ${activeArea.whatsappTopic}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-signature shrink-0 inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#DEC292] px-6 py-3 text-[11px] font-semibold tracking-[0.18em] text-[#0F1E1C] uppercase hover:bg-[#F4EFE6]"
                >
                  <span>Consultar {activeArea.shortTitle}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.85} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE & TABLET: Clean Scannable Architectural List Opening Native Bottom-Sheet Dossier */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 lg:hidden">
          {filteredAreas.map((area) => (
            <button
              key={area.id}
              type="button"
              onClick={() => onSelectArea(area)}
              className="btn-signature flex flex-col justify-between text-left border border-[#F4EFE6]/16 bg-[#152825] p-5 active:border-[#DEC292] cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-2xl italic text-[#DEC292]">
                    {area.roman}.
                  </span>
                  {area.featured ? (
                    <span className="border border-[#DEC292]/45 px-2 py-0.5 text-[9.5px] font-semibold tracking-[0.18em] text-[#DEC292] uppercase">
                      Destaque
                    </span>
                  ) : (
                    <span className="text-[9.5px] tracking-[0.18em] text-[#F4EFE6]/55 uppercase">
                      {area.categoryLabel.split(' ')[0]}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-[1.45rem] font-normal leading-snug text-[#F4EFE6]">
                  {area.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#F4EFE6]/74 font-light">
                  {area.summary}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#F4EFE6]/12 pt-3 text-[11px] font-semibold tracking-[0.16em] text-[#DEC292] uppercase">
                <span>Abrir dossiê completo</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
