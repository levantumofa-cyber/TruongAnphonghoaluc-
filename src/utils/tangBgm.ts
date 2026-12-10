// Curated Ancient Chinese / Tang Dynasty Acoustic Background Music Engine
// Plays real mastered acoustic & studio cổ trang tracks (Guzheng, Xiao, Guqin, Cổ Phong Strings)
// with smooth crossfades, persistent user preferences, and automatic Mandarin TTS speech ducking.

export type TangBgmTrackId =
  | 'truong_an_thinh_the'
  | 'tra_dinh_thu_nguyet'
  | 'tay_thi_hoa_dang'
  | 'tuyet_son_bien_ai';

export interface TangBgmTrackMeta {
  id: TangBgmTrackId;
  name: string;
  hanzi: string;
  instruments: string;
  mood: string;
  scaleLabel: string;
  bpm: number;
  audioUrl: string;
  attribution: string;
}

export const TANG_BGM_TRACKS: TangBgmTrackMeta[] = [
  {
    id: 'truong_an_thinh_the',
    name: 'Đào Hoa Nhã Khúc',
    hanzi: '桃花雅曲',
    instruments: 'Cổ Tranh · Sáo Trúc · Đàn Nhị',
    mood: 'Dịu êm · Thư thái Trường An',
    scaleLabel: 'Ngũ cung êm dịu',
    bpm: 64,
    audioUrl: '/assets/audio/truong_an_thinh_the.mp3',
    attribution: 'Taohua · PeriTune (CC BY 3.0)',
  },
  {
    id: 'tra_dinh_thu_nguyet',
    name: 'Thần Tiên Trà Đình',
    hanzi: '神仙茶亭',
    instruments: 'Cổ Tranh · Dây Cổ Phong · Tiêu Sáo',
    mood: 'Tao nhã · Thi vị cổ trang',
    scaleLabel: 'Cổ phong thanh thoát',
    bpm: 60,
    audioUrl: '/assets/audio/tra_dinh_thu_nguyet.mp3',
    attribution: 'Shenxian · PeriTune (CC BY 3.0)',
  },
  {
    id: 'tay_thi_hoa_dang',
    name: 'Nguyệt Hạ Tiêu Cầm',
    hanzi: '月下箫琴',
    instruments: 'Tiêu Trúc · Đàn Tranh · Đêm Thanh',
    mood: 'Sâu lắng · Tĩnh tâm học chữ',
    scaleLabel: 'Thủy mặc dịu nhẹ',
    bpm: 56,
    audioUrl: '/assets/audio/tay_thi_hoa_dang.mp3',
    attribution: 'Oboro · PeriTune (CC BY 3.0)',
  },
  {
    id: 'tuyet_son_bien_ai',
    name: 'Dương Quan Cổ Cầm',
    hanzi: '阳关三叠',
    instruments: 'Cổ Cầm Thất Huyền Thu Âm Thật',
    mood: 'Tĩnh tại · Thiền định Đường thi',
    scaleLabel: 'Cổ cầm nguyên bản',
    bpm: 54,
    audioUrl: '/assets/audio/tuyet_son_bien_ai.mp3',
    attribution: 'Yangguan Sandie · CharlieHuang (CC BY-SA 3.0)',
  },
];

export function getTangBgmTrackById(id: string): TangBgmTrackMeta {
  return TANG_BGM_TRACKS.find((t) => t.id === id) ?? TANG_BGM_TRACKS[0];
}

const STORAGE_TRACK_KEY = 'truongan_bgm_track_v2';
const STORAGE_VOL_KEY = 'truongan_bgm_volume_v2';

function clampVolume(value: number): number {
  if (!Number.isFinite(value)) return 0.36;
  return Math.max(0, Math.min(1, value));
}

function canUseBrowserAudio(): boolean {
  return typeof window !== 'undefined' && typeof window.Audio !== 'undefined';
}

interface ActiveFade {
  timerId: number;
  audio: HTMLAudioElement;
}

class TangBgmEngine {
  private currentTrackId: TangBgmTrackId = 'truong_an_thinh_the';
  private userVolume = 0.36;
  private isPlayingState = false;
  private isDucked = false;
  private duckTimer: number | null = null;

