import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

export type AllowedHeroineId =
  | 'pei_zhaoli'
  | 'shen_qingluan'
  | 'su_mingyue'
  | 'ye_qingyao'
  | 'murong_shuang';

export interface RoleplayHistoryTurn {
  role: 'user' | 'model';
  text: string;
}

export interface RoleplayRequestPayload {
  heroineId: AllowedHeroineId;
  hskLevel: 1 | 2 | 3 | 4 | 5 | 6;
  episodeTitle: string;
  episodeVocab: string;
  episodeGrammar: string;
  sceneName: string;
  userMessage: string;
  history: RoleplayHistoryTurn[];
}

export interface RoleplaySuggestedReply {
  hanzi: string;
  pinyin: string;
  vi: string;
}

export interface RoleplayResponsePayload {
  replyHanzi: string;
  replyPinyin: string;
  replyVi: string;
  mood: 'neutral' | 'praise' | 'thinking';
  coachFeedbackVi: string;
  correctedHanzi: string;
  correctedPinyin: string;
  usedTargetVocab: string[];
  affectionDelta: number;
  reputationDelta: number;
  suggestedReplies: RoleplaySuggestedReply[];
}

export const HEROINE_PERSONAS: Record<
  AllowedHeroineId,
  {
    name: string;
    hanzi: string;
    role: string;
    style: string;
    addressUserAs: string;
  }
> = {
  pei_zhaoli: {
    name: 'Bùi Chiêu Ly',
    hanzi: '裴昭璃',
    role: 'Đệ nhất tri kỷ · Thư hương thế gia họ Bùi tại Trường An',
    style:
      'Đài các, điềm tĩnh, tinh tế, nói chuyện nhã nhặn giàu trí tuệ, thường liên hệ sách cổ, thư mục phủ nha và mưu lược phá án.',
    addressUserAs: 'Công tử / 李大人',
  },
  shen_qingluan: {
    name: 'Thẩm Thanh Loan',
    hanzi: '沈清鸾',
    role: 'Ám vệ tri kỷ đồng hành cùng Lý Triêu Tu ở Phủ nha Trường An',
    style:
      'Nhanh nhẹn, chân thành, ấm áp, gần gũi và sắc sảo trong việc quan sát hiện trường, công văn và manh mối.',
    addressUserAs: 'Công tử / 大人',
  },
  su_mingyue: {
    name: 'Tô Minh Nguyệt',
    hanzi: '苏明月',
    role: 'Chủ thương hội Tây Thị Trường An',
    style:
      'Khéo léo, thông minh, hoạt bát, rất sành giao thương, trà đạo, sổ sách bạc lượng và chuyện buôn bán Tây Thị.',
    addressUserAs: 'Vô Trần công tử / 李大人',
  },
  ye_qingyao: {
    name: 'Diệp Thanh Dao',
    hanzi: '叶青瑶',
    role: 'Y nữ Thái Y Viện tại Y Quán Thủy Tạ',
    style:
      'Dịu dàng, chu đáo, ân cần quan tâm sức khỏe, nghỉ ngơi, dược thảo, trà thuốc và giải mã kỳ độc cung đình.',
    addressUserAs: 'Công tử / 李公子',
  },
  murong_shuang: {
    name: 'Mộ Dung Sương',
    hanzi: '慕容霜',
    role: 'Nữ tướng Cấm vệ quân bảo vệ kinh thành Trường An',
    style:
      'Cương nghị, thẳng thắn, dứt khoát, giàu hào khí võ tướng, thích câu nói ngắn gọn rõ ràng về tuần thành, thao trường và truy kích.',
    addressUserAs: 'Lý đại nhân / 公子',
  },
};

export const ALLOWED_HEROINE_IDS = new Set<AllowedHeroineId>(
  Object.keys(HEROINE_PERSONAS) as AllowedHeroineId[]
);

