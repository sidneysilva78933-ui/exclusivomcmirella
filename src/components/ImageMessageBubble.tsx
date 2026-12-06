import { useEffect, useState } from 'react';
import { ImageOff, X } from 'lucide-react';

interface ImageMessageBubbleProps {
  src: string;
  alt: string;
  caption?: string;
  timestamp: string;
}

export function ImageMessageBubble({ src, alt, caption, timestamp }: ImageMessageBubbleProps) {
  const [failed, setFailed] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [expanded]);

  return (
    <>
      <div className="bg-white rounded-xl rounded-tl-none p-1.5 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] max-w-[290px] sm:max-w-[320px] w-full">
        <button
          type="button"
          onClick={() => !failed && setExpanded(true)}
          aria-label="Ampliar foto"
          className="relative block w-full aspect-[3/4] rounded-lg overflow-hidden bg-[#E9EDEF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008069]"
        >
          {!failed ? (
            <>
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                onError={() => setFailed(true)}
                className="w-full h-full object-cover object-top"
              />
              {!caption && (
                <div
                  className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/65 to-transparent flex items-end justify-end px-2.5 pb-1.5"
                  aria-hidden="true"
                >
                  <span className="text-[11px] font-medium text-white/95 tabular-nums">
                    {timestamp}
                  </span>
                </div>
              )}
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#667781] p-4">
              <ImageOff className="w-6 h-6" aria-hidden="true" />
              <span className="text-xs font-medium">Imagem indisponível</span>
            </div>
          )}
        </button>

        {caption && (
          <div className="px-2.5 pt-2 pb-1">
            <p className="text-[15px] leading-relaxed text-[#111B21]">{caption}</p>
            <div className="mt-1 flex justify-end text-[11px] text-[#667781] tabular-nums">
              <span>{timestamp}</span>
            </div>
          </div>
        )}
      </div>

      {expanded && !failed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Visualização da foto"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1917]/85 backdrop-blur-xs"
          onClick={() => setExpanded(false)}
        >
          <button
            type="button"
            onClick={() => setExpanded(false)}
            aria-label="Fechar foto"
            className="fixed top-4 right-4 min-w-[44px] min-h-[44px] rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-full rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </>
  );
}
