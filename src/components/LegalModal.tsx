import { useEffect } from 'react';
import { FileText, Headphones, ShieldCheck, X } from 'lucide-react';
import { LegalDocType, OFFER_CONFIG } from '../data/chatFlow';

interface LegalModalProps {
  type: LegalDocType;
  onClose: () => void;
}

const TITLES: Record<LegalDocType, string> = {
  termos: 'Termos de Uso',
  privacidade: 'Política de Privacidade',
  suporte: 'Central de Atendimento e Suporte',
};

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const Icon = type === 'termos' ? FileText : type === 'privacidade' ? ShieldCheck : Headphones;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111B21]/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl bg-white border border-[#E9EDEF] p-6 sm:p-7 text-left text-[#111B21] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E9EDEF]">
          <div className="flex items-center gap-2.5 min-w-0">
            <Icon className="w-5 h-5 text-[#008069] shrink-0" aria-hidden="true" />
            <h3 id="legal-modal-title" className="text-lg font-bold text-[#111B21] truncate">
              {TITLES[type]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="min-w-[44px] min-h-[44px] -mr-2 rounded-full flex items-center justify-center text-[#667781] hover:text-[#111B21] hover:bg-[#F0F2F5] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3.5 text-sm text-[#54656F] leading-relaxed">
          {type === 'termos' && (
            <>
              <p>
                Bem-vindo ao programa <strong className="text-[#111B21]">Membro Master</strong>. Ao
                adquirir este upgrade especial por {OFFER_CONFIG.price}, você obtém:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-[#3B4A54]">
                <li>Acesso estendido de 1 ano completo a todos os conteúdos exclusivos.</li>
                <li>Participação na videochamada mensal exclusiva.</li>
                <li>Condição especial em pagamento único, sem mensalidades ocultas.</li>
              </ul>
              <p>
                O acesso é intransferível e vinculado aos dados cadastrados na compra original.
              </p>
            </>
          )}

          {type === 'privacidade' && (
            <>
              <p>
                Sua privacidade é nossa prioridade absoluta. Todos os dados coletados durante o
                processo de pagamento e liberação de acesso são protegidos por criptografia de ponta
                a ponta (SSL 256-bit).
              </p>
              <p>
                Não compartilhamos suas informações com terceiros para fins publicitários. Os dados
                são utilizados exclusivamente para autenticação, entrega dos materiais e convites
                para as videochamadas mensais.
              </p>
            </>
          )}

          {type === 'suporte' && (
            <>
              <p>Precisa de ajuda com sua compra ou liberação de acesso?</p>
              <p>
                Nossa equipe de suporte está disponível de segunda a sábado. Caso encontre qualquer
                dúvida, envie um e-mail com o seu comprovante para:
              </p>
              <div className="p-3.5 rounded-xl bg-[#F0F2F5] border border-[#E2E8EB] text-center font-semibold text-[#111B21] select-all">
                {OFFER_CONFIG.supportEmail}
              </div>
              <p className="text-xs text-[#667781]">
                Tempo médio de resposta: até 2 horas em dias úteis.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-[#E9EDEF] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-[#008069] hover:bg-[#006B58] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
