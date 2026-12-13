import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

export type TutorMode = 'grammar' | 'writing';

export type HskLevelNumber = 1 | 2 | 3 | 4 | 5 | 6;

export interface PronunciationRequestPayload {
  targetHanzi: string;
  targetPinyin: string;
  targetVi: string;
  toneFocus: string;
  hskLevel: HskLevelNumber;
  audioBase64?: string;
  audioMimeType?: string;
  spokenText?: string;
}

export interface ToneTipItem {
  char: string;
  expectedPinyin: string;
  issueVi: string;
}

export interface PronunciationResponsePayload {
  overallScore: number;
  toneScore: number;
  clarityScore: number;
  verdict: 'excellent' | 'good' | 'needs_work';
  heardHanzi: string;
  heardPinyin: string;
  feedbackVi: string;
  toneTips: ToneTipItem[];
  practiceTipVi: string;
}

export interface TutorHistoryTurn {
  role: 'user' | 'model';
  text: string;
}

export interface TutorRequestPayload {
  mode: TutorMode;
  hskLevel: HskLevelNumber;
  topicTitle: string;
  contextSnippet: string;
  question: string;
  history: TutorHistoryTurn[];
}

export interface TutorExampleItem {
  hanzi: string;
  pinyin: string;
  vi: string;
}

export interface TutorResponsePayload {
  answerVi: string;
  keyRuleVi: string;
  examples: TutorExampleItem[];
  commonMistakeVi: string;
  followUpQuestions: string[];
}

const ALLOWED_AUDIO_MIME_PREFIXES = [
  'audio/webm',
  'audio/ogg',
  'audio/mp4',
  'audio/wav',
  'audio/mpeg',
  'audio/mp3',
  'audio/x-m4a',
  'audio/m4a',
];

const MAX_AUDIO_BASE64_LENGTH = 4_500_000; // ~3.3 MB binary cap

function sanitizeText(raw: unknown, maxLen: number): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function clampInt(val: unknown, min: number, max: number): number {
  const n = typeof val === 'number' && Number.isFinite(val) ? Math.round(val) : min;
  return Math.max(min, Math.min(max, n));
}

function normalizeAudioMimeType(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const base = raw.split(';')[0].trim().toLowerCase();
  if (!ALLOWED_AUDIO_MIME_PREFIXES.includes(base)) return null;
  return base === 'audio/mp3' ? 'audio/mpeg' : base;
}

function parseHskLevel(raw: unknown): HskLevelNumber {
  const num = Number(raw);
  if (num === 6) return 6;
  if (num === 5) return 5;
  if (num === 4) return 4;
  if (num === 3) return 3;
  if (num === 2) return 2;
  return 1;
}

export function validatePronunciationPayload(
  body: unknown
): { ok: true; data: PronunciationRequestPayload } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Dữ liệu chấm phát âm không hợp lệ.' };
  }
  const obj = body as Record<string, unknown>;
  const targetHanzi = sanitizeText(obj.targetHanzi, 200);
  if (!targetHanzi) {
    return { ok: false, error: 'Thiếu câu chữ Hán mục tiêu để chấm phát âm.' };
  }

  const targetPinyin = sanitizeText(obj.targetPinyin, 260);
  const targetVi = sanitizeText(obj.targetVi, 260);
  const toneFocus = sanitizeText(obj.toneFocus, 260);
  const hskLevel = parseHskLevel(obj.hskLevel);

  const spokenText = sanitizeText(obj.spokenText, 240);
  const rawAudio = typeof obj.audioBase64 === 'string' ? obj.audioBase64.trim() : '';

  if (rawAudio) {
    if (rawAudio.length > MAX_AUDIO_BASE64_LENGTH) {
      return {
        ok: false,
        error: 'Đoạn ghi âm quá dài (tối đa khoảng 15 giây). Hãy đọc ngắn gọn rồi thử lại nhé.',
      };
    }
    const cleanBase64 = rawAudio.replace(/^data:[^;]+;base64,/, '');
    if (!/^[A-Za-z0-9+/=\s]+$/.test(cleanBase64)) {
      return { ok: false, error: 'Định dạng dữ liệu âm thanh không hợp lệ.' };
    }
    const mimeType = normalizeAudioMimeType(obj.audioMimeType);
    if (!mimeType) {
      return { ok: false, error: 'Định dạng tệp ghi âm không được hỗ trợ.' };
    }
    return {
      ok: true,
      data: {
        targetHanzi,
        targetPinyin,
        targetVi,
        toneFocus,
        hskLevel,
        audioBase64: cleanBase64.replace(/\s+/g, ''),
        audioMimeType: mimeType,
        spokenText: spokenText || undefined,
      },
    };
  }

  if (!spokenText) {
    return {
      ok: false,
      error: 'Chưa nhận được giọng nói hoặc văn bản phát âm. Hãy bấm Mic đọc lại câu này nhé.',
    };
  }

  return {
    ok: true,
    data: {
      targetHanzi,
      targetPinyin,
      targetVi,
      toneFocus,
      hskLevel,
      spokenText,
    },
  };
}

