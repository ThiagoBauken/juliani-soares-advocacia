import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, MapPin, ShieldCheck, Star } from 'lucide-react';
import { SITE_CONFIG, buildWhatsappUrl } from '../data/siteContent';

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen min-h-[760px] w-full overflow-hidden bg-[#141110] flex flex-col justify-end"
    >
      {/* Full-bleed Twilight Coastal Panorama of Porto Belo / Costa Esmeralda */}
      <div className="absolute inset-0">
        <motion.img
          src="/images/hero-porto-belo.jpg"
          alt="Vista panorâmica ao entardecer da baía de Porto Belo e Costa Esmeralda em Santa Catarina"
          initial={{ scale: 1.06 }}
          animate={{ scale: 1.0 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover object-center"
        />
        {/* Art-directed dark obsidian-bordeaux vignette preserving twilight emerald & golden harbor glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,17,16,0.72) 0%, rgba(20,17,16,0.28) 38%, rgba(20,17,16,0.68) 72%, rgba(20,17,16,0.94) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(20,17,16,0.82) 0%, rgba(20,17,16,0.45) 48%, rgba(20,17,16,0.18) 100%)',
          }}
        />
      </div>

      {/* Main Hero Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 pt-44 pb-12 sm:pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left Monumental Editorial Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <div className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] text-[#D4BA8B] uppercase">
              <span className="h-px w-10 bg-[#D4BA8B]/75" aria-hidden="true" />
              <span>
                {SITE_CONFIG.regionLabel} · {SITE_CONFIG.oabLabel}
              </span>
            </div>

            <h1 className="mt-5 font-display text-[2.5rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-normal leading-[1.06] tracking-[-0.015em] text-[#F7F4EF]">
              Segurança jurídica para regularizar seu imóvel, proteger seu patrimônio e{' '}
              <span className="italic text-[#DFC99F]">resguardar sua família.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-[#F7F4EF]/82 font-light">
              Atuação boutique em Direito Imobiliário, Regularização de Imóveis, Usucapião,
              Tributos Imobiliários e Direito Sucessório em Porto Belo/SC e Litoral Catarinense.
              Rigor documental e condução pessoal em questões patrimoniais complexas.
            </p>

            {/* Architectural Sharp-Cornered CTAs */}
            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-architectural inline-flex items-center justify-center gap-3 bg-[#D4BA8B] px-7 py-4 text-xs font-semibold tracking-[0.2em] text-[#141110] uppercase hover:bg-[#EFE3C8]"
              >
                <span>Falar com a Dra. Juliani</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>

              <a
                href="#atuacao"
                className="btn-architectural inline-flex items-center justify-center gap-3 border border-[#F7F4EF]/45 bg-[#141110]/30 backdrop-blur-xs px-7 py-4 text-xs font-medium tracking-[0.2em] text-[#F7F4EF] uppercase hover:border-[#D4BA8B] hover:text-[#DFC99F]"
              >
                <span>Explorar Áreas de Atuação</span>
              </a>
            </div>
          </motion.div>

          {/* Right Quiet-Luxury Credential Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 lg:pl-6"
          >
            <div className="border-t border-[#F7F4EF]/25 pt-6 space-y-5 bg-[#141110]/35 backdrop-blur-[2px] p-6 lg:bg-transparent lg:backdrop-blur-none lg:p-0 lg:pt-6">
              <div className="flex items-start gap-3.5">
                <Star
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D4BA8B] fill-[#D4BA8B]"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] text-[#F7F4EF] uppercase">
                    Avaliação 5.0 no Google
                  </p>
                  <p className="mt-0.5 text-xs text-[#F7F4EF]/68 font-light">
                    Atendimento nota máxima em transparência e resolutividade.
                  </p>
                </div>
              </div>

              <div className="h-px bg-[#F7F4EF]/12" />

              <div className="flex items-start gap-3.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D4BA8B]"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] text-[#F7F4EF] uppercase">
                    Especialista em Cartórios de SC
                  </p>
                  <p className="mt-0.5 text-xs text-[#F7F4EF]/68 font-light">
                    Usucapião, adjudicação, inventário extrajudicial e matrículas.
                  </p>
                </div>
              </div>

              <div className="h-px bg-[#F7F4EF]/12" />

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4BA8B]" strokeWidth={1.5} />
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] text-[#F7F4EF] uppercase">
                    Presencial &amp; Online
                  </p>
                  <p className="mt-0.5 text-xs text-[#F7F4EF]/68 font-light">
                    Sede no Centro de Porto Belo e assessoria digital para todo o país.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Architectural Hairline & Scroll Cue */}
        <div className="mt-12 lg:mt-16 border-t border-[#F7F4EF]/20 pt-5 flex items-center justify-between text-[11px] tracking-[0.22em] text-[#F7F4EF]/60 uppercase">
          <span className="hidden sm:inline">
            Direito Imobiliário · Regularização · Planejamento Patrimonial · Sucessões
          </span>
          <span className="sm:hidden">Porto Belo · SC</span>
          <a
            href="#escritorio"
            className="inline-flex items-center gap-2 text-[#DFC99F] hover:text-[#F7F4EF] transition-colors"
          >
            <span>Conheça o Escritório</span>
            <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}
