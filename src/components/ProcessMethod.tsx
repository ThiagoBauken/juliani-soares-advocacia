import { motion } from 'framer-motion';
import { ArrowUpRight, FileText } from 'lucide-react';
import { PROCESS_STEPS, buildWhatsappUrl } from '../data/siteContent';
import { EditorialHeading } from './EditorialHeading';

const HELPFUL_DOCS = [
  'Matrícula atualizada ou contrato de compra e venda',
  'Carnês de IPTU, contas de água ou energia antigas',
  'Planta, croqui ou memorial do terreno (se houver)',
  'Certidões pessoais ou documentos de herdeiros',
];

export function ProcessMethod() {
  return (
    <section
      id="metodo"
      className="relative bg-white py-16 sm:py-24 lg:py-28 border-b border-[#0F1E1C]/10"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <EditorialHeading
            eyebrow="Método de Atuação"
            primary="Três etapas até a sua"
            secondary="tranquilidade jurídica."
            theme="light"
            align="left"
          />

          <p className="max-w-md text-sm leading-relaxed text-[#525E5B] font-light lg:pb-1">
            Fluxo transparente e objetivo — priorizando soluções extrajudiciais em cartório sempre
            que a legislação permitir.
          </p>
        </div>

        {/* 3 Connected Architectural Steps */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-10">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="flex flex-col justify-between border-t-2 border-[#B8925A] bg-[#FBF9F5] p-6 sm:p-8 shadow-[0_10px_30px_rgba(15,30,28,0.04)]"
            >
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-5xl font-normal text-[#8A693A] leading-none">
                    {step.number}
                  </span>
                  <span className="text-[10px] font-semibold tracking-[0.24em] text-[#525E5B]/70 uppercase">
                    Fase {step.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-medium text-[#0F1E1C] leading-snug">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-[1.78] text-[#455350] font-light">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[#0F1E1C]/10 pt-4">
                <span className="block text-[10px] font-semibold tracking-[0.22em] text-[#8A693A] uppercase">
                  Entrega prevista
                </span>
                <p className="mt-1 text-xs font-medium text-[#0F1E1C]">{step.deliverable}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Reassuring Initial Documents Strip */}
        <div className="mt-10 sm:mt-12 border border-[#0F1E1C]/12 bg-[#F4EFE6] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.22em] text-[#8A693A] uppercase">
              <FileText className="h-4 w-4" strokeWidth={1.6} />
              <span>Documentos úteis para a primeira análise (caso já possua)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-xs text-[#2D3B38]">
              {HELPFUL_DOCS.map((doc) => (
                <div key={doc} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rotate-45 shrink-0 bg-[#B8925A]" aria-hidden="true" />
                  <span>{doc}</span>
                </div>
              ))}
            </div>
          </div>

          <a
            href={buildWhatsappUrl(
              'Olá, Dra. Juliani! Gostaria de iniciar a análise documental do meu imóvel.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-signature shrink-0 inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#0F1E1C] px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-[#DEC292] uppercase hover:bg-[#1E3A36]"
          >
            <span>Iniciar Análise</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
          </a>
        </div>
      </div>
    </section>
  );
}
