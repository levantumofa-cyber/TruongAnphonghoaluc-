import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  ALLOWED_HEROINE_IDS,
  HEROINE_PERSONAS,
  type AllowedHeroineId,
} from './geminiRoleplay.ts';
import type { HskLevelNumber } from './geminiLearningAi.ts';

export interface LiveTokenRequestPayload {
  heroineId: AllowedHeroineId;
  hskLevel: HskLevelNumber;
  episodeTitle: string;
  episodeVocab: string;
  sceneName: string;
}

export interface LiveTokenResponsePayload {
  token: string;
  apiVersion: 'v1beta' | 'v1alpha';
  model: 'gemini-4-live';
  voiceName: string;
  heroineName: string;
  systemInstruction: string;
  expiresAt: string;
}

export interface MistakeQuestInputItem {
  prompt: string;
  wrongOption: string;
  correctOption: string;
  course?: string;
}

export interface MistakeQuestRequestPayload {
  hskLevel: HskLevelNumber;
  episodeTitle: string;
  mistakes: MistakeQuestInputItem[];
  weakWords: string[];
}

export interface MistakeQuestStage {
  stageNumber: 1 | 2 | 3;
  speakerName: string;
  sceneSetupVi: string;
  clueHanzi: string;
  cluePinyin: string;
  clueVi: string;
  questionVi: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  hintVi: string;
  resolutionVi: string;
}

export interface MistakeQuestResponsePayload {
  caseTitleVi: string;
  caseTitleHanzi: string;
  locationVi: string;
  leadHeroineId: AllowedHeroineId;
  openingNarrativeVi: string;
  targetWords: string[];
  rewardReputation: number;
  stages: MistakeQuestStage[];
  caseConclusionVi: string;
}

export type DailyPlanActionType =
  | 'srs'
  | 'lesson'
  | 'mistakes'
  | 'roleplay'
  | 'audio_drama'
  | 'vision_lens';

export interface DailyPlanRequestPayload {
  activeArc: 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6';
  activeEpisodeTitle: string;
  completedCount: number;
  totalEpisodes: number;
  dueSrsCount: number;
  learningSrsCount: number;
  mistakeCount: number;
  topMistakes: string[];
  activeHeroineName: string;
  activeBond: number;
  remainingMinutes: number;
}

export interface DailyPlanBlock {
  id: string;
  minutes: number;
  titleVi: string;
  descriptionVi: string;
  actionType: DailyPlanActionType;
  actionLabelVi: string;
}

export interface DailyPlanResponsePayload {
  greetingVi: string;
  focusThemeVi: string;
  totalMinutes: number;
  motivationalQuoteHanzi: string;
  motivationalQuotePinyin: string;
  motivationalQuoteVi: string;
  blocks: DailyPlanBlock[];
}

export interface AudioDramaRequestPayload {
  hskLevel: HskLevelNumber;
  heroineId: AllowedHeroineId;
  topicTitle: string;
  setting: string;
  targetVocab: string[];
  withAudio: boolean;
}

export interface AudioDramaLine {
  speaker: 'A' | 'B';
  speakerName: string;
  hanzi: string;
  pinyin: string;
  vi: string;
}

export interface AudioDramaKeyPhrase {
  hanzi: string;
  pinyin: string;
  vi: string;
}

export interface AudioDramaQuestion {
  id: string;
  questionVi: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanationVi: string;
}

export interface AudioDramaResponsePayload {
  titleVi: string;
  titleHanzi: string;
  settingVi: string;
  summaryVi: string;
  speakerAName: string;
  speakerBName: string;
  lines: AudioDramaLine[];
  keyPhrases: AudioDramaKeyPhrase[];
  questions: AudioDramaQuestion[];
  audioBase64: string | null;
  audioMimeType: string | null;
  audioFallbackNoteVi?: string;
}

export interface NuanceBridgeRequestPayload {
  hanzi: string;
  pinyin: string;
  vi: string;
  hskLevel: HskLevelNumber;
  speaker: string;
}

export interface HanVietItem {
  hanzi: string;
  pinyin: string;
  hanViet: string;
  meaningVi: string;
  memoryTipVi: string;
}

export interface NuanceBridgeResponsePayload {
  registerLevel: 'modern_everyday' | 'semi_formal' | 'classical_period';
  registerLabelVi: string;
  registerWarningVi: string;
  modernHanzi: string;
  modernPinyin: string;
  modernVi: string;
  modernUsageNoteVi: string;
  hanVietItems: HanVietItem[];
  realLifeTipVi: string;
}

export interface VisionLensRequestPayload {
  imageBase64: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  hskLevel: HskLevelNumber;
  focusHint: string;
}

export interface VisionLensCard {
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  hanViet: string;
  hskLevel: HskLevelNumber;
  topicVi: string;
  tipVi: string;
  exampleHanzi: string;
  examplePinyin: string;
  exampleVi: string;
}

export interface VisionLensResponsePayload {
  sceneSummaryVi: string;
  detectedTextHanzi: string;
  relicNameVi: string;
  cards: VisionLensCard[];
  roleplayStarterHanzi: string;
  roleplayStarterPinyin: string;
  roleplayStarterVi: string;
}

const HEROINE_LIVE_VOICES: Record<AllowedHeroineId, string> = {
  pei_zhaoli: 'Kore',
  shen_qingluan: 'Zephyr',
  su_mingyue: 'Puck',
  ye_qingyao: 'Kore',
  murong_shuang: 'Charon',
};

const ALLOWED_VISION_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_VISION_BASE64_LENGTH = 4_500_000;

export function sanitizeText(raw: unknown, maxLen: number): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export function parseHskLevel(raw: unknown): HskLevelNumber {
  const num = Number(raw);
  if (num === 6) return 6;
  if (num === 5) return 5;
  if (num === 4) return 4;
  if (num === 3) return 3;
  if (num === 2) return 2;
  return 1;
}

function clampInt(val: unknown, min: number, max: number, fallback = min): number {
  const n = typeof val === 'number' && Number.isFinite(val) ? Math.round(val) : fallback;
  return Math.max(min, Math.min(max, n));
}

function getApiKeyOrThrow(): string {
  const apiKey = process.env.GEMINI_API_KEY?.trim() || '';
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw Object.assign(
      new Error(
        'Máy chủ chưa có khóa GEMINI_API_KEY. Quản trị viên cần thêm biến môi trường GEMINI_API_KEY (tệp .env hoặc Vercel → Environment Variables) để bật tính năng AI.'
      ),
      { statusCode: 503, code: 'MISSING_API_KEY' }
    );
  }
  return apiKey;
}

let cachedClient: GoogleGenAI | null = null;
let cachedKey = '';

