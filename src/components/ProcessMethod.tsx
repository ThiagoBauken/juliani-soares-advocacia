import { motion } from 'framer-motion';
import { ArrowUpRight, FileText } from 'lucide-react';
import { PROCESS_STEPS, buildWhatsappUrl } from '../data/siteContent';
import { EditorialHeading } from './EditorialHeading';

const HELPFUL_DOCS = [
  'Matrícula atualizada ou contrato de compra e venda',
  'Carnês de IPTU, contas de água ou luz antigas',
  'Planta, croqui ou memorial do terreno (se houver)',
  'Certidões pessoais ou documentos de herdeiros',
];

export function ProcessMethod() {
  return (
    <section id="metodo" className="relative bg-[#0B1926] py-16 sm:py-24 lg:py-28 text-[#F5F1EA]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <EditorialHeading
            eyebrow="Como Funciona"
            primary="Três etapas até a sua"
            secondary="tranquilidade jurídica."
            theme="dark"
            align="left"
          />

          <p className="max-w-md text-sm leading-relaxed text-[#F5F1EA]/72 font-light lg:pb-1">
            Um fluxo claro, reservado e previsível — priorizando soluções extrajudiciais em
            cartório sempre que a lei permitir.
          </p>
        </div>

        {/* 3 Architectural Steps */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-10">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="flex flex-col justify-between border-t border-[#C8A96E]/45 bg-[#112436]/55 p-6 sm:p-7"
            >
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-4xl sm:text-5xl font-normal text-[#E4CFA3] leading-none">
                    {step.number}
                  </span>
                  <span className="text-[10px] tracking-[0.24em] text-[#F5F1EA]/45 uppercase">
                    Etapa {step.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-normal text-[#F5F1EA] leading-snug">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-[1.76] text-[#F5F1EA]/75 font-light">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[#F5F1EA]/12 pt-4">
                <span className="block text-[10px] font-semibold tracking-[0.2em] text-[#C8A96E] uppercase">
                  Entrega prevista
                </span>
                <p className="mt-1 text-xs text-[#F5F1EA]/86 font-light">{step.deliverable}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Helpful Documents Strip (Removes client anxiety before first contact) */}
        <div className="mt-10 sm:mt-12 border border-[#C8A96E]/28 bg-[#12263A]/60 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.22em] text-[#C8A96E] uppercase">
              <FileText className="h-4 w-4" strokeWidth={1.6} />
              <span>Documentos úteis para agilizar a primeira análise (se você tiver)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-xs text-[#F5F1EA]/80 font-light">
              {HELPFUL_DOCS.map((doc) => (
                <div key={doc} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 bg-[#C8A96E]" aria-hidden="true" />
                  <span>{doc}</span>
                </div>
              ))}
            </div>
          </div>

          <a
            href={buildWhatsappUrl(
              'Olá, Dra. Juliani! Gostaria de enviar os dados do meu imóvel para uma análise inicial.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial shrink-0 inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#C8A96E] px-6 py-3.5 text-[11.5px] font-semibold tracking-[0.16em] text-[#0B1926] uppercase hover:bg-[#E4CFA3]"
          >
            <span>Iniciar Análise</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
          </a>
        </div>
      </div>
    </section>
  );
}
