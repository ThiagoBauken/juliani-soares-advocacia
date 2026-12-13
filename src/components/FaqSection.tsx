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
    <section id="faq" className="relative bg-[#F5F1EA] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Sticky Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <EditorialHeading
              eyebrow="Perguntas Frequentes"
              primary="Dúvidas sobre imóveis,"
              secondary="tributos e família."
              subtitle="Respostas diretas para as questões mais comuns de proprietários, compradores e herdeiros em Porto Belo e no Litoral Catarinense."
              theme="light"
              align="left"
            />

            <div className="mt-7 border-t border-[#0B1926]/14 pt-6">
              <p className="text-sm text-[#52606E] font-light leading-relaxed">
                Ainda ficou com alguma dúvida sobre a documentação do seu imóvel ou processo
                familiar?
              </p>
              <a
                href={buildWhatsappUrl(
                  'Olá, Dra. Juliani! Tenho uma dúvida sobre um imóvel/questão patrimonial e gostaria de orientação.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial mt-4 inline-flex min-h-[46px] items-center gap-2 border border-[#0B1926] px-5 py-3 text-[11px] font-semibold tracking-[0.18em] text-[#0B1926] uppercase hover:bg-[#0B1926] hover:text-[#E4CFA3]"
              >
                <span>Falar com a Dra. Juliani</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
              </a>
            </div>
          </div>

          {/* Right Hairline Accordion */}
          <div className="lg:col-span-7 border-t border-[#0B1926]/16">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="border-b border-[#0B1926]/16">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full min-h-[60px] items-start justify-between gap-4 sm:gap-6 py-5 text-left cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-display text-sm italic text-[#8E6E3A] shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-[1.25rem] sm:text-[1.45rem] font-medium leading-snug text-[#0B1926] transition-colors group-hover:text-[#8E6E3A]">
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border transition-colors ${
                        isOpen
                          ? 'border-[#0B1926] bg-[#0B1926] text-[#E4CFA3]'
                          : 'border-[#0B1926]/22 text-[#0B1926] group-hover:border-[#C8A96E]'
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
                      <p className="text-sm sm:text-[15px] leading-[1.8] text-[#41505E] font-light">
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