  private activeAudio: HTMLAudioElement | null = null;
  private activeFades: ActiveFade[] = [];

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        const savedTrack = window.localStorage.getItem(STORAGE_TRACK_KEY);
        if (savedTrack && TANG_BGM_TRACKS.some((t) => t.id === savedTrack)) {
          this.currentTrackId = savedTrack as TangBgmTrackId;
        }
        const savedVol = window.localStorage.getItem(STORAGE_VOL_KEY);
        if (savedVol !== null) {
          this.userVolume = clampVolume(Number(savedVol));
        }
      } catch {
        // Ignore storage restrictions inside sandboxed iframes
      }
    }
  }

  private getEffectiveVolume(): number {
    // Soft perceived ceiling so background music always stays gentle & non-intrusive
    const base = this.userVolume * 0.78;
    const duckFactor = this.isDucked ? 0.22 : 1;
    return clampVolume(base * duckFactor);
  }

  private cancelFadesFor(audio: HTMLAudioElement): void {
    this.activeFades = this.activeFades.filter((fade) => {
      if (fade.audio === audio) {
        if (typeof window !== 'undefined') window.clearInterval(fade.timerId);
        return false;
      }
      return true;
    });
  }

  private fadeAudio(
    audio: HTMLAudioElement,
    targetVolume: number,
    durationMs: number,
    onDone?: () => void
  ): void {
    if (typeof window === 'undefined') {
      onDone?.();
      return;
    }

    this.cancelFadesFor(audio);

    const startVol = clampVolume(audio.volume);
    const safeTarget = clampVolume(targetVolume);
    const steps = Math.max(1, Math.round(durationMs / 35));
    let currentStep = 0;

    if (Math.abs(safeTarget - startVol) < 0.004) {
      try {
        audio.volume = safeTarget;
      } catch {
        // Ignore read-only volume exceptions on mobile Safari
      }
      onDone?.();
      return;
    }

    const timerId = window.setInterval(() => {
      currentStep += 1;
      const ratio = Math.min(1, currentStep / steps);
      const eased = ratio < 0.5 ? 2 * ratio * ratio : 1 - Math.pow(-2 * ratio + 2, 2) / 2;
      try {
        audio.volume = clampVolume(startVol + (safeTarget - startVol) * eased);
      } catch {
        // Ignore volume errors
      }

      if (ratio >= 1) {
        window.clearInterval(timerId);
        this.activeFades = this.activeFades.filter((f) => f.timerId !== timerId);
        try {
          audio.volume = safeTarget;
        } catch {
          // Ignore volume errors
        }
        onDone?.();
      }
    }, 35);

    this.activeFades.push({ timerId, audio });
  }

  private releaseAudioElement(audio: HTMLAudioElement): void {
    try {
      audio.pause();
      audio.currentTime = 0;
      audio.removeAttribute('src');
      audio.load();
    } catch {
      // Ignore cleanup errors
    }
  }

  private disposeAudio(audio: HTMLAudioElement, fadeOutMs = 650): void {
    if (fadeOutMs <= 0 || audio.paused) {
      this.cancelFadesFor(audio);
      this.releaseAudioElement(audio);
      return;
    }

    this.fadeAudio(audio, 0, fadeOutMs, () => {
      this.releaseAudioElement(audio);
    });
  }

  private createTrackAudio(track: TangBgmTrackMeta): HTMLAudioElement | null {
    if (!canUseBrowserAudio()) return null;
    try {
      const audio = new window.Audio(track.audioUrl);
      audio.loop = true;
      audio.preload = 'metadata';
      audio.volume = 0;
      return audio;
    } catch {
      return null;
    }
  }

  getState(): { isPlaying: boolean; trackId: TangBgmTrackId; volume: number } {
    return {
      isPlaying: this.isPlayingState,
      trackId: this.currentTrackId,
      volume: this.userVolume,
    };
  }

  start(trackId?: TangBgmTrackId): void {
    const requestedTrackId = trackId ?? this.currentTrackId;
    const isSameTrack = requestedTrackId === this.currentTrackId;

    if (trackId) {
      this.currentTrackId = trackId;
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(STORAGE_TRACK_KEY, trackId);
        } catch {
          // Ignore storage error
        }
      }
    }

    // Already playing the exact same track -> simply ensure volume is faded in cleanly
    if (this.isPlayingState && isSameTrack && this.activeAudio && !this.activeAudio.paused) {
      this.fadeAudio(this.activeAudio, this.getEffectiveVolume(), 500);
      return;
    }

    const previousAudio = this.activeAudio;
    const track = getTangBgmTrackById(this.currentTrackId);
    const nextAudio = this.createTrackAudio(track);

    this.isPlayingState = true;
    this.activeAudio = nextAudio;

    // Crossfade out the previous track smoothly
    if (previousAudio && previousAudio !== nextAudio) {
      this.disposeAudio(previousAudio, 900);
    }

    if (!nextAudio) return;

    const targetVol = this.getEffectiveVolume();
    const playPromise = nextAudio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          if (this.activeAudio === nextAudio && this.isPlayingState) {
            this.fadeAudio(nextAudio, targetVol, 1200);
          }
        })
        .catch(() => {
          // Autoplay restriction or aborted playback in headless/background context
        });
    } else {
      this.fadeAudio(nextAudio, targetVol, 1200);
    }
  }

  stop(): void {
    this.isPlayingState = false;
    const current = this.activeAudio;
    this.activeAudio = null;
    if (current) {
      this.disposeAudio(current, 550);
    }
  }

  toggle(): boolean {
    if (this.isPlayingState) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  selectTrack(trackId: TangBgmTrackId, autoStart = true): void {
    const changed = this.currentTrackId !== trackId;
    this.currentTrackId = trackId;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_TRACK_KEY, trackId);
      } catch {
        // Ignore storage error
      }
    }
    if (autoStart || (this.isPlayingState && changed)) {
      this.start(trackId);
    }
  }

  setVolume(volume: number): void {
    this.userVolume = clampVolume(volume);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_VOL_KEY, String(this.userVolume));
      } catch {
        // Ignore storage error
      }
    }
    if (this.activeAudio && this.isPlayingState) {
      this.fadeAudio(this.activeAudio, this.getEffectiveVolume(), 180);
    }
  }

  // Gently ducks background music while Mandarin speech (zh-CN) plays so tones remain crisp
  duckForSpeech(duck: boolean): void {
    if (this.duckTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.duckTimer);
      this.duckTimer = null;
    }
    this.isDucked = duck;
    if (this.activeAudio && this.isPlayingState) {
      this.fadeAudio(this.activeAudio, this.getEffectiveVolume(), duck ? 220 : 650);
    }
    // Safety auto-restore in case browser speechSynthesis misses onend
    if (duck && typeof window !== 'undefined') {
      this.duckTimer = window.setTimeout(() => {
        this.isDucked = false;
        if (this.activeAudio && this.isPlayingState) {
          this.fadeAudio(this.activeAudio, this.getEffectiveVolume(), 650);
        }
      }, 4500);
    }
  }
}

export const tangBgm = new TangBgmEngine();
