import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS, buildWhatsappUrl } from '../data/siteContent';
import { EditorialHeading } from './EditorialHeading';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative bg-[#F7F4EF] py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Intro Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <EditorialHeading
              eyebrow="Perguntas Frequentes"
              primary="Esclarecimentos"
              secondary="essenciais."
              subtitle="Reunimos as principais dúvidas sobre regularização de imóveis, prazos em cartório, impostos e inventários em Santa Catarina."
              theme="light"
              align="left"
            />

            <div className="mt-9 border-t border-[#1A1615]/14 pt-7">
              <p className="text-sm text-[#5C5450] font-light leading-relaxed">
                Seu caso envolve uma matrícula específica, herdeiros em outras cidades ou uma
                negociação em andamento?
              </p>
              <a
                href={buildWhatsappUrl(
                  'Olá, Dra. Juliani! Tenho uma dúvida específica sobre um imóvel/questão patrimonial e gostaria de orientação.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2.5 border border-[#1A1615] px-6 py-3.5 text-[11px] font-medium tracking-[0.2em] text-[#1A1615] uppercase transition-colors hover:bg-[#1A1615] hover:text-[#F7F4EF]"
              >
                <span>Tirar Dúvida pelo WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Right Hairline Accordion */}
          <div className="lg:col-span-7 border-t border-[#1A1615]/16">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="border-b border-[#1A1615]/16">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-start justify-between gap-6 py-6 text-left cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-sm italic text-[#6E2E2D]/80 shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-xl sm:text-[1.45rem] font-medium leading-snug text-[#1A1615] transition-colors group-hover:text-[#6E2E2D]">
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center border transition-colors ${
                        isOpen
                          ? 'border-[#6E2E2D] bg-[#6E2E2D] text-[#F7F4EF]'
                          : 'border-[#1A1615]/25 text-[#1A1615] group-hover:border-[#6E2E2D] group-hover:text-[#6E2E2D]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" strokeWidth={1.6} />
                      ) : (
                        <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-7 pl-8 sm:pl-9 pr-4 sm:pr-10">
                      <p className="text-sm sm:text-[15px] leading-[1.82] text-[#4C4541] font-light">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
