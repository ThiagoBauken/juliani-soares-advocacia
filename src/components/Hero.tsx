import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, ShieldCheck, Star } from 'lucide-react';
import { SITE_CONFIG, buildWhatsappUrl } from '../data/siteContent';

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#0B1926] pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 text-[#F5F1EA]"
    >
      {/* Subtle Twilight Porto Belo / Costa Esmeralda Coastal Panorama Background */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-porto-belo.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center opacity-28"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(110deg, rgba(11,25,38,0.96) 0%, rgba(11,25,38,0.88) 48%, rgba(11,25,38,0.78) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,25,38,0.65) 0%, rgba(11,25,38,0.1) 45%, rgba(11,25,38,0.95) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline, Credentials & Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 text-[10.5px] sm:text-[11px] font-semibold tracking-[0.26em] text-[#C8A96E] uppercase">
              <span className="h-px w-7 bg-[#C8A96E]/80" aria-hidden="true" />
              <span>{SITE_CONFIG.regionLabel}</span>
            </div>

            {/* Monumental Headline (Preserving Juliani's core promise with elevated serif typography) */}
            <h1 className="mt-4 font-display text-[2.15rem] sm:text-5xl lg:text-[3.65rem] font-normal leading-[1.09] tracking-[-0.015em] text-[#F5F1EA]">
              Segurança jurídica para regularizar seu imóvel, proteger seu patrimônio e{' '}
              <span className="italic text-[#E4CFA3]">resguardar sua família.</span>
            </h1>

            {/* Mobile-First Compact Portrait Card right under Headline on small phones for instant human trust */}
            <div className="mt-6 lg:hidden">
              <div className="mx-auto max-w-[340px] border border-[#C8A96E]/35 bg-[#EAE3D6] p-2 shadow-[0_18px_45px_rgba(0,0,0,0.4)]">
                <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#C7C6C4]">
                  <img
                    src="/images/juliani-soares.jpg"
                    alt="Dra. Juliani Soares — Advogada Especialista em Direito Imobiliário e Patrimonial em Porto Belo/SC"
                    className="portrait-hero h-full w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1926]/80 via-[#0B1926]/25 to-transparent" />
                  <div className="absolute inset-x-3 bottom-2.5 flex items-end justify-between text-[#F5F1EA]">
                    <div>
                      <p className="font-display text-lg leading-tight font-medium">
                        {SITE_CONFIG.attorneyName}
                      </p>
                      <p className="text-[10px] tracking-[0.18em] text-[#E4CFA3] uppercase">
                        Direito Imobiliário · {SITE_CONFIG.oabLabel}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 bg-[#0B1926]/85 border border-[#C8A96E]/50 px-2 py-1 text-[10px] font-semibold text-[#E4CFA3]">
                      <Star className="h-3 w-3 fill-[#C8A96E] text-[#C8A96E]" />
                      5.0
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-5 sm:mt-6 max-w-2xl text-[14.5px] sm:text-base leading-[1.75] text-[#F5F1EA]/82 font-light">
              Atuação especializada em Direito Imobiliário, Regularização de Imóveis, Tributos e
              Direito Sucessório em Porto Belo/SC e Litoral Catarinense. Soluções ágeis para
              questões patrimoniais complexas.
            </p>

            {/* Primary & Secondary CTAs — Full-Width Thumb-Friendly on Mobile */}
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial inline-flex min-h-[52px] items-center justify-center gap-2.5 bg-[#C8A96E] px-6 sm:px-7 py-3.5 text-[11.5px] font-semibold tracking-[0.16em] text-[#0B1926] uppercase shadow-[0_12px_30px_rgba(200,169,110,0.22)] hover:bg-[#E4CFA3]"
              >
                <span>Falar com Dra. Juliani pelo WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.85} />
              </a>

              <a
                href="#especialidades"
                className="btn-editorial inline-flex min-h-[52px] items-center justify-center gap-2 border border-[#F5F1EA]/35 bg-[#12263A]/45 px-6 py-3.5 text-[11.5px] font-medium tracking-[0.16em] text-[#F5F1EA] uppercase hover:border-[#C8A96E] hover:text-[#E4CFA3]"
              >
                <span>Conhecer Especialidades</span>
              </a>
            </div>

            {/* Refined 3-Point Credential Strip (Elevating Juliani's 3 trust bullets cleanly) */}
            <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#F5F1EA]/16 pt-6">
              <div className="flex items-start gap-2.5">
                <Star
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A96E] fill-[#C8A96E]"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-xs font-semibold text-[#F5F1EA]">5.0 no Google</p>
                  <p className="text-[11.5px] text-[#F5F1EA]/68 font-light">
                    Atendimento nota máxima
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A96E]"
                  strokeWidth={1.6}
                />
                <div>
                  <p className="text-xs font-semibold text-[#F5F1EA]">Regularização &amp; Usucapião</p>
                  <p className="text-[11.5px] text-[#F5F1EA]/68 font-light">
                    Especialista em cartórios de SC
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A96E]" strokeWidth={1.6} />
                <div>
                  <p className="text-xs font-semibold text-[#F5F1EA]">Presencial &amp; Online</p>
                  <p className="text-[11.5px] text-[#F5F1EA]/68 font-light">
                    Centro de Porto Belo e todo o país
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column (Desktop): Art-Directed Editorial Portrait of Dra. Juliani Soares */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[445px]">
              {/* Architectural offset champagne hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 -right-4 left-6 bottom-6 border border-[#C8A96E]/45"
              />

              {/* Warm Limestone Museum Mat harmonizing her studio portrait seamlessly against deep navy */}
              <div className="relative bg-[#EAE3D6] p-3.5 shadow-[0_28px_70px_rgba(0,0,0,0.5)]">
                <div className="relative aspect-[4/4.85] w-full overflow-hidden bg-[#C7C6C4]">
                  <img
                    src="/images/juliani-soares.jpg"
                    alt="Retrato da Dra. Juliani Soares, advogada titular em Porto Belo/SC"
                    className="portrait-hero h-full w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1926]/45 via-transparent to-transparent" />
                </div>

                {/* Engraved Editorial Plate */}
                <div className="mt-3.5 flex items-center justify-between border-t border-[#0B1926]/14 pt-3 px-1 text-[#0B1926]">
                  <div>
                    <p className="font-display text-xl font-semibold leading-tight">
                      {SITE_CONFIG.attorneyName}
                    </p>
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8E6E3A] uppercase mt-0.5">
                      Advogada Titular · {SITE_CONFIG.oabLabel}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1926]">
                      <Star className="h-3.5 w-3.5 fill-[#C8A96E] text-[#C8A96E]" />
                      <span>5.0</span>
                    </div>
                    <p className="text-[9.5px] tracking-[0.16em] text-[#52606E] uppercase">
                      Google
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
