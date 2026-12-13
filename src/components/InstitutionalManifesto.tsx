import { motion } from 'framer-motion';
import { INSTITUTIONAL_PILLARS } from '../data/siteContent';
import { EditorialHeading } from './EditorialHeading';

export function InstitutionalManifesto() {
  return (
    <section className="relative overflow-hidden bg-[#141110] py-24 sm:py-28 lg:py-32">
      {/* Moody Monumental Travertine Architecture Backdrop (PWA-inspired gravitas) */}
      <div className="absolute inset-0">
        <img
          src="/images/institutional-architecture.jpg"
          alt="Arquitetura institucional clássica em pedra travertino ao entardecer"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,17,16,0.90) 0%, rgba(28,20,19,0.78) 50%, rgba(20,17,16,0.93) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <EditorialHeading
          eyebrow="Princípios Institucionais"
          primary="Compromisso com a"
          secondary="excelência patrimonial."
          subtitle="Estruturada para atender proprietários, famílias e investidores com altíssima credibilidade, a Juliani Soares Advocacia alia prevenção de riscos, precisão documental e condução resolutiva em cada etapa."
          theme="dark"
          align="center"
        />

        {/* Symmetrical 3-Column Missão · Visão · Valores */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {INSTITUTIONAL_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="border-t border-[#D4BA8B]/40 pt-7 text-center md:text-left"
            >
              <span className="font-display text-sm tracking-[0.26em] text-[#D4BA8B] uppercase">
                {pillar.number}
              </span>
              <h3 className="mt-2 font-display text-3xl sm:text-[2.15rem] font-normal text-[#F7F4EF]">
                {pillar.title}
              </h3>
              <p className="mt-4 text-sm leading-[1.8] text-[#F7F4EF]/76 font-light">
                {pillar.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