function getGeminiClient(): GoogleGenAI {
  const apiKey = getApiKeyOrThrow();
  if (!cachedClient || cachedKey !== apiKey) {
    cachedKey = apiKey;
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return cachedClient;
}

function isTransientError(err: unknown): boolean {
  const errObj = err as { status?: number; message?: string };
  const msg = errObj?.message ?? '';
  return (
    errObj?.status === 503 ||
    errObj?.status === 500 ||
    errObj?.status === 429 ||
    msg.includes('UNAVAILABLE') ||
    msg.includes('high demand') ||
    msg.includes('overloaded')
  );
}

export async function generateStructuredJson(params: {
  contents: unknown;
  systemInstruction: string;
  responseSchema: Record<string, unknown>;
}): Promise<Record<string, unknown>> {
  const ai = getGeminiClient();
  const attemptModels = ['gemini-4-hydrogen', 'gemini-3.5-flash-lite'] as const;
  let response: Awaited<ReturnType<typeof ai.models.generateContent>> | null = null;

  for (let i = 0; i < attemptModels.length; i += 1) {
    const modelName = attemptModels[i];
    try {
      response = await ai.models.generateContent({
        model: modelName,
        contents: params.contents as never,
        config: {
          systemInstruction: params.systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: params.responseSchema,
          ...(modelName === 'gemini-4-hydrogen'
            ? {
                thinkingConfig: {
                  thinkingLevel: ThinkingLevel.LOW,
                },
              }
            : {}),
        },
      });
      break;
    } catch (err: unknown) {
      if (!isTransientError(err) || i === attemptModels.length - 1) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 450 * (i + 1)));
    }
  }

  const rawText = (response?.text ?? '').trim();
  if (!rawText) {
    throw Object.assign(new Error('AI chưa trả về kết quả. Vui lòng thử lại nhé.'), {
      statusCode: 502,
    });
  }

  try {
    return JSON.parse(rawText) as Record<string, unknown>;
  } catch {
    throw Object.assign(new Error('Phản hồi từ AI chưa đúng định dạng JSON. Vui lòng thử lại.'), {
      statusCode: 502,
    });
  }
}

// ============================================================================
// 1. REAL-TIME VOICE ROLEPLAY EPHEMERAL TOKEN (GEMINI 4 LIVE)
// ============================================================================

export function validateLiveTokenPayload(
  raw: unknown
): { ok: true; data: LiveTokenRequestPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Dữ liệu khởi tạo đàm đạo trực tiếp không hợp lệ.' };
  }
  const obj = raw as Record<string, unknown>;
  const heroineId = obj.heroineId as AllowedHeroineId;
  if (typeof heroineId !== 'string' || !ALLOWED_HEROINE_IDS.has(heroineId)) {
    return { ok: false, error: 'Nhân vật đàm đạo trực tiếp không hợp lệ.' };
  }
  return {
    ok: true,
    data: {
      heroineId,
      hskLevel: parseHskLevel(obj.hskLevel),
      episodeTitle: sanitizeText(obj.episodeTitle, 140) || 'Hồi 1: Trường An Phong Hoa Lục',
      episodeVocab: sanitizeText(obj.episodeVocab, 260),
      sceneName: sanitizeText(obj.sceneName, 100) || 'Phủ Nha Trường An',
    },
  };
}

export async function createLiveRoleplayToken(
  payload: LiveTokenRequestPayload
): Promise<LiveTokenResponsePayload> {
  const apiKey = getApiKeyOrThrow();
  const persona = HEROINE_PERSONAS[payload.heroineId];
  const voiceName = HEROINE_LIVE_VOICES[payload.heroineId] ?? 'Kore';

  const expireTime = new Date(Date.now() + 25 * 60 * 1000).toISOString();
  const newSessionExpireTime = new Date(Date.now() + 2 * 60 * 1000).toISOString();

  const systemInstruction = `Bạn là ${persona.name} (${persona.hanzi}), ${persona.role} trong thế giới Đại Đường "Trường An Phong Hoa Lục".
Phong cách: ${persona.style}
Xưng hô với người học (Lý Triêu Tu / Tự Vô Trần): ${persona.addressUserAs}.
Bối cảnh hiện tại: ${payload.sceneName} · ${payload.episodeTitle}.
Từ vựng trọng tâm HSK ${payload.hskLevel}: ${payload.episodeVocab || 'giao tiếp tự nhiên đúng cấp độ'}.

NGUYÊN TẮC ĐÀM ĐẠO BẰNG GIỌNG NÓI:
1. Luôn nhập vai hoàn toàn tự nhiên, nói tiếng Trung phổ thông chuẩn (Mandarin) vừa trình độ HSK ${payload.hskLevel}.
2. Mỗi lượt chỉ nói 1–3 câu ngắn gọn, rõ thanh điệu, nhịp điệu tự nhiên để người học dễ nghe và đối đáp ngay.
3. Nếu người học phát âm hoặc dùng từ sai rõ rệt, khéo léo nhắc nhẹ bằng 1 câu tiếng Việt rất ngắn hoặc lặp lại câu đúng bằng tiếng Trung rồi hỏi gợi mở tiếp.`;

  const versions: Array<'v1beta' | 'v1alpha'> = ['v1beta', 'v1alpha'];
  let lastErr: unknown = null;

  for (const apiVersion of versions) {
    try {
      const client = new GoogleGenAI({
        apiKey,
        httpOptions: {
          apiVersion,
          headers: { 'User-Agent': 'aistudio-build' },
        },
      });
      const created = await client.authTokens.create({
        config: {
          uses: 1,
          expireTime,
          newSessionExpireTime,
        },
      });
      if (!created?.name) {
        throw Object.assign(new Error('Không nhận được token tạm thời từ máy chủ Gemini Live.'), {
          statusCode: 502,
        });
      }
      return {
        token: created.name,
        apiVersion,
        model: 'gemini-4-live',
        voiceName,
        heroineName: persona.name,
        systemInstruction,
        expiresAt: expireTime,
      };
    } catch (err: unknown) {
      lastErr = err;
      const errObj = err as { status?: number; message?: string };
      const msg = errObj?.message ?? '';
      const shouldTryNextVersion =
        apiVersion === 'v1beta' &&
        (errObj?.status === 404 ||
          msg.includes('NOT_FOUND') ||
          msg.includes('UNIMPLEMENTED') ||
          msg.includes('v1alpha'));
      if (!shouldTryNextVersion) {
        throw err;
      }
    }
  }

  throw lastErr;
}

// ============================================================================
// 2. ADAPTIVE MISTAKE DETECTIVE QUEST
// ============================================================================

