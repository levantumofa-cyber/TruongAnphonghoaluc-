import type { SpeechSpeed } from '../data/changanData';
import { tangBgm } from './tangBgm';
import { readApiJson } from './apiJson';

export type TtsEngineMode = 'gemini' | 'browser';
export type TtsVoiceName = 'Kore' | 'Zephyr' | 'Puck' | 'Charon' | 'Fenrir';

const TTS_MODE_STORAGE_KEY = 'truong_an_tts_mode_v1';
const MAX_CLIENT_AUDIO_CACHE = 60;

// Keep module-level references so browser GC never collects active playback mid-speech
let activeUtterance: SpeechSynthesisUtterance | null = null;
let activeAudioElement: HTMLAudioElement | null = null;
let activeRequestId = 0;

// Client-side LRU cache of object URLs keyed by `${voiceName}:${text}`
const clientAudioUrlCache = new Map<string, string>();

function getCachedAudioUrl(cacheKey: string): string | undefined {
  const hit = clientAudioUrlCache.get(cacheKey);
  if (!hit) return undefined;
  clientAudioUrlCache.delete(cacheKey);
  clientAudioUrlCache.set(cacheKey, hit);
  return hit;
}

function putCachedAudioUrl(cacheKey: string, url: string): void {
  if (clientAudioUrlCache.has(cacheKey)) {
    const prev = clientAudioUrlCache.get(cacheKey);
    if (prev && prev !== url && typeof URL !== 'undefined') {
      URL.revokeObjectURL(prev);
    }
    clientAudioUrlCache.delete(cacheKey);
  } else if (clientAudioUrlCache.size >= MAX_CLIENT_AUDIO_CACHE) {
    const oldestKey = clientAudioUrlCache.keys().next().value;
    if (oldestKey !== undefined) {
      const oldestUrl = clientAudioUrlCache.get(oldestKey);
      if (oldestUrl && typeof URL !== 'undefined') {
        URL.revokeObjectURL(oldestUrl);
      }
      clientAudioUrlCache.delete(oldestKey);
    }
  }
  clientAudioUrlCache.set(cacheKey, url);
}

export function loadTtsMode(): TtsEngineMode {
  if (typeof window === 'undefined' || !window.localStorage) return 'gemini';
  try {
    const saved = window.localStorage.getItem(TTS_MODE_STORAGE_KEY);
    return saved === 'browser' ? 'browser' : 'gemini';
  } catch {
    return 'gemini';
  }
}

export function saveTtsMode(mode: TtsEngineMode): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(TTS_MODE_STORAGE_KEY, mode);
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Changes whenever new speech starts or everything is stopped. A caller that chains
 * lines compares it to notice that something else has taken over the speaker.
 */
export function currentSpeechId(): number {
  return activeRequestId;
}

export function stopAllSpeech(): void {
  activeRequestId += 1;
  if (activeAudioElement) {
    try {
      activeAudioElement.pause();
      activeAudioElement.src = '';
    } catch {
      // Ignore cleanup errors
    }
    activeAudioElement = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speechSynthesis cancel errors
    }
  }
  activeUtterance = null;
  tangBgm.duckForSpeech(false);
}

function speakWithBrowserSynthesis(
  text: string,
  speed: SpeechSpeed,
  onEnd?: () => void,
  onStart?: () => void
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text.trim()) {
    onEnd?.();
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = speed;

    const voices = window.speechSynthesis.getVoices();
    const zhVoice = voices.find((v) => v.lang.toLowerCase().startsWith('zh'));
    if (zhVoice) {
      utterance.voice = zhVoice;
    }

    activeUtterance = utterance;
    tangBgm.duckForSpeech(true);

    let finished = false;
    const handleFinish = () => {
      if (finished) return;
      finished = true;
      if (activeUtterance === utterance) {
        activeUtterance = null;
      }
      tangBgm.duckForSpeech(false);
      onEnd?.();
    };
    utterance.onstart = () => onStart?.();
    utterance.onend = handleFinish;
    utterance.onerror = handleFinish;

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    activeUtterance = null;
    tangBgm.duckForSpeech(false);
    onEnd?.();
    return false;
  }
}

function base64ToBlobUrl(base64: string, mimeType: string): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType || 'audio/wav' });
  return URL.createObjectURL(blob);
}

async function playAudioUrl(
  url: string,
  speed: SpeechSpeed,
  requestId: number,
  onEnd?: () => void,
  onStart?: () => void
): Promise<boolean> {
  if (requestId !== activeRequestId || typeof Audio === 'undefined') {
    return false;
  }
  return new Promise<boolean>((resolve) => {
    const audio = new Audio(url);
    audio.playbackRate = speed;
    activeAudioElement = audio;
    tangBgm.duckForSpeech(true);

    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      if (activeAudioElement === audio) {
        activeAudioElement = null;
      }
      tangBgm.duckForSpeech(false);
      if (ok) onEnd?.();
      resolve(ok);
    };

    audio.addEventListener('playing', () => onStart?.(), { once: true });
    audio.onended = () => finish(true);
    audio.onerror = () => finish(false);

    audio.play().catch(() => {
      finish(false);
    });
  });
}

export interface SpeakChineseOptions {
  voiceName?: TtsVoiceName;
  forceMode?: TtsEngineMode;
  /** Called when sound actually begins, after any wait for the AI voice. */
  onStart?: () => void;
}

export function speakChinese(
  text: string,
  speed: SpeechSpeed = 1.0,
  onEnd?: () => void,
  options?: SpeakChineseOptions
): boolean {
  const cleaned = text.trim();
  if (!cleaned) {
    onEnd?.();
    return false;
  }

  stopAllSpeech();
  const requestId = activeRequestId;
  const mode = options?.forceMode ?? loadTtsMode();
  const voiceName: TtsVoiceName = options?.voiceName ?? 'Kore';

  if (mode === 'browser' || typeof fetch === 'undefined') {
    return speakWithBrowserSynthesis(cleaned, speed, onEnd, options?.onStart);
  }

  const trimmedForTts = cleaned.slice(0, 220);
  const cacheKey = `${voiceName}:${trimmedForTts}`;
  const cachedUrl = getCachedAudioUrl(cacheKey);

  if (cachedUrl) {
    void playAudioUrl(cachedUrl, speed, requestId, onEnd, options?.onStart).then((played) => {
      if (!played && requestId === activeRequestId) {
        speakWithBrowserSynthesis(cleaned, speed, onEnd, options?.onStart);
      }
    });
    return true;
  }

  // Synthesize via server-side Gemini TTS (gemini-3.8-flash-lite-tts), fall back cleanly on error
  void fetch('/api/ai/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: trimmedForTts,
      voiceName,
    }),
  })
    .then(async (res) => {
      if (!res.ok) {
        throw new Error(`TTS HTTP ${res.status}`);
      }
      const data = (await readApiJson(res)) as { audioBase64?: string; mimeType?: string };
      if (!data.audioBase64) {
        throw new Error('Missing audioBase64');
      }
      const url = base64ToBlobUrl(data.audioBase64, data.mimeType || 'audio/wav');
      putCachedAudioUrl(cacheKey, url);
      const played = await playAudioUrl(url, speed, requestId, onEnd, options?.onStart);
      if (!played && requestId === activeRequestId) {
        speakWithBrowserSynthesis(cleaned, speed, onEnd, options?.onStart);
      }
    })
    .catch(() => {
      if (requestId === activeRequestId) {
        speakWithBrowserSynthesis(cleaned, speed, onEnd, options?.onStart);
      }
    });

  return true;
}
