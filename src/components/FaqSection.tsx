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
    <section id="faq" className="relative bg-[#F4EFE6] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Sticky Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <EditorialHeading
              eyebrow="Perguntas Frequentes"
              primary="Dúvidas sobre imóveis,"
              secondary="tributos e família."
              subtitle="Esclarecimentos práticos sobre usucapião em cartório, regularização em Porto Belo, inventários e planejamento sucessório."
              theme="light"
              align="left"
            />

            <div className="mt-7 border-t border-[#0F1E1C]/14 pt-6">
              <p className="text-sm text-[#525E5B] font-light leading-relaxed">
                Cada matrícula e história familiar tem particularidades. Prefere tirar sua dúvida
                diretamente com a Dra. Juliani?
              </p>
              <a
                href={buildWhatsappUrl(
                  'Olá, Dra. Juliani! Tenho uma dúvida sobre um imóvel/questão patrimonial e gostaria de orientação.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-signature mt-4 inline-flex min-h-[48px] items-center gap-2 border border-[#0F1E1C] px-6 py-3 text-[11px] font-semibold tracking-[0.18em] text-[#0F1E1C] uppercase hover:bg-[#0F1E1C] hover:text-[#DEC292]"
              >
                <span>Falar com a Dra. Juliani</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </a>
            </div>
          </div>

          {/* Right Hairline Accordion */}
          <div className="lg:col-span-7 border-t border-[#0F1E1C]/16">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="border-b border-[#0F1E1C]/16">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full min-h-[60px] items-start justify-between gap-4 sm:gap-6 py-5 text-left cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-display text-sm italic text-[#8A693A] shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-[1.28rem] sm:text-[1.48rem] font-medium leading-snug text-[#0F1E1C] transition-colors group-hover:text-[#8A693A]">
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border transition-colors ${
                        isOpen
                          ? 'border-[#0F1E1C] bg-[#0F1E1C] text-[#DEC292]'
                          : 'border-[#0F1E1C]/22 text-[#0F1E1C] group-hover:border-[#B8925A]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" strokeWidth={1.8} />
                      ) : (
                        <Plus className="h-3.5 w-3.5" strokeWidth={1.8} />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-6 pl-7 sm:pl-8 pr-2 sm:pr-10">
                      <p className="text-sm sm:text-[15px] leading-[1.82] text-[#3F4D4A] font-light">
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
