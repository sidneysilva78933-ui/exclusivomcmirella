export type MessageSender = 'mirella' | 'user';

export type MessageKind = 'text' | 'audio' | 'image' | 'offer';

export interface ChatMessage {
  id: string;
  sender: MessageSender;
  kind: MessageKind;
  text?: string;
  emphasis?: string;
  timestamp: string;
  audioDurationSeconds?: number;
  audioTranscript?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export interface QuickReplyOption {
  id: string;
  label: string;
  action: 'advance' | 'question' | 'checkout';
  questionKey?: 'videochamada' | 'pagamento' | 'acesso';
  highlight?: boolean;
}

export type LegalDocType = 'termos' | 'privacidade' | 'suporte';

export const ASSETS = {
  mirellaAvatar:
    'https://i.postimg.cc/dt63rrfN/Quando-Beat-Solta-(Compartilhar-e-comentar)-mirella-mcmirella-explorepage-post.webp',
  vipCardCover: '/src/assets/images/vip_card_cover_1796307094438.jpg',
  voiceNoteAudio:
    '/assets/aistudio/Mc-Mirella-2026-12-03-11-31-_tom-caloroso-e-animado_-_Oi-amor__-_pausa_-Pass_4bb7e010.mp3',
  offerPreviewPhoto:
    '/assets/aistudio/Me_desculpe____mirella__mcmirella__badmi__photograph__omg_56dddab2.webp',
} as const;

export const OFFER_CONFIG = {
  checkoutBaseUrl: 'https://checkout.pagamentosimples.icu/yybbg5vo',
  personaName: 'MC Mirella',
  personaSubtitle: 'Conta oficial · Membro Master',
  offerTitle: 'Membro Master',
  offerSubtitle: '1 ano de acesso ao meu conteúdo exclusivo',
  oldPrice: 'R$ 197,00',
  price: 'R$ 9,90',
  priceNote: 'Pagamento único',
  bonusVideoCall: '1 videochamada exclusiva comigo todos os meses',
  upgradeNote:
    'O valor de R$ 9,90 é uma condição especial de upgrade, disponível somente nesta página.',
  ctaLabel: 'Quero ser Membro Master por R$ 9,90',
  ctaSubline: 'Oferta exclusiva · Pagamento único · Acesso por 1 ano',
  supportEmail: 'suporte@seucheckout.com',
  copyright: '© 2026 — Todos os direitos reservados.',
} as const;

export function getCheckoutUrlWithParams(): string {
  if (typeof window === 'undefined' || !window.location.search) {
    return OFFER_CONFIG.checkoutBaseUrl;
  }
  const currentParams = new URLSearchParams(window.location.search);
  if ([...currentParams.keys()].length === 0) {
    return OFFER_CONFIG.checkoutBaseUrl;
  }
  const target = new URL(OFFER_CONFIG.checkoutBaseUrl);
  currentParams.forEach((value, key) => {
    if (!target.searchParams.has(key)) {
      target.searchParams.set(key, value);
    }
  });
  return target.toString();
}

export function formatTodayPtBr(): string {
  return new Date().toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function formatNowTime(): string {
  return new Date().toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export interface ScriptedBeat {
  kind: MessageKind;
  text?: string;
  emphasis?: string;
  audioDurationSeconds?: number;
  audioTranscript?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
  delayMs: number;
}

export const INTRO_BEATS: ScriptedBeat[] = [
  {
    kind: 'text',
    text: 'Oi! Parabéns, você está dentro! 🎉',
    delayMs: 2000,
  },
  {
    kind: 'image',
    imageSrc: ASSETS.offerPreviewPhoto,
    imageAlt: 'Foto exclusiva de MC Mirella',
    delayMs: 2000,
  },
  {
    kind: 'text',
    text: 'Sua compra do Privacy da MC Mirella foi confirmada e você também já entrou no nosso grupo exclusivo. ❤️',
    delayMs: 2000,
  },
  {
    kind: 'text',
    text: 'Mas espera... antes de fechar essa tela, liberei uma surpresa exclusiva só pra você aqui no privado.',
    delayMs: 2000,
  },
];

export const STAGE_1_QUICK_REPLIES: QuickReplyOption[] = [
  { id: 'qr-surpresa', label: 'Qual é a surpresa?', action: 'advance', highlight: true },
  { id: 'qr-agora', label: 'Quero saber agora', action: 'advance' },
];

export const REVEAL_BEATS: ScriptedBeat[] = [
  {
    kind: 'text',
    emphasis: 'Você foi selecionada para se tornar Membro Master.',
    text: 'Dentre quem acabou de confirmar a entrada hoje, o sistema liberou um convite especial pro seu acesso.',
    delayMs: 2000,
  },
  {
    kind: 'audio',
    audioDurationSeconds: 14,
    audioTranscript:
      'Oi amor! Passei rapidinho aqui pra te avisar que você foi selecionada pro Membro Master. Além de 1 ano inteiro de acesso ao meu conteúdo exclusivo, você ainda participa de uma videochamada exclusiva comigo todos os meses.',
    delayMs: 2000,
  },
  {
    kind: 'text',
    text: 'Quer ver a condição especial que eu liberei só nessa conversa?',
    delayMs: 2000,
  },
];

export const STAGE_2_QUICK_REPLIES: QuickReplyOption[] = [
  { id: 'qr-beneficios', label: 'Sim, quero ver a oferta', action: 'advance', highlight: true },
  { id: 'qr-valor', label: 'Quanto custa o upgrade?', action: 'advance' },
];

export function getOfferBeats(): ScriptedBeat[] {
  return [
    {
      kind: 'text',
      text: 'Olha tudo o que está liberado pra você ativar agora como Membro Master:',
      delayMs: 2000,
    },
    {
      kind: 'offer',
      delayMs: 2000,
    },
  ];
}

export const STAGE_3_QUICK_REPLIES: QuickReplyOption[] = [
  {
    id: 'qr-checkout',
    label: 'Garantir Membro Master por R$ 9,90',
    action: 'checkout',
    highlight: true,
  },
  {
    id: 'qr-video',
    label: 'Como funciona a videochamada?',
    action: 'question',
    questionKey: 'videochamada',
  },
  {
    id: 'qr-unico',
    label: 'É pagamento único mesmo?',
    action: 'question',
    questionKey: 'pagamento',
  },
  {
    id: 'qr-acesso',
    label: 'Como recebo o acesso?',
    action: 'question',
    questionKey: 'acesso',
  },
];

export const QUESTION_RESPONSES: Record<'videochamada' | 'pagamento' | 'acesso', ScriptedBeat[]> = {
  videochamada: [
    {
      kind: 'text',
      text: 'Funciona assim: todos os meses você recebe o convite exclusivo direto nos dados cadastrados na sua compra para participar da videochamada comigo.',
      delayMs: 2000,
    },
    {
      kind: 'text',
      text: 'E tudo isso já está incluso no upgrade único de R$ 9,90 junto com 1 ano completo de acesso ao meu conteúdo. Quer garantir a sua vaga agora?',
      delayMs: 2000,
    },
  ],
  pagamento: [
    {
      kind: 'text',
      text: 'Sim! É pagamento único de R$ 9,90, sem mensalidades ocultas e sem cobrança recorrente.',
      delayMs: 2000,
    },
    {
      kind: 'text',
      text: 'Você paga uma única vez hoje e já garante 1 ano completo de acesso ao conteúdo exclusivo + 1 videochamada mensal comigo.',
      delayMs: 2000,
    },
  ],
  acesso: [
    {
      kind: 'text',
      text: 'Assim que o pagamento de R$ 9,90 é confirmado, o seu upgrade Membro Master é vinculado automaticamente aos dados cadastrados na sua compra original, com proteção SSL 256-bit.',
      delayMs: 2000,
    },
    {
      kind: 'text',
      text: 'E se precisar de qualquer ajuda, nosso suporte responde por e-mail em suporte@seucheckout.com em até 2 horas úteis.',
      delayMs: 2000,
    },
  ],
};

export function resolveFreeTextReply(input: string, offerShown: boolean): ScriptedBeat[] {
  const normalized = input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  if (normalized.includes('video') || normalized.includes('chamada') || normalized.includes('call') || normalized.includes('live')) {
    return QUESTION_RESPONSES.videochamada;
  }

  if (
    normalized.includes('unico') ||
    normalized.includes('mensal') ||
    normalized.includes('pix') ||
    normalized.includes('cartao') ||
    normalized.includes('valor') ||
    normalized.includes('preco') ||
    normalized.includes('custa') ||
    normalized.includes('9,90') ||
    normalized.includes('9.90')
  ) {
    return QUESTION_RESPONSES.pagamento;
  }

  if (
    normalized.includes('acesso') ||
    normalized.includes('receb') ||
    normalized.includes('login') ||
    normalized.includes('senha') ||
    normalized.includes('segur') ||
    normalized.includes('suporte') ||
    normalized.includes('ajuda')
  ) {
    return QUESTION_RESPONSES.acesso;
  }

  if (!offerShown) {
    return [
      {
        kind: 'text',
        text: 'Já vou te mostrar tudo certinho aqui! Olha só o que está liberado pra você agora:',
        delayMs: 850,
      },
      {
        kind: 'offer',
        delayMs: 1000,
      },
    ];
  }

  return [
    {
      kind: 'text',
      text: 'Pode ficar tranquila! O upgrade Membro Master garante 1 ano de acesso ao meu conteúdo exclusivo + 1 videochamada mensal comigo por apenas R$ 9,90 em pagamento único.',
      delayMs: 1050,
    },
    {
      kind: 'text',
      text: 'É só tocar no botão "Quero ser Membro Master por R$ 9,90" aqui em cima ou abaixo para concluir o upgrade com segurança.',
      delayMs: 900,
    },
  ];
}
