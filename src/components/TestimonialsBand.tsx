import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { SITE_CONFIG, TESTIMONIALS } from '../data/siteContent';
import { EditorialHeading } from './EditorialHeading';

export function TestimonialsBand() {
  return (
    <section
      id="avaliacoes"
      className="relative overflow-hidden bg-[#4A1E1D] py-24 sm:py-28 lg:py-32 text-[#F7F4EF]"
    >
      {/* Subtle architectural tone depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(90% 70% at 50% 0%, rgba(124,58,56,0.45) 0%, rgba(74,30,29,0.92) 70%, rgba(56,22,21,1) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <EditorialHeading
          eyebrow="Reconhecimento dos Clientes"
          primary="Avaliação 5.0 no Google ·"
          secondary="confiança comprovada."
          subtitle="Clientes em Porto Belo e no Litoral Catarinense destacam a clareza técnica, a condução pessoal e a agilidade na solução de demandas imobiliárias e familiares."
          theme="dark"
          align="center"
        />

        {/* Understated Monograph Rating Bar */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <div className="flex items-center gap-1" aria-label="Avaliação 5 de 5 estrelas">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-3.5 w-3.5 text-[#DFC99F] fill-[#DFC99F]"
                strokeWidth={1.5}
              />
            ))}
          </div>
          <span className="h-3.5 w-px bg-[#DFC99F]/35" aria-hidden="true" />
          <span className="text-[11px] font-medium tracking-[0.24em] text-[#EFE3C8] uppercase">
            Nota {SITE_CONFIG.googleRating} · Atendimento Nota Máxima
          </span>
        </div>

        {/* Editorial Pull-Quotes Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {TESTIMONIALS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex flex-col justify-between border border-[#DFC99F]/22 bg-[#361514]/55 p-8 sm:p-9"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="block font-display text-5xl leading-none text-[#D4BA8B]/70 select-none"
                >
                  “
                </span>
                <blockquote className="mt-3 font-display text-[1.4rem] sm:text-[1.5rem] italic font-normal leading-[1.45] text-[#F7F4EF]">
                  {item.quote}
                </blockquote>
              </div>

              <figcaption className="mt-8 border-t border-[#DFC99F]/18 pt-5">
                <p className="text-xs font-semibold tracking-[0.22em] text-[#EFE3C8] uppercase">
                  {item.author}
                </p>
                <p className="mt-1 text-[11px] text-[#F7F4EF]/65 font-light">{item.context}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
