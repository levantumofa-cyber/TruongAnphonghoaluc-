import { GoogleGenAI } from '@google/genai';

export const ALLOWED_TTS_VOICES = ['Kore', 'Zephyr', 'Puck', 'Charon', 'Fenrir'] as const;
export type AllowedTtsVoice = (typeof ALLOWED_TTS_VOICES)[number];

export interface TtsRequestPayload {
  text: string;
  voiceName: AllowedTtsVoice;
  styleHint?: string;
}

export interface TtsResponsePayload {
  audioBase64: string;
  mimeType: string;
  voiceName: AllowedTtsVoice;
  cached: boolean;
}

function sanitizeTtsText(raw: unknown, maxLen: number): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export function validateTtsPayload(
  raw: unknown
): { ok: true; data: TtsRequestPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Dữ liệu yêu cầu đọc giọng nói không hợp lệ.' };
  }
  const obj = raw as Record<string, unknown>;
  const text = sanitizeTtsText(obj.text, 220);
  if (!text) {
    return { ok: false, error: 'Thiếu nội dung chữ Hán cần đọc.' };
  }

  const requestedVoice = typeof obj.voiceName === 'string' ? obj.voiceName.trim() : '';
  const voiceName: AllowedTtsVoice = (ALLOWED_TTS_VOICES as readonly string[]).includes(
    requestedVoice
  )
    ? (requestedVoice as AllowedTtsVoice)
    : 'Kore';

  const styleHint = sanitizeTtsText(obj.styleHint, 120);

  return {
    ok: true,
    data: {
      text,
      voiceName,
      ...(styleHint ? { styleHint } : {}),
    },
  };
}

// Dedicated module-scope TTS client using v1beta as required by Gemini TTS endpoints
let cachedTtsClient: GoogleGenAI | null = null;
let cachedTtsKey = '';

function getTtsGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim() || '';
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw Object.assign(
      new Error(
        'Máy chủ chưa có khóa GEMINI_API_KEY để phát giọng đọc Gemini TTS.'
      ),
      { statusCode: 503, code: 'MISSING_API_KEY' }
    );
  }
  if (!cachedTtsClient || cachedTtsKey !== apiKey) {
    cachedTtsKey = apiKey;
    cachedTtsClient = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return cachedTtsClient;
}

// Bounded LRU cache (max 80 audio clips) so repeated phrases replay instantaneously
const MAX_TTS_CACHE_ENTRIES = 80;
const ttsCache = new Map<string, { audioBase64: string; mimeType: string }>();

function getFromLruCache(key: string): { audioBase64: string; mimeType: string } | undefined {
  const hit = ttsCache.get(key);
  if (!hit) return undefined;
  ttsCache.delete(key);
  ttsCache.set(key, hit);
  return hit;
}

function putInLruCache(key: string, value: { audioBase64: string; mimeType: string }): void {
  if (ttsCache.has(key)) {
    ttsCache.delete(key);
  } else if (ttsCache.size >= MAX_TTS_CACHE_ENTRIES) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey !== undefined) {
      ttsCache.delete(oldestKey);
    }
  }
  ttsCache.set(key, value);
}

export async function synthesizeChineseSpeech(
  payload: TtsRequestPayload
): Promise<TtsResponsePayload> {
  const cacheKey = `${payload.voiceName}:${payload.text}`;
  const cachedHit = getFromLruCache(cacheKey);
  if (cachedHit) {
    return {
      audioBase64: cachedHit.audioBase64,
      mimeType: cachedHit.mimeType,
      voiceName: payload.voiceName,
      cached: true,
    };
  }

  const ttsAi = getTtsGeminiClient();
  const styleText = payload.styleHint
    ? `Clear, natural Mandarin Chinese (${payload.styleHint}) with accurate tones`
    : 'Clear, natural Mandarin Chinese tutor with accurate tones';

  const attemptModels = ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts'] as const;
  let response: Awaited<ReturnType<typeof ttsAi.models.generateContent>> | null = null;

  for (let i = 0; i < attemptModels.length; i += 1) {
    const modelName = attemptModels[i];
    try {
      response = await ttsAi.models.generateContent({
        model: modelName,
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: payload.text,
                speechMetadata: {
                  style: styleText,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: payload.voiceName,
              },
            },
          },
        },
      });
      break;
    } catch (err: unknown) {
      const errObj = err as { status?: number; message?: string };
      const msg = errObj?.message ?? '';
      const isTransient =
        errObj?.status === 503 ||
        errObj?.status === 500 ||
        errObj?.status === 429 ||
        msg.includes('UNAVAILABLE') ||
        msg.includes('high demand') ||
        msg.includes('overloaded');
      if (!isTransient || i === attemptModels.length - 1) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 450 * (i + 1)));
    }
  }

  const parts = response?.candidates?.[0]?.content?.parts ?? [];
  const audioPart = parts.find(
    (p) => p && typeof p === 'object' && 'inlineData' in p && p.inlineData?.data
  );
  const inlineData = audioPart?.inlineData;
  if (!inlineData?.data) {
    throw Object.assign(
      new Error('Gemini TTS chưa trả về dữ liệu âm thanh. Vui lòng thử lại.'),
      { statusCode: 502 }
    );
  }

  const mimeType = inlineData.mimeType || 'audio/wav';
  const entry = {
    audioBase64: inlineData.data,
    mimeType,
  };
  putInLruCache(cacheKey, entry);

  return {
    audioBase64: entry.audioBase64,
    mimeType: entry.mimeType,
    voiceName: payload.voiceName,
    cached: false,
  };
}
