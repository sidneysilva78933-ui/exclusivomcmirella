import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, BadgeCheck, CheckCheck, Info, Volume2, VolumeX } from 'lucide-react';
import {
  ChatMessage,
  INTRO_BEATS,
  LegalDocType,
  OFFER_CONFIG,
  QUESTION_RESPONSES,
  QuickReplyOption,
  REVEAL_BEATS,
  STAGE_1_QUICK_REPLIES,
  STAGE_2_QUICK_REPLIES,
  STAGE_3_QUICK_REPLIES,
  ScriptedBeat,
  formatNowTime,
  formatTodayPtBr,
  getCheckoutUrlWithParams,
  getOfferBeats,
} from './data/chatFlow';
import { chatSounds } from './utils/chatSounds';
import { Avatar } from './components/Avatar';
import { AudioNoteBubble } from './components/AudioNoteBubble';
import { ImageMessageBubble } from './components/ImageMessageBubble';
import { OfferMessageCard } from './components/OfferMessageCard';
import { ChatSidebar } from './components/ChatSidebar';
import { LegalModal } from './components/LegalModal';

type FunnelStage = 1 | 2 | 3;

export default function App() {
  const todayStr = useMemo(() => formatTodayPtBr(), []);
  const checkoutUrl = useMemo(() => getCheckoutUrlWithParams(), []);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [stage, setStage] = useState<FunnelStage>(1);
  const [isTyping, setIsTyping] = useState<boolean>(true);
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [offerShown, setOfferShown] = useState<boolean>(false);
  const [askedQuestions, setAskedQuestions] = useState<string[]>([]);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const timeoutsRef = useRef<number[]>([]);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const idCounterRef = useRef<number>(1);

  const nextId = useCallback(() => {
    idCounterRef.current += 1;
    return `msg-${idCounterRef.current}`;
  }, []);

  const clearPendingTimers = useCallback(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  const scheduleBeats = useCallback(
    (beats: ScriptedBeat[], onComplete?: () => void) => {
      clearPendingTimers();
      setIsTyping(true);
      let accumulated = 0;

      beats.forEach((beat, index) => {
        accumulated += beat.delayMs;
        const timerId = window.setTimeout(() => {
          const newMsg: ChatMessage = {
            id: nextId(),
            sender: 'mirella',
            kind: beat.kind,
            text: beat.text,
            emphasis: beat.emphasis,
            audioDurationSeconds: beat.audioDurationSeconds,
            audioTranscript: beat.audioTranscript,
            imageSrc: beat.imageSrc,
            imageAlt: beat.imageAlt,
            imageCaption: beat.imageCaption,
            timestamp: formatNowTime(),
          };
          setMessages((prev) => [...prev, newMsg]);
          chatSounds.playIncoming();

          if (beat.kind === 'offer') {
            setOfferShown(true);
          }

          if (index === beats.length - 1) {
            setIsTyping(false);
            onComplete?.();
          }
        }, accumulated);
        timeoutsRef.current.push(timerId);
      });
    },
    [clearPendingTimers, nextId],
  );

  useEffect(() => {
    const unlockOnInteraction = () => {
      chatSounds.unlock();
    };
    window.addEventListener('pointerdown', unlockOnInteraction, { passive: true });
    window.addEventListener('keydown', unlockOnInteraction, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockOnInteraction);
      window.removeEventListener('keydown', unlockOnInteraction);
    };
  }, []);

  const toggleSound = () => {
    chatSounds.unlock();
    setSoundEnabled((prev) => {
      const next = !prev;
      chatSounds.setMuted(!next);
      if (next) {
        chatSounds.playOutgoing();
      }
      return next;
    });
  };

  const startConversation = useCallback(() => {
    clearPendingTimers();
    setMessages([]);
    setStage(1);
    setOfferShown(false);
    setAskedQuestions([]);
    scheduleBeats(INTRO_BEATS);
  }, [clearPendingTimers, scheduleBeats]);

  useEffect(() => {
    startConversation();
    return () => clearPendingTimers();
  }, [startConversation, clearPendingTimers]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isTyping]);

  const appendUserMessage = useCallback(
    (text: string) => {
      chatSounds.unlock();
      chatSounds.playOutgoing();
      const userMsg: ChatMessage = {
        id: nextId(),
        sender: 'user',
        kind: 'text',
        text,
        timestamp: formatNowTime(),
      };
      setMessages((prev) => [...prev, userMsg]);
    },
    [nextId],
  );

  const handleQuickReply = (option: QuickReplyOption) => {
    if (option.action === 'checkout') {
      appendUserMessage(option.label);
      return;
    }

    appendUserMessage(option.label);

    if (option.action === 'advance') {
      if (stage === 1) {
        setStage(2);
        scheduleBeats(REVEAL_BEATS);
      } else if (stage === 2) {
        setStage(3);
        scheduleBeats(getOfferBeats());
      }
      return;
    }

    if (option.action === 'question' && option.questionKey) {
      const key = option.questionKey;
      setAskedQuestions((prev) => (prev.includes(key) ? prev : [...prev, key]));
      scheduleBeats(QUESTION_RESPONSES[key]);
    }
  };

  const activeQuickReplies = useMemo(() => {
    if (isTyping) return [];
    if (stage === 1) return STAGE_1_QUICK_REPLIES;
    if (stage === 2) return STAGE_2_QUICK_REPLIES;
    return STAGE_3_QUICK_REPLIES.filter(
      (opt) => !opt.questionKey || !askedQuestions.includes(opt.questionKey),
    );
  }, [askedQuestions, isTyping, stage]);

  const lastMessage = messages[messages.length - 1];
  const lastPreview = useMemo(() => {
    if (!lastMessage) return 'Iniciando conversa...';
    if (lastMessage.kind === 'audio') return 'Mensagem de voz';
    if (lastMessage.kind === 'image') return 'Foto';
    if (lastMessage.kind === 'offer') return 'Convite Membro Master · R$ 9,90';
    return lastMessage.emphasis || lastMessage.text || '';
  }, [lastMessage]);

  const lastTime = lastMessage?.timestamp ?? formatNowTime();

  return (
    <div className="h-dvh w-full flex overflow-hidden bg-[#EFEAE2] text-[#111B21]">
      {/* Desktop Left Sidebar */}
      <div className="hidden lg:block w-[360px] xl:w-[390px] shrink-0 border-r border-[#D1D7DB]">
        <ChatSidebar
          lastMessagePreview={lastPreview}
          lastMessageTime={lastTime}
          isTyping={isTyping}
          onOpenLegal={setLegalDoc}
          onRestartChat={startConversation}
        />
      </div>

      {/* Main Chat Pane */}
      <main className="flex-1 flex flex-col min-w-0 h-full">
        {/* WhatsApp Chat Header */}
        <header className="h-16 px-3.5 sm:px-6 bg-[#008069] text-white flex items-center justify-between gap-3 shrink-0 z-20 shadow-xs">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="lg:pointer-events-none flex items-center gap-3 min-w-0 text-left cursor-pointer lg:cursor-default"
              aria-label="Abrir detalhes do convite Membro Master"
            >
              <Avatar size="md" className="border-white/25" />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h1 className="text-sm sm:text-[15px] font-bold text-white truncate">
                    {OFFER_CONFIG.personaName}
                  </h1>
                  <BadgeCheck className="w-4 h-4 text-[#7AE6C5] shrink-0" aria-label="Conta verificada" />
                </div>
                <p className="text-xs text-white/85 truncate">
                  {isTyping ? 'digitando...' : 'online'}
                </p>
              </div>
            </button>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundEnabled ? 'Silenciar sons do chat' : 'Ativar sons do chat'}
              title={soundEnabled ? 'Som ativado' : 'Som silenciado'}
              className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-white/90 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>

            {offerShown && (
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3.5 sm:px-4 rounded-xl bg-white hover:bg-[#F0F2F5] text-[#008069] text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Garantir {OFFER_CONFIG.price}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="Informações da oferta e suporte"
              className="lg:hidden min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-white/90 hover:bg-white/15 transition-colors cursor-pointer"
            >
              <Info className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Scrollable Message Stream */}
        <section
          aria-label="Mensagens da conversa"
          className="flex-1 overflow-y-auto chat-wallpaper chat-scroll"
        >
          <div className="max-w-3xl mx-auto px-3.5 sm:px-6 py-5 sm:py-7 space-y-2.5">
            {/* Quiet Date Separator */}
            <div className="flex items-center gap-3 py-2" role="separator">
              <div className="flex-1 h-px bg-[#D7CFC3]" />
              <span className="text-xs font-medium text-[#54656F] whitespace-nowrap">
                Hoje · {todayStr}
              </span>
              <div className="flex-1 h-px bg-[#D7CFC3]" />
            </div>

            {messages.map((msg) => {
              const isUser = msg.sender === 'user';

              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && <Avatar size="sm" className="hidden sm:flex mb-0.5" />}

                  {msg.kind === 'audio' && (
                    <AudioNoteBubble
                      durationSeconds={msg.audioDurationSeconds ?? 14}
                      timestamp={msg.timestamp}
                    />
                  )}

                  {msg.kind === 'image' && msg.imageSrc && (
                    <ImageMessageBubble
                      src={msg.imageSrc}
                      alt={msg.imageAlt ?? 'Foto enviada por MC Mirella'}
                      caption={msg.imageCaption}
                      timestamp={msg.timestamp}
                    />
                  )}

                  {msg.kind === 'offer' && (
                    <OfferMessageCard timestamp={msg.timestamp} />
                  )}

                  {msg.kind === 'text' && (
                    <div
                      className={`max-w-[85%] sm:max-w-[74%] px-3.5 py-2.5 text-[15px] leading-relaxed shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] ${
                        isUser
                          ? 'bg-[#D9FDD3] text-[#111B21] rounded-xl rounded-tr-none'
                          : 'bg-white text-[#111B21] rounded-xl rounded-tl-none'
                      }`}
                    >
                      {msg.emphasis && (
                        <p className="font-bold text-[#111B21] mb-1">{msg.emphasis}</p>
                      )}
                      {msg.text && <p className="whitespace-pre-line">{msg.text}</p>}

                      <div className="mt-1 flex items-center justify-end gap-1 text-[11px] text-[#667781] tabular-nums">
                        <span>{msg.timestamp}</span>
                        {isUser && (
                          <CheckCheck className="w-4 h-4 text-[#53BDEB]" aria-label="Lida" />
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}

            {/* Live Typing Bubble */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16 }}
                className="flex items-end gap-2 justify-start"
                aria-live="polite"
              >
                <Avatar size="sm" className="hidden sm:flex mb-0.5" />
                <div className="bg-white rounded-xl rounded-tl-none px-4 py-3.5 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] inline-flex items-center gap-1.5">
                  <span className="sr-only">MC Mirella está digitando</span>
                  <span className="w-2 h-2 rounded-full bg-[#00A884] typing-dot" />
                  <span className="w-2 h-2 rounded-full bg-[#00A884] typing-dot" />
                  <span className="w-2 h-2 rounded-full bg-[#00A884] typing-dot" />
                </div>
              </motion.div>
            )}

            <div ref={bottomRef} className="h-2" />
          </div>
        </section>

        {/* Bottom Thumb-Zone Quick Replies */}
        {activeQuickReplies.length > 0 && (
          <div className="bg-[#F0F2F5] border-t border-[#D1D7DB] shrink-0">
            <div className="max-w-3xl mx-auto px-3.5 sm:px-6 py-3 sm:py-3.5">
              <div
                className="flex items-center gap-2 overflow-x-auto pb-0.5 sm:flex-wrap"
                role="group"
                aria-label="Respostas rápidas"
              >
                {activeQuickReplies.map((option) =>
                  option.action === 'checkout' ? (
                    <a
                      key={option.id}
                      href={checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleQuickReply(option)}
                      className="min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 bg-[#008069] hover:bg-[#006B58] text-white shadow-[0_2px_8px_rgba(0,128,105,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008069]"
                    >
                      <span>{option.label}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleQuickReply(option)}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008069] ${
                        option.highlight
                          ? 'bg-[#008069] hover:bg-[#006B58] text-white shadow-[0_2px_8px_rgba(0,128,105,0.22)]'
                          : 'bg-white hover:bg-[#F7F8FA] text-[#111B21] border border-[#D1D7DB]'
                      }`}
                    >
                      {option.label}
                    </button>
                  ),
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Slide-Over Details Drawer */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden flex justify-end bg-[#111B21]/50 backdrop-blur-xs"
          onClick={() => setMobileDrawerOpen(false)}
        >
          <div
            className="w-[88%] max-w-sm h-full bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <ChatSidebar
              lastMessagePreview={lastPreview}
              lastMessageTime={lastTime}
              isTyping={isTyping}
              onOpenLegal={(doc) => {
                setMobileDrawerOpen(false);
                setLegalDoc(doc);
              }}
              onRestartChat={startConversation}
              onCloseMobileDrawer={() => setMobileDrawerOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Legal & Support Modal */}
      {legalDoc && <LegalModal type={legalDoc} onClose={() => setLegalDoc(null)} />}
    </div>
  );
}
