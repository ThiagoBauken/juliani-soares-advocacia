import { ArrowUpRight, Clock, FileCheck2, Mail, Phone, ShieldCheck, Video } from 'lucide-react';
import { SITE_CONFIG, buildWhatsappUrl } from '../data/siteContent';
import { EditorialHeading } from './EditorialHeading';

const ONLINE_BENEFITS = [
  {
    icon: Video,
    title: 'Reunião por Videoconferência',
    description:
      'Conversa reservada diretamente com a Dra. Juliani, no horário mais conveniente para você, sem deslocamentos.',
  },
  {
    icon: FileCheck2,
    title: 'Envio e Assinatura Digitais',
    description:
      'Recebimento seguro de matrículas, contratos e procurações eletrônicas com plena validade jurídica em cartórios.',
  },
  {
    icon: ShieldCheck,
    title: 'Atuação Direta nos Cartórios de SC',
    description:
      'Condução integral junto aos registros de imóveis, tabelionatos e órgãos públicos de Porto Belo, Costa Esmeralda e região.',
  },
];

export function ContactHospitality() {
  return (
    <section
      id="contato"
      className="relative bg-[#0F1E1C] py-16 sm:py-24 lg:py-28 text-[#F4EFE6]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left 5 Cols: Editorial Visual + Direct Contact Channels (No physical address/map) */}
          <div className="lg:col-span-5 flex flex-col justify-between border border-[#DEC292]/25 bg-[#152825] overflow-hidden">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src="/images/boutique-office-lounge.jpg"
                alt="Ambiente privativo simbolizando atendimento jurídico 100% online da Juliani Soares Advocacia para Porto Belo e Costa Esmeralda/SC"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(15,30,28,0.08) 0%, rgba(21,40,37,0.90) 100%)',
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="text-[10px] font-semibold tracking-[0.26em] text-[#DEC292] uppercase">
                  Atendimento Digital · Porto Belo &amp; Todo o Brasil
                </span>
                <p className="mt-1 font-display text-2xl text-[#F4EFE6]">
                  Agilidade e sigilo, onde quer que você esteja.
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
              <address className="not-italic space-y-4 text-sm text-[#F4EFE6]/84 font-light">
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
              </address>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-signature flex-1 inline-flex min-h-[50px] items-center justify-center gap-2 bg-[#DEC292] px-5 py-3 text-[11px] font-semibold tracking-[0.18em] text-[#0F1E1C] uppercase hover:bg-[#F4EFE6]"
                >
                  <span>Agendar Consulta Online</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="btn-signature inline-flex min-h-[50px] items-center justify-center gap-2 border border-[#F4EFE6]/35 px-5 py-3 text-[11px] font-medium tracking-[0.18em] text-[#F4EFE6] uppercase hover:border-[#DEC292] hover:text-[#DEC292]"
                >
                  <span>Ligar Agora</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: How 100% Digital Service Works with SC Registries */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <EditorialHeading
              eyebrow="Contato & Atendimento Digital"
              primary="Consultoria jurídica ágil,"
              secondary="100% online e sem burocracia."
              subtitle="Atendemos proprietários, compradores, investidores e famílias com imóveis em Porto Belo, Bombinhas, Itapema e todo o Litoral Catarinense — mesmo que você resida em outra cidade ou no exterior."
              theme="dark"
              align="left"
            />

            <div className="grid grid-cols-1 gap-4">
              {ONLINE_BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 border border-[#DEC292]/22 bg-[#152825]/85 p-5 sm:p-6"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#DEC292]/40 bg-[#0F1E1C] text-[#DEC292]">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-normal text-[#F4EFE6]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-[1.72] text-[#F4EFE6]/74 font-light">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