export function validateMistakeQuestPayload(
  raw: unknown
): { ok: true; data: MistakeQuestRequestPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Dữ liệu tạo ngoại truyện phá án không hợp lệ.' };
  }
  const obj = raw as Record<string, unknown>;
  const episodeTitle = sanitizeText(obj.episodeTitle, 140);

  const mistakes: MistakeQuestInputItem[] = Array.isArray(obj.mistakes)
    ? obj.mistakes
        .slice(0, 8)
        .map((m) => {
          const item = (m ?? {}) as Record<string, unknown>;
          return {
            prompt: sanitizeText(item.prompt, 220),
            wrongOption: sanitizeText(item.wrongOption, 160),
            correctOption: sanitizeText(item.correctOption, 160),
            course: sanitizeText(item.course, 20),
          };
        })
        .filter((m) => m.correctOption.length > 0 || m.prompt.length > 0)
    : [];

  const weakWords: string[] = Array.isArray(obj.weakWords)
    ? obj.weakWords
        .slice(0, 10)
        .map((w) => sanitizeText(w, 40))
        .filter((w) => w.length > 0)
    : [];

  if (mistakes.length === 0 && weakWords.length === 0 && !episodeTitle) {
    return {
      ok: false,
      error: 'Cần ít nhất 1 lỗi sai, từ yếu hoặc tên Hồi học để dựng ngoại truyện phá án.',
    };
  }

  return {
    ok: true,
    data: {
      hskLevel: parseHskLevel(obj.hskLevel),
      episodeTitle: episodeTitle || 'Kỳ án Tây Thị Trường An',
      mistakes,
      weakWords,
    },
  };
}

const MISTAKE_QUEST_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    caseTitleVi: { type: Type.STRING },
    caseTitleHanzi: { type: Type.STRING },
    locationVi: { type: Type.STRING },
    leadHeroineId: {
      type: Type.STRING,
      enum: ['pei_zhaoli', 'shen_qingluan', 'su_mingyue', 'ye_qingyao', 'murong_shuang'],
    },
    openingNarrativeVi: { type: Type.STRING },
    targetWords: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    rewardReputation: { type: Type.INTEGER },
    stages: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          stageNumber: { type: Type.INTEGER },
          speakerName: { type: Type.STRING },
          sceneSetupVi: { type: Type.STRING },
          clueHanzi: { type: Type.STRING },
          cluePinyin: { type: Type.STRING },
          clueVi: { type: Type.STRING },
          questionVi: { type: Type.STRING },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          correctIndex: { type: Type.INTEGER },
          hintVi: { type: Type.STRING },
          resolutionVi: { type: Type.STRING },
        },
        required: [
          'stageNumber',
          'speakerName',
          'sceneSetupVi',
          'clueHanzi',
          'cluePinyin',
          'clueVi',
          'questionVi',
          'options',
          'correctIndex',
          'hintVi',
          'resolutionVi',
        ],
      },
    },
    caseConclusionVi: { type: Type.STRING },
  },
  required: [
    'caseTitleVi',
    'caseTitleHanzi',
    'locationVi',
    'leadHeroineId',
    'openingNarrativeVi',
    'targetWords',
    'rewardReputation',
    'stages',
    'caseConclusionVi',
  ],
};

export async function generateMistakeQuest(
  payload: MistakeQuestRequestPayload
): Promise<MistakeQuestResponsePayload> {
  const mistakesText =
    payload.mistakes.length > 0
      ? payload.mistakes
          .map(
            (m, i) =>
              `${i + 1}. Đề: "${m.prompt}" | Chọn nhầm: "${m.wrongOption}" | Đáp án chuẩn: "${m.correctOption}"`
          )
          .join('\n')
      : '(Chưa có lỗi ghi nhận; hãy dựa vào từ vựng trọng tâm của hồi để ra vụ án luyện phản xạ.)';

  const systemInstruction = `Bạn là Biên kịch Vụ Án Sư Phạm Tiếng Trung HSK ${payload.hskLevel} cho ứng dụng "Trường An Phong Hoa Lục".
NHIỆM VỤ:
- Thiết kế một vụ án ngoại truyện ngắn gọn, hấp dẫn tại Trường An (Tây Thị, Phủ Nha, Y Quán Thủy Tạ hoặc Tàng Thư Các) gồm ĐÚNG 3 màn phá án (stages 1, 2, 3).
- Lồng ghép trực tiếp các mẫu câu người học từng sai và từ yếu vào manh mối tiếng Trung + câu hỏi trắc nghiệm (mỗi câu có đúng 3 lựa chọn, không lặp đáp án).
- Khi người học chọn sai, hintVi phải gợi ý theo kiểu Socratic từng bước chứ không lộ thẳng đáp án.
- Văn phong tiếng Việt cổ phong nhẹ nhàng, mạch lạc; tiếng Trung chuẩn HSK ${payload.hskLevel}.`;

  const prompt = `Bối cảnh Hồi hiện tại: ${payload.episodeTitle}
Từ trọng tâm cần lồng ghép: ${payload.weakWords.join(', ') || '(theo lỗi sai)'}
Các lỗi sai từ Sổ Lỗi Sai:
${mistakesText}

Hãy tạo ngoại truyện phá án 3 chặng (stages) chuẩn JSON.`;

  const parsed = await generateStructuredJson({
    contents: prompt,
    systemInstruction,
    responseSchema: MISTAKE_QUEST_SCHEMA,
  });

  const leadHeroineId: AllowedHeroineId = ALLOWED_HEROINE_IDS.has(
    parsed.leadHeroineId as AllowedHeroineId
  )
    ? (parsed.leadHeroineId as AllowedHeroineId)
    : 'shen_qingluan';

  const rawStages = Array.isArray(parsed.stages) ? parsed.stages.slice(0, 3) : [];
  const stages: MistakeQuestStage[] = [1, 2, 3].map((stageNum, idx) => {
    const raw = (rawStages[idx] ?? {}) as Record<string, unknown>;
    const rawOpts = Array.isArray(raw.options)
      ? raw.options.map((o) => sanitizeText(o, 160)).filter(Boolean)
      : [];
    const options: [string, string, string] = [
      rawOpts[0] || payload.weakWords[0] || '请再检查一次。',
      rawOpts[1] || '我不知道。',
      rawOpts[2] || '先去看看再说。',
    ];
    const correctIndex = clampInt(raw.correctIndex, 0, 2, 0) as 0 | 1 | 2;
    return {
      stageNumber: stageNum as 1 | 2 | 3,
      speakerName: sanitizeText(raw.speakerName, 50) || HEROINE_PERSONAS[leadHeroineId].name,
      sceneSetupVi: sanitizeText(raw.sceneSetupVi, 240) || 'Kiểm tra lại manh mối tại hiện trường.',
      clueHanzi: sanitizeText(raw.clueHanzi, 180) || '请再仔细看看这条线索。',
      cluePinyin: sanitizeText(raw.cluePinyin, 220),
      clueVi: sanitizeText(raw.clueVi, 220),
      questionVi: sanitizeText(raw.questionVi, 220) || 'Chọn câu đối đáp chuẩn xác nhất:',
      options,
      correctIndex,
      hintVi: sanitizeText(raw.hintVi, 200) || 'Hãy chú ý lại trật tự từ và trợ từ trọng tâm.',
      resolutionVi: sanitizeText(raw.resolutionVi, 220) || 'Manh mối đã được xác minh chính xác!',
    };
  });

  const targetWords = Array.isArray(parsed.targetWords)
    ? parsed.targetWords
        .slice(0, 8)
        .map((w) => sanitizeText(w, 40))
        .filter(Boolean)
    : payload.weakWords.slice(0, 6);

  return {
    caseTitleVi: sanitizeText(parsed.caseTitleVi, 120) || 'Ngoại Truyện: Mật Tín Tây Thị',
    caseTitleHanzi: sanitizeText(parsed.caseTitleHanzi, 60) || '西市密案',
    locationVi: sanitizeText(parsed.locationVi, 80) || 'Phủ Nha & Tây Thị Trường An',
    leadHeroineId,
    openingNarrativeVi:
      sanitizeText(parsed.openingNarrativeVi, 360) ||
      'Một mật tín mới vừa xuất hiện cần bạn vận dụng chính xác các mẫu câu từng nhầm lẫn để giải mã.',
    targetWords,
    rewardReputation: clampInt(parsed.rewardReputation, 25, 40, 30),
    stages,
    caseConclusionVi:
      sanitizeText(parsed.caseConclusionVi, 280) ||
      'Chúc mừng! Bạn đã phá giải thành công ngoại truyện và củng cố chắc các điểm ngữ pháp từng vướng.',
  };
}