export function validateTutorPayload(
  body: unknown
): { ok: true; data: TutorRequestPayload } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Dữ liệu câu hỏi Gia sư AI không hợp lệ.' };
  }
  const obj = body as Record<string, unknown>;
  const mode: TutorMode | null =
    obj.mode === 'grammar' || obj.mode === 'writing' ? obj.mode : null;
  if (!mode) {
    return { ok: false, error: 'Chế độ Gia sư AI không hợp lệ (chỉ hỗ trợ Ngữ pháp hoặc Luyện viết).' };
  }

  const question = sanitizeText(obj.question, 360);
  if (!question) {
    return { ok: false, error: 'Vui lòng nhập câu hỏi cho Gia sư AI.' };
  }

  const hskLevel = parseHskLevel(obj.hskLevel);
  const topicTitle = sanitizeText(obj.topicTitle, 160) || (mode === 'grammar' ? 'Ngữ pháp HSK' : 'Luyện viết chữ Hán');
  const contextSnippet = sanitizeText(obj.contextSnippet, 550);

  const history: TutorHistoryTurn[] = [];
  if (Array.isArray(obj.history)) {
    for (const item of obj.history.slice(-8)) {
      if (!item || typeof item !== 'object') continue;
      const turn = item as Record<string, unknown>;
      const role = turn.role === 'user' || turn.role === 'model' ? turn.role : null;
      const text = sanitizeText(turn.text, 300);
      if (role && text) {
        history.push({ role, text });
      }
    }
  }

  return {
    ok: true,
    data: {
      mode,
      hskLevel,
      topicTitle,
      contextSnippet,
      question,
      history,
    },
  };
}

let cachedClient: GoogleGenAI | null = null;
let cachedKey = '';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim() || '';
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw Object.assign(
      new Error(
        'Máy chủ chưa có khóa GEMINI_API_KEY. Quản trị viên cần thêm biến môi trường GEMINI_API_KEY (Vercel → Settings → Environment Variables) để bật tính năng AI.'
      ),
      { statusCode: 503, code: 'MISSING_API_KEY' }
    );
  }
  if (!cachedClient || cachedKey !== apiKey) {
    cachedKey = apiKey;
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return cachedClient;
}

async function generateStructuredJson(params: {
  contents: unknown;
  systemInstruction: string;
  responseSchema: Record<string, unknown>;
}): Promise<Record<string, unknown>> {
  const ai = getGeminiClient();
  const attemptModels = ['gemini-4-hydrogen', 'gemini-3.5-flash-lite', 'gemini-3.5-flash-lite'] as const;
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
      await new Promise((resolve) => setTimeout(resolve, 500 * (i + 1)));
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
    throw Object.assign(new Error('Phản hồi từ AI chưa đúng định dạng. Vui lòng thử lại.'), {
      statusCode: 502,
    });
  }
}

const PRONUNCIATION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    overallScore: {
      type: Type.INTEGER,
      description: 'Overall Mandarin pronunciation & tone accuracy score from 0 to 100.',
    },
    toneScore: {
      type: Type.INTEGER,
      description: 'Tone accuracy score (thanh 1, 2, 3, 4, tone sandhi, neutral tone) from 0 to 100.',
    },
    clarityScore: {
      type: Type.INTEGER,
      description: 'Initials/finals clarity and natural rhythm score from 0 to 100.',
    },
    verdict: {
      type: Type.STRING,
      enum: ['excellent', 'good', 'needs_work'],
      description: 'excellent (>=85), good (65-84), needs_work (<65).',
    },
    heardHanzi: {
      type: Type.STRING,
      description: 'Exact Simplified Chinese transcription of what the learner said (or empty if silent).',
    },
    heardPinyin: {
      type: Type.STRING,
      description: 'Pinyin with tone marks reflecting what the learner pronounced.',
    },
    feedbackVi: {
      type: Type.STRING,
      description: 'Warm, specific 1-2 sentence Vietnamese coaching comment on pronunciation and tones.',
    },
    toneTips: {
      type: Type.ARRAY,
      description: 'Up to 3 specific character/syllable tone or consonant/vowel notes in Vietnamese.',
      items: {
        type: Type.OBJECT,
        properties: {
          char: { type: Type.STRING },
          expectedPinyin: { type: Type.STRING },
          issueVi: { type: Type.STRING },
        },
        required: ['char', 'expectedPinyin', 'issueVi'],
      },
    },
    practiceTipVi: {
      type: Type.STRING,
      description: 'One actionable micro-tip in Vietnamese to improve on the next try.',
    },
  },
  required: [
    'overallScore',
    'toneScore',
    'clarityScore',
    'verdict',
    'heardHanzi',
    'heardPinyin',
    'feedbackVi',
    'toneTips',
    'practiceTipVi',
  ],
};

