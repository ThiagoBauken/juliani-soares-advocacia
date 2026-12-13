import { useEffect } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#141110]/75 backdrop-blur-xs p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[88vh] w-full max-w-2xl flex-col bg-[#F7F4EF] text-[#1A1615] shadow-2xl border border-[#1A1615]/15"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#1A1615]/14 bg-[#EDE8DF] px-6 sm:px-8 py-5">
          <span className="text-[11px] font-medium tracking-[0.24em] text-[#6E2E2D] uppercase">
            Conformidade · LGPD (Lei nº 13.709/2018)
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar política de privacidade"
            className="inline-flex h-9 w-9 items-center justify-center border border-[#1A1615]/25 text-[#1A1615] hover:bg-[#6E2E2D] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-7 space-y-5 text-sm leading-[1.8] text-[#3F3936] font-light">
          <h3
            id="privacy-modal-title"
            className="font-display text-3xl font-normal text-[#1A1615]"
          >
            Política de Privacidade &amp; Proteção de Dados
          </h3>

          <p>
            A <strong className="font-medium text-[#1A1615]">{SITE_CONFIG.firmName}</strong>{' '}
            respeita a privacidade de todos os visitantes e clientes, tratando eventuais dados
            pessoais compartilhados em estrita observância à Lei Geral de Proteção de Dados Pessoais
            (Lei nº 13.709/2018) e ao dever de sigilo profissional previsto no Estatuto da Advocacia
            e da OAB (Lei nº 8.906/1994).
          </p>

          <div>
            <h4 className="font-display text-xl text-[#1A1615]">1. Coleta e Finalidade</h4>
            <p className="mt-1.5">
              Este portal institucional não coleta dados sensíveis automaticamente nem comercializa
              informações de navegação. Ao iniciar contato voluntário via WhatsApp, telefone ou
              e-mail, os dados fornecidos serão utilizados exclusivamente para triagem jurídica,
              agendamento de consulta e prestação de serviços advocatícios.
            </p>
          </div>

          <div>
            <h4 className="font-display text-xl text-[#1A1615]">2. Sigilo Profissional</h4>
            <p className="mt-1.5">
              Documentos imobiliários, matrículas, contratos e informações familiares encaminhados
              para análise são protegidos pelo sigilo advocatício e jamais são compartilhados com
              terceiros, salvo quando estritamente necessário ao cumprimento de mandato ou obrigação
              legal em cartórios e órgãos públicos.
            </p>
          </div>

          <div>
            <h4 className="font-display text-xl text-[#1A1615]">3. Direitos do Titular</h4>
            <p className="mt-1.5">
              Você pode solicitar, a qualquer momento, confirmação da existência de tratamento,
              acesso, correção ou eliminação de seus dados pessoais por meio do telefone{' '}
              {SITE_CONFIG.phoneDisplay} ou pelo e-mail {SITE_CONFIG.email}.
            </p>
          </div>
        </div>

        <div className="border-t border-[#1A1615]/14 bg-[#EDE8DF] px-6 sm:px-8 py-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="bg-[#1A1615] px-6 py-2.5 text-[11px] font-medium tracking-[0.2em] text-[#F7F4EF] uppercase hover:bg-[#6E2E2D] cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
