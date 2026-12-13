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
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-[#0F1E1C]/78 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[88vh] w-full sm:max-w-2xl flex-col rounded-t-2xl sm:rounded-none bg-[#FBF9F5] text-[#0F1E1C] shadow-2xl border border-[#0F1E1C]/15 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center pt-2.5 pb-1 bg-[#EAE2D4] sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-[#0F1E1C]/25" />
        </div>

        <div className="flex items-center justify-between border-b border-[#0F1E1C]/12 bg-[#EAE2D4] px-5 sm:px-8 py-4 sm:py-5">
          <span className="text-[10.5px] font-semibold tracking-[0.22em] text-[#8A693A] uppercase">
            Conformidade · LGPD (Lei nº 13.709/2018)
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar política de privacidade"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#0F1E1C]/22 text-[#0F1E1C] hover:bg-[#0F1E1C] hover:text-[#DEC292] cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.7} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 space-y-5 text-sm leading-[1.8] text-[#354441] font-light">
          <h3
            id="privacy-modal-title"
            className="font-display text-2xl sm:text-3xl font-normal text-[#0F1E1C]"
          >
            Política de Privacidade &amp; Proteção de Dados
          </h3>

          <p>
            A <strong className="font-semibold text-[#0F1E1C]">{SITE_CONFIG.firmName}</strong>{' '}
            respeita a privacidade de todos os visitantes e clientes, tratando eventuais dados
            pessoais compartilhados em estrita observância à Lei Geral de Proteção de Dados Pessoais
            (Lei nº 13.709/2018) e ao dever de sigilo profissional previsto no Estatuto da Advocacia
            e da OAB (Lei nº 8.906/1994).
          </p>

          <div>
            <h4 className="font-display text-xl text-[#0F1E1C]">1. Coleta e Finalidade</h4>
            <p className="mt-1.5">
              Este portal institucional não coleta dados sensíveis automaticamente nem comercializa
              informações de navegação. Ao iniciar contato voluntário via WhatsApp, telefone ou
              e-mail, os dados fornecidos serão utilizados exclusivamente para triagem jurídica,
              agendamento de consulta e prestação de serviços advocatícios.
            </p>
          </div>

          <div>
            <h4 className="font-display text-xl text-[#0F1E1C]">2. Sigilo Profissional</h4>
            <p className="mt-1.5">
              Documentos imobiliários, matrículas, contratos e informações familiares encaminhados
              para análise são protegidos pelo sigilo advocatício e jamais são compartilhados com
              terceiros, salvo quando estritamente necessário ao cumprimento de mandato ou obrigação
              legal em cartórios e órgãos públicos.
            </p>
          </div>

          <div>
            <h4 className="font-display text-xl text-[#0F1E1C]">3. Direitos do Titular</h4>
            <p className="mt-1.5">
              Você pode solicitar, a qualquer momento, confirmação da existência de tratamento,
              acesso, correção ou eliminação de seus dados pessoais por meio do telefone{' '}
              {SITE_CONFIG.phoneDisplay} ou pelo e-mail {SITE_CONFIG.email}.
            </p>
          </div>
        </div>

        <div className="border-t border-[#0F1E1C]/12 bg-[#EAE2D4] px-5 sm:px-8 pt-4 pb-safe sm:py-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="btn-signature min-h-[44px] bg-[#0F1E1C] px-6 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#DEC292] uppercase hover:bg-[#1E3A36] cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
