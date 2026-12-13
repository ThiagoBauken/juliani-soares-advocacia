import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, FileSearch, ShieldCheck } from 'lucide-react';
import { buildWhatsappUrl } from '../data/siteContent';
import { EditorialHeading } from './EditorialHeading';

const SITUATIONS = [
  { id: 'sem-escritura', label: 'Imóvel sem escritura / contrato de gaveta' },
  { id: 'usucapiao', label: 'Usucapião (cartório ou judicial)' },
  { id: 'inventario', label: 'Inventário / imóvel de herança' },
  { id: 'regularizacao', label: 'Sem habite-se, matrícula ou área divergente' },
  { id: 'tributos', label: 'ITBI, ITCMD ou IPTU acima do valor' },
  { id: 'contrato-familia', label: 'Contrato imobiliário, divórcio ou holding' },
];

const LOCATIONS = [
  'Porto Belo / Perequê',
  'Itapema / Bombinhas',
  'Outra cidade de SC',
  'Moro fora (Atendimento Online)',
];

const DOC_STATUS = [
  'Tenho matrícula do imóvel',
  'Tenho contrato particular / recibo',
  'Tenho IPTU ou contas antigas',
  'Ainda não sei quais documentos preciso',
];

export function CaseTriage() {
  const [situation, setSituation] = useState(SITUATIONS[0].label);
  const [location, setLocation] = useState(LOCATIONS[0]);
  const [docStatus, setDocStatus] = useState(DOC_STATUS[1]);

  const generatedMessage = `Olá, Dra. Juliani! Fiz a triagem rápida no site e gostaria de uma análise inicial:\n• Situação: ${situation}\n• Região/Modalidade: ${location}\n• Documentação atual: ${docStatus}`;

  return (
    <section
      id="triagem"
      className="relative bg-[#F4EFE6] travertine-grid py-16 sm:py-24 lg:py-28 border-b border-[#0F1E1C]/10"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <div className="border border-[#0F1E1C]/14 bg-[#FBF9F5] shadow-[0_24px_60px_rgba(15,30,28,0.08)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Interactive Selection Column */}
            <div className="lg:col-span-7 p-6 sm:p-9 lg:p-11">
              <EditorialHeading
                eyebrow="Diagnóstico Inicial · 30 Segundos"
                primary="Identifique o caminho jurídico"
                secondary="para o seu imóvel."
                align="left"
                theme="light"
              />

              <p className="mt-3 text-sm text-[#525E5B] font-light leading-relaxed">
                Em três toques, organizamos o resumo da sua demanda para agilizar o primeiro
                atendimento sigiloso com a Dra. Juliani pelo WhatsApp.
              </p>

              {/* Step 1 */}
              <div className="mt-7">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#0F1E1C] uppercase">
                  1. Qual é a sua situação hoje?
                </p>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SITUATIONS.map((item) => {
                    const active = situation === item.label;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSituation(item.label)}
                        className={`btn-signature min-h-[46px] px-3.5 py-2.5 text-left text-xs leading-snug border cursor-pointer flex items-center gap-2 ${
                          active
                            ? 'border-[#0F1E1C] bg-[#0F1E1C] text-[#F4EFE6] font-medium'
                            : 'border-[#0F1E1C]/16 bg-[#F4EFE6]/70 text-[#203330] hover:border-[#B8925A]'
                        }`}
                      >
                        <CheckCircle2
                          className={`h-3.5 w-3.5 shrink-0 ${
                            active ? 'text-[#DEC292]' : 'text-[#8A693A]/55'
                          }`}
                          strokeWidth={1.85}
                        />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2 */}
              <div className="mt-6">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#0F1E1C] uppercase">
                  2. Onde fica o imóvel ou formato preferido?
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {LOCATIONS.map((loc) => {
                    const active = location === loc;
                    return (
                      <button
                        key={loc}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setLocation(loc)}
                        className={`btn-signature min-h-[42px] px-3.5 py-2 text-xs border cursor-pointer ${
                          active
                            ? 'border-[#8A693A] bg-[#8A693A] text-white font-medium'
                            : 'border-[#0F1E1C]/16 bg-white text-[#2E3E3B] hover:border-[#B8925A]'
                        }`}
                      >
                        {loc}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3 */}
              <div className="mt-6">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#0F1E1C] uppercase">
                  3. Quais documentos você já tem em mãos?
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {DOC_STATUS.map((doc) => {
                    const active = docStatus === doc;
                    return (
                      <button
                        key={doc}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setDocStatus(doc)}
                        className={`btn-signature min-h-[42px] px-3.5 py-2 text-xs border cursor-pointer ${
                          active
                            ? 'border-[#0F1E1C] bg-[#0F1E1C] text-[#DEC292] font-medium'
                            : 'border-[#0F1E1C]/16 bg-white text-[#2E3E3B] hover:border-[#B8925A]'
                        }`}
                      >
                        {doc}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Emerald-Obsidian Summary & Dispatch */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-[#0F1E1C] p-6 sm:p-9 lg:p-10 text-[#F4EFE6]">
              <div>
                <div className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.24em] text-[#DEC292] uppercase">
                  <FileSearch className="h-4 w-4" strokeWidth={1.6} />
                  <span>Resumo para Triagem Inicial</span>
                </div>

                <h3 className="mt-4 font-display text-2xl sm:text-3xl font-normal text-[#F4EFE6] leading-snug">
                  Pronto para enviar direto para a{' '}
                  <span className="italic text-[#DEC292]">Dra. Juliani</span>
                </h3>

                <div className="mt-6 border border-[#DEC292]/28 bg-[#162B28]/75 p-4 sm:p-5 space-y-3 text-xs leading-relaxed">
                  <div>
                    <span className="block text-[10px] tracking-[0.2em] text-[#DEC292] uppercase">
                      Situação selecionada
                    </span>
                    <p className="mt-0.5 text-[#F4EFE6] font-medium">{situation}</p>
                  </div>
                  <div className="h-px bg-[#F4EFE6]/10" />
                  <div>
                    <span className="block text-[10px] tracking-[0.2em] text-[#DEC292] uppercase">
                      Localidade / Formato
                    </span>
                    <p className="mt-0.5 text-[#F4EFE6] font-medium">{location}</p>
                  </div>
                  <div className="h-px bg-[#F4EFE6]/10" />
                  <div>
                    <span className="block text-[10px] tracking-[0.2em] text-[#DEC292] uppercase">
                      Documentação atual
                    </span>
                    <p className="mt-0.5 text-[#F4EFE6] font-medium">{docStatus}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <a
                  href={buildWhatsappUrl(generatedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-signature flex min-h-[52px] w-full items-center justify-center gap-2.5 bg-[#DEC292] px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#0F1E1C] uppercase hover:bg-[#F4EFE6]"
                >
                  <span>Enviar Triagem pelo WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.85} />
                </a>

                <div className="flex items-start gap-2 text-[11px] text-[#F4EFE6]/68 font-light leading-relaxed">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#DEC292]" strokeWidth={1.5} />
                  <span>
                    Atendimento confidencial nos termos do Estatuto da OAB e da LGPD.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