// ============================================================================
// 3. 20-MINUTE TEA STOVE AI DAILY STUDY PLANNER
// ============================================================================

const ALLOWED_ACTION_TYPES = new Set<DailyPlanActionType>([
  'srs',
  'lesson',
  'mistakes',
  'roleplay',
  'audio_drama',
  'vision_lens',
]);

export function validateDailyPlanPayload(
  raw: unknown
): { ok: true; data: DailyPlanRequestPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Dữ liệu lập lộ trình Bếp Trà không hợp lệ.' };
  }
  const obj = raw as Record<string, unknown>;
  const arcRaw = typeof obj.activeArc === 'string' ? obj.activeArc : 'hsk1';
  const activeArc = (
    ['hsk1', 'hsk2', 'hsk3', 'hsk4', 'hsk5', 'hsk6'].includes(arcRaw) ? arcRaw : 'hsk1'
  ) as DailyPlanRequestPayload['activeArc'];

  const activeEpisodeTitle = sanitizeText(obj.activeEpisodeTitle, 140);
  if (!activeEpisodeTitle) {
    return { ok: false, error: 'Thiếu thông tin Hồi đang học để lập lộ trình Bếp Trà.' };
  }

  const topMistakes = Array.isArray(obj.topMistakes)
    ? obj.topMistakes
        .slice(0, 6)
        .map((x) => sanitizeText(x, 80))
        .filter(Boolean)
    : [];

  return {
    ok: true,
    data: {
      activeArc,
      activeEpisodeTitle,
      completedCount: clampInt(obj.completedCount, 0, 72, 0),
      totalEpisodes: clampInt(obj.totalEpisodes, 1, 72, 12),
      dueSrsCount: clampInt(obj.dueSrsCount, 0, 3000, 0),
      learningSrsCount: clampInt(obj.learningSrsCount, 0, 3000, 0),
      mistakeCount: clampInt(obj.mistakeCount, 0, 500, 0),
      topMistakes,
      activeHeroineName: sanitizeText(obj.activeHeroineName, 50) || 'Thẩm Thanh Loan',
      activeBond: clampInt(obj.activeBond, 0, 100, 20),
      remainingMinutes: clampInt(obj.remainingMinutes, 5, 60, 20),
    },
  };
}

const DAILY_PLAN_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    greetingVi: { type: Type.STRING },
    focusThemeVi: { type: Type.STRING },
    totalMinutes: { type: Type.INTEGER },
    motivationalQuoteHanzi: { type: Type.STRING },
    motivationalQuotePinyin: { type: Type.STRING },
    motivationalQuoteVi: { type: Type.STRING },
    blocks: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          minutes: { type: Type.INTEGER },
          titleVi: { type: Type.STRING },
          descriptionVi: { type: Type.STRING },
          actionType: {
            type: Type.STRING,
            enum: ['srs', 'lesson', 'mistakes', 'roleplay', 'audio_drama', 'vision_lens'],
          },
          actionLabelVi: { type: Type.STRING },
        },
        required: ['id', 'minutes', 'titleVi', 'descriptionVi', 'actionType', 'actionLabelVi'],
      },
    },
  },
  required: [
    'greetingVi',
    'focusThemeVi',
    'totalMinutes',
    'motivationalQuoteHanzi',
    'motivationalQuotePinyin',
    'motivationalQuoteVi',
    'blocks',
  ],
};

