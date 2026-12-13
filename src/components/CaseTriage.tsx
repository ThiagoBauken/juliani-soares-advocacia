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
      className="relative bg-[#F5F1EA] py-16 sm:py-22 lg:py-28 border-b border-[#0B1926]/10"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-10">
        <div className="border border-[#0B1926]/14 bg-[#FCFBF8] shadow-[0_20px_50px_rgba(11,25,38,0.06)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Interactive Selection Column */}
            <div className="lg:col-span-7 p-6 sm:p-9 lg:p-11">
              <EditorialHeading
                eyebrow="Triagem Guiada · 30 Segundos"
                primary="Identifique o caminho jurídico"
                secondary="para o seu imóvel."
                align="left"
                theme="light"
              />

              <p className="mt-3 text-sm text-[#52606E] font-light leading-relaxed">
                Selecione abaixo o cenário mais próximo do seu caso. Geramos automaticamente um
                resumo organizado para agilizar seu primeiro atendimento com a Dra. Juliani.
              </p>

              {/* Step 1 */}
              <div className="mt-7">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#0B1926] uppercase">
                  1. Qual é a sua principal necessidade?
                </p>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SITUATIONS.map((item) => {
                    const active = situation === item.label;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSituation(item.label)}
                        className={`btn-editorial min-h-[46px] px-3.5 py-2.5 text-left text-xs leading-snug border cursor-pointer flex items-center gap-2 ${
                          active
                            ? 'border-[#0B1926] bg-[#0B1926] text-[#F5F1EA] font-medium'
                            : 'border-[#0B1926]/16 bg-[#F5F1EA]/70 text-[#243240] hover:border-[#C8A96E]'
                        }`}
                      >
                        <CheckCircle2
                          className={`h-3.5 w-3.5 shrink-0 ${
                            active ? 'text-[#E4CFA3]' : 'text-[#8E6E3A]/50'
                          }`}
                          strokeWidth={1.8}
                        />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2 */}
              <div className="mt-6">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#0B1926] uppercase">
                  2. Onde está o imóvel ou preferência de atendimento?
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {LOCATIONS.map((loc) => {
                    const active = location === loc;
                    return (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => setLocation(loc)}
                        className={`btn-editorial min-h-[40px] px-3.5 py-2 text-xs border cursor-pointer ${
                          active
                            ? 'border-[#8E6E3A] bg-[#8E6E3A] text-white font-medium'
                            : 'border-[#0B1926]/16 bg-white text-[#344352] hover:border-[#C8A96E]'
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
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#0B1926] uppercase">
                  3. Qual documentação você já possui?
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {DOC_STATUS.map((doc) => {
                    const active = docStatus === doc;
                    return (
                      <button
                        key={doc}
                        type="button"
                        onClick={() => setDocStatus(doc)}
                        className={`btn-editorial min-h-[40px] px-3.5 py-2 text-xs border cursor-pointer ${
                          active
                            ? 'border-[#0B1926] bg-[#0B1926] text-[#E4CFA3] font-medium'
                            : 'border-[#0B1926]/16 bg-white text-[#344352] hover:border-[#C8A96E]'
                        }`}
                      >
                        {doc}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Dark Summary & Instant WhatsApp Dispatch */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-[#0B1926] p-6 sm:p-9 lg:p-10 text-[#F5F1EA]">
              <div>
                <div className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.24em] text-[#C8A96E] uppercase">
                  <FileSearch className="h-4 w-4" strokeWidth={1.6} />
                  <span>Resumo para Análise Inicial</span>
                </div>

                <h3 className="mt-4 font-display text-2xl sm:text-3xl font-normal text-[#F5F1EA] leading-snug">
                  Pronto para enviar direto para a{' '}
                  <span className="italic text-[#E4CFA3]">Dra. Juliani</span>
                </h3>

                <div className="mt-6 border border-[#C8A96E]/30 bg-[#12263A]/70 p-4 sm:p-5 space-y-3 text-xs leading-relaxed">
                  <div>
                    <span className="block text-[10px] tracking-[0.2em] text-[#C8A96E] uppercase">
                      Situação selecionada
                    </span>
                    <p className="mt-0.5 text-[#F5F1EA] font-medium">{situation}</p>
                  </div>
                  <div className="h-px bg-[#F5F1EA]/10" />
                  <div>
                    <span className="block text-[10px] tracking-[0.2em] text-[#C8A96E] uppercase">
                      Localidade / Formato
                    </span>
                    <p className="mt-0.5 text-[#F5F1EA] font-medium">{location}</p>
                  </div>
                  <div className="h-px bg-[#F5F1EA]/10" />
                  <div>
                    <span className="block text-[10px] tracking-[0.2em] text-[#C8A96E] uppercase">
                      Documentação atual
                    </span>
                    <p className="mt-0.5 text-[#F5F1EA] font-medium">{docStatus}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <a
                  href={buildWhatsappUrl(generatedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial flex min-h-[52px] w-full items-center justify-center gap-2.5 bg-[#C8A96E] px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#0B1926] uppercase hover:bg-[#E4CFA3]"
                >
                  <span>Enviar Triagem pelo WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.85} />
                </a>

                <div className="flex items-start gap-2 text-[11px] text-[#F5F1EA]/68 font-light leading-relaxed">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A96E]" strokeWidth={1.5} />
                  <span>
                    Atendimento sigiloso protegido pelo Estatuto da OAB e pela LGPD. Não há
                    compromisso de contratação nesta triagem inicial.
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
