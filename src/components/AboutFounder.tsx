import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG, buildWhatsappUrl } from '../data/siteContent';
import { EditorialHeading } from './EditorialHeading';

const HIGHLIGHTS = [
  {
    label: 'Condução Direta',
    detail: 'Cada processo é acompanhado pessoalmente pela Dra. Juliani, sem repasses impessoais.',
  },
  {
    label: 'Vivência Cartorária',
    detail: 'Domínio prático dos trâmites em Tabelionatos e Registros de Imóveis do Litoral de SC.',
  },
  {
    label: 'Clareza de Prazos',
    detail: 'Diagnóstico honesto desde a primeira reunião, com comunicação direta em cada etapa.',
  },
];

export function AboutFounder() {
  return (
    <section id="escritorio" className="relative bg-[#F7F4EF] py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left Column: Curated Executive Portrait of Dra. Juliani Soares (used ONCE, framed like an editorial gallery print) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[440px]">
              {/* Subtle architectural offset frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 -left-4 right-5 bottom-5 border border-[#6E2E2D]/30"
              />
              {/* Museum Mat Container */}
              <div className="relative bg-[#EDE8DF] p-3 sm:p-4 border border-[#1A1615]/10 shadow-[0_24px_60px_rgba(20,17,16,0.08)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#C7C6C4]">
                  <img
                    src="/images/juliani-soares.jpg"
                    alt="Retrato profissional da Dra. Juliani Soares, advogada titular em Porto Belo/SC"
                    className="portrait-editorial h-full w-full object-cover object-top"
                  />
                  {/* Delicate bottom tonal gradient for editorial plate integration */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#141110]/55 via-[#141110]/15 to-transparent" />
                </div>

                {/* Engraved Nameplate */}
                <div className="mt-4 flex items-center justify-between border-t border-[#1A1615]/12 pt-3.5 px-1">
                  <div>
                    <p className="font-display text-lg font-medium tracking-[0.04em] text-[#1A1615]">
                      {SITE_CONFIG.attorneyName}
                    </p>
                    <p className="text-[10px] font-medium tracking-[0.22em] text-[#6E2E2D] uppercase">
                      Advogada Titular · {SITE_CONFIG.oabLabel}
                    </p>
                  </div>
                  <span className="font-display text-xl italic text-[#6E2E2D]/70">JS</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <EditorialHeading
              eyebrow="O Escritório & A Titular"
              primary="Rigor técnico e atuação"
              secondary="sobre o patrimônio real."
              align="left"
              theme="light"
            />

            <div className="mt-7 h-px w-20 bg-[#6E2E2D]" />

            <div className="mt-7 space-y-5 text-[15px] sm:text-base leading-[1.82] text-[#3F3936] font-light">
              <p>
                À frente da{' '}
                <strong className="font-medium text-[#1A1615]">Juliani Soares Advocacia</strong>,
                a Dra. Juliani conduz pessoalmente cada demanda, unindo técnica jurídica apurada à
                vivência prática nos cartórios, tabelionatos e órgãos públicos de{' '}
                <strong className="font-medium text-[#1A1615]">
                  Porto Belo e do Litoral Catarinense
                </strong>
                .
              </p>
              <p>
                O escritório nasce de um propósito claro: destravar burocracias registrais e
                tributárias que impedem famílias e investidores de usufruírem, negociarem ou
                transmitirem seu patrimônio com plena segurança jurídica.
              </p>
              <p>
                De uma matrícula irregular ou contrato de gaveta antigo a um inventário familiar
                sensível, cada caso recebe diagnóstico objetivo, estratégia personalizada — sempre
                priorizando a celeridade extrajudicial quando possível — e transparência total em
                cada etapa.
              </p>
            </div>

            {/* 3-Column Editorial Pillars */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#1A1615]/14 pt-8">
              {HIGHLIGHTS.map((item) => (
                <div key={item.label}>
                  <h3 className="font-display text-xl font-medium text-[#1A1615]">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C5450]">{item.detail}</p>
                </div>
              ))}
            </div>

            {/* Architectural CTA */}
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href={buildWhatsappUrl(
                  'Olá, Dra. Juliani! Li sobre o trabalho do escritório e gostaria de agendar uma conversa sobre o meu caso.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-architectural inline-flex items-center gap-3 bg-[#1A1615] px-7 py-4 text-xs font-medium tracking-[0.2em] text-[#F7F4EF] uppercase hover:bg-[#6E2E2D]"
              >
                <span>Conversar com a Dra. Juliani</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </a>

              <a
                href="#metodo"
                className="text-xs font-medium tracking-[0.2em] text-[#6E2E2D] uppercase underline-offset-8 hover:underline"
              >
                Ver como conduzimos cada caso
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