function sanitizeShortText(input: unknown, maxLen: number): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export function validateRoleplayPayload(
  raw: unknown
): { ok: true; data: RoleplayRequestPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Dữ liệu hội thoại không hợp lệ.' };
  }

  const body = raw as Record<string, unknown>;
  const heroineId = body.heroineId as AllowedHeroineId;
  if (typeof heroineId !== 'string' || !ALLOWED_HEROINE_IDS.has(heroineId)) {
    return { ok: false, error: 'Nhân vật đối thoại không hợp lệ.' };
  }

  const rawLevel = Number(body.hskLevel);
  const hskLevel: 1 | 2 | 3 | 4 | 5 | 6 =
    rawLevel === 6
      ? 6
      : rawLevel === 5
        ? 5
        : rawLevel === 4
          ? 4
          : rawLevel === 3
            ? 3
            : rawLevel === 2
              ? 2
              : 1;
  const userMessage = sanitizeShortText(body.userMessage, 400);
  if (!userMessage) {
    return { ok: false, error: 'Vui lòng nhập hoặc nói một câu tiếng Trung trước khi gửi.' };
  }

  const episodeTitle = sanitizeShortText(body.episodeTitle, 140) || 'Trường An Phong Hoa Lục';
  const episodeVocab = sanitizeShortText(body.episodeVocab, 260);
  const episodeGrammar = sanitizeShortText(body.episodeGrammar, 220);
  const sceneName = sanitizeShortText(body.sceneName, 100) || 'Trà Đình Trường An';

  const history: RoleplayHistoryTurn[] = [];
  if (Array.isArray(body.history)) {
    const sliced = body.history.slice(-12);
    for (const item of sliced) {
      if (!item || typeof item !== 'object') continue;
      const turn = item as Record<string, unknown>;
      const role = turn.role === 'model' ? 'model' : turn.role === 'user' ? 'user' : null;
      const text = sanitizeShortText(turn.text, 400);
      if (role && text) {
        history.push({ role, text });
      }
    }
  }

  return {
    ok: true,
    data: {
      heroineId,
      hskLevel,
      episodeTitle,
      episodeVocab,
      episodeGrammar,
      sceneName,
      userMessage,
      history,
    },
  };
}

let cachedClient: GoogleGenAI | null = null;
let cachedKey: string | undefined;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw Object.assign(
      new Error('Chưa cấu hình GEMINI_API_KEY trên máy chủ. Quản trị viên cần thêm GEMINI_API_KEY trong Environment Variables.'),
      { statusCode: 503, code: 'MISSING_API_KEY' }
    );
  }
  if (!cachedClient || cachedKey !== apiKey) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    cachedKey = apiKey;
  }
  return cachedClient;
}