export async function evaluatePronunciation(
  payload: PronunciationRequestPayload
): Promise<PronunciationResponsePayload> {
  const systemInstruction = `Bạn là Gia sư Luyện Phát Âm & Thanh Điệu Tiếng Trung Chuẩn Phổ Thông (HSK ${payload.hskLevel}) cho người Việt trong ứng dụng "Trường An Phong Hoa Lục".
NHIỆM VỤ:
- Đánh giá khách quan, thân thiện, khích lệ dựa trên câu mục tiêu:
  • Chữ Hán: ${payload.targetHanzi}
  • Pinyin chuẩn: ${payload.targetPinyin || '(tự suy luận theo chuẩn HSK)'}
  • Nghĩa Việt: ${payload.targetVi || '(không có)'}
  • Trọng tâm thanh điệu: ${payload.toneFocus || '4 thanh điệu cơ bản, thanh nhẹ và biến điệu thanh 3 / 不 / 一'}
- Nếu có tệp âm thanh: hãy nghe trực tiếp giọng đọc, phát hiện chính xác thanh 1 (ngang cao), thanh 2 (lên), thanh 3 (xuống thấp rồi lên / nửa thanh 3 / biến điệu 3+3 -> 2+3), thanh 4 (dứt khoát xuống nhanh), thanh nhẹ, và các âm khó với người Việt (zh/ch/sh/r, j/q/x, z/c/s, ü). Nếu bản ghi quá nhỏ hoặc im lặng, hãy ghi rõ trong feedbackVi và cho điểm thấp trung thực.
- Nếu chỉ có văn bản/Pinyin người học vừa nói (spokenText): so sánh sát với câu mục tiêu, nhận xét độ khớp từ vựng, thanh điệu ghi nhận và nhắc những âm dễ sai trong câu mục tiêu.
- Trả về JSON ngắn gọn, tiếng Việt tự nhiên, dễ hiểu.`;

  const promptText = payload.audioBase64
    ? `Hãy nghe bản ghi âm tiếng Trung này và chấm điểm phát âm + thanh điệu so với câu mục tiêu "${payload.targetHanzi}" (${payload.targetPinyin}).${
        payload.spokenText ? ` Ghi chú phụ từ trình duyệt: "${payload.spokenText}".` : ''
      }`
    : `Người học vừa đọc câu mục tiêu "${payload.targetHanzi}" (${payload.targetPinyin}). Nội dung nhận diện / người học nhập lại là: "${payload.spokenText}". Hãy chấm độ chính xác và nhắc lỗi thanh điệu dễ gặp của câu này.`;

  const contents = payload.audioBase64
    ? {
        parts: [
          {
            inlineData: {
              mimeType: payload.audioMimeType!,
              data: payload.audioBase64,
            },
          },
          { text: promptText },
        ],
      }
    : promptText;

  const parsed = await generateStructuredJson({
    contents,
    systemInstruction,
    responseSchema: PRONUNCIATION_SCHEMA,
  });

  const overallScore = clampInt(parsed.overallScore, 0, 100);
  const toneScore = clampInt(parsed.toneScore, 0, 100);
  const clarityScore = clampInt(parsed.clarityScore, 0, 100);
  const verdictRaw = parsed.verdict;
  const verdict: 'excellent' | 'good' | 'needs_work' =
    verdictRaw === 'excellent' || verdictRaw === 'good' || verdictRaw === 'needs_work'
      ? verdictRaw
      : overallScore >= 85
        ? 'excellent'
        : overallScore >= 65
          ? 'good'
          : 'needs_work';

  const toneTips: ToneTipItem[] = Array.isArray(parsed.toneTips)
    ? parsed.toneTips
        .slice(0, 3)
        .map((item) => {
          const obj = (item ?? {}) as Record<string, unknown>;
          return {
            char: sanitizeText(obj.char, 24),
            expectedPinyin: sanitizeText(obj.expectedPinyin, 40),
            issueVi: sanitizeText(obj.issueVi, 180),
          };
        })
        .filter((t) => t.char.length > 0 && t.issueVi.length > 0)
    : [];

  return {
    overallScore,
    toneScore,
    clarityScore,
    verdict,
    heardHanzi: sanitizeText(parsed.heardHanzi, 200),
    heardPinyin: sanitizeText(parsed.heardPinyin, 260),
    feedbackVi:
      sanitizeText(parsed.feedbackVi, 360) ||
      'Bạn đã hoàn thành lượt đọc. Hãy nghe lại mẫu và chú ý độ cao thanh điệu nhé.',
    toneTips,
    practiceTipVi:
      sanitizeText(parsed.practiceTipVi, 240) ||
      'Nghe tốc độ 0.75x trước rồi đọc nối nhịp theo thanh điệu chuẩn.',
  };
}

