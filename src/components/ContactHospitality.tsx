import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG, buildWhatsappUrl } from '../data/siteContent';

export function ContactHospitality() {
  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-[#141110] py-20 sm:py-24 lg:py-28 text-[#F7F4EF]"
    >
      {/* Full-Bleed Private-Client Hospitality Desk Backdrop (Elevated Homage to PWA's Contact Strip) */}
      <div className="absolute inset-0">
        <img
          src="/images/hospitality-desk.jpg"
          alt="Mesa executiva de atendimento do escritório com xícara de café em porcelana e dossiê jurídico"
          className="h-full w-full object-cover object-center opacity-50"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,17,16,0.88) 0%, rgba(28,18,17,0.78) 50%, rgba(20,17,16,0.92) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Top Architectural Hairline (PWA Signature Motif) */}
        <div className="border-y border-[#F7F4EF]/35 py-12 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Address, Phone, Email & Hours */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-[11px] font-medium tracking-[0.28em] text-[#D4BA8B] uppercase">
                  Atendimento Presencial &amp; Online
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.1] text-[#F7F4EF]">
                  Visite nosso escritório no{' '}
                  <span className="italic text-[#DFC99F]">Centro de Porto Belo.</span>
                </h2>
              </div>

              <div className="space-y-4 pt-2 text-sm text-[#F7F4EF]/82 font-light">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#D4BA8B]" strokeWidth={1.5} />
                  <div>
                    <p className="font-normal text-[#F7F4EF]">{SITE_CONFIG.addressLine1}</p>
                    <p className="text-[#F7F4EF]/70">{SITE_CONFIG.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#D4BA8B]" strokeWidth={1.5} />
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="hover:text-[#DFC99F] transition-colors"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#D4BA8B]" strokeWidth={1.5} />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="hover:text-[#DFC99F] transition-colors"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-[#D4BA8B]" strokeWidth={1.5} />
                  <div className="space-y-0.5 text-xs text-[#F7F4EF]/75">
                    {SITE_CONFIG.officeHours.map((slot) => (
                      <p key={slot.days}>
                        <span className="text-[#EFE3C8] font-medium">{slot.days}:</span>{' '}
                        {slot.hours}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dual Architectural Action Buttons (Replaces PWA's bright green with luxury cohesion) */}
              <div className="pt-3 flex flex-col sm:flex-row gap-3.5">
                <a
                  href={buildWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-architectural inline-flex items-center justify-center gap-2.5 bg-[#D4BA8B] px-6 py-4 text-[11px] font-semibold tracking-[0.2em] text-[#141110] uppercase hover:bg-[#EFE3C8]"
                >
                  <span>Agendar via WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </a>

                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-architectural inline-flex items-center justify-center gap-2.5 border border-[#F7F4EF]/55 px-6 py-4 text-[11px] font-medium tracking-[0.2em] text-[#F7F4EF] uppercase hover:border-[#D4BA8B] hover:text-[#DFC99F]"
                >
                  <span>Como Chegar</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </div>
            </div>

            {/* Right Column: Framed Interactive Google Map */}
            <div className="lg:col-span-7">
              <div className="border border-[#D4BA8B]/35 bg-[#1C1817]/90 p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#241E1D]">
                  <iframe
                    title="Mapa do escritório Juliani Soares Advocacia em Porto Belo/SC"
                    src={SITE_CONFIG.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0 grayscale-[35%] contrast-[1.05]"
                    allowFullScreen
                  />
                </div>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-2 py-1 text-[11px] text-[#F7F4EF]/65">
                  <span>Centro de Porto Belo · Fácil acesso pela Costa Esmeralda</span>
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#DFC99F] hover:underline underline-offset-4"
                  >
                    Abrir no Google Maps →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
