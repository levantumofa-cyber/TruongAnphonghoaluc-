/**
 * AncientSoundFX — Web Audio API procedural sound synthesizer for authentic
 * Tang Dynasty bamboo-slat scrolls ("sột soạt" parchment/bamboo friction +
 * dry wooden clatter + delicate jade/guzheng overtone).
 */

export const BAMBOO_SCROLL_TIMINGS = {
  rollInMs: 820,
  coiledPauseMs: 200,
  unrollOutMs: 1000,
  get unrollStartMs() {
    return this.rollInMs + this.coiledPauseMs;
  },
  get totalMs() {
    return this.rollInMs + this.coiledPauseMs + this.unrollOutMs;
  },
} as const;

class AncientSoundFX {
  private ctx: AudioContext | null = null;
  private rustleBufferCache = new Map<string, AudioBuffer>();
  public enabled = true;

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      if (!this.ctx || this.ctx.state === 'closed') {
        this.rustleBufferCache.clear();
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private getRustleBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
    const key = `${ctx.sampleRate}:${durationSec.toFixed(2)}`;
    const cached = this.rustleBufferCache.get(key);
    if (cached) return cached;

    const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2) * 1.45 + white * 0.22));
    }
    this.rustleBufferCache.set(key, buffer);
    return buffer;
  }

  private scheduleBambooTap(
    ctx: AudioContext,
    startTime: number,
    freq: number,
    peakGain: number
  ): void {
    try {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.62, startTime + 0.026);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq * 1.35, startTime);
      filter.Q.setValueAtTime(3.2, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.032);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.onended = () => {
        try {
          osc.disconnect();
          filter.disconnect();
          gain.disconnect();
        } catch {
          // Ignore disconnect errors
        }
      };
      osc.start(startTime);
      osc.stop(startTime + 0.036);
    } catch {
      // Ignore Web Audio scheduling errors
    }
  }

  public playPanelRustle(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const duration = 0.19;

      const noise = ctx.createBufferSource();
      noise.buffer = this.getRustleBuffer(ctx, duration);

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(1650, now);
      bandpass.frequency.exponentialRampToValueAtTime(2850, now + 0.075);
      bandpass.frequency.exponentialRampToValueAtTime(1350, now + duration);
      bandpass.Q.setValueAtTime(2.1, now);

      const highpass = ctx.createBiquadFilter();
      highpass.type = 'highpass';
      highpass.frequency.setValueAtTime(620, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.072, now + 0.032);
      gain.gain.exponentialRampToValueAtTime(0.028, now + 0.105);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      noise.connect(bandpass);
      bandpass.connect(highpass);
      highpass.connect(gain);
      gain.connect(ctx.destination);
      noise.onended = () => {
        try {
          noise.disconnect();
          bandpass.disconnect();
          highpass.disconnect();
          gain.disconnect();
        } catch {
          // Ignore disconnect errors
        }
      };
      noise.start(now);
      noise.stop(now + duration + 0.01);

      this.scheduleBambooTap(ctx, now + 0.02, 740, 0.024);
    } catch {
      // Ignore audio failures
    }
  }

  public playBambooRollIn(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const duration = 0.56;

      const noise = ctx.createBufferSource();
      noise.buffer = this.getRustleBuffer(ctx, duration);

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(2450, now);
      bandpass.frequency.exponentialRampToValueAtTime(1450, now + 0.34);
      bandpass.frequency.exponentialRampToValueAtTime(980, now + duration);
      bandpass.Q.setValueAtTime(1.75, now);

      const flutterGain = ctx.createGain();
      flutterGain.gain.setValueAtTime(0.75, now);

      const lfo = ctx.createOscillator();
      const lfoDepth = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(11.5, now);
      lfoDepth.gain.setValueAtTime(0.28, now);
      lfo.connect(lfoDepth);
      lfoDepth.connect(flutterGain.gain);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, now);
      masterGain.gain.linearRampToValueAtTime(0.095, now + 0.08);
      masterGain.gain.linearRampToValueAtTime(0.075, now + 0.36);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      noise.connect(bandpass);
      bandpass.connect(flutterGain);
      flutterGain.connect(masterGain);
      masterGain.connect(ctx.destination);

      noise.onended = () => {
        try {
          noise.disconnect();
          bandpass.disconnect();
          flutterGain.disconnect();
          masterGain.disconnect();
          lfo.disconnect();
          lfoDepth.disconnect();
        } catch {
          // Ignore
        }
      };

      noise.start(now);
      noise.stop(now + duration + 0.02);
      lfo.start(now);
      lfo.stop(now + duration + 0.02);

      const taps: Array<[number, number, number]> = [
        [0.05, 680, 0.03],
        [0.16, 760, 0.036],
        [0.29, 830, 0.032],
        [0.42, 620, 0.038],
      ];
      for (const [offset, freq, vol] of taps) {
        this.scheduleBambooTap(ctx, now + offset, freq, vol);
      }

      const thump = ctx.createOscillator();
      const thumpGain = ctx.createGain();
      thump.type = 'sine';
      thump.frequency.setValueAtTime(185, now + 0.45);
      thump.frequency.exponentialRampToValueAtTime(105, now + 0.54);
      thumpGain.gain.setValueAtTime(0.0001, now + 0.45);
      thumpGain.gain.linearRampToValueAtTime(0.032, now + 0.465);
      thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      thump.connect(thumpGain);
      thumpGain.connect(ctx.destination);
      thump.onended = () => {
        try {
          thump.disconnect();
          thumpGain.disconnect();
        } catch {
          // Ignore
        }
      };
      thump.start(now + 0.45);
      thump.stop(now + 0.56);
    } catch {
      // Ignore audio failures
    }
  }

  public playBambooUnrollOut(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const duration = 0.72;

      const noise = ctx.createBufferSource();
      noise.buffer = this.getRustleBuffer(ctx, duration);

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(980, now);
      bandpass.frequency.exponentialRampToValueAtTime(2650, now + 0.28);
      bandpass.frequency.exponentialRampToValueAtTime(1320, now + duration);
      bandpass.Q.setValueAtTime(1.6, now);

      const flutterGain = ctx.createGain();
      flutterGain.gain.setValueAtTime(0.8, now);

      const lfo = ctx.createOscillator();
      const lfoDepth = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(9.5, now);
      lfoDepth.gain.setValueAtTime(0.22, now);
      lfo.connect(lfoDepth);
      lfoDepth.connect(flutterGain.gain);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, now);
      masterGain.gain.linearRampToValueAtTime(0.105, now + 0.11);
      masterGain.gain.linearRampToValueAtTime(0.068, now + 0.44);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      noise.connect(bandpass);
      bandpass.connect(flutterGain);
      flutterGain.connect(masterGain);
      masterGain.connect(ctx.destination);

      noise.onended = () => {
        try {
          noise.disconnect();
          bandpass.disconnect();
          flutterGain.disconnect();
          masterGain.disconnect();
          lfo.disconnect();
          lfoDepth.disconnect();
        } catch {
          // Ignore
        }
      };

      noise.start(now);
      noise.stop(now + duration + 0.02);
      lfo.start(now);
      lfo.stop(now + duration + 0.02);

      const slats: Array<[number, number, number]> = [
        [0.06, 560, 0.026],
        [0.16, 650, 0.032],
        [0.27, 730, 0.03],
        [0.39, 810, 0.025],
        [0.52, 690, 0.02],
      ];
      for (const [offset, freq, vol] of slats) {
        this.scheduleBambooTap(ctx, now + offset, freq, vol);
      }

      [587.33, 880].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const t0 = now + 0.24 + idx * 0.07;
        osc.frequency.setValueAtTime(freq, t0);
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.linearRampToValueAtTime(0.015, t0 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.48);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.onended = () => {
          try {
            osc.disconnect();
            gain.disconnect();
          } catch {
            // Ignore
          }
        };
        osc.start(t0);
        osc.stop(t0 + 0.5);
      });
    } catch {
      // Ignore audio failures
    }
  }

  /**
   * One dry bamboo-slip "lách cách" click: a slip being picked up into (or laid down
   * from) the roll. Called once per slip by BambooScrollStage, so it is kept tiny.
   */
  public playBambooSlatTick(intensity = 0.7): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const dur = 0.045;
      const noise = ctx.createBufferSource();
      noise.buffer = this.getRustleBuffer(ctx, 0.06);
      noise.playbackRate.setValueAtTime(0.9 + Math.random() * 0.35, now);

      const band = ctx.createBiquadFilter();
      band.type = 'bandpass';
      band.frequency.setValueAtTime(1700 + Math.random() * 1500, now);
      band.Q.setValueAtTime(5.5, now);

      const clickGain = ctx.createGain();
      const peak = 0.05 * Math.max(0.2, Math.min(1, intensity));
      clickGain.gain.setValueAtTime(0.0001, now);
      clickGain.gain.exponentialRampToValueAtTime(peak, now + 0.003);
      clickGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      // Hollow wooden body of the slip
      const body = ctx.createOscillator();
      body.type = 'triangle';
      body.frequency.setValueAtTime(420 + Math.random() * 220, now);
      body.frequency.exponentialRampToValueAtTime(260, now + 0.04);
      const bodyGain = ctx.createGain();
      bodyGain.gain.setValueAtTime(0.0001, now);
      bodyGain.gain.exponentialRampToValueAtTime(peak * 0.45, now + 0.004);
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

      noise.connect(band);
      band.connect(clickGain);
      clickGain.connect(ctx.destination);
      body.connect(bodyGain);
      bodyGain.connect(ctx.destination);

      noise.start(now);
      noise.stop(now + dur + 0.01);
      body.start(now);
      body.stop(now + 0.06);
      body.onended = () => {
        try {
          noise.disconnect();
          band.disconnect();
          clickGain.disconnect();
          body.disconnect();
          bodyGain.disconnect();
        } catch {
          // Ignore
        }
      };
    } catch {
      // Ignore audio failures
    }
  }

  public playBambooFlip(): void {
    this.playBambooRollIn();
  }

  public playChime(success = true): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const notes = success ? [523.25, 659.25, 783.99] : [311.13, 246.94];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.07);
        gain.gain.setValueAtTime(0.055, now + idx * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.onended = () => {
          try {
            osc.disconnect();
            gain.disconnect();
          } catch {
            // Ignore
          }
        };
        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.24);
      });
    } catch {
      // Ignore audio failures
    }
  }
}

export const ancientSfx = new AncientSoundFX();