const TUTOR_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    answerVi: {
      type: Type.STRING,
      description: 'Clear, structured, beginner-friendly Vietnamese answer (3-5 concise sentences).',
    },
    keyRuleVi: {
      type: Type.STRING,
      description: 'One memorable golden rule or mnemonic hook in Vietnamese.',
    },
    examples: {
      type: Type.ARRAY,
      description: '2-3 natural example sentences at the target HSK level with Hanzi, Pinyin, and Vietnamese.',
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
    commonMistakeVi: {
      type: Type.STRING,
      description: 'One common mistake Vietnamese learners make and how to avoid it.',
    },
    followUpQuestions: {
      type: Type.ARRAY,
      description: '2-3 short Vietnamese follow-up questions the learner might ask next.',
      items: { type: Type.STRING },
    },
  },
  required: [
    'answerVi',
    'keyRuleVi',
    'examples',
    'commonMistakeVi',
    'followUpQuestions',
  ],
};

export async function generateTutorAnswer(
  payload: TutorRequestPayload
): Promise<TutorResponsePayload> {
  const domainGuidance =
    payload.mode === 'grammar'
      ? `Chuyên môn: GIA SƯ NGỮ PHÁP HSK ${payload.hskLevel}. Giải thích công thức ngữ pháp dễ hiểu, so sánh trực diện với trật tự câu tiếng Việt khi hữu ích, kèm ví dụ mang hơi thở Trường An Đại Đường gần gũi.`
      : `Chuyên môn: GIA SƯ LUYỆN VIẾT & CHIẾT TỰ CHỮ HÁN HSK ${payload.hskLevel}. Giải thích rõ bộ thủ, câu chuyện tượng hình/hội ý dễ nhớ, quy tắc thứ tự nét chuẩn (ngang trước sổ sau, phẩy trước mác sau, trên trước dưới sau, trái trước phải sau) hoặc cấu trúc sắp xếp câu tiếng Trung.`;

  const systemInstruction = `Bạn là Gia sư Tiếng Trung AI tận tâm trong học viện "Trường An Phong Hoa Lục".
${domainGuidance}
CHỦ ĐỀ ĐANG HỌC: ${payload.topicTitle}
NGỮ CẢNH BÀI HỌC: ${payload.contextSnippet || 'Nội dung HSK ' + payload.hskLevel}
QUY TẮC:
- Trả lời hoàn toàn bằng tiếng Việt rõ ràng, thân thiện, súc tích (không lan man).
- Các ví dụ tiếng Trung phải dùng chữ Hán Giản thể + Pinyin có dấu thanh chuẩn + dịch tiếng Việt sát nghĩa, giữ từ vựng trong phạm vi HSK ${payload.hskLevel}.
- Trả về đúng JSON schema đã định nghĩa.`;

  const contents = [
    ...payload.history.map((turn) => ({
      role: turn.role,
      parts: [{ text: turn.text }],
    })),
    {
      role: 'user',
      parts: [{ text: payload.question }],
    },
  ];

  const parsed = await generateStructuredJson({
    contents,
    systemInstruction,
    responseSchema: TUTOR_SCHEMA,
  });

  const examples: TutorExampleItem[] = Array.isArray(parsed.examples)
    ? parsed.examples
        .slice(0, 3)
        .map((item) => {
          const obj = (item ?? {}) as Record<string, unknown>;
          return {
            hanzi: sanitizeText(obj.hanzi, 140),
            pinyin: sanitizeText(obj.pinyin, 180),
            vi: sanitizeText(obj.vi, 180),
          };
        })
        .filter((ex) => ex.hanzi.length > 0)
    : [];

  const followUpQuestions = Array.isArray(parsed.followUpQuestions)
    ? parsed.followUpQuestions
        .slice(0, 3)
        .map((q) => sanitizeText(q, 110))
        .filter(Boolean)
    : [];

  return {
    answerVi:
      sanitizeText(parsed.answerVi, 700) ||
      'Gia sư đã ghi nhận câu hỏi của bạn. Hãy xem công thức và ví dụ bên dưới nhé.',
    keyRuleVi: sanitizeText(parsed.keyRuleVi, 240),
    examples,
    commonMistakeVi: sanitizeText(parsed.commonMistakeVi, 260),
    followUpQuestions,
  };
}

// =====================================================================
// 1. AI HANDWRITING GRADER (Mễ Tự Cách Canvas Vision Evaluation)
// =====================================================================
export interface HandwritingRequestPayload {
  targetChar: string;
  targetPinyin: string;
  meaningVi: string;
  expectedRadicals: string;
  expectedStrokesCount: number;
  drawnStrokeCount: number;
  imageBase64: string;
  imageMimeType: 'image/png' | 'image/jpeg';
}

export interface HandwritingResponsePayload {
  overallScore: number;
  strokeAccuracyScore: number;
  balanceScore: number;
  recognizedChar: string;
  verdict: 'excellent' | 'good' | 'needs_work';
  feedbackVi: string;
  radicalNotes: string[];
  nextTryTipVi: string;
}

const MAX_IMAGE_BASE64_LENGTH = 1_500_000;

