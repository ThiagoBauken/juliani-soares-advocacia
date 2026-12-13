import { useState } from 'react';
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
  const [activePillar, setActivePillar] = useState(0);

  return (
    <section
      id="escritorio"
      className="relative bg-[#F4EFE6] py-16 sm:py-24 lg:py-32 border-b border-[#0F1E1C]/10"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Editorial Coastal Villa Photography (Nano Banana) + Floating Quote Plate */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-5"
          >
            <div className="relative">
              {/* Architectural Frame */}
              <div className="border border-[#0F1E1C]/12 bg-[#FBF9F5] p-2.5 sm:p-3.5 shadow-[0_24px_60px_rgba(15,30,28,0.09)]">
                <div className="relative aspect-[4/4.6] sm:aspect-[4/4.8] w-full overflow-hidden bg-[#162B28]">
                  <img
                    src="/images/coastal-villa-architecture.jpg"
                    alt="Residência contemporânea no Litoral Catarinense representando regularização de imóveis e proteção patrimonial em Porto Belo/SC"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(15,30,28,0.06) 0%, rgba(15,30,28,0.22) 55%, rgba(15,30,28,0.88) 100%)',
                    }}
                  />

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-[#F4EFE6]">
                    <p className="font-display text-xl sm:text-2xl italic leading-snug text-[#F4EFE6]">
                      “Quem não registra não é dono — transformamos pendências documentais em
                      patrimônio líquido e seguro.”
                    </p>
                    <p className="mt-2.5 text-[10px] font-semibold tracking-[0.24em] text-[#DEC292] uppercase">
                      Atuação na Costa Esmeralda · SC
                    </p>
                  </div>
                </div>

                {/* Regional Coverage Chips */}
                <div className="mt-3 pt-2 px-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#8A693A] uppercase mb-2">
                    <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>Atuação em Cartórios de SC · 100% Online</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {CITIES_SERVED.map((city) => (
                      <span
                        key={city}
                        className="border border-[#0F1E1C]/12 bg-[#F4EFE6] px-2.5 py-1 text-[10.5px] font-medium text-[#203330]"
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative Bio + Interactive Manifesto (Missão / Visão / Valores) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <EditorialHeading
              eyebrow="O Escritório & A Titular"
              primary="Rigor documental e atuação"
              secondary="pessoal sobre cada caso."
              align="left"
              theme="light"
            />

            <div className="mt-6 h-px w-16 bg-[#B8925A]" />

            <div className="mt-6 space-y-4 text-[14.5px] sm:text-[15.5px] leading-[1.82] text-[#354441] font-light">
              <p>
                À frente da{' '}
                <strong className="font-semibold text-[#0F1E1C]">Juliani Soares Advocacia</strong>,
                a Dra. Juliani conduz pessoalmente cada estratégia, unindo técnica jurídica apurada
                à vivência diária nos Tabelionatos, Cartórios de Registro de Imóveis e órgãos
                públicos de{' '}
                <strong className="font-semibold text-[#0F1E1C]">
                  Porto Belo e do Litoral Catarinense
                </strong>
                .
              </p>
              <p>
                Nosso propósito é objetivo: destravar matrículas irregulares, contratos de gaveta,
                obras sem habite-se, cobranças tributárias indevidas e inventários complexos —
                entregando clareza de prazos, economia legal e tranquilidade patrimonial para
                famílias e investidores.
              </p>
            </div>

            {/* Interactive Institutional Pillars (PWA-level institutional gravitas in an original interactive pattern) */}
            <div className="mt-9 border border-[#0F1E1C]/14 bg-[#FBF9F5]">
              <div className="grid grid-cols-3 border-b border-[#0F1E1C]/12">
                {INSTITUTIONAL_PILLARS.map((pillar, idx) => {
                  const active = activePillar === idx;
                  return (
                    <button
                      key={pillar.title}
                      type="button"
                      onClick={() => setActivePillar(idx)}
                      className={`btn-signature min-h-[48px] px-2 sm:px-3 py-3 text-center text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] sm:tracking-[0.2em] uppercase cursor-pointer border-r last:border-r-0 border-[#0F1E1C]/12 ${
                        active
                          ? 'bg-[#0F1E1C] text-[#DEC292]'
                          : 'bg-[#EAE2D4]/55 text-[#525E5B] hover:text-[#0F1E1C]'
                      }`}
                    >
                      {pillar.title}
                    </button>
                  );
                })}
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-2xl italic text-[#8A693A]">
                    {INSTITUTIONAL_PILLARS[activePillar].number}
                  </span>
                  <h3 className="font-display text-2xl text-[#0F1E1C]">
                    Nossa {INSTITUTIONAL_PILLARS[activePillar].title}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-[1.78] text-[#455350] font-light">
                  {INSTITUTIONAL_PILLARS[activePillar].text}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={buildWhatsappUrl(
                  'Olá, Dra. Juliani! Li sobre o trabalho do escritório em Porto Belo e gostaria de agendar uma conversa.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-signature inline-flex min-h-[50px] items-center gap-2.5 bg-[#0F1E1C] px-7 py-3.5 text-[11.5px] font-semibold tracking-[0.18em] text-[#DEC292] uppercase hover:bg-[#1E3A36]"
              >
                <span>Conversar com a Dra. Juliani</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>

              <a
                href="#especialidades"
                className="text-xs font-semibold tracking-[0.18em] text-[#8A693A] uppercase underline-offset-8 hover:underline"
              >
                Explorar especialidades →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
