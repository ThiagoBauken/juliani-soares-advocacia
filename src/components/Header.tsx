import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG, buildWhatsappUrl } from '../data/siteContent';
import { Monogram } from './Monogram';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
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
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0B1926]/95 backdrop-blur-md border-b border-[#C8A96E]/22 py-3 shadow-[0_10px_30px_rgba(4,10,16,0.35)]'
            : 'bg-[#0B1926]/80 backdrop-blur-sm border-b border-[#F5F1EA]/10 py-3.5 lg:py-4'
        }`}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Brand Monogram */}
          <a href="#inicio" aria-label="Juliani Soares Advocacia - Início" className="shrink-0">
            <Monogram variant="header" />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Navegação principal" className="hidden xl:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 text-[12px] font-normal tracking-[0.12em] text-[#F5F1EA]/85 transition-colors hover:text-[#E4CFA3]"
              >
                {link.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px scale-x-0 bg-[#C8A96E] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden xl:flex items-center gap-3">
            <a
              href={buildWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial inline-flex items-center gap-2 bg-[#C8A96E] px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-[#0B1926] uppercase hover:bg-[#E4CFA3]"
            >
              <span>Agendar Consulta</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </a>
          </div>

          {/* Mobile & Tablet Controls */}
          <div className="flex xl:hidden items-center gap-2.5">
            <a
              href={buildWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#C8A96E] px-4 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#0B1926] uppercase"
            >
              <span>WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#C8A96E]/40 bg-[#12263A]/60 text-[#F5F1EA] active:bg-[#1B344D]"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer — Touch-First */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[65] flex flex-col bg-[#0B1926] text-[#F5F1EA] xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <div className="flex items-center justify-between border-b border-[#C8A96E]/20 px-5 py-4">
            <Monogram variant="header" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Fechar menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#F5F1EA]/25 text-[#F5F1EA]"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-5 py-5">
            <ul className="divide-y divide-[#F5F1EA]/10">
              {NAV_LINKS.map((link, idx) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[52px] items-center justify-between text-[15px] tracking-[0.12em] text-[#F5F1EA]/90 uppercase active:text-[#E4CFA3]"
                  >
                    <span>{link.label}</span>
                    <span className="font-display text-base italic text-[#C8A96E]/80">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-[#C8A96E]/20 bg-[#08131D] px-5 pt-5 pb-safe space-y-3.5">
            <div className="text-xs text-[#F5F1EA]/72 leading-relaxed">
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C8A96E] uppercase mb-1">
                {SITE_CONFIG.regionLabel}
              </p>
              <p>{SITE_CONFIG.addressLine1}</p>
              <p>{SITE_CONFIG.addressLine2}</p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex min-h-[48px] items-center justify-center gap-2 border border-[#F5F1EA]/30 px-3 text-xs font-medium tracking-[0.14em] text-[#F5F1EA] uppercase"
              >
                <Phone className="h-4 w-4 text-[#C8A96E]" strokeWidth={1.6} />
                <span>Ligar</span>
              </a>
              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-center gap-1.5 bg-[#C8A96E] px-3 text-xs font-semibold tracking-[0.14em] text-[#0B1926] uppercase"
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