export function validateHandwritingPayload(
  body: unknown
): { ok: true; data: HandwritingRequestPayload } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Dữ liệu chấm nét chữ không hợp lệ.' };
  }
  const obj = body as Record<string, unknown>;
  const targetChar = sanitizeText(obj.targetChar, 8);
  if (!targetChar) {
    return { ok: false, error: 'Thiếu chữ Hán mục tiêu để chấm nét viết.' };
  }

  const rawImage = typeof obj.imageBase64 === 'string' ? obj.imageBase64.trim() : '';
  if (!rawImage) {
    return { ok: false, error: 'Chưa nhận được ảnh chữ viết từ khung Mễ Tự Cách.' };
  }
  if (rawImage.length > MAX_IMAGE_BASE64_LENGTH) {
    return { ok: false, error: 'Ảnh chữ viết vượt quá dung lượng cho phép.' };
  }

  let imageMimeType: 'image/png' | 'image/jpeg' = 'image/png';
  if (rawImage.startsWith('data:image/jpeg') || obj.imageMimeType === 'image/jpeg') {
    imageMimeType = 'image/jpeg';
  }
  const cleanBase64 = rawImage.replace(/^data:image\/(png|jpeg|jpg);base64,/, '').replace(/\s+/g, '');
  if (!cleanBase64 || !/^[A-Za-z0-9+/=]+$/.test(cleanBase64)) {
    return { ok: false, error: 'Định dạng dữ liệu ảnh chữ viết không hợp lệ.' };
  }

  const expectedStrokesCount = clampInt(obj.expectedStrokesCount, 1, 40);
  const drawnStrokeCount = clampInt(obj.drawnStrokeCount, 1, 60);

  return {
    ok: true,
    data: {
      targetChar,
      targetPinyin: sanitizeText(obj.targetPinyin, 60),
      meaningVi: sanitizeText(obj.meaningVi, 160),
      expectedRadicals: sanitizeText(obj.expectedRadicals, 240),
      expectedStrokesCount,
      drawnStrokeCount,
      imageBase64: cleanBase64,
      imageMimeType,
    },
  };
}

const HANDWRITING_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    overallScore: {
      type: Type.INTEGER,
      description: 'Overall Chinese character handwriting score from 0 to 100.',
    },
    strokeAccuracyScore: {
      type: Type.INTEGER,
      description: 'Stroke accuracy, completeness, and structure correctness from 0 to 100.',
    },
    balanceScore: {
      type: Type.INTEGER,
      description: 'Proportion, centering, and symmetry inside the Mi Zi Ge grid from 0 to 100.',
    },
    recognizedChar: {
      type: Type.STRING,
      description: 'The character the handwriting most resembles (or ? if unreadable/blank).',
    },
    verdict: {
      type: Type.STRING,
      enum: ['excellent', 'good', 'needs_work'],
      description: 'excellent (>=85), good (65-84), needs_work (<65).',
    },
    feedbackVi: {
      type: Type.STRING,
      description: 'Warm, specific 1-2 sentence Vietnamese calligraphy coach comment.',
    },
    radicalNotes: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Up to 3 concise Vietnamese notes about specific strokes or radicals.',
    },
    nextTryTipVi: {
      type: Type.STRING,
      description: 'One practical Vietnamese tip to make the next stroke cleaner.',
    },
  },
  required: [
    'overallScore',
    'strokeAccuracyScore',
    'balanceScore',
    'recognizedChar',
    'verdict',
    'feedbackVi',
    'radicalNotes',
    'nextTryTipVi',
  ],
};

