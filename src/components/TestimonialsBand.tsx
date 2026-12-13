import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { SITE_CONFIG, TESTIMONIALS } from '../data/siteContent';

export function TestimonialsBand() {
  return (
    <section
      id="avaliacoes"
      className="relative bg-[#EAE3D6] py-14 sm:py-20 lg:py-24 border-y border-[#0B1926]/10"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        {/* Compact Prestige Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center justify-center gap-1.5" aria-label="Avaliação 5 de 5 estrelas">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 text-[#A98445] fill-[#C8A96E]"
                strokeWidth={1.4}
              />
            ))}
          </div>

          <h2 className="mt-3 font-display text-[1.85rem] sm:text-4xl font-normal text-[#0B1926] leading-tight">
            {SITE_CONFIG.googleRating} no Google ·{' '}
            <span className="italic text-[#8E6E3A]">Atendimento Nota Máxima</span>
          </h2>

          <p className="mt-2.5 text-sm text-[#52606E] font-light">
            Clientes destacam a transparência, a rapidez e a eficácia nos processos imobiliários,
            sucessórios e de família em Porto Belo e região.
          </p>
        </div>

        {/* Mobile Horizontal Snap Carousel / Desktop 3-Column Editorial Grid */}
        <div className="mt-9 sm:mt-12 flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0">
          {TESTIMONIALS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="snap-center shrink-0 w-[84vw] max-w-[340px] md:w-auto md:max-w-none flex flex-col justify-between border border-[#0B1926]/12 bg-[#FCFBF8] p-6 sm:p-8 shadow-[0_10px_30px_rgba(11,25,38,0.04)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 text-[#C8A96E] fill-[#C8A96E]"
                        strokeWidth={1.3}
                      />
                    ))}
                  </div>
                  <span className="font-display text-3xl leading-none text-[#C8A96E]/60 select-none">
                    “
                  </span>
                </div>

                <blockquote className="mt-4 font-display text-[1.3rem] sm:text-[1.4rem] italic leading-[1.45] text-[#0B1926]">
                  {item.quote}
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-[#0B1926]/10 pt-4">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#0B1926] uppercase">
                  {item.author}
                </p>
                <p className="mt-0.5 text-[11px] text-[#52606E] font-light">{item.context}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Subtle Mobile Swipe Indicator */}
        <p className="mt-3 text-center text-[11px] tracking-[0.14em] text-[#8E6E3A] uppercase md:hidden">
          Deslize para ler todas as avaliações →
        </p>
      </div>
    </section>
  );
}
