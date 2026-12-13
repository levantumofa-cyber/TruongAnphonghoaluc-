import { Type } from '@google/genai';
import { generateStructuredJson, parseHskLevel, sanitizeText } from './geminiAdvancedAi.ts';
import type { HskLevelNumber } from './geminiLearningAi.ts';

const CJK_RE = /[㐀-鿿]/;

// ============================================================================
// 1. "Bôi đen là hiểu" — explain any Chinese text the learner selects
// ============================================================================

export interface ExplainTextRequestPayload {
  text: string;
  context: string;
  hskLevel: HskLevelNumber;
}

export interface ExplainTextWord {
  hanzi: string;
  pinyin: string;
  hanViet: string;
  meaningVi: string;
  hskLevel: number;
}

export interface ExplainTextResponsePayload {
  text: string;
  pinyin: string;
  meaningVi: string;
  words: ExplainTextWord[];
  grammarNoteVi: string;
  exampleHanzi: string;
  examplePinyin: string;
  exampleVi: string;
  memoryTipVi: string;
}

export function validateExplainTextPayload(
  raw: unknown
): { ok: true; data: ExplainTextRequestPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Dữ liệu cần giải thích không hợp lệ.' };
  }
  const obj = raw as Record<string, unknown>;
  const text = sanitizeText(obj.text, 80);
  if (!text || !CJK_RE.test(text)) {
    return { ok: false, error: 'Hãy bôi đen một từ hoặc câu có chữ Hán để AI giải thích.' };
  }
  return {
    ok: true,
    data: {
      text,
      context: sanitizeText(obj.context, 300),
      hskLevel: parseHskLevel(obj.hskLevel),
    },
  };
}

const EXPLAIN_TEXT_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    pinyin: { type: Type.STRING, description: 'Pinyin with tone marks for the whole selection.' },
    meaningVi: {
      type: Type.STRING,
      description: 'Natural Vietnamese meaning of the selection in THIS context.',
    },
    words: {
      type: Type.ARRAY,
      description: 'Word-by-word breakdown (max 8 words).',
      items: {
        type: Type.OBJECT,
        properties: {
          hanzi: { type: Type.STRING },
          pinyin: { type: Type.STRING },
          hanViet: { type: Type.STRING, description: 'Âm Hán-Việt, e.g. 学生 -> học sinh.' },
          meaningVi: { type: Type.STRING },
          hskLevel: {
            type: Type.INTEGER,
            description: 'HSK level 1-6 of this word, or 0 if outside the HSK list.',
          },
        },
        required: ['hanzi', 'pinyin', 'hanViet', 'meaningVi', 'hskLevel'],
      },
    },
    grammarNoteVi: {
      type: Type.STRING,
      description: 'One short grammar or usage note in Vietnamese (empty string if none).',
    },
    exampleHanzi: { type: Type.STRING, description: 'A NEW simple modern example sentence.' },
    examplePinyin: { type: Type.STRING },
    exampleVi: { type: Type.STRING },
    memoryTipVi: { type: Type.STRING, description: 'One memorable tip for Vietnamese learners.' },
  },
  required: [
    'pinyin',
    'meaningVi',
    'words',
    'grammarNoteVi',
    'exampleHanzi',
    'examplePinyin',
    'exampleVi',
    'memoryTipVi',
  ],
};

const MAX_EXPLAIN_CACHE = 200;
const explainCache = new Map<string, ExplainTextResponsePayload>();