export async function generateDailyStudyPlan(
  payload: DailyPlanRequestPayload
): Promise<DailyPlanResponsePayload> {
  const systemInstruction = `Bạn là Cố Vấn "Bếp Trà 20 Phút" của ứng dụng học tiếng Trung "Trường An Phong Hoa Lục".
NHIỆM VỤ:
- Dựa vào dữ liệu học thực tế (thẻ SRS đến hạn, Sổ Lỗi Sai, Hồi đang học, đồng hành cùng Hồng Nhan), hãy chia ${payload.remainingMinutes} phút học thành 3 hoặc 4 chặng hợp lý có tổng thời gian bằng xấp xỉ ${payload.remainingMinutes} phút.
- Ưu tiên xử lý thẻ SRS đến hạn và Sổ Lỗi Sai nếu số lượng > 0, sau đó học Hồi mới và luyện nghe/nhập vai.
- actionType CHỈ được chọn từ: srs, lesson, mistakes, roleplay, audio_drama, vision_lens.`;

  const prompt = `Hồ sơ phiên học hôm nay:
- Cấp độ đang học: ${payload.activeArc.toUpperCase()} (${payload.completedCount}/${payload.totalEpisodes} hồi)
- Hồi hiện tại: ${payload.activeEpisodeTitle}
- Thẻ SRS đến hạn ôn: ${payload.dueSrsCount} (đang học: ${payload.learningSrsCount})
- Số lỗi sai chưa ôn: ${payload.mistakeCount}${
    payload.topMistakes.length > 0 ? ` (${payload.topMistakes.join(' | ')})` : ''
  }
- Tri kỷ đồng hành: ${payload.activeHeroineName} (Tâm Ý ${payload.activeBond}/100)
- Quỹ thời gian còn lại: ${payload.remainingMinutes} phút.

Hãy lập kế hoạch học cá nhân hóa dạng JSON.`;

  const parsed = await generateStructuredJson({
    contents: prompt,
    systemInstruction,
    responseSchema: DAILY_PLAN_SCHEMA,
  });

  const rawBlocks = Array.isArray(parsed.blocks) ? parsed.blocks.slice(0, 4) : [];
  const blocks: DailyPlanBlock[] = rawBlocks.map((b, idx) => {
    const item = (b ?? {}) as Record<string, unknown>;
    const actionType = ALLOWED_ACTION_TYPES.has(item.actionType as DailyPlanActionType)
      ? (item.actionType as DailyPlanActionType)
      : 'lesson';
    return {
      id: sanitizeText(item.id, 30) || `block-${idx + 1}`,
      minutes: clampInt(item.minutes, 2, 30, 5),
      titleVi: sanitizeText(item.titleVi, 100) || `Chặng ${idx + 1}`,
      descriptionVi: sanitizeText(item.descriptionVi, 220) || 'Luyện tập theo mục tiêu phiên học.',
      actionType,
      actionLabelVi: sanitizeText(item.actionLabelVi, 48) || 'Mở ngay',
    };
  });

  if (blocks.length === 0) {
    blocks.push(
      {
        id: 'srs-warmup',
        minutes: Math.max(2, Math.round(payload.remainingMinutes * 0.25)),
        titleVi: 'Làm ấm trí nhớ với Thẻ SRS',
        descriptionVi: `Ôn nhanh ${payload.dueSrsCount} thẻ đến hạn để khóa trí nhớ dài hạn.`,
        actionType: 'srs',
        actionLabelVi: 'Mở Thẻ Nhớ SRS',
      },
      {
        id: 'main-lesson',
        minutes: Math.max(4, Math.round(payload.remainingMinutes * 0.45)),
        titleVi: 'Chinh phục Hồi học chính',
        descriptionVi: `Hoàn thành từ vựng và thử thách Socratic của ${payload.activeEpisodeTitle}.`,
        actionType: 'lesson',
        actionLabelVi: 'Về Học Chính',
      },
      {
        id: 'live-practice',
        minutes: Math.max(3, Math.round(payload.remainingMinutes * 0.3)),
        titleVi: `Đối thoại cùng ${payload.activeHeroineName}`,
        descriptionVi: 'Thực hành phản xạ nói tự nhiên trong sân khấu Hội Thoại 1:1.',
        actionType: 'roleplay',
        actionLabelVi: 'Vào Hội Thoại 1:1',
      }
    );
  }

  return {
    greetingVi:
      sanitizeText(parsed.greetingVi, 200) ||
      `Mời Công tử dùng chén trà nóng cùng ${payload.activeHeroineName}, ta bắt đầu ${payload.remainingMinutes} phút tinh gọn hôm nay.`,
    focusThemeVi: sanitizeText(parsed.focusThemeVi, 140) || `Trọng tâm ${payload.activeArc.toUpperCase()}`,
    totalMinutes: clampInt(parsed.totalMinutes, 5, 60, payload.remainingMinutes),
    motivationalQuoteHanzi: sanitizeText(parsed.motivationalQuoteHanzi, 80) || '温故而知新，可以为师矣。',
    motivationalQuotePinyin:
      sanitizeText(parsed.motivationalQuotePinyin, 120) || 'Wēn gù ér zhī xīn, kěyǐ wéi shī yǐ.',
    motivationalQuoteVi:
      sanitizeText(parsed.motivationalQuoteVi, 160) || 'Ôn cũ biết mới, có thể làm thầy vậy.',
    blocks,
  };
}

// ============================================================================
// 4. MULTI-SPEAKER HSK AUDIO DRAMA
// ============================================================================

export function validateAudioDramaPayload(
  raw: unknown
): { ok: true; data: AudioDramaRequestPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Dữ liệu tạo Kịch Truyền Thanh không hợp lệ.' };
  }
  const obj = raw as Record<string, unknown>;
  const heroineId = (obj.heroineId as AllowedHeroineId) || 'shen_qingluan';
  if (!ALLOWED_HEROINE_IDS.has(heroineId)) {
    return { ok: false, error: 'Nhân vật diễn cùng trong Kịch Truyền Thanh không hợp lệ.' };
  }
  const topicTitle = sanitizeText(obj.topicTitle, 140);
  if (!topicTitle && (!Array.isArray(obj.targetVocab) || obj.targetVocab.length === 0)) {
    return { ok: false, error: 'Vui lòng nhập chủ đề hoặc từ vựng cho vở kịch truyền thanh.' };
  }

  const targetVocab = Array.isArray(obj.targetVocab)
    ? obj.targetVocab
        .slice(0, 8)
        .map((w) => sanitizeText(w, 40))
        .filter(Boolean)
    : [];

  return {
    ok: true,
    data: {
      hskLevel: parseHskLevel(obj.hskLevel),
      heroineId,
      topicTitle: topicTitle || 'Phiên chợ chiều Tây Thị Trường An',
      setting: sanitizeText(obj.setting, 120) || 'Trường An Đại Đường',
      targetVocab,
      withAudio: obj.withAudio !== false,
    },
  };
}

const AUDIO_DRAMA_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    titleVi: { type: Type.STRING },
    titleHanzi: { type: Type.STRING },
    settingVi: { type: Type.STRING },
    summaryVi: { type: Type.STRING },
    lines: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          speaker: { type: Type.STRING, enum: ['A', 'B'] },
          hanzi: { type: Type.STRING },
          pinyin: { type: Type.STRING },
          vi: { type: Type.STRING },
        },
        required: ['speaker', 'hanzi', 'pinyin', 'vi'],
      },
    },
    keyPhrases: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          hanzi: { type: Type.STRING },
          pinyin: { type: Type.STRING },
          vi: { type: Type.STRING },
        },
        required: ['hanzi', 'pinyin', 'vi'],
      },
    },
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          questionVi: { type: Type.STRING },
          options: { type: Type.ARRAY, items: { type: Type.STRING } },
          correctIndex: { type: Type.INTEGER },
          explanationVi: { type: Type.STRING },
        },
        required: ['id', 'questionVi', 'options', 'correctIndex', 'explanationVi'],
      },
    },
  },
  required: ['titleVi', 'titleHanzi', 'settingVi', 'summaryVi', 'lines', 'keyPhrases', 'questions'],
};

