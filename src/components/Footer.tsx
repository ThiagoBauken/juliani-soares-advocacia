import {
  NAV_LINKS_LEFT,
  NAV_LINKS_RIGHT,
  SITE_CONFIG,
} from '../data/siteContent';
import { Monogram } from './Monogram';

interface FooterProps {
  onOpenPrivacy: () => void;
}

export function Footer({ onOpenPrivacy }: FooterProps) {
  const allLinks = [...NAV_LINKS_LEFT, ...NAV_LINKS_RIGHT];

  return (
    <footer className="bg-[#683534] text-[#F7F4EF]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand Crest */}
          <div className="lg:col-span-4 space-y-5">
            <Monogram variant="footer" />
            <p className="max-w-sm text-xs leading-[1.85] text-[#F7F4EF]/80 font-light">
              Direito Imobiliário, Regularização de Imóveis, Tributos, Planejamento Patrimonial e
              Direito Sucessório em Porto Belo/SC e Litoral Catarinense.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.26em] text-[#EFE3C8] uppercase">
              Navegação
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 text-xs text-[#F7F4EF]/85">
              {allLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#EFE3C8] transition-colors underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Hours */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.26em] text-[#EFE3C8] uppercase">
              Horário de Atendimento
            </h3>
            <div className="mt-5 space-y-3 text-xs text-[#F7F4EF]/85 font-light leading-relaxed">
              {SITE_CONFIG.officeHours.map((slot) => (
                <div key={slot.days}>
                  <p className="font-medium text-[#F7F4EF]">{slot.days}</p>
                  <p className="text-[#F7F4EF]/78">{slot.hours}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Legal & Direct Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.26em] text-[#EFE3C8] uppercase">
              Institucional
            </h3>
            <div className="mt-5 space-y-2.5 text-xs text-[#F7F4EF]/85 font-light">
              <p>{SITE_CONFIG.oabLabel}</p>
              <p>{SITE_CONFIG.phoneDisplay}</p>
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="block pt-1 text-left text-[#EFE3C8] underline underline-offset-4 hover:text-white cursor-pointer"
              >
                Política de Privacidade &amp; LGPD
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal & OAB Compliance Bar */}
        <div className="mt-14 border-t border-[#F7F4EF]/20 pt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-[11px] text-[#F7F4EF]/75 font-light leading-relaxed">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.firmName}. Todos os direitos reservados.
          </p>
          <p className="max-w-3xl lg:text-right">
            Conteúdo meramente informativo, em conformidade com o Código de Ética e Disciplina da
            OAB (Provimento nº 205/2021). Não constitui oferta de serviços nem captação de
            clientela.
          </p>
        </div>
      </div>
    </footer>
  );
}
