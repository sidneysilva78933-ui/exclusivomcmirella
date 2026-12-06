class ChatSoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  /**
   * Classic WhatsApp-like incoming message chime: two crisp, warm ascending tones.
   */
  public playIncoming(): void {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;

    // Tone 1 (soft warm pop)
    this.triggerTone(ctx, {
      startTime: now,
      duration: 0.095,
      freqStart: 784, // G5
      freqEnd: 880,   // A5
      peakGain: 0.14,
      type: 'sine',
    });

    // Tone 2 (brighter crisp resolution)
    this.triggerTone(ctx, {
      startTime: now + 0.075,
      duration: 0.145,
      freqStart: 1046.5, // C6
      freqEnd: 1174.6,   // D6
      peakGain: 0.15,
      type: 'sine',
    });

    // Gentle harmonic shimmer on the second tone
    this.triggerTone(ctx, {
      startTime: now + 0.075,
      duration: 0.11,
      freqStart: 2093,
      freqEnd: 2093,
      peakGain: 0.03,
      type: 'triangle',
    });
  }

  /**
   * Classic WhatsApp-like outgoing send pop: short, crisp upward pitch pop.
   */
  public playOutgoing(): void {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    this.triggerTone(ctx, {
      startTime: now,
      duration: 0.075,
      freqStart: 520,
      freqEnd: 820,
      peakGain: 0.12,
      type: 'sine',
    });
  }

  /**
   * Subtle voice-note start tap sound (WhatsApp voice message play cue).
   */
  public playAudioStart(): void {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    this.triggerTone(ctx, {
      startTime: now,
      duration: 0.065,
      freqStart: 620,
      freqEnd: 740,
      peakGain: 0.09,
      type: 'sine',
    });
  }

  /**
   * Subtle voice-note finished cue (WhatsApp voice message end double-beep).
   */
  public playAudioEnd(): void {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    this.triggerTone(ctx, {
      startTime: now,
      duration: 0.07,
      freqStart: 660,
      freqEnd: 620,
      peakGain: 0.09,
      type: 'sine',
    });
    this.triggerTone(ctx, {
      startTime: now + 0.085,
      duration: 0.11,
      freqStart: 520,
      freqEnd: 460,
      peakGain: 0.09,
      type: 'sine',
    });
  }

  private triggerTone(
    ctx: AudioContext,
    opts: {
      startTime: number;
      duration: number;
      freqStart: number;
      freqEnd: number;
      peakGain: number;
      type: OscillatorType;
    },
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = opts.type;
    osc.frequency.setValueAtTime(opts.freqStart, opts.startTime);
    if (opts.freqEnd !== opts.freqStart) {
      osc.frequency.exponentialRampToValueAtTime(opts.freqEnd, opts.startTime + opts.duration * 0.65);
    }

    gain.gain.setValueAtTime(0.0001, opts.startTime);
    gain.gain.linearRampToValueAtTime(opts.peakGain, opts.startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, opts.startTime + opts.duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(opts.startTime);
    osc.stop(opts.startTime + opts.duration + 0.02);
  }
}

export const chatSounds = new ChatSoundEngine();
