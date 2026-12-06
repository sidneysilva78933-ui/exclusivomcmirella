import { Check, ArrowUpRight, ShieldCheck, Video, CalendarCheck } from 'lucide-react';
import { OFFER_CONFIG, getCheckoutUrlWithParams } from '../data/chatFlow';

interface OfferMessageCardProps {
  timestamp: string;
}

export function OfferMessageCard({ timestamp }: OfferMessageCardProps) {
  const checkoutUrl = getCheckoutUrlWithParams();

  return (
    <article
      aria-label="Convite exclusivo Membro Master"
      className="bg-white rounded-xl rounded-tl-none p-5 sm:p-6 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] max-w-[420px] w-full"
    >
      <p className="text-base font-bold text-[#111B21] leading-snug">
        {OFFER_CONFIG.offerSubtitle}
      </p>

      <ul className="mt-4 space-y-2.5 text-sm text-[#3B4A54]">
        <li className="flex items-start gap-2.5">
          <CalendarCheck className="w-4 h-4 text-[#008069] shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            <strong className="text-[#111B21] font-semibold">1 ano completo de acesso</strong> a todos os conteúdos exclusivos
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <Video className="w-4 h-4 text-[#008069] shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            <strong className="text-[#111B21] font-semibold">+ 1 videochamada exclusiva</strong> comigo todos os meses
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <Check className="w-4 h-4 text-[#008069] shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Condição especial em <strong className="text-[#111B21] font-semibold">pagamento único</strong>, sem mensalidades
          </span>
        </li>
      </ul>

      {/* Price Block */}
      <div className="mt-5 pt-4 border-t border-[#E9EDEF] flex items-baseline justify-between gap-4">
        <div>
          <p className="text-xs text-[#667781] tabular-nums">
            De <span className="line-through">{OFFER_CONFIG.oldPrice}</span> por apenas
          </p>
          <div className="mt-0.5 flex items-baseline gap-2">
            <span className="text-3xl sm:text-4xl font-extrabold text-[#111B21] tabular-nums tracking-tight">
              {OFFER_CONFIG.price}
            </span>
            <span className="text-xs font-medium text-[#667781]">
              {OFFER_CONFIG.priceNote}
            </span>
          </div>
        </div>
        <div className="text-right text-xs text-[#008069] font-bold tabular-nums">
          95% de desconto
        </div>
      </div>

      {/* Primary CTA */}
      <a
        href={checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#008069] hover:bg-[#006B58] active:scale-[0.99] text-white text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-[0_4px_14px_rgba(0,128,105,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008069] whitespace-nowrap"
      >
        <span className="truncate">{OFFER_CONFIG.ctaLabel}</span>
        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      </a>

      <div className="mt-3 flex items-center justify-between gap-2 text-xs text-[#667781]">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#54656F] shrink-0" aria-hidden="true" />
          <span>Pagamento seguro · SSL 256-bit</span>
        </span>
        <span className="tabular-nums shrink-0">{timestamp}</span>
      </div>
    </article>
  );
}