export async function evaluateHandwriting(
  payload: HandwritingRequestPayload
): Promise<HandwritingResponsePayload> {
  const systemInstruction = `Bạn là Thầy Đồ Chấm Bút Pháp Chữ Hán (Mễ Tự Cách · 米字格) trong "Trường An Phong Hoa Lục".
NHIỆM VỤ:
- Quan sát ảnh chữ viết tay trên ô Mễ Tự Cách (nền giấy ấm, lưới đỏ mờ, mực nâu đen) và chấm điểm trung thực, khích lệ so với chữ mẫu:
  • Chữ mục tiêu: ${payload.targetChar} (${payload.targetPinyin || 'Hán tự'}) — Nghĩa: ${payload.meaningVi || 'không rõ'}
  • Cấu trúc bộ thủ: ${payload.expectedRadicals || 'Theo chuẩn Giản thể'}
  • Số nét chuẩn: ${payload.expectedStrokesCount} nét · Người học vẽ ${payload.drawnStrokeCount} nét bút.
- Kiểm tra: (1) Ảnh có đúng là chữ "${payload.targetChar}" hay viết nhầm chữ/vẽ bừa? (Nếu viết sai chữ hoặc quá nguệch ngoạc, chấm dưới 45 và nói rõ trong recognizedChar & feedbackVi); (2) Đủ nét và đúng vị trí các bộ (trên-dưới / trái-phải / trong-ngoài)?; (3) Cân đối vào tâm chữ thập Mễ Tự Cách không bị lệch góc hay quá nhỏ.
- Trả về JSON súc tích, tiếng Việt tự nhiên.`;

  const promptText = `Hãy chấm nét chữ viết tay trong ảnh này so với chữ chuẩn "${payload.targetChar}" (${payload.expectedStrokesCount} nét chuẩn; người học vừa kéo ${payload.drawnStrokeCount} nét).`;

  const parsed = await generateStructuredJson({
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: payload.imageMimeType,
            data: payload.imageBase64,
          },
        },
        { text: promptText },
      ],
    },
    systemInstruction,
    responseSchema: HANDWRITING_SCHEMA,
  });

  const overallScore = clampInt(parsed.overallScore, 0, 100);
  const strokeAccuracyScore = clampInt(parsed.strokeAccuracyScore, 0, 100);
  const balanceScore = clampInt(parsed.balanceScore, 0, 100);
  const verdictRaw = parsed.verdict;
  const verdict: 'excellent' | 'good' | 'needs_work' =
    verdictRaw === 'excellent' || verdictRaw === 'good' || verdictRaw === 'needs_work'
      ? verdictRaw
      : overallScore >= 85
        ? 'excellent'
        : overallScore >= 65
          ? 'good'
          : 'needs_work';

  const radicalNotes = Array.isArray(parsed.radicalNotes)
    ? parsed.radicalNotes
        .slice(0, 3)
        .map((n) => sanitizeText(n, 160))
        .filter(Boolean)
    : [];

  return {
    overallScore,
    strokeAccuracyScore,
    balanceScore,
    recognizedChar: sanitizeText(parsed.recognizedChar, 8) || '?',
    verdict,
    feedbackVi:
      sanitizeText(parsed.feedbackVi, 340) ||
      'Thầy đồ đã xem nét bút của bạn. Hãy thử viết lại cân đối quanh tâm chữ thập nhé.',
    radicalNotes,
    nextTryTipVi:
      sanitizeText(parsed.nextTryTipVi, 200) ||
      'Giữ nét ngang thẳng nhẹ tay và đặt bộ thủ chủ đạo cân giữa ô Mễ Tự Cách.',
  };
}

// =====================================================================
// 2. SRS AI SENTENCE BUILDER & GRADER
// =====================================================================
export interface SrsSentenceRequestPayload {
  targetHanzi: string;
  targetPinyin: string;
  targetMeaningVi: string;
  hskLevel: HskLevelNumber;
  userSentence: string;
}

export interface SrsSentenceResponsePayload {
  isNatural: boolean;
  score: number;
  feedbackVi: string;
  correctedHanzi: string;
  correctedPinyin: string;
  bonusExampleHanzi: string;
  bonusExamplePinyin: string;
  bonusExampleVi: string;
}

export function validateSrsSentencePayload(
  body: unknown
): { ok: true; data: SrsSentenceRequestPayload } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Dữ liệu chấm câu SRS không hợp lệ.' };
  }
  const obj = body as Record<string, unknown>;
  const targetHanzi = sanitizeText(obj.targetHanzi, 40);
  if (!targetHanzi) {
    return { ok: false, error: 'Thiếu từ vựng mục tiêu để đặt câu.' };
  }
  const userSentence = sanitizeText(obj.userSentence, 220);
  if (!userSentence) {
    return { ok: false, error: 'Vui lòng nhập một câu tiếng Trung chứa từ vựng đang ôn.' };
  }

  return {
    ok: true,
    data: {
      targetHanzi,
      targetPinyin: sanitizeText(obj.targetPinyin, 100),
      targetMeaningVi: sanitizeText(obj.targetMeaningVi, 200),
      hskLevel: parseHskLevel(obj.hskLevel),
      userSentence,
    },
  };
}

const SRS_SENTENCE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    isNatural: {
      type: Type.BOOLEAN,
      description: 'True if the learner sentence correctly uses the target word and sounds natural.',
    },
    score: {
      type: Type.INTEGER,
      description: 'Overall sentence accuracy & naturalness score from 0 to 100.',
    },
    feedbackVi: {
      type: Type.STRING,
      description: 'Concise 1-2 sentence Vietnamese feedback praising good usage or explaining grammar fix.',
    },
    correctedHanzi: {
      type: Type.STRING,
      description: 'Natural Simplified Chinese sentence (polished version or correction of learner sentence).',
    },
    correctedPinyin: {
      type: Type.STRING,
      description: 'Tone-marked Pinyin for correctedHanzi.',
    },
    bonusExampleHanzi: {
      type: Type.STRING,
      description: 'One fresh, vivid Tang-era or daily-life example sentence using targetHanzi.',
    },
    bonusExamplePinyin: {
      type: Type.STRING,
      description: 'Tone-marked Pinyin for bonusExampleHanzi.',
    },
    bonusExampleVi: {
      type: Type.STRING,
      description: 'Vietnamese translation of bonusExampleHanzi.',
    },
  },
  required: [
    'isNatural',
    'score',
    'feedbackVi',
    'correctedHanzi',
    'correctedPinyin',
    'bonusExampleHanzi',
    'bonusExamplePinyin',
    'bonusExampleVi',
  ],
};