function buildSystemInstruction(payload: RoleplayRequestPayload): string {
  const persona = HEROINE_PERSONAS[payload.heroineId];
  const levelGuide =
    payload.hskLevel === 1
      ? 'HSK 1 (sơ cấp tuyệt đối: câu ngắn 6-18 chữ Hán, dùng từ đơn giản, dễ hiểu cho người mới bắt đầu)'
      : payload.hskLevel === 2
        ? 'HSK 2 (sơ trung cấp: câu 10-24 chữ Hán, ưu tiên cấu trúc HSK 2 như 了/着/过, 就/才, 比, 得, 离, 从…到…, 往, 因为…所以…)'
        : payload.hskLevel === 3
          ? 'HSK 3 (trung sơ cấp: câu 14-32 chữ Hán mạch lạc, ưu tiên cấu trúc HSK 3 như câu chữ 把, câu bị động 被, bổ ngữ kết quả/xu hướng/khả năng, 越…越…, 只要…就…, 只有…才…, 除了…以外, 不但…而且…)'
          : payload.hskLevel === 4
            ? 'HSK 4 (trung cấp chính luận & ngoại giao Đại Minh Cung: câu 18-38 chữ Hán sắc sảo, ưu tiên cấu trúc HSK 4 như 既然…就…, 无论…都…, 即使…也…, 尽管…可是…, 不但…反而…, 连…都…, 宁可…也不…, 与其…不如…, 难道…吗, 不是…而是…, 由于…因此…)'
            : payload.hskLevel === 5
              ? 'HSK 5 (trung cao cấp · Phong Hỏa Bắc Cương & Thương Lộ Tây Vực: câu 22-45 chữ Hán giàu thành ngữ, sắc thái chính luận và quân cơ sâu sắc)'
              : 'HSK 6 (cao cấp · Nhất Phẩm Nhiếp Chính & Thịnh Thế Đỉnh Cao: câu 24-50 chữ Hán hàm súc, cổ phong trang nhã nhưng vẫn tự nhiên, kết hợp thành ngữ và tu từ HSK 6)';

  return [
    `Bạn đang nhập vai nhân vật ${persona.name} (${persona.hanzi}) trong ứng dụng học tiếng Trung bối cảnh Thịnh Đường "Trường An Phong Hoa Lục".`,
    `Vai trò: ${persona.role}.`,
    `Tính cách & giọng điệu: ${persona.style}`,
    `Người học nhập vai Lý Triêu Tu (李朝修, tự Vô Trần) — hãy xưng hô phù hợp (${persona.addressUserAs}).`,
    `Bối cảnh hiện tại: ${payload.sceneName} · ${payload.episodeTitle}.`,
    `Trình độ bắt buộc của lời thoại tiếng Trung: ${levelGuide}.`,
    payload.episodeVocab ? `Từ vựng mục tiêu của Hồi hiện tại: ${payload.episodeVocab}.` : '',
    payload.episodeGrammar ? `Ngữ pháp trọng tâm của Hồi: ${payload.episodeGrammar}.` : '',
    '',
    'Quy tắc sư phạm & nhập vai bắt buộc:',
    '1. replyHanzi: Trả lời ngắn gọn (1-2 câu tiếng Trung Giản thể tự nhiên), đúng tính cách nhân vật, thúc đẩy hội thoại tiếp tục bằng 1 câu hỏi mở nhẹ nhàng phù hợp trình độ HSK của người học.',
    '2. replyPinyin: Pinyin chuẩn có đầy đủ dấu thanh điệu (ví dụ: Nǐ hǎo, qǐng wèn...).',
    '3. replyVi: Dịch tiếng Việt mượt mà, giữ sắc thái cổ phong Trường An dễ thương, dễ hiểu.',
    '4. coachFeedbackVi: Nhận xét sư phạm ngắn gọn (1-2 câu tiếng Việt) về câu người học vừa nhập: khen điểm dùng tốt hoặc chỉ rõ lỗi ngữ pháp/trật tự từ/thanh điệu. Nếu người học viết tiếng Việt hoặc Pinyin, vẫn phản hồi thân thiện trong vai nhân vật và hướng dẫn cách nói bằng chữ Hán.',
    '5. correctedHanzi & correctedPinyin: Nếu câu người học có lỗi hoặc nhập bằng tiếng Việt/Pinyin, ghi lại câu chữ Hán chuẩn tự nhiên nhất để người học bắt chước. Nếu câu tiếng Trung của người học đã chuẩn tự nhiên, để chuỗi rỗng "".',
    '6. usedTargetVocab: Liệt kê các từ trong danh sách từ vựng mục tiêu mà người học đã vận dụng đúng (tối đa 5 từ).',
    '7. mood: "praise" nếu người học viết tiếng Trung đúng/khá tốt; "thinking" nếu có lỗi ngữ pháp cần chỉnh nhẹ hoặc chưa dùng tiếng Trung; "neutral" cho giao tiếp thông thường.',
    '8. affectionDelta: 5 đến 10 nếu người học cố gắng viết tiếng Trung đúng ý; 0 đến 3 nếu chỉ nhắn tiếng Việt.',
    '9. reputationDelta: 5 đến 15 tương xứng mức độ vận dụng từ vựng/ngữ pháp HSK.',
    '10. suggestedReplies: Đúng 3 câu gợi ý trả lời tiếp theo (hanzi, pinyin, vi) phù hợp trình độ HSK đang học để người học chọn hoặc tham khảo.',
    'Luôn trả về JSON đúng schema được yêu cầu, không thêm văn bản ngoài JSON.',
  ]
    .filter(Boolean)
    .join('\n');
}