export async function explainSelectedText(
  payload: ExplainTextRequestPayload
): Promise<ExplainTextResponsePayload> {
  const cacheKey = `${payload.hskLevel}:${payload.text}:${payload.context.slice(0, 80)}`;
  const cached = explainCache.get(cacheKey);
  if (cached) return cached;

  const systemInstruction = `Bạn là gia sư tiếng Trung tận tâm cho người Việt trong ứng dụng "Trường An Phong Hoa Lục".
Người học vừa bôi đen một đoạn chữ Hán trong bài và muốn hiểu ngay.
- Giải thích ngắn gọn, đúng trình độ HSK ${payload.hskLevel}, toàn bộ phần giải thích bằng tiếng Việt.
- Nghĩa phải đúng theo NGỮ CẢNH câu chứa nó (nếu có).
- Tách từ theo đơn vị từ vựng thật (không tách đôi một từ), kèm âm Hán-Việt chuẩn.
- Câu ví dụ mới phải là tiếng Trung hiện đại, đơn giản, dùng được ngoài đời.
- Không bịa đặt; nếu đoạn chọn là tên riêng thì nói rõ đó là tên riêng.`;

  const prompt = `Đoạn được bôi đen: ${payload.text}
Ngữ cảnh xung quanh: ${payload.context || '(không có)'}
Trả về JSON theo schema.`;

  const parsed = await generateStructuredJson({
    contents: prompt,
    systemInstruction,
    responseSchema: EXPLAIN_TEXT_SCHEMA,
  });

  const words: ExplainTextWord[] = Array.isArray(parsed.words)
    ? parsed.words
        .slice(0, 8)
        .map((item) => {
          const obj = (item ?? {}) as Record<string, unknown>;
          const level = Number(obj.hskLevel);
          return {
            hanzi: sanitizeText(obj.hanzi, 20),
            pinyin: sanitizeText(obj.pinyin, 60),
            hanViet: sanitizeText(obj.hanViet, 60),
            meaningVi: sanitizeText(obj.meaningVi, 120),
            hskLevel: Number.isFinite(level) ? Math.max(0, Math.min(6, Math.round(level))) : 0,
          };
        })
        .filter((w) => w.hanzi.length > 0)
    : [];

  const result: ExplainTextResponsePayload = {
    text: payload.text,
    pinyin: sanitizeText(parsed.pinyin, 200),
    meaningVi: sanitizeText(parsed.meaningVi, 260) || 'AI chưa tìm được nghĩa phù hợp.',
    words,
    grammarNoteVi: sanitizeText(parsed.grammarNoteVi, 320),
    exampleHanzi: sanitizeText(parsed.exampleHanzi, 120),
    examplePinyin: sanitizeText(parsed.examplePinyin, 200),
    exampleVi: sanitizeText(parsed.exampleVi, 200),
    memoryTipVi: sanitizeText(parsed.memoryTipVi, 240),
  };

  if (explainCache.size >= MAX_EXPLAIN_CACHE) {
    const oldest = explainCache.keys().next().value;
    if (oldest !== undefined) explainCache.delete(oldest);
  }
  explainCache.set(cacheKey, result);
  return result;
}

// ============================================================================
// 2. "Đề Luyện AI" — a fresh 6-question quiz built from the current Hồi
// ============================================================================

export type LessonQuizKind = 'meaning' | 'fill_blank' | 'reorder' | 'listening' | 'usage';

export interface LessonQuizRequestPayload {
  hskLevel: HskLevelNumber;
  episodeTitle: string;
  vocab: string[];
  sentences: string[];
  weakSpots: string[];
}

export interface LessonQuizQuestion {
  kind: LessonQuizKind;
  promptVi: string;
  promptHanzi: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface LessonQuizResponsePayload {
  titleVi: string;
  questions: LessonQuizQuestion[];
}

function sanitizeList(raw: unknown, maxItems: number, maxLen: number): string[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => sanitizeText(item, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

export function validateLessonQuizPayload(
  raw: unknown
): { ok: true; data: LessonQuizRequestPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Dữ liệu tạo đề luyện không hợp lệ.' };
  }
  const obj = raw as Record<string, unknown>;
  const vocab = sanitizeList(obj.vocab, 24, 40);
  const sentences = sanitizeList(obj.sentences, 10, 120);
  if (vocab.length === 0 && sentences.length === 0) {
    return { ok: false, error: 'Hồi này chưa có từ vựng để AI ra đề.' };
  }
  return {
    ok: true,
    data: {
      hskLevel: parseHskLevel(obj.hskLevel),
      episodeTitle: sanitizeText(obj.episodeTitle, 140) || 'Bài học hiện tại',
      vocab,
      sentences,
      weakSpots: sanitizeList(obj.weakSpots, 6, 120),
    },
  };
}

const LESSON_QUIZ_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    titleVi: { type: Type.STRING },
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          kind: {
            type: Type.STRING,
            enum: ['meaning', 'fill_blank', 'reorder', 'listening', 'usage'],
          },
          promptVi: { type: Type.STRING, description: 'The question, in Vietnamese.' },
          promptHanzi: {
            type: Type.STRING,
            description:
              'Chinese text of the question (sentence with ＿＿ for fill_blank; the sentence that will be read aloud for listening; empty if not needed).',
          },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Exactly 4 answer options.',
          },
          correctIndex: { type: Type.INTEGER },
          explanationVi: {
            type: Type.STRING,
            description: 'Why the answer is right and the most tempting wrong one is wrong.',
          },
        },
        required: ['kind', 'promptVi', 'promptHanzi', 'options', 'correctIndex', 'explanationVi'],
      },
    },
  },
  required: ['titleVi', 'questions'],
};