export async function evaluateSrsSentence(
  payload: SrsSentenceRequestPayload
): Promise<SrsSentenceResponsePayload> {
  const systemInstruction = `Bạn là Gia sư Luyện Đặt Câu SRS HSK ${payload.hskLevel} trong "Trường An Phong Hoa Lục".
TỪ VỰNG MỤC TIÊU: ${payload.targetHanzi} (${payload.targetPinyin}) — Nghĩa: ${payload.targetMeaningVi}.
NHIỆM VỤ:
- Chấm câu người học vừa viết bằng tiếng Trung: kiểm tra xem người học đã dùng đúng từ "${payload.targetHanzi}" (đúng từ loại, ngữ pháp, kết hợp từ) và câu có tự nhiên không.
- Nếu người học viết sai ngữ pháp, thiếu từ mục tiêu, hoặc viết Pinyin/tiếng Việt, hướng dẫn nhẹ nhàng bằng tiếng Việt và đưa ra câu chữ Hán sửa chuẩn trong correctedHanzi / correctedPinyin.
- Nếu câu đã chuẩn và tự nhiên (score >= 70), đánh dấu isNatural = true, vẫn giữ hoặc gợi ý cách diễn đạt mượt hơn trong correctedHanzi.
- Tặng thêm 1 câu ví dụ ngắn giàu ngữ cảnh dễ nhớ ở trình độ HSK ${payload.hskLevel} dùng chính từ "${payload.targetHanzi}".`;

  const promptText = `Câu người học vừa đặt với từ "${payload.targetHanzi}": "${payload.userSentence}". Hãy chấm điểm và phản hồi.`;

  const parsed = await generateStructuredJson({
    contents: promptText,
    systemInstruction,
    responseSchema: SRS_SENTENCE_SCHEMA,
  });

  const score = clampInt(parsed.score, 0, 100);
  const isNatural = typeof parsed.isNatural === 'boolean' ? parsed.isNatural : score >= 70;

  return {
    isNatural,
    score,
    feedbackVi:
      sanitizeText(parsed.feedbackVi, 340) ||
      'Gia sư đã xem câu của bạn. Hãy đối chiếu với câu chuẩn bên dưới nhé.',
    correctedHanzi: sanitizeText(parsed.correctedHanzi, 220) || payload.userSentence,
    correctedPinyin: sanitizeText(parsed.correctedPinyin, 260),
    bonusExampleHanzi: sanitizeText(parsed.bonusExampleHanzi, 220),
    bonusExamplePinyin: sanitizeText(parsed.bonusExamplePinyin, 260),
    bonusExampleVi: sanitizeText(parsed.bonusExampleVi, 220),
  };
}

// =====================================================================
// 3. AI MISTAKE NOTEBOOK ANALYZER & REMEDIAL MINI-QUIZ
// =====================================================================
export interface MistakeItemInput {
  course: string;
  chapterTitle: string;
  prompt: string;
  wrongOption: string;
  correctOption: string;
  wrongCount: number;
}

export interface MistakeCoachRequestPayload {
  mistakes: MistakeItemInput[];
}

export interface MistakeWeakPattern {
  patternTitleVi: string;
  diagnosisVi: string;
  memoryHookVi: string;
}

export interface MistakeRemedialDrill {
  id: string;
  questionVi: string;
  hanziPrompt: string;
  options: string[];
  correctIndex: 0 | 1 | 2;
  explanationVi: string;
}

export interface MistakeCoachResponsePayload {
  summaryVi: string;
  weakPatterns: MistakeWeakPattern[];
  drills: MistakeRemedialDrill[];
}

export function validateMistakeCoachPayload(
  body: unknown
): { ok: true; data: MistakeCoachRequestPayload } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Dữ liệu Sổ lỗi sai không hợp lệ.' };
  }
  const obj = body as Record<string, unknown>;
  if (!Array.isArray(obj.mistakes) || obj.mistakes.length === 0) {
    return { ok: false, error: 'Sổ lỗi sai hiện đang trống, chưa cần phân tích.' };
  }

  const mistakes: MistakeItemInput[] = [];
  for (const raw of obj.mistakes.slice(0, 15)) {
    if (!raw || typeof raw !== 'object') continue;
    const item = raw as Record<string, unknown>;
    const wrongOption = sanitizeText(item.wrongOption, 140);
    const correctOption = sanitizeText(item.correctOption, 140);
    if (!wrongOption && !correctOption) continue;
    mistakes.push({
      course: sanitizeText(item.course, 24) || 'HSK',
      chapterTitle: sanitizeText(item.chapterTitle, 100) || 'Bài học',
      prompt: sanitizeText(item.prompt, 200),
      wrongOption: wrongOption || '(không rõ)',
      correctOption: correctOption || '(không rõ)',
      wrongCount: clampInt(item.wrongCount, 1, 99),
    });
  }

  if (mistakes.length === 0) {
    return { ok: false, error: 'Không có bản ghi lỗi sai hợp lệ để phân tích.' };
  }

  return { ok: true, data: { mistakes } };
}

