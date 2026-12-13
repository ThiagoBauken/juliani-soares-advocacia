import { NAV_LINKS, SITE_CONFIG } from '../data/siteContent';
import { Monogram } from './Monogram';

interface FooterProps {
  onOpenPrivacy: () => void;
}

export function Footer({ onOpenPrivacy }: FooterProps) {
  return (
    <footer className="bg-[#0A1413] text-[#F4EFE6] border-t border-[#DEC292]/20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 pt-14 pb-24 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Monogram */}
          <div className="lg:col-span-4 space-y-4">
            <Monogram variant="footer" />
            <p className="max-w-sm text-xs leading-[1.85] text-[#F4EFE6]/72 font-light">
              Direito Imobiliário, Regularização de Imóveis, Usucapião, Tributos, Planejamento
              Patrimonial e Direito Sucessório em Porto Belo/SC e Costa Esmeralda.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-[10.5px] font-semibold tracking-[0.24em] text-[#DEC292] uppercase">
              Navegação
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-xs text-[#F4EFE6]/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="py-0.5 inline-block hover:text-[#DEC292] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#triagem"
                  className="py-0.5 inline-block text-[#DEC292] hover:underline underline-offset-4"
                >
                  Triagem 30s
                </a>
              </li>
            </ul>
          </div>

          {/* Office Hours */}
          <div className="lg:col-span-3">
            <h3 className="text-[10.5px] font-semibold tracking-[0.24em] text-[#DEC292] uppercase">
              Horários
            </h3>
            <div className="mt-4 space-y-2.5 text-xs text-[#F4EFE6]/78 font-light leading-relaxed">
              {SITE_CONFIG.officeHours.map((slot) => (
                <div key={slot.days}>
                  <p className="font-medium text-[#F4EFE6]">{slot.days}</p>
                  <p className="text-[#F4EFE6]/70">{slot.hours}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Institutional & LGPD */}
          <div className="lg:col-span-2">
            <h3 className="text-[10.5px] font-semibold tracking-[0.24em] text-[#DEC292] uppercase">
              Institucional
            </h3>
            <div className="mt-4 space-y-2 text-xs text-[#F4EFE6]/78 font-light">
              <p>{SITE_CONFIG.oabLabel}</p>
              <a
                href={SITE_CONFIG.phoneHref}
                className="block hover:text-[#DEC292] transition-colors"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="block pt-1 text-left text-[#DEC292] underline underline-offset-4 hover:text-white cursor-pointer"
              >
                Política de Privacidade &amp; LGPD
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal & OAB Compliance */}
        <div className="mt-12 border-t border-[#F4EFE6]/12 pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-[11px] text-[#F4EFE6]/65 font-light leading-relaxed">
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
