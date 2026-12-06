import { ArrowUpRight, BadgeCheck, CalendarCheck, RotateCcw, ShieldCheck, Video, X } from 'lucide-react';
import { LegalDocType, OFFER_CONFIG, getCheckoutUrlWithParams } from '../data/chatFlow';
import { Avatar } from './Avatar';

interface ChatSidebarProps {
  lastMessagePreview: string;
  lastMessageTime: string;
  isTyping: boolean;
  onOpenLegal: (doc: LegalDocType) => void;
  onRestartChat: () => void;
  onCloseMobileDrawer?: () => void;
}

export function ChatSidebar({
  lastMessagePreview,
  lastMessageTime,
  isTyping,
  onOpenLegal,
  onRestartChat,
  onCloseMobileDrawer,
}: ChatSidebarProps) {
  const checkoutUrl = getCheckoutUrlWithParams();

  return (
    <aside className="flex flex-col h-full bg-white text-[#111B21]">
      {/* WhatsApp Top Bar */}
      <div className="h-16 px-5 bg-[#008069] text-white flex items-center justify-between shrink-0">
        <span className="text-lg font-bold tracking-tight text-white whitespace-nowrap">
          {OFFER_CONFIG.offerTitle}
        </span>

        {onCloseMobileDrawer ? (
          <button
            type="button"
            onClick={onCloseMobileDrawer}
            aria-label="Fechar detalhes"
            className="min-w-[44px] min-h-[44px] -mr-2 rounded-full flex items-center justify-center text-white/90 hover:bg-white/15 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onRestartChat}
            title="Reiniciar conversa"
            className="min-h-[40px] px-3 rounded-lg text-xs font-semibold text-white/95 hover:bg-white/15 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reiniciar</span>
          </button>
        )}
      </div>

      {/* Scrollable Sidebar Body */}
      <div className="flex-1 overflow-y-auto chat-scroll p-4 space-y-5">
        {/* Active Conversation Row (WhatsApp Web style) */}
        <div>
          <p className="px-1 text-xs font-semibold text-[#667781] mb-2">Conversas</p>
          <div className="p-3 rounded-xl bg-[#F0F2F5] flex items-center gap-3">
            <Avatar size="md" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-sm font-bold text-[#111B21] truncate">
                  <span className="truncate">{OFFER_CONFIG.personaName}</span>
                  <BadgeCheck className="w-4 h-4 text-[#00A884] shrink-0" aria-label="Verificada" />
                </span>
                <span className="text-xs text-[#667781] tabular-nums shrink-0">
                  {lastMessageTime}
                </span>
              </div>
              <p className={`mt-0.5 text-xs truncate ${isTyping ? 'text-[#008069] font-semibold' : 'text-[#54656F]'}`}>
                {isTyping ? 'digitando...' : lastMessagePreview}
              </p>
            </div>
          </div>
        </div>

        {/* Offer Summary Box */}
        <div className="p-5 rounded-2xl bg-[#F0F2F5] border border-[#E2E8EB]">
          <h2 className="text-lg font-bold text-[#111B21] leading-snug">
            Condição exclusiva de upgrade
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#54656F]">
            Liberada após a confirmação da sua compra do Privacy da MC Mirella.
          </p>

          <ul className="mt-4 space-y-2.5 text-xs text-[#3B4A54]">
            <li className="flex items-start gap-2">
              <CalendarCheck className="w-4 h-4 text-[#008069] shrink-0 mt-0.5" aria-hidden="true" />
              <span>1 ano completo de acesso ao conteúdo exclusivo</span>
            </li>
            <li className="flex items-start gap-2">
              <Video className="w-4 h-4 text-[#008069] shrink-0 mt-0.5" aria-hidden="true" />
              <span>1 videochamada exclusiva por mês</span>
            </li>
            <li className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#008069] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Pagamento único · Sem mensalidades ocultas</span>
            </li>
          </ul>

          <div className="mt-5 pt-4 border-t border-[#DCE2E6] flex items-baseline justify-between">
            <div>
              <span className="block text-xs text-[#667781] line-through tabular-nums">
                {OFFER_CONFIG.oldPrice}
              </span>
              <span className="text-2xl font-extrabold text-[#111B21] tabular-nums">
                {OFFER_CONFIG.price}
              </span>
            </div>
            <span className="text-xs font-medium text-[#667781]">{OFFER_CONFIG.priceNote}</span>
          </div>

          <a
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#008069] hover:bg-[#006B58] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <span>Garantir por {OFFER_CONFIG.price}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>

          {onCloseMobileDrawer && (
            <button
              type="button"
              onClick={() => {
                onRestartChat();
                onCloseMobileDrawer();
              }}
              className="mt-2.5 w-full min-h-[44px] px-4 py-2 rounded-xl border border-[#D1D7DB] bg-white hover:bg-[#F7F8FA] text-[#54656F] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reiniciar conversa</span>
            </button>
          )}
        </div>
      </div>

      {/* Quiet Legal Footer */}
      <footer className="px-5 py-4 border-t border-[#E9EDEF] bg-[#F0F2F5] shrink-0">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#667781]">
          <button
            type="button"
            onClick={() => onOpenLegal('termos')}
            className="hover:text-[#111B21] transition-colors cursor-pointer whitespace-nowrap"
          >
            Termos de Uso
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onOpenLegal('privacidade')}
            className="hover:text-[#111B21] transition-colors cursor-pointer whitespace-nowrap"
          >
            Privacidade
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onOpenLegal('suporte')}
            className="hover:text-[#111B21] transition-colors cursor-pointer whitespace-nowrap"
          >
            Suporte
          </button>
        </div>
        <p className="mt-2 text-[11px] text-[#667781]">{OFFER_CONFIG.copyright}</p>
      </footer>
    </aside>
  );
}