const QUIZ_KINDS = new Set<LessonQuizKind>(['meaning', 'fill_blank', 'reorder', 'listening', 'usage']);

export async function generateLessonQuiz(
  payload: LessonQuizRequestPayload
): Promise<LessonQuizResponsePayload> {
  const systemInstruction = `Bạn là giám khảo HSK thân thiện, ra đề luyện ngắn cho người Việt trong ứng dụng "Trường An Phong Hoa Lục".
Quy tắc:
- Ra đúng 6 câu trắc nghiệm, mỗi câu đúng 4 lựa chọn, chỉ 1 đáp án đúng, các phương án nhiễu phải hợp lý (cùng loại từ, gần nghĩa, sai thanh điệu…).
- Trộn các dạng: meaning (chọn nghĩa tiếng Việt), fill_blank (điền từ vào chỗ ＿＿), reorder (chọn câu có trật tự từ đúng), listening (người học nghe promptHanzi rồi chọn nghĩa; KHÔNG để lộ đáp án trong promptVi), usage (chọn câu dùng từ đúng ngữ cảnh).
- Chỉ dùng từ vựng và ngữ pháp trong phạm vi HSK ${payload.hskLevel} và danh sách từ của bài; ưu tiên các điểm yếu người học hay sai.
- Lời giải thích bằng tiếng Việt, 1–2 câu, nêu vì sao đúng và vì sao phương án dễ nhầm nhất lại sai.`;

  const prompt = `Bài: ${payload.episodeTitle} (HSK ${payload.hskLevel})
Từ vựng trọng tâm: ${payload.vocab.join('、') || '(xem câu thoại)'}
Câu thoại trong bài:
${payload.sentences.map((s) => `- ${s}`).join('\n') || '- (không có)'}
Điểm yếu người học từng sai: ${payload.weakSpots.join(' | ') || '(chưa có)'}
Hãy ra đề JSON.`;

  const parsed = await generateStructuredJson({
    contents: prompt,
    systemInstruction,
    responseSchema: LESSON_QUIZ_SCHEMA,
  });

  const questions: LessonQuizQuestion[] = [];
  const rawQuestions = Array.isArray(parsed.questions) ? parsed.questions : [];
  for (const item of rawQuestions.slice(0, 8)) {
    const obj = (item ?? {}) as Record<string, unknown>;
    const options = sanitizeList(obj.options, 4, 120);
    const correctIndex = Number(obj.correctIndex);
    if (options.length !== 4 || new Set(options).size !== 4) continue;
    if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) continue;
    const kind = QUIZ_KINDS.has(obj.kind as LessonQuizKind) ? (obj.kind as LessonQuizKind) : 'meaning';
    const promptHanzi = sanitizeText(obj.promptHanzi, 160);
    if (kind === 'listening' && !promptHanzi) continue;

    // Shuffle so the right answer is not always in the same slot.
    const correctText = options[correctIndex];
    const shuffled = [...options];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    questions.push({
      kind,
      promptVi: sanitizeText(obj.promptVi, 220) || 'Chọn đáp án đúng',
      promptHanzi,
      options: shuffled,
      correctIndex: shuffled.indexOf(correctText),
      explanationVi: sanitizeText(obj.explanationVi, 320),
    });
    if (questions.length >= 6) break;
  }

  if (questions.length < 3) {
    throw Object.assign(new Error('AI ra đề chưa đạt yêu cầu. Bạn bấm tạo lại giúp mình nhé.'), {
      statusCode: 502,
    });
  }

  return {
    titleVi: sanitizeText(parsed.titleVi, 120) || `Đề luyện AI · ${payload.episodeTitle}`,
    questions,
  };
}
