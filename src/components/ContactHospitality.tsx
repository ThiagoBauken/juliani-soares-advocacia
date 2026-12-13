import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG, buildWhatsappUrl } from '../data/siteContent';
import { EditorialHeading } from './EditorialHeading';

export function ContactHospitality() {
  return (
    <section
      id="localizacao"
      className="relative bg-[#0F1E1C] py-16 sm:py-24 lg:py-28 text-[#F4EFE6]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Top Boutique Hospitality Visual Split (Original Architectural Presentation) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left 5 Cols: Boutique Office Lounge Visual + Contact Card */}
          <div className="lg:col-span-5 flex flex-col justify-between border border-[#DEC292]/25 bg-[#152825] overflow-hidden">
            {/* Nano Banana Boutique Law Office Lounge */}
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src="/images/boutique-office-lounge.jpg"
                alt="Ambiente privativo e acolhedor de atendimento jurídico boutique"
                className="h-full w-full object-cover object-center"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(15,30,28,0.08) 0%, rgba(21,40,37,0.88) 100%)',
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="text-[10px] font-semibold tracking-[0.26em] text-[#DEC292] uppercase">
                  Sede em Porto Belo · SC
                </span>
                <p className="mt-1 font-display text-2xl text-[#F4EFE6]">
                  Atendimento reservado, presencial ou por videoconferência.
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
              <div className="space-y-4 text-sm text-[#F4EFE6]/84 font-light">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#DEC292]" strokeWidth={1.6} />
                  <div>
                    <p className="font-medium text-[#F4EFE6]">{SITE_CONFIG.addressLine1}</p>
                    <p className="text-[#F4EFE6]/70">{SITE_CONFIG.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#DEC292]" strokeWidth={1.6} />
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="py-0.5 font-medium hover:text-[#DEC292] transition-colors"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#DEC292]" strokeWidth={1.6} />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="py-0.5 hover:text-[#DEC292] transition-colors break-all"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-[#DEC292]" strokeWidth={1.6} />
                  <div className="space-y-1 text-xs text-[#F4EFE6]/74">
                    {SITE_CONFIG.officeHours.map((slot) => (
                      <p key={slot.days}>
                        <span className="text-[#DEC292] font-medium">{slot.days}:</span>{' '}
                        {slot.hours}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-signature flex-1 inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#DEC292] px-5 py-3 text-[11px] font-semibold tracking-[0.18em] text-[#0F1E1C] uppercase hover:bg-[#F4EFE6]"
                >
                  <span>Agendar Consulta</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                </a>
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-signature inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#F4EFE6]/35 px-5 py-3 text-[11px] font-medium tracking-[0.18em] text-[#F4EFE6] uppercase hover:border-[#DEC292] hover:text-[#DEC292]"
                >
                  <span>Como Chegar</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Editorial Heading + Interactive Google Map */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-7">
            <EditorialHeading
              eyebrow="Localização & Contato"
              primary="Atendimento presencial no"
              secondary="Centro de Porto Belo."
              subtitle="Localizado estrategicamente próximo aos cartórios e órgãos municipais de Porto Belo, com fácil acesso para clientes de Itapema, Bombinhas, Tijucas e toda a região."
              theme="dark"
              align="left"
            />

            <div className="flex-1 flex flex-col border border-[#DEC292]/30 bg-[#152825] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.42)]">
              <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] w-full overflow-hidden bg-[#1D3531]">
                <iframe
                  title="Mapa do escritório Juliani Soares Advocacia em Porto Belo/SC"
                  src={SITE_CONFIG.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                  allowFullScreen
                />
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-2 py-1 text-[11px] text-[#F4EFE6]/70">
                <span>R. José Guerreiro Filho, 264 — Sala 04 · Centro, Porto Belo/SC</span>
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#DEC292] font-medium hover:underline underline-offset-4"
                >
                  Abrir rota no Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