export async function generateAudioDrama(
  payload: AudioDramaRequestPayload
): Promise<AudioDramaResponsePayload> {
  const persona = HEROINE_PERSONAS[payload.heroineId];
  const speakerAName = 'Lý Triêu Tu';
  const speakerBName = persona.name;

  const systemInstruction = `Bạn là Đạo diễn Kịch Truyền Thanh Luyện Nghe HSK ${payload.hskLevel} trong ứng dụng "Trường An Phong Hoa Lục".
NHIỆM VỤ:
- Viết 1 đoạn kịch đối thoại ngắn gọn chuẩn nghe hiểu HSK ${payload.hskLevel} (từ 4 đến 6 lượt thoại luân phiên giữa A = ${speakerAName} và B = ${speakerBName}).
- Ngôn ngữ tiếng Trung tự nhiên, câu rõ ràng vừa tốc độ nghe 30–45 giây, lồng ghép khéo từ vựng trọng tâm.
- Tạo 3 cụm từ đinh (keyPhrases) và 2–3 câu hỏi kiểm tra nghe hiểu chuẩn đề thi HSK (mỗi câu 3 đáp án).`;

  const prompt = `Chủ đề: ${payload.topicTitle}
Bối cảnh: ${payload.setting}
Cấp độ: HSK ${payload.hskLevel}
Từ vựng gợi ý: ${payload.targetVocab.join(', ') || '(tự chọn đúng chuẩn HSK)'}
Tạo kịch bản đối thoại và câu hỏi nghe hiểu dạng JSON.`;

  const parsed = await generateStructuredJson({
    contents: prompt,
    systemInstruction,
    responseSchema: AUDIO_DRAMA_SCHEMA,
  });

  const rawLines = Array.isArray(parsed.lines) ? parsed.lines.slice(0, 6) : [];
  const lines: AudioDramaLine[] = rawLines
    .map((item, idx) => {
      const obj = (item ?? {}) as Record<string, unknown>;
      const speaker: 'A' | 'B' = obj.speaker === 'B' || (obj.speaker !== 'A' && idx % 2 === 1) ? 'B' : 'A';
      return {
        speaker,
        speakerName: speaker === 'A' ? speakerAName : speakerBName,
        hanzi: sanitizeText(obj.hanzi, 180),
        pinyin: sanitizeText(obj.pinyin, 220),
        vi: sanitizeText(obj.vi, 220),
      };
    })
    .filter((l) => l.hanzi.length > 0);

  if (lines.length === 0) {
    lines.push(
      {
        speaker: 'A',
        speakerName: speakerAName,
        hanzi: '请先看看这本新账本。',
        pinyin: 'Qǐng xiān kànkan zhè běn xīn zhàngběn.',
        vi: 'Xin nàng hãy xem qua cuốn sổ mới này trước.',
      },
      {
        speaker: 'B',
        speakerName: speakerBName,
        hanzi: '好的，我们一起核对吧。',
        pinyin: 'Hǎo de, wǒmen yìqǐ héduì ba.',
        vi: 'Vâng, chúng ta cùng đối chiếu nhé.',
      }
    );
  }

  const keyPhrases: AudioDramaKeyPhrase[] = Array.isArray(parsed.keyPhrases)
    ? parsed.keyPhrases
        .slice(0, 4)
        .map((kp) => {
          const obj = (kp ?? {}) as Record<string, unknown>;
          return {
            hanzi: sanitizeText(obj.hanzi, 60),
            pinyin: sanitizeText(obj.pinyin, 100),
            vi: sanitizeText(obj.vi, 120),
          };
        })
        .filter((k) => k.hanzi.length > 0)
    : [];

  const questions: AudioDramaQuestion[] = Array.isArray(parsed.questions)
    ? parsed.questions.slice(0, 3).map((q, idx) => {
        const obj = (q ?? {}) as Record<string, unknown>;
        const rawOpts = Array.isArray(obj.options)
          ? obj.options.map((o) => sanitizeText(o, 160)).filter(Boolean)
          : [];
        const options: [string, string, string] = [
          rawOpts[0] || 'Phương án A',
          rawOpts[1] || 'Phương án B',
          rawOpts[2] || 'Phương án C',
        ];
        return {
          id: sanitizeText(obj.id, 30) || `q-${idx + 1}`,
          questionVi: sanitizeText(obj.questionVi, 220) || 'Nội dung chính của đoạn hội thoại là gì?',
          options,
          correctIndex: clampInt(obj.correctIndex, 0, 2, 0) as 0 | 1 | 2,
          explanationVi: sanitizeText(obj.explanationVi, 220) || 'Hãy nghe lại phần mở đầu hội thoại.',
        };
      })
    : [];

  let audioBase64: string | null = null;
  let audioMimeType: string | null = null;
  let audioFallbackNoteVi: string | undefined;

  if (payload.withAudio) {
    try {
      const apiKey = getApiKeyOrThrow();
      const ttsAi = new GoogleGenAI({
        apiKey,
        apiVersion: 'v1beta',
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });
      const heroineVoice = HEROINE_LIVE_VOICES[payload.heroineId] ?? 'Kore';
      const dialogueScript = lines
        .map((l) => `${l.speaker === 'A' ? 'SpeakerA' : 'SpeakerB'}: ${l.hanzi}`)
        .join('\n');

      const ttsResponse = await ttsAi.models.generateContent({
        model: 'gemini-3.8-flash-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: `Read the following Mandarin Chinese HSK ${payload.hskLevel} audio drama dialogue naturally with clear standard pronunciation and accurate tones:\n${dialogueScript}`,
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            multiSpeakerVoiceConfig: {
              speakerVoiceConfigs: [
                {
                  speaker: 'SpeakerA',
                  voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Fenrir' } },
                },
                {
                  speaker: 'SpeakerB',
                  voiceConfig: { prebuiltVoiceConfig: { voiceName: heroineVoice } },
                },
              ],
            },
          },
        },
      });

      const parts = ttsResponse?.candidates?.[0]?.content?.parts ?? [];
      const audioPart = parts.find(
        (p) => p && typeof p === 'object' && 'inlineData' in p && p.inlineData?.data
      );
      if (audioPart?.inlineData?.data) {
        audioBase64 = audioPart.inlineData.data;
        audioMimeType = audioPart.inlineData.mimeType || 'audio/wav';
      } else {
        audioFallbackNoteVi = 'Đang phát theo từng câu thoại bằng giọng đọc tiêu chuẩn.';
      }
    } catch (ttsErr) {
      console.warn('[api/ai/audio-drama] Multi-speaker TTS fallback:', ttsErr);
      audioFallbackNoteVi = 'Đang phát theo từng câu thoại bằng giọng đọc tiêu chuẩn.';
    }
  }

  return {
    titleVi: sanitizeText(parsed.titleVi, 120) || payload.topicTitle,
    titleHanzi: sanitizeText(parsed.titleHanzi, 60) || '长安夜话',
    settingVi: sanitizeText(parsed.settingVi, 120) || payload.setting,
    summaryVi: sanitizeText(parsed.summaryVi, 240) || 'Đoạn hội thoại ngắn luyện nghe hiểu theo ngữ cảnh.',
    speakerAName,
    speakerBName,
    lines,
    keyPhrases,
    questions,
    audioBase64,
    audioMimeType,
    ...(audioFallbackNoteVi ? { audioFallbackNoteVi } : {}),
  };
}

