import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG, buildWhatsappUrl } from '../data/siteContent';
import { Monogram } from './Monogram';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-400 ${
          isScrolled
            ? 'bg-[#0F1E1C]/94 backdrop-blur-md border-b border-[#DEC292]/20 py-3 shadow-[0_12px_36px_rgba(6,14,12,0.38)]'
            : 'bg-gradient-to-b from-[#0F1E1C]/82 via-[#0F1E1C]/42 to-transparent py-4 lg:py-6'
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Left Sculpted Monogram */}
          <a href="#inicio" aria-label="Juliani Soares Advocacia - Início" className="shrink-0">
            <Monogram variant="header" />
          </a>

          {/* Center Minimalist Editorial Links */}
          <nav
            aria-label="Navegação principal"
            className="hidden xl:flex items-center gap-4 2xl:gap-6 px-5 py-2 rounded-full border border-[#F4EFE6]/12 bg-[#0F1E1C]/35 backdrop-blur-xs"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 text-[10.5px] 2xl:text-[11px] font-medium tracking-[0.12em] text-[#F4EFE6]/86 uppercase transition-colors hover:text-[#DEC292]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Refined Architectural CTA */}
          <div className="hidden xl:flex items-center gap-3 shrink-0">
            <a
              href="#triagem"
              className="hidden 2xl:inline whitespace-nowrap shrink-0 text-[10.5px] font-medium tracking-[0.16em] text-[#DEC292] uppercase hover:text-[#F4EFE6] transition-colors px-1.5"
            >
              Triagem 30s
            </a>
            <a
              href={buildWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-signature whitespace-nowrap shrink-0 inline-flex items-center gap-2 border border-[#DEC292]/75 bg-[#DEC292]/10 px-4 2xl:px-5 py-2.5 text-[10.5px] font-semibold tracking-[0.16em] text-[#F4EFE6] uppercase hover:bg-[#DEC292] hover:text-[#0F1E1C]"
            >
              <span>Agendar Consulta</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
            </a>
          </div>

          {/* Mobile & Tablet Menu Controls */}
          <div className="flex xl:hidden items-center gap-2.5">
            <a
              href="#triagem"
              className="hidden sm:inline-flex items-center border border-[#DEC292]/60 px-3.5 py-2 text-[10.5px] font-semibold tracking-[0.16em] text-[#DEC292] uppercase"
            >
              Triagem 30s
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#DEC292]/40 bg-[#0F1E1C]/65 text-[#F4EFE6] backdrop-blur-xs active:bg-[#162B28]"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[65] flex flex-col bg-[#0F1E1C] text-[#F4EFE6] xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <div className="flex items-center justify-between border-b border-[#DEC292]/20 px-5 py-4">
            <Monogram variant="header" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Fechar menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#F4EFE6]/25 text-[#F4EFE6]"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-5 py-4">
            <ul className="divide-y divide-[#F4EFE6]/10">
              {NAV_LINKS.map((link, idx) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[54px] items-center justify-between text-[15px] tracking-[0.14em] text-[#F4EFE6]/90 uppercase active:text-[#DEC292]"
                  >
                    <span>{link.label}</span>
                    <span className="font-display text-base italic text-[#DEC292]/80">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#triagem"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[54px] items-center justify-between text-[15px] tracking-[0.14em] text-[#DEC292] uppercase"
                >
                  <span>Triagem Guiada (30s)</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
                </a>
              </li>
            </ul>
          </nav>

          <div className="border-t border-[#DEC292]/20 bg-[#0B1615] px-5 pt-5 pb-safe space-y-3.5">
            <div className="text-xs text-[#F4EFE6]/72 leading-relaxed">
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#DEC292] uppercase mb-1">
                {SITE_CONFIG.regionLabel}
              </p>
              <p>{SITE_CONFIG.addressLine1}</p>
              <p>{SITE_CONFIG.addressLine2}</p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex min-h-[48px] items-center justify-center gap-2 border border-[#F4EFE6]/30 px-3 text-xs font-medium tracking-[0.14em] text-[#F4EFE6] uppercase"
              >
                <Phone className="h-4 w-4 text-[#DEC292]" strokeWidth={1.6} />
                <span>Ligar</span>
              </a>
              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-center gap-1.5 bg-[#DEC292] px-3 text-xs font-semibold tracking-[0.14em] text-[#0F1E1C] uppercase"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
