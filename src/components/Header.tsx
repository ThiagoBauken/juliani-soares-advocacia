import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import {
  NAV_LINKS_LEFT,
  NAV_LINKS_RIGHT,
  SITE_CONFIG,
  buildWhatsappUrl,
} from '../data/siteContent';
import { Monogram } from './Monogram';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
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

  const allLinks = [...NAV_LINKS_LEFT, ...NAV_LINKS_RIGHT];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#141110]/94 backdrop-blur-md border-b border-[#D4BA8B]/20 py-3 shadow-[0_12px_36px_rgba(0,0,0,0.35)]'
            : 'bg-gradient-to-b from-[#141110]/80 via-[#141110]/38 to-transparent py-5 lg:py-7'
        }`}
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          {/* Desktop Architectural Split-Bracket Header (PWA-inspired) */}
          <div className="hidden lg:grid lg:grid-cols-[1fr_auto_1fr] items-center gap-6">
            {/* Left Open-Ended Hairline Bracket */}
            <nav
              aria-label="Navegação principal esquerda"
              className={`flex items-center justify-between px-7 transition-all duration-500 ${
                isScrolled
                  ? 'border-transparent py-1'
                  : 'border-y border-l border-[#F7F4EF]/40 py-3.5 bg-[#141110]/15 backdrop-blur-[2px]'
              }`}
            >
              {NAV_LINKS_LEFT.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group relative text-[11px] font-medium tracking-[0.2em] text-[#F7F4EF]/90 uppercase transition-colors hover:text-[#DFC99F]"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#D4BA8B] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Centered Monumental Crest */}
            <a
              href="#inicio"
              aria-label="Juliani Soares Advocacia - Início"
              className="px-4 transition-opacity hover:opacity-90"
            >
              {isScrolled ? <Monogram variant="compact" /> : <Monogram variant="hero" />}
            </a>

            {/* Right Open-Ended Hairline Bracket */}
            <nav
              aria-label="Navegação principal direita"
              className={`flex items-center justify-between px-7 transition-all duration-500 ${
                isScrolled
                  ? 'border-transparent py-1'
                  : 'border-y border-r border-[#F7F4EF]/40 py-3.5 bg-[#141110]/15 backdrop-blur-[2px]'
              }`}
            >
              {NAV_LINKS_RIGHT.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group relative text-[11px] font-medium tracking-[0.2em] text-[#F7F4EF]/90 uppercase transition-colors hover:text-[#DFC99F]"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#D4BA8B] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>
          </div>

          {/* Mobile & Tablet Header */}
          <div className="flex lg:hidden items-center justify-between">
            <a href="#inicio" aria-label="Juliani Soares Advocacia">
              <Monogram variant="compact" />
            </a>

            <div className="flex items-center gap-3">
              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 border border-[#D4BA8B]/70 px-3.5 py-2 text-[10px] font-medium tracking-[0.2em] text-[#EFE3C8] uppercase transition-colors hover:bg-[#D4BA8B] hover:text-[#141110]"
              >
                Consultar
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Abrir menu de navegação"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#F7F4EF]/30 text-[#F7F4EF] transition-colors hover:border-[#D4BA8B] hover:text-[#D4BA8B]"
              >
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Architectural Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[60] bg-[#141110] text-[#F7F4EF] flex flex-col lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <div className="flex items-center justify-between border-b border-[#D4BA8B]/20 px-6 py-5">
            <Monogram variant="compact" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Fechar menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#F7F4EF]/25 text-[#F7F4EF] hover:border-[#D4BA8B]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-6 py-8">
            <ul className="divide-y divide-[#F7F4EF]/10">
              {allLinks.map((link, idx) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-4 text-sm tracking-[0.22em] text-[#F7F4EF]/90 uppercase hover:text-[#D4BA8B]"
                  >
                    <span>{link.label}</span>
                    <span className="font-display text-sm italic text-[#D4BA8B]/70">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-[#D4BA8B]/20 bg-[#1B1615] px-6 py-6 space-y-4">
            <div className="text-xs text-[#F7F4EF]/70 leading-relaxed">
              <p className="text-[#D4BA8B] uppercase tracking-[0.2em] text-[10px] mb-1">
                {SITE_CONFIG.regionLabel}
              </p>
              <p>{SITE_CONFIG.addressLine1}</p>
              <p>{SITE_CONFIG.phoneDisplay}</p>
            </div>
            <a
              href={buildWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 bg-[#D4BA8B] px-5 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#141110] uppercase"
            >
              <span>Agendar Consulta</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