// ============================================================================
// 5. CLASSICAL <-> MODERN & HAN-VIET BRIDGE
// ============================================================================

export function validateNuanceBridgePayload(
  raw: unknown
): { ok: true; data: NuanceBridgeRequestPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Dữ liệu phân tích Cổ phong – Hiện đại không hợp lệ.' };
  }
  const obj = raw as Record<string, unknown>;
  const hanzi = sanitizeText(obj.hanzi, 240);
  if (!hanzi) {
    return { ok: false, error: 'Thiếu câu chữ Hán cần phân tích sắc thái.' };
  }
  return {
    ok: true,
    data: {
      hanzi,
      pinyin: sanitizeText(obj.pinyin, 260),
      vi: sanitizeText(obj.vi, 260),
      hskLevel: parseHskLevel(obj.hskLevel),
      speaker: sanitizeText(obj.speaker, 60),
    },
  };
}

const NUANCE_BRIDGE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    registerLevel: {
      type: Type.STRING,
      enum: ['modern_everyday', 'semi_formal', 'classical_period'],
    },
    registerLabelVi: { type: Type.STRING },
    registerWarningVi: { type: Type.STRING },
    modernHanzi: { type: Type.STRING },
    modernPinyin: { type: Type.STRING },
    modernVi: { type: Type.STRING },
    modernUsageNoteVi: { type: Type.STRING },
    hanVietItems: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          hanzi: { type: Type.STRING },
          pinyin: { type: Type.STRING },
          hanViet: { type: Type.STRING },
          meaningVi: { type: Type.STRING },
          memoryTipVi: { type: Type.STRING },
        },
        required: ['hanzi', 'pinyin', 'hanViet', 'meaningVi', 'memoryTipVi'],
      },
    },
    realLifeTipVi: { type: Type.STRING },
  },
  required: [
    'registerLevel',
    'registerLabelVi',
    'registerWarningVi',
    'modernHanzi',
    'modernPinyin',
    'modernVi',
    'modernUsageNoteVi',
    'hanVietItems',
    'realLifeTipVi',
  ],
};

const MAX_NUANCE_CACHE = 80;
const nuanceBridgeCache = new Map<string, NuanceBridgeResponsePayload>();

export async function analyzeNuanceBridge(
  payload: NuanceBridgeRequestPayload
): Promise<NuanceBridgeResponsePayload> {
  const cacheKey = `${payload.hskLevel}:${payload.hanzi}`;
  const cached = nuanceBridgeCache.get(cacheKey);
  if (cached) {
    nuanceBridgeCache.delete(cacheKey);
    nuanceBridgeCache.set(cacheKey, cached);
    return cached;
  }

  const systemInstruction = `Bạn là Chuyên gia Ngữ dụng học Tiếng Trung Hiện đại & Hán-Việt cho người Việt trong ứng dụng "Trường An Phong Hoa Lục".
NHIỆM VỤ:
- Phân tích câu thoại cổ trang/lịch sử của nhân vật để người học không bao giờ dùng nhầm từ cổ trang (như 陛下, 臣妾, 钦差, 大人, 乃...) trong giao tiếp đời thực ngày nay.
- Đưa ra cách nói tiếng Trung hiện đại tự nhiên nhất tương đương trong đời sống hằng ngày (đi làm, bạn bè, giao tiếp văn phòng).
- Tách 2–5 từ/chữ Hán đắt giá kèm Âm Hán-Việt chuẩn xác và mẹo liên tưởng giúp người Việt nhớ siêu nhanh.`;

  const prompt = `Câu thoại cần soi sắc thái (HSK ${payload.hskLevel}${
    payload.speaker ? ` · Nhân vật: ${payload.speaker}` : ''
  }):
- Chữ Hán: ${payload.hanzi}
- Pinyin: ${payload.pinyin || '(tự suy luận)'}
- Nghĩa Việt: ${payload.vi || '(tự suy luận)'}

Hãy phân tích Cổ phong ↔ Đời thực và Âm Hán-Việt dạng JSON.`;

  const parsed = await generateStructuredJson({
    contents: prompt,
    systemInstruction,
    responseSchema: NUANCE_BRIDGE_SCHEMA,
  });

  const regRaw = parsed.registerLevel;
  const registerLevel: NuanceBridgeResponsePayload['registerLevel'] =
    regRaw === 'modern_everyday' || regRaw === 'semi_formal' || regRaw === 'classical_period'
      ? regRaw
      : 'semi_formal';

  const hanVietItems: HanVietItem[] = Array.isArray(parsed.hanVietItems)
    ? parsed.hanVietItems
        .slice(0, 5)
        .map((item) => {
          const obj = (item ?? {}) as Record<string, unknown>;
          return {
            hanzi: sanitizeText(obj.hanzi, 30),
            pinyin: sanitizeText(obj.pinyin, 50),
            hanViet: sanitizeText(obj.hanViet, 60),
            meaningVi: sanitizeText(obj.meaningVi, 120),
            memoryTipVi: sanitizeText(obj.memoryTipVi, 180),
          };
        })
        .filter((x) => x.hanzi.length > 0)
    : [];

  const result: NuanceBridgeResponsePayload = {
    registerLevel,
    registerLabelVi:
      sanitizeText(parsed.registerLabelVi, 80) ||
      (registerLevel === 'modern_everyday'
        ? 'Dùng thẳng ngoài đời thực'
        : registerLevel === 'classical_period'
          ? 'Văn phong Cổ trang / Triều chính'
          : 'Bán trang trọng (cần tinh chỉnh khẩu ngữ)'),
    registerWarningVi:
      sanitizeText(parsed.registerWarningVi, 220) ||
      'Chú ý ngữ cảnh khi dùng các từ xưng hô cổ phong ngoài đời thực.',
    modernHanzi: sanitizeText(parsed.modernHanzi, 240) || payload.hanzi,
    modernPinyin: sanitizeText(parsed.modernPinyin, 260) || payload.pinyin,
    modernVi: sanitizeText(parsed.modernVi, 260) || payload.vi,
    modernUsageNoteVi:
      sanitizeText(parsed.modernUsageNoteVi, 220) ||
      'Câu tương đương dùng tự nhiên trong giao tiếp hằng ngày hoặc công sở hiện đại.',
    hanVietItems,
    realLifeTipVi:
      sanitizeText(parsed.realLifeTipVi, 220) ||
      'Tách âm Hán-Việt của từng chữ ghép để suy nhanh nghĩa các từ vựng cùng gốc.',
  };

  if (nuanceBridgeCache.size >= MAX_NUANCE_CACHE) {
    const oldest = nuanceBridgeCache.keys().next().value;
    if (oldest !== undefined) nuanceBridgeCache.delete(oldest);
  }
  nuanceBridgeCache.set(cacheKey, result);
  return result;
}