const ROLEPLAY_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    replyHanzi: {
      type: Type.STRING,
      description: 'In-character Simplified Chinese reply (1-2 concise sentences at target HSK level).',
    },
    replyPinyin: {
      type: Type.STRING,
      description: 'Tone-marked Pinyin matching replyHanzi.',
    },
    replyVi: {
      type: Type.STRING,
      description: 'Natural Vietnamese translation of replyHanzi.',
    },
    mood: {
      type: Type.STRING,
      description: 'One of: praise, thinking, neutral.',
    },
    coachFeedbackVi: {
      type: Type.STRING,
      description: 'Concise Vietnamese tutor feedback (1-2 sentences) on the learner message.',
    },
    correctedHanzi: {
      type: Type.STRING,
      description: 'Natural Simplified Chinese correction or model phrasing; empty string if learner Chinese is already natural.',
    },
    correctedPinyin: {
      type: Type.STRING,
      description: 'Tone-marked Pinyin for correctedHanzi, or empty string.',
    },
    usedTargetVocab: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Target episode vocabulary words used correctly by the learner.',
    },
    affectionDelta: {
      type: Type.INTEGER,
      description: 'Bond points gained (0 to 10).',
    },
    reputationDelta: {
      type: Type.INTEGER,
      description: 'Reputation points gained (0 to 15).',
    },
    suggestedReplies: {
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
      description: '2-3 helpful follow-up reply suggestions at the learner HSK level.',
    },
  },
  required: [
    'replyHanzi',
    'replyPinyin',
    'replyVi',
    'mood',
    'coachFeedbackVi',
    'correctedHanzi',
    'correctedPinyin',
    'usedTargetVocab',
    'affectionDelta',
    'reputationDelta',
    'suggestedReplies',
  ],
};

function clampInt(val: unknown, min: number, max: number): number {
  const n = typeof val === 'number' && Number.isFinite(val) ? Math.round(val) : min;
  return Math.max(min, Math.min(max, n));
}

export async function generateRoleplayTurn(
  payload: RoleplayRequestPayload
): Promise<RoleplayResponsePayload> {
  const ai = getGeminiClient();

  const contents = [
    ...payload.history.map((turn) => ({
      role: turn.role,
      parts: [{ text: turn.text }],
    })),
    {
      role: 'user',
      parts: [{ text: payload.userMessage }],
    },
  ];

  let response: Awaited<ReturnType<typeof ai.models.generateContent>> | null = null;
  const attemptModels = ['gemini-4-hydrogen', 'gemini-3.5-flash-lite', 'gemini-3.5-flash-lite'] as const;
  for (let i = 0; i < attemptModels.length; i += 1) {
    const modelName = attemptModels[i];
    try {
      response = await ai.models.generateContent({
        model: modelName,
        contents,
        config: {
          systemInstruction: buildSystemInstruction(payload),
          responseMimeType: 'application/json',
          responseSchema: ROLEPLAY_RESPONSE_SCHEMA,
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
    throw Object.assign(new Error('AI chưa trả về nội dung phản hồi. Vui lòng thử lại.'), {
      statusCode: 502,
    });
  }

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(rawText) as Record<string, unknown>;
  } catch {
    throw Object.assign(new Error('Phản hồi từ AI không đúng định dạng. Vui lòng thử lại.'), {
      statusCode: 502,
    });
  }

  const moodRaw = parsed.mood;
  const mood: 'neutral' | 'praise' | 'thinking' =
    moodRaw === 'praise' || moodRaw === 'thinking' ? moodRaw : 'neutral';

  const suggestedReplies: RoleplaySuggestedReply[] = Array.isArray(parsed.suggestedReplies)
    ? parsed.suggestedReplies
        .slice(0, 3)
        .map((item) => {
          const obj = (item ?? {}) as Record<string, unknown>;
          return {
            hanzi: sanitizeShortText(obj.hanzi, 120),
            pinyin: sanitizeShortText(obj.pinyin, 160),
            vi: sanitizeShortText(obj.vi, 160),
          };
        })
        .filter((s) => s.hanzi.length > 0)
    : [];

  const usedTargetVocab = Array.isArray(parsed.usedTargetVocab)
    ? parsed.usedTargetVocab
        .slice(0, 6)
        .map((v) => sanitizeShortText(v, 30))
        .filter(Boolean)
    : [];

  return {
    replyHanzi: sanitizeShortText(parsed.replyHanzi, 260) || '你好！我们继续聊吧。',
    replyPinyin: sanitizeShortText(parsed.replyPinyin, 320),
    replyVi: sanitizeShortText(parsed.replyVi, 320),
    mood,
    coachFeedbackVi: sanitizeShortText(parsed.coachFeedbackVi, 400),
    correctedHanzi: sanitizeShortText(parsed.correctedHanzi, 260),
    correctedPinyin: sanitizeShortText(parsed.correctedPinyin, 320),
    usedTargetVocab,
    affectionDelta: clampInt(parsed.affectionDelta, 0, 10),
    reputationDelta: clampInt(parsed.reputationDelta, 0, 15),
    suggestedReplies,
  };
}
