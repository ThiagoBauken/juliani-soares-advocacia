import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROCESS_STEPS, buildWhatsappUrl } from '../data/siteContent';
import { EditorialHeading } from './EditorialHeading';

export function ProcessMethod() {
  return (
    <section id="metodo" className="relative bg-[#141110] py-24 sm:py-28 lg:py-36 text-[#F7F4EF]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <EditorialHeading
            eyebrow="Método de Atuação"
            primary="Três etapas até a sua"
            secondary="tranquilidade jurídica."
            theme="dark"
            align="left"
          />

          <p className="max-w-md text-sm leading-relaxed text-[#F7F4EF]/70 font-light lg:pb-1">
            Um fluxo claro, reservado e previsível — desenhado para que você acompanhe cada
            documento e decisão sem surpresas ao longo do procedimento.
          </p>
        </div>

        {/* 3 Architectural Steps */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.1 }}
              className="flex flex-col justify-between border-t border-[#D4BA8B]/35 pt-8"
            >
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-5xl font-normal text-[#D4BA8B]/90 leading-none">
                    {step.number}
                  </span>
                  <span className="text-[10px] tracking-[0.26em] text-[#F7F4EF]/45 uppercase">
                    Etapa {step.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl sm:text-[1.75rem] font-normal text-[#F7F4EF] leading-snug">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-[1.8] text-[#F7F4EF]/74 font-light">
                  {step.description}
                </p>
              </div>

              <div className="mt-8 border-t border-[#F7F4EF]/10 pt-4">
                <span className="block text-[10px] font-medium tracking-[0.22em] text-[#D4BA8B] uppercase">
                  Entrega prevista
                </span>
                <p className="mt-1 text-xs text-[#F7F4EF]/85 font-light">{step.deliverable}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Subtle Bottom Invitation Strip */}
        <div className="mt-16 border-t border-[#F7F4EF]/15 pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="font-display text-2xl sm:text-[1.75rem] italic text-[#EFE3C8]">
            Tem uma matrícula pendente, um imóvel sem escritura ou um inventário a iniciar?
          </p>
          <a
            href={buildWhatsappUrl(
              'Olá, Dra. Juliani! Gostaria de solicitar uma triagem inicial para o meu imóvel ou questão patrimonial.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-architectural shrink-0 inline-flex items-center gap-3 border border-[#D4BA8B] px-7 py-3.5 text-xs font-medium tracking-[0.2em] text-[#EFE3C8] uppercase hover:bg-[#D4BA8B] hover:text-[#141110]"
          >
            <span>Solicitar Triagem Inicial</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </section>
  );
}