// ============================================================================
// 6. CHANG'AN VISION LENS -> SRS CARDS
// ============================================================================

export function validateVisionLensPayload(
  raw: unknown
): { ok: true; data: VisionLensRequestPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Dữ liệu ảnh gửi lên Ống Kính Trường An không hợp lệ.' };
  }
  const obj = raw as Record<string, unknown>;
  const rawMime = typeof obj.mimeType === 'string' ? obj.mimeType.split(';')[0].trim().toLowerCase() : '';
  if (!ALLOWED_VISION_MIMES.has(rawMime)) {
    return {
      ok: false,
      error: 'Chỉ hỗ trợ ảnh JPEG, PNG hoặc WebP.',
    };
  }
  let base64 = typeof obj.imageBase64 === 'string' ? obj.imageBase64.trim() : '';
  const commaIdx = base64.indexOf(',');
  if (base64.startsWith('data:') && commaIdx !== -1) {
    base64 = base64.slice(commaIdx + 1).trim();
  }
  if (!base64 || base64.length < 32) {
    return { ok: false, error: 'Vui lòng chọn hoặc tải lên một bức ảnh để nhận diện từ vựng.' };
  }
  if (base64.length > MAX_VISION_BASE64_LENGTH) {
    return { ok: false, error: 'Dung lượng ảnh quá lớn. Vui lòng chọn ảnh nhỏ hơn 3MB.' };
  }

  return {
    ok: true,
    data: {
      imageBase64: base64,
      mimeType: rawMime as VisionLensRequestPayload['mimeType'],
      hskLevel: parseHskLevel(obj.hskLevel),
      focusHint: sanitizeText(obj.focusHint, 160),
    },
  };
}

const VISION_LENS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    sceneSummaryVi: { type: Type.STRING },
    detectedTextHanzi: { type: Type.STRING },
    relicNameVi: { type: Type.STRING },
    cards: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          hanzi: { type: Type.STRING },
          pinyin: { type: Type.STRING },
          meaningVi: { type: Type.STRING },
          hanViet: { type: Type.STRING },
          hskLevel: { type: Type.INTEGER },
          topicVi: { type: Type.STRING },
          tipVi: { type: Type.STRING },
          exampleHanzi: { type: Type.STRING },
          examplePinyin: { type: Type.STRING },
          exampleVi: { type: Type.STRING },
        },
        required: [
          'hanzi',
          'pinyin',
          'meaningVi',
          'hanViet',
          'hskLevel',
          'topicVi',
          'tipVi',
          'exampleHanzi',
          'examplePinyin',
          'exampleVi',
        ],
      },
    },
    roleplayStarterHanzi: { type: Type.STRING },
    roleplayStarterPinyin: { type: Type.STRING },
    roleplayStarterVi: { type: Type.STRING },
  },
  required: [
    'sceneSummaryVi',
    'detectedTextHanzi',
    'relicNameVi',
    'cards',
    'roleplayStarterHanzi',
    'roleplayStarterPinyin',
    'roleplayStarterVi',
  ],
};

export async function analyzeVisionLens(
  payload: VisionLensRequestPayload
): Promise<VisionLensResponsePayload> {
  const systemInstruction = `Bạn là "Ống Kính Trường An" — Gia sư Thị giác Đa phương thức giúp người Việt học tiếng Trung qua ảnh đời thực (thực đơn, biển hiệu, sách báo, đồ vật).
NHIỆM VỤ:
- Quan sát kỹ bức ảnh: trích xuất chữ Hán có trong ảnh (nếu có) và nhận diện đồ vật/bối cảnh chính.
- Đặt tên bức ảnh như một "Vật Tín Thực Tế" ngắn gọn (relicNameVi).
- Trích xuất 3–5 từ vựng tiếng Trung hữu ích nhất phù hợp quanh trình độ HSK ${payload.hskLevel}, kèm Pinyin, nghĩa Việt, Âm Hán-Việt, mẹo nhớ và 1 câu ví dụ ngắn gắn với chính bức ảnh.
- Gợi ý 1 câu mở đầu hội thoại tiếng Trung liên quan tới ảnh.`;

  const promptText = `Hãy phân tích bức ảnh này và rút trích 3–5 thẻ từ vựng HSK (ưu tiên quanh cấp HSK ${payload.hskLevel}).${
    payload.focusHint ? ` Ghi chú thêm của người học: "${payload.focusHint}".` : ''
  }`;

  const parsed = await generateStructuredJson({
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: payload.mimeType,
            data: payload.imageBase64,
          },
        },
        { text: promptText },
      ],
    },
    systemInstruction,
    responseSchema: VISION_LENS_SCHEMA,
  });

  const cards: VisionLensCard[] = Array.isArray(parsed.cards)
    ? parsed.cards
        .slice(0, 5)
        .map((c) => {
          const obj = (c ?? {}) as Record<string, unknown>;
          return {
            hanzi: sanitizeText(obj.hanzi, 40),
            pinyin: sanitizeText(obj.pinyin, 80),
            meaningVi: sanitizeText(obj.meaningVi, 140),
            hanViet: sanitizeText(obj.hanViet, 60),
            hskLevel: parseHskLevel(obj.hskLevel ?? payload.hskLevel),
            topicVi: sanitizeText(obj.topicVi, 80) || 'Từ vựng ảnh thực tế',
            tipVi: sanitizeText(obj.tipVi, 200),
            exampleHanzi: sanitizeText(obj.exampleHanzi, 160),
            examplePinyin: sanitizeText(obj.examplePinyin, 200),
            exampleVi: sanitizeText(obj.exampleVi, 200),
          };
        })
        .filter((card) => card.hanzi.length > 0 && card.meaningVi.length > 0)
    : [];

  return {
    sceneSummaryVi:
      sanitizeText(parsed.sceneSummaryVi, 260) || 'Đã nhận diện khung cảnh và từ vựng nổi bật trong ảnh.',
    detectedTextHanzi: sanitizeText(parsed.detectedTextHanzi, 260),
    relicNameVi: sanitizeText(parsed.relicNameVi, 80) || 'Vật Tín Ảnh Thực Tế',
    cards,
    roleplayStarterHanzi: sanitizeText(parsed.roleplayStarterHanzi, 160) || '请问，这个用中文怎么说？',
    roleplayStarterPinyin:
      sanitizeText(parsed.roleplayStarterPinyin, 200) || 'Qǐngwèn, zhège yòng Zhōngwén zěnme shuō?',
    roleplayStarterVi:
      sanitizeText(parsed.roleplayStarterVi, 200) || 'Xin hỏi, cái này nói bằng tiếng Trung thế nào?',
  };
}