const MISTAKE_COACH_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    summaryVi: {
      type: Type.STRING,
      description: '1-2 sentence encouraging Vietnamese diagnosis of the learner main error trends.',
    },
    weakPatterns: {
      type: Type.ARRAY,
      description: '2 to 3 root grammar/vocab weakness patterns derived from the mistakes.',
      items: {
        type: Type.OBJECT,
        properties: {
          patternTitleVi: { type: Type.STRING },
          diagnosisVi: { type: Type.STRING },
          memoryHookVi: { type: Type.STRING },
        },
        required: ['patternTitleVi', 'diagnosisVi', 'memoryHookVi'],
      },
    },
    drills: {
      type: Type.ARRAY,
      description: 'Exactly 3 targeted remedial multiple-choice drills (3 options each) addressing these exact weak spots.',
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          questionVi: { type: Type.STRING },
          hanziPrompt: { type: Type.STRING },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          correctIndex: { type: Type.INTEGER },
          explanationVi: { type: Type.STRING },
        },
        required: [
          'id',
          'questionVi',
          'hanziPrompt',
          'options',
          'correctIndex',
          'explanationVi',
        ],
      },
    },
  },
  required: ['summaryVi', 'weakPatterns', 'drills'],
};

export async function analyzeMistakeNotebook(
  payload: MistakeCoachRequestPayload
): Promise<MistakeCoachResponsePayload> {
  const formattedMistakes = payload.mistakes
    .map(
      (m, idx) =>
        `${idx + 1}. [${m.course} - ${m.chapterTitle}] (Sai ${m.wrongCount} lần)\n   Câu hỏi: ${m.prompt}\n   Người học chọn nhầm: ${m.wrongOption}\n   Đáp án đúng: ${m.correctOption}`
    )
    .join('\n');

  const systemInstruction = `Bạn là Chuyên gia Chẩn Đoán Lỗi Sai HSK trong học viện "Trường An Phong Hoa Lục".
NHIỆM VỤ:
- Đọc danh sách các lỗi sai người học vừa tích lũy.
- Tìm ra 2–3 nguyên nhân gốc rễ khiến người Việt hay nhầm (ví dụ: nhầm trật tự định ngữ, nhầm 了/没, nhầm âm/thanh điệu gần giống, nhầm liên từ).
- Đưa ra mẹo nhớ ngắn gọn (memoryHookVi) dễ thuộc ngay.
- Tạo ĐÚNG 3 câu hỏi trắc nghiệm củng cố mới (drills), mỗi câu có ĐÚNG 3 lựa chọn (options dài 3 phần tử) và chỉ rõ correctIndex (0, 1 hoặc 2) cùng giải thích tiếng Việt súc tích.`;

  const parsed = await generateStructuredJson({
    contents: `Danh sách lỗi sai cần phân tích:\n${formattedMistakes}`,
    systemInstruction,
    responseSchema: MISTAKE_COACH_SCHEMA,
  });

  const weakPatterns: MistakeWeakPattern[] = Array.isArray(parsed.weakPatterns)
    ? parsed.weakPatterns
        .slice(0, 3)
        .map((item) => {
          const obj = (item ?? {}) as Record<string, unknown>;
          return {
            patternTitleVi: sanitizeText(obj.patternTitleVi, 100),
            diagnosisVi: sanitizeText(obj.diagnosisVi, 220),
            memoryHookVi: sanitizeText(obj.memoryHookVi, 200),
          };
        })
        .filter((p) => p.patternTitleVi.length > 0 && p.diagnosisVi.length > 0)
    : [];

  const drills: MistakeRemedialDrill[] = Array.isArray(parsed.drills)
    ? parsed.drills
        .slice(0, 3)
        .map((item, idx) => {
          const obj = (item ?? {}) as Record<string, unknown>;
          const rawOpts = Array.isArray(obj.options)
            ? obj.options.slice(0, 3).map((o) => sanitizeText(o, 120)).filter(Boolean)
            : [];
          if (rawOpts.length < 3) return null;
          const idxNum = clampInt(obj.correctIndex, 0, 2) as 0 | 1 | 2;
          return {
            id: sanitizeText(obj.id, 30) || `drill-${idx + 1}`,
            questionVi: sanitizeText(obj.questionVi, 220),
            hanziPrompt: sanitizeText(obj.hanziPrompt, 160),
            options: rawOpts,
            correctIndex: idxNum,
            explanationVi: sanitizeText(obj.explanationVi, 240),
          };
        })
        .filter((d): d is MistakeRemedialDrill => d !== null && d.questionVi.length > 0)
    : [];

  return {
    summaryVi:
      sanitizeText(parsed.summaryVi, 340) ||
      'AI đã tổng hợp điểm dễ nhầm từ Sổ lỗi sai của bạn. Hãy làm 3 câu ôn tập nhanh bên dưới nhé.',
    weakPatterns,
    drills,
  };
}

