import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { INSTITUTIONAL_PILLARS, buildWhatsappUrl } from '../data/siteContent';
import { EditorialHeading } from './EditorialHeading';

const CITIES_SERVED = [
  'Porto Belo',
  'Balneário Perequê',
  'Bombinhas',
  'Itapema',
  'Tijucas',
  'Itajaí',
  'Balneário Camboriú',
  'Atendimento 100% Online',
];

export function AboutFounder() {
  return (
    <section
      id="escritorio"
      className="relative bg-[#F5F1EA] py-16 sm:py-24 lg:py-28 border-b border-[#0B1926]/10"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Architectural Photography + Regional Coverage Plate (No duplicate portrait!) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="relative border border-[#0B1926]/14 bg-[#FCFBF8] p-2.5 sm:p-3 shadow-[0_20px_50px_rgba(11,25,38,0.08)]">
              <div className="relative aspect-[16/11] lg:aspect-[4/4.6] w-full overflow-hidden bg-[#0B1926]">
                <img
                  src="/images/institutional-architecture.jpg"
                  alt="Arquitetura institucional sólida representando a segurança jurídica da Juliani Soares Advocacia"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(11,25,38,0.12) 0%, rgba(11,25,38,0.45) 55%, rgba(11,25,38,0.92) 100%)',
                  }}
                />

                {/* Regional Presence Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-[#F5F1EA]">
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#E4CFA3] uppercase">
                    <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>Atuação Regional &amp; Digital</span>
                  </div>
                  <p className="mt-2 font-display text-xl sm:text-2xl leading-snug">
                    Vivência prática nos cartórios e prefeituras da Costa Esmeralda e Vale do
                    Itajaí.
                  </p>
                </div>
              </div>

              {/* Cities Served Strip */}
              <div className="mt-3 flex flex-wrap gap-1.5 p-1">
                {CITIES_SERVED.map((city) => (
                  <span
                    key={city}
                    className="border border-[#0B1926]/12 bg-[#F5F1EA] px-2.5 py-1 text-[10.5px] font-medium text-[#2A3948]"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative Bio (Preserving Juliani's exact authentic copy) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <EditorialHeading
              eyebrow="O Escritório"
              primary="Rigor técnico, agilidade documental e"
              secondary="profundo conhecimento regional."
              align="left"
              theme="light"
            />

            <div className="mt-6 h-px w-16 bg-[#C8A96E]" />

            <div className="mt-6 space-y-4 text-[14.5px] sm:text-[15.5px] leading-[1.82] text-[#32404E] font-light">
              <p>
                À frente do escritório, a{' '}
                <strong className="font-semibold text-[#0B1926]">Dra. Juliani Soares</strong>{' '}
                conduz pessoalmente cada caso, unindo técnica jurídica apurada à vivência prática
                nos cartórios e órgãos públicos do{' '}
                <strong className="font-semibold text-[#0B1926]">Litoral Catarinense</strong>. O
                trabalho nasce de um propósito simples: destravar burocracias que impedem famílias
                e investidores de usufruírem plenamente do seu patrimônio.
              </p>
              <p>
                De uma matrícula irregular, construção sem habite-se ou contrato de gaveta antigo a
                um inventário sensível, cada demanda recebe diagnóstico claro, prazos honestos e
                comunicação direta — para que o cliente saiba exatamente onde está e para onde vai
                o seu processo.
              </p>
            </div>

            <div className="mt-7">
              <a
                href={buildWhatsappUrl(
                  'Olá, Dra. Juliani! Li sobre a atuação do escritório em Porto Belo e gostaria de conversar sobre o meu caso.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial inline-flex min-h-[48px] items-center gap-2.5 bg-[#0B1926] px-7 py-3.5 text-[11.5px] font-semibold tracking-[0.18em] text-[#E4CFA3] uppercase hover:bg-[#162F47]"
              >
                <span>Conversar com a Dra. Juliani</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Integrated Institutional Pillars (Missão · Visão · Valores — clean, original coastal execution) */}
        <div className="mt-14 sm:mt-18 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 border-t border-[#0B1926]/14 pt-10 sm:pt-12">
          {INSTITUTIONAL_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="border-l-2 border-[#C8A96E] bg-[#FCFBF8] p-6 shadow-[0_6px_22px_rgba(11,25,38,0.03)]"
            >
              <span className="font-display text-xs font-semibold tracking-[0.24em] text-[#8E6E3A] uppercase">
                {pillar.number} · Princípio
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-medium text-[#0B1926]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-[1.72] text-[#52606E] font-light">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
