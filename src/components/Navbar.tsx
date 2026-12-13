import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandCrest } from './BrandCrest';
import { getWhatsAppUrl, navLeft, navRight, siteConfig } from '../data/siteConfig';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 64);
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

  const allLinks = [...navLeft, ...navRight];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#14100F]/94 backdrop-blur-md border-b border-[#D6BE93]/18 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.35)]'
            : 'bg-gradient-to-b from-[#14100F]/75 via-[#14100F]/35 to-transparent py-5 lg:py-7'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            {!scrolled ? (
              /* Ceremonial Split-Bracket Header (Direct architectural evolution of pwa.adv.br) */
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-8">
                <nav
                  aria-label="Navegação principal esquerda"
                  className="flex items-center justify-between border-y border-l border-[#F7F4EE]/40 px-7 py-3.5 transition-all duration-500 bg-[#14100F]/18 backdrop-blur-[2px]"
                >
                  {navLeft.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="text-[11.5px] font-medium tracking-[0.2em] text-[#F7F4EE]/92 uppercase transition-colors duration-200 hover:text-[#D6BE93]"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                <a
                  href="#inicio"
                  aria-label={siteConfig.firmName}
                  className="px-2 transition-opacity hover:opacity-90"
                >
                  <BrandCrest variant="hero" />
                </a>

                <nav
                  aria-label="Navegação principal direita"
                  className="flex items-center justify-between border-y border-r border-[#F7F4EE]/40 px-7 py-3.5 transition-all duration-500 bg-[#14100F]/18 backdrop-blur-[2px]"
                >
                  {navRight.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="text-[11.5px] font-medium tracking-[0.2em] text-[#F7F4EE]/92 uppercase transition-colors duration-200 hover:text-[#D6BE93]"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>
            ) : (
              /* Scrolled Sleek Architectural Sticky Bar */
              <div className="flex items-center justify-between gap-6">
                <a
                  href="#inicio"
                  aria-label={siteConfig.firmName}
                  className="shrink-0 transition-opacity hover:opacity-90"
                >
                  <BrandCrest variant="compact" />
                </a>

                <nav
                  aria-label="Navegação principal"
                  className="flex items-center gap-6 xl:gap-7"
                >
                  {allLinks.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="text-[11px] font-medium tracking-[0.18em] text-[#F7F4EE]/82 uppercase transition-colors duration-200 hover:text-[#D6BE93]"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 border border-[#D6BE93]/65 bg-transparent px-4 py-2 text-[11px] font-medium tracking-[0.18em] text-[#D6BE93] uppercase transition-all duration-200 hover:bg-[#D6BE93] hover:text-[#14100F]"
                >
                  <span>Agendar Consulta</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>

          {/* Mobile / Tablet Header */}
          <div className="flex items-center justify-between lg:hidden">
            <a href="#inicio" aria-label={siteConfig.firmName}>
              <BrandCrest variant="compact" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu de navegação"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#D6BE93]/40 bg-[#14100F]/55 text-[#F7F4EE] transition-colors hover:border-[#D6BE93]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Architectural Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-[#14100F]/98 backdrop-blur-md lg:hidden"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col justify-between px-6 py-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#D6BE93]/20 pb-5">
                  <BrandCrest variant="compact" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Fechar menu"
                    className="inline-flex h-11 w-11 items-center justify-center border border-[#D6BE93]/35 text-[#F7F4EE]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col divide-y divide-[#D6BE93]/14">
                  {allLinks.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between py-4 font-editorial text-[26px] font-normal text-[#F7F4EE] transition-colors hover:text-[#D6BE93]"
                    >
                      <span>{item.label}</span>
                      <span className="h-px w-5 bg-[#D6BE93]/45" />
                    </a>
                  ))}
                </nav>
              </div>

              <div className="mt-8 border-t border-[#D6BE93]/20 pt-6">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2.5 bg-[#D6BE93] px-6 py-4 text-[12px] font-semibold tracking-[0.2em] text-[#14100F] uppercase transition-colors hover:bg-[#E8D7B7]"
                >
                  <span>Agendar Consulta via WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <p className="mt-4 text-center text-[12px] text-[#E7E0D5]/65">
                  {siteConfig.address.street} · {siteConfig.address.district}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
