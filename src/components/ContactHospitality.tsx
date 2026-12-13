import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG, buildWhatsappUrl } from '../data/siteContent';

export function ContactHospitality() {
  return (
    <section
      id="localizacao"
      className="relative overflow-hidden bg-[#0B1926] py-16 sm:py-22 lg:py-26 text-[#F5F1EA]"
    >
      {/* Subtle Dark Hospitality Desk Backdrop */}
      <div className="absolute inset-0">
        <img
          src="/images/hospitality-desk.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center opacity-22"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,25,38,0.92) 0%, rgba(11,25,38,0.82) 50%, rgba(8,19,29,0.96) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="border-y border-[#C8A96E]/30 py-10 sm:py-12 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
            {/* Left Column: Address, Direct Contacts & Hours */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-[10.5px] font-semibold tracking-[0.26em] text-[#C8A96E] uppercase">
                  Localização &amp; Contato
                </p>
                <h2 className="mt-2.5 font-display text-[2rem] sm:text-4xl font-normal leading-[1.1] text-[#F5F1EA]">
                  Atendimento presencial no{' '}
                  <span className="italic text-[#E4CFA3]">Centro de Porto Belo.</span>
                </h2>
              </div>

              <div className="space-y-3.5 pt-1 text-sm text-[#F5F1EA]/84 font-light">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C8A96E]" strokeWidth={1.6} />
                  <div>
                    <p className="font-medium text-[#F5F1EA]">{SITE_CONFIG.addressLine1}</p>
                    <p className="text-[#F5F1EA]/72">{SITE_CONFIG.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#C8A96E]" strokeWidth={1.6} />
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="py-1 font-medium hover:text-[#E4CFA3] transition-colors"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#C8A96E]" strokeWidth={1.6} />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="py-1 hover:text-[#E4CFA3] transition-colors break-all"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-[#C8A96E]" strokeWidth={1.6} />
                  <div className="space-y-1 text-xs text-[#F5F1EA]/75">
                    {SITE_CONFIG.officeHours.map((slot) => (
                      <p key={slot.days}>
                        <span className="text-[#E4CFA3] font-medium">{slot.days}:</span>{' '}
                        {slot.hours}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#C8A96E] px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-[#0B1926] uppercase hover:bg-[#E4CFA3]"
                >
                  <span>Agendar Consulta</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                </a>

                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#F5F1EA]/40 px-6 py-3.5 text-[11px] font-medium tracking-[0.18em] text-[#F5F1EA] uppercase hover:border-[#C8A96E] hover:text-[#E4CFA3]"
                >
                  <span>Como Chegar</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </a>
              </div>
            </div>

            {/* Right Column: Framed Interactive Google Map */}
            <div className="lg:col-span-7">
              <div className="border border-[#C8A96E]/35 bg-[#12263A]/85 p-2 sm:p-2.5 shadow-[0_22px_55px_rgba(0,0,0,0.4)]">
                <div className="relative aspect-[16/11] sm:aspect-[16/10] w-full overflow-hidden bg-[#183047]">
                  <iframe
                    title="Mapa do escritório Juliani Soares Advocacia em Porto Belo/SC"
                    src={SITE_CONFIG.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-2 py-1 text-[11px] text-[#F5F1EA]/70">
                  <span>Centro de Porto Belo · Acesso facilitado pela Costa Esmeralda</span>
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E4CFA3] font-medium hover:underline underline-offset-4"
                  >
                    Abrir rota no Google Maps →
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
