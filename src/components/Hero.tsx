import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MapPin, ShieldCheck, Star } from 'lucide-react';
import { SITE_CONFIG, buildWhatsappUrl } from '../data/siteContent';

const AUTHORITY_STRIP = [
  {
    value: '5.0 ★',
    label: 'Avaliação no Google',
    detail: 'Nota máxima em transparência e prazos',
  },
  {
    value: 'SC',
    label: 'Cartórios & Tribunais',
    detail: 'Atuação extrajudicial ágil e judicial',
  },
  {
    value: 'Litoral',
    label: 'Costa Esmeralda',
    detail: 'Porto Belo, Bombinhas, Itapema e região',
  },
  {
    value: 'Online',
    label: 'Atendimento Digital',
    detail: 'Videoconferência e WhatsApp para todo o país',
  },
];

export function Hero() {
  return (
    <section id="inicio" className="relative bg-[#F4EFE6]">
      {/* Top Cinematic Full-Bleed Costa Esmeralda Twilight Panorama */}
      <div className="relative overflow-hidden bg-[#0F1E1C] text-[#F4EFE6] pt-22 pb-12 sm:pt-30 sm:pb-20 lg:pt-36 lg:pb-28">
        <div className="absolute inset-0">
          <motion.img
            src="/images/hero-porto-belo.jpg"
            alt="Vista panorâmica ao entardecer da baía de Porto Belo e Costa Esmeralda em Santa Catarina"
            fetchPriority="high"
            decoding="async"
            initial={{ scale: 1.05 }}
            animate={{ scale: 1.0 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover object-center"
          />
          {/* Art-directed emerald-obsidian atmospheric veil — preserves twilight emerald bay & warm horizon */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(108deg, rgba(15,30,28,0.93) 0%, rgba(15,30,28,0.78) 46%, rgba(15,30,28,0.44) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(15,30,28,0.68) 0%, rgba(15,30,28,0.12) 45%, rgba(15,30,28,0.92) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            {/* Left Editorial Headline & Conversion Path */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2.5 text-[10.5px] sm:text-[11px] font-semibold tracking-[0.26em] text-[#DEC292] uppercase">
                <span className="h-1.5 w-1.5 rotate-45 bg-[#DEC292]" aria-hidden="true" />
                <span>
                  {SITE_CONFIG.regionLabel} · {SITE_CONFIG.oabLabel}
                </span>
              </div>

              <h1 className="mt-3 sm:mt-4 font-display text-[2.2rem] sm:text-5xl md:text-6xl lg:text-[3.6rem] xl:text-[4.3rem] font-normal leading-[1.03] tracking-[-0.02em] text-[#F4EFE6]">
                Patrimônio regularizado.
                <span className="block italic text-[#DEC292] mt-0.5 sm:mt-1">Família protegida.</span>
              </h1>

              {/* Mobile-First Editorial Portrait Card (Tightly framed so primary CTA sits above the 844px fold) */}
              <div className="mt-4 lg:hidden">
                <div className="mx-auto max-w-[300px] border border-[#DEC292]/40 bg-[#F4EFE6] p-1.5 shadow-[0_20px_46px_rgba(0,0,0,0.45)]">
                  <div className="relative aspect-[4/3.55] w-full overflow-hidden bg-[#C7C6C4]">
                    <img
                      src="/images/juliani-soares.jpg"
                      alt="Dra. Juliani Soares — Advogada Especialista em Direito Imobiliário, Usucapião e Regularização de Imóveis em Porto Belo/SC"
                      fetchPriority="high"
                      decoding="async"
                      className="portrait-refined h-full w-full object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0F1E1C]/85 via-[#0F1E1C]/30 to-transparent" />
                    <div className="absolute inset-x-3 bottom-3 flex items-end justify-between text-[#F4EFE6]">
                      <div>
                        <p className="font-display text-lg leading-tight font-medium">
                          {SITE_CONFIG.attorneyName}
                        </p>
                        <p className="text-[10px] tracking-[0.18em] text-[#DEC292] uppercase">
                          Direito Imobiliário · {SITE_CONFIG.oabLabel}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 bg-[#0F1E1C]/90 border border-[#DEC292]/55 px-2 py-1 text-[10px] font-semibold text-[#DEC292]">
                        <Star className="h-3 w-3 fill-[#DEC292] text-[#DEC292]" />
                        5.0
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-4 sm:mt-6 max-w-xl text-[14px] sm:text-base leading-[1.68] sm:leading-[1.78] text-[#F4EFE6]/84 font-light">
                Segurança jurídica para regularizar seu imóvel, conduzir usucapião em cartório,
                otimizar tributos e estruturar a sucessão familiar em{' '}
                <strong className="font-medium text-[#F4EFE6]">
                  Porto Belo/SC e Costa Esmeralda
                </strong>
                .
              </p>

              {/* High-Conversion Architectural CTAs */}
              <div className="mt-5 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5">
                <a
                  href={buildWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-signature inline-flex min-h-[52px] items-center justify-center gap-2.5 bg-[#DEC292] px-7 py-3.5 text-[11.5px] font-semibold tracking-[0.18em] text-[#0F1E1C] uppercase shadow-[0_14px_34px_rgba(0,0,0,0.3)] hover:bg-[#F4EFE6]"
                >
                  <span>Falar com Dra. Juliani</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.85} />
                </a>

                <a
                  href="#triagem"
                  className="btn-signature inline-flex min-h-[52px] items-center justify-center gap-2 border border-[#F4EFE6]/40 bg-[#0F1E1C]/40 backdrop-blur-xs px-6 py-3.5 text-[11.5px] font-medium tracking-[0.18em] text-[#F4EFE6] uppercase hover:border-[#DEC292] hover:text-[#DEC292]"
                >
                  <span>Fazer Triagem em 30s</span>
                  <ArrowDownRight className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                </a>
              </div>

              {/* Subtle Micro-Trust Line */}
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#F4EFE6]/72 font-light">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#DEC292]" strokeWidth={1.6} />
                  Sigilo profissional (OAB)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#DEC292]" strokeWidth={1.6} />
                  Atendimento 100% Online · Atuação em Porto Belo/SC e Região
                </span>
              </div>
            </motion.div>

            {/* Right Column (Desktop): Architectural Floating Portrait Frame of Dra. Juliani */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block lg:col-span-5"
            >
              <div className="relative mx-auto max-w-[430px]">
                {/* Sculptural bronze architectural corner lines */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-5 -right-5 left-8 bottom-8 border border-[#DEC292]/45"
                />

                {/* Travertine Gallery Frame */}
                <div className="relative bg-[#F4EFE6] p-3.5 shadow-[0_32px_80px_rgba(0,0,0,0.52)]">
                  <div className="relative aspect-[4/4.8] w-full overflow-hidden bg-[#C7C6C4]">
                    <img
                      src="/images/juliani-soares.jpg"
                      alt="Dra. Juliani Soares — Advogada Especialista em Direito Imobiliário, Usucapião e Regularização de Imóveis em Porto Belo/SC"
                      fetchPriority="high"
                      decoding="async"
                      className="portrait-refined h-full w-full object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0F1E1C]/45 via-transparent to-transparent" />
                  </div>

                  {/* Signature Caption Plate */}
                  <div className="mt-3.5 flex items-center justify-between border-t border-[#0F1E1C]/12 pt-3 px-1 text-[#0F1E1C]">
                    <div>
                      <p className="font-display text-[1.35rem] font-semibold leading-tight">
                        {SITE_CONFIG.attorneyName}
                      </p>
                      <p className="text-[10px] font-semibold tracking-[0.22em] text-[#8A693A] uppercase mt-0.5">
                        Advogada Titular · {SITE_CONFIG.oabLabel}
                      </p>
                    </div>

                    <div className="border-l border-[#0F1E1C]/12 pl-4 text-right">
                      <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F1E1C]">
                        <Star className="h-3.5 w-3.5 fill-[#B8925A] text-[#B8925A]" />
                        <span>5.0</span>
                      </div>
                      <p className="text-[9.5px] tracking-[0.18em] text-[#525E5B] uppercase">
                        Google
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Architectural Authority Strip bridging Hero to Content */}
      <div className="border-b border-[#0F1E1C]/12 bg-[#EAE2D4]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#0F1E1C]/12">
            {AUTHORITY_STRIP.map((item) => (
              <div key={item.label} className="bg-[#EAE2D4] py-5 sm:py-6 px-3.5 sm:px-6">
                <p className="font-display text-2xl sm:text-3xl font-medium text-[#0F1E1C] leading-none">
                  {item.value}
                </p>
                <p className="mt-1.5 text-[10.5px] sm:text-[11px] font-semibold tracking-[0.14em] sm:tracking-[0.16em] text-[#8A693A] uppercase">
                  {item.label}
                </p>
                <p className="mt-1 text-xs text-[#525E5B] font-light leading-snug">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
