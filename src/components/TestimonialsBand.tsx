import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { SITE_CONFIG, TESTIMONIALS } from '../data/siteContent';
import { EditorialHeading } from './EditorialHeading';

export function TestimonialsBand() {
  return (
    <section
      id="avaliacoes"
      className="relative overflow-hidden bg-[#162B28] py-16 sm:py-24 lg:py-28 text-[#F4EFE6]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(85% 65% at 50% 0%, rgba(36,68,62,0.5) 0%, rgba(22,43,40,0.94) 68%, rgba(15,30,28,1) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <EditorialHeading
          eyebrow="Reconhecimento dos Clientes"
          primary="Avaliação 5.0 no Google ·"
          secondary="confiança comprovada."
          subtitle="Clientes em Porto Belo e no Litoral Catarinense destacam a transparência técnica, a rapidez em cartório e o atendimento humano da Dra. Juliani."
          theme="dark"
          align="center"
        />

        <div className="mt-6 flex items-center justify-center gap-3">
          <div className="flex items-center gap-1" aria-label="Avaliação 5 de 5 estrelas">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-3.5 w-3.5 text-[#DEC292] fill-[#DEC292]"
                strokeWidth={1.4}
              />
            ))}
          </div>
          <span className="h-3.5 w-px bg-[#DEC292]/35" aria-hidden="true" />
          <span className="text-[11px] font-semibold tracking-[0.22em] text-[#DEC292] uppercase">
            Nota {SITE_CONFIG.googleRating} · Atendimento Nota Máxima
          </span>
        </div>

        {/* Mobile Horizontal Snap Carousel / Desktop 3-Column Gallery */}
        <div className="mt-10 sm:mt-14 flex md:grid md:grid-cols-3 gap-5 lg:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0">
          {TESTIMONIALS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="snap-center shrink-0 w-[84vw] max-w-[340px] md:w-auto md:max-w-none flex flex-col justify-between border border-[#DEC292]/24 bg-[#0F1E1C]/70 p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 text-[#DEC292] fill-[#DEC292]"
                        strokeWidth={1.3}
                      />
                    ))}
                  </div>
                  <span className="font-display text-4xl leading-none text-[#DEC292]/55 select-none">
                    “
                  </span>
                </div>

                <blockquote className="mt-4 font-display text-[1.35rem] sm:text-[1.48rem] italic font-normal leading-[1.45] text-[#F4EFE6]">
                  {item.quote}
                </blockquote>
              </div>

              <figcaption className="mt-7 border-t border-[#DEC292]/18 pt-4">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#DEC292] uppercase">
                  {item.author}
                </p>
                <p className="mt-1 text-xs text-[#F4EFE6]/65 font-light">{item.context}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <p className="mt-3 text-center text-[11px] tracking-[0.16em] text-[#DEC292]/80 uppercase md:hidden">
          Deslize para ler todas as avaliações →
        </p>
      </div>
    </section>
  );
}
