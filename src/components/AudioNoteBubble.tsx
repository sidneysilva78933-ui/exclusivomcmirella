import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { ASSETS } from '../data/chatFlow';
import { chatSounds } from '../utils/chatSounds';
import { Avatar } from './Avatar';

interface AudioNoteBubbleProps {
  durationSeconds: number;
  timestamp: string;
  audioSrc?: string;
}

const WAVEFORM_BARS = [
  28, 46, 72, 54, 88, 64, 42, 78, 92, 58, 40, 68, 84, 50, 36, 74, 96, 62, 48, 70, 82, 52, 38, 60,
  76, 44, 32, 56,
];

function formatSeconds(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return '0:00';
  const clamped = Math.floor(totalSeconds);
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function AudioNoteBubble({
  durationSeconds,
  timestamp,
  audioSrc = ASSETS.voiceNoteAudio,
}: AudioNoteBubbleProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(durationSeconds);
  const [elapsed, setElapsed] = useState(0);
  const [speed, setSpeed] = useState<1 | 1.5 | 2>(1);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };

    const handleTimeUpdate = () => {
      setElapsed(audio.currentTime);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setElapsed(0);
      chatSounds.playAudioEnd();
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handlePlay = () => {
      setIsPlaying(true);
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('play', handlePlay);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('play', handlePlay);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      chatSounds.unlock();
      chatSounds.playAudioStart();
      audio.playbackRate = speed;
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    }
  };

  const seekTo = (nextSeconds: number) => {
    const clamped = Math.max(0, Math.min(duration, nextSeconds));
    setElapsed(clamped);
    if (audioRef.current) {
      audioRef.current.currentTime = clamped;
    }
  };

  const cycleSpeed = () => {
    setSpeed((prev) => (prev === 1 ? 1.5 : prev === 1.5 ? 2 : 1));
  };

  const progressRatio = duration > 0 ? Math.min(1, elapsed / duration) : 0;
  const activeBarCount = Math.round(progressRatio * WAVEFORM_BARS.length);

  return (
    <div className="bg-white rounded-xl rounded-tl-none px-3.5 py-3 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] max-w-[340px] w-full">
      <audio ref={audioRef} src={audioSrc} preload="metadata" />

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pausar mensagem de voz' : 'Ouvir mensagem de voz'}
          className="w-11 h-11 shrink-0 rounded-full bg-[#008069] hover:bg-[#006B58] text-white flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008069] cursor-pointer"
        >
          {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
        </button>

        <div className="flex-1 min-w-0">
          <div
            className="flex items-center gap-[3px] h-7 cursor-pointer"
            role="slider"
            aria-label="Progresso do áudio"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(elapsed)}
            tabIndex={0}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
              seekTo(ratio * duration);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') seekTo(elapsed + 2);
              if (e.key === 'ArrowLeft') seekTo(elapsed - 2);
            }}
          >
            {WAVEFORM_BARS.map((heightPct, idx) => {
              const filled = idx < activeBarCount;
              return (
                <span
                  key={idx}
                  style={{ height: `${heightPct}%` }}
                  className={`flex-1 rounded-full transition-colors duration-150 ${
                    filled ? 'bg-[#00A884]' : 'bg-[#CED4D9]'
                  }`}
                />
              );
            })}
          </div>

          <div className="mt-1.5 flex items-center justify-between text-xs text-[#667781] tabular-nums">
            <span>{isPlaying || elapsed > 0 ? formatSeconds(elapsed) : formatSeconds(duration)}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={cycleSpeed}
                className="text-xs font-semibold text-[#54656F] hover:text-[#111B21] transition-colors whitespace-nowrap cursor-pointer"
                aria-label="Alterar velocidade de reprodução"
              >
                {speed}x
              </button>
              <span aria-hidden="true">·</span>
              <span>{timestamp}</span>
            </div>
          </div>
        </div>

        <Avatar size="sm" />
      </div>
    </div>
  );
}
