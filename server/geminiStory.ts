import { Type } from '@google/genai';
import { generateStructuredJson, parseHskLevel, sanitizeText } from './geminiAdvancedAi.ts';
import type { HskLevelNumber } from './geminiLearningAi.ts';
import { fixNamesInPinyin, fixNamesInVietnamese, STORY_CAST, toSimplified } from './storyNames.ts';

// ============================================================================
// "Truyện từ vốn từ": a short graded story written with words the learner knows.
// ============================================================================

const CJK_WORD_RE = /^[㐀-鿿]{1,8}$/;
const MAX_FOCUS_WORDS = 12;
const MAX_KNOWN_WORDS = 400;

export type StorySetting = 'truong_an' | 'modern';
export type StoryLength = 'short' | 'medium';

export interface StoryRequestPayload {
  hskLevel: HskLevelNumber;
  focusWords: string[];
  knownWords: string[];
  setting: StorySetting;
  length: StoryLength;
  avoidTitles: string[];
}

export interface StorySentence {
  paragraph: number;
  hanzi: string;
  pinyin: string;
  vi: string;
}

export interface StoryNewWord {
  hanzi: string;
  pinyin: string;
  vi: string;
}

export interface StoryQuestion {
  questionVi: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface StoryResponsePayload {
  titleHanzi: string;
  titleVi: string;
  sentences: StorySentence[];
  newWords: StoryNewWord[];
  questions: StoryQuestion[];
}

function wordList(raw: unknown, max: number): string[] {
  if (!Array.isArray(raw)) return [];
  const words = raw.filter((w): w is string => typeof w === 'string').map((w) => w.trim());
  return [...new Set(words.filter((w) => CJK_WORD_RE.test(w)))].slice(0, max);
}

export function validateStoryPayload(raw: unknown): { ok: true; data: StoryRequestPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') return { ok: false, error: 'Dữ liệu tạo truyện không hợp lệ.' };
  const obj = raw as Record<string, unknown>;
  const focusWords = wordList(obj.focusWords, MAX_FOCUS_WORDS);
  const knownWords = wordList(obj.knownWords, MAX_KNOWN_WORDS);
  if (focusWords.length < 3) {
    return { ok: false, error: 'Cần ít nhất 3 từ đã thuộc để AI viết truyện.' };
  }
  return {
    ok: true,
    data: {
      hskLevel: parseHskLevel(obj.hskLevel),
      focusWords,
      knownWords,
      setting: obj.setting === 'modern' ? 'modern' : 'truong_an',
      length: obj.length === 'medium' ? 'medium' : 'short',
      avoidTitles: Array.isArray(obj.avoidTitles)
        ? obj.avoidTitles.map((t) => sanitizeText(t, 40)).filter(Boolean).slice(0, 6)
        : [],
    },
  };
}

const STORY_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    titleHanzi: { type: Type.STRING, description: 'Short Chinese title.' },
    titleVi: { type: Type.STRING, description: 'Vietnamese translation of the title.' },
    sentences: {
      type: Type.ARRAY,
      description: 'The story in reading order, one sentence per item.',
      items: {
        type: Type.OBJECT,
        properties: {
          paragraph: { type: Type.INTEGER, description: 'Paragraph number starting at 1.' },
          hanzi: { type: Type.STRING, description: 'One simplified Chinese sentence with its punctuation.' },
          pinyin: { type: Type.STRING, description: 'Pinyin of the sentence with tone marks.' },
          vi: { type: Type.STRING, description: 'Natural Vietnamese translation.' },
        },
        required: ['paragraph', 'hanzi', 'pinyin', 'vi'],
      },
    },
    newWords: {
      type: Type.ARRAY,
      description: 'Every word in the story that is not in the known list, except names.',
      items: {
        type: Type.OBJECT,
        properties: {
          hanzi: { type: Type.STRING, description: 'The word exactly as written in the story.' },
          pinyin: { type: Type.STRING },
          vi: { type: Type.STRING, description: 'Meaning in this story, in Vietnamese.' },
        },
        required: ['hanzi', 'pinyin', 'vi'],
      },
    },
    questions: {
      type: Type.ARRAY,
      description: 'Exactly 3 comprehension questions.',
      items: {
        type: Type.OBJECT,
        properties: {
          questionVi: { type: Type.STRING },
          options: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'Exactly 3 different Vietnamese options.' },
          correctIndex: { type: Type.INTEGER, description: '0-based index of the only correct option.' },
          explanationVi: { type: Type.STRING, description: 'Why, quoting the Chinese sentence that shows it.' },
        },
        required: ['questionVi', 'options', 'correctIndex', 'explanationVi'],
      },
    },
  },
  required: ['titleHanzi', 'titleVi', 'sentences', 'newWords', 'questions'],
};

/** Target length in Chinese characters. */
const LENGTHS: Record<StoryLength, Record<HskLevelNumber, string>> = {
  short: { 1: '50–80', 2: '80–120', 3: '120–180', 4: '160–240', 5: '200–300', 6: '240–340' },
  medium: { 1: '90–130', 2: '140–200', 3: '200–300', 4: '280–400', 5: '340–480', 6: '400–560' },
};

const SETTING_RULES: Record<StorySetting, string> = {
  truong_an: `Bối cảnh Trường An thời Đường. Nhân vật chính là 李朝修; có thể thêm một trong các nhân vật còn lại. Tên, pinyin và tên Việt phải viết đúng như sau, không đặt thêm tên khác: ${STORY_CAST.map((c) => `${c.hanzi} (${c.pinyin}, ${c.vi})`).join('; ')}. Không nhắc đồ vật hiện đại; bỏ qua từ cần ôn nào chỉ hợp thời nay.`,
  modern: `Bối cảnh đời thường hiện đại ở Trung Quốc. Gọi nhân vật bằng 小李, 小王 hoặc bằng quan hệ (妈妈, 老师, 朋友).`,
};

export async function generateLearnerStory(payload: StoryRequestPayload): Promise<StoryResponsePayload> {
  const systemInstruction = `Bạn viết truyện đọc phân cấp tiếng Trung cho người Việt trong ứng dụng "Trường An Phong Hoa Lục", trình độ HSK ${payload.hskLevel}.
Mục đích: người học gặp lại từ đã thuộc trong một câu chuyện mới.
Quy tắc:
- Viết một truyện trọn vẹn: có tình huống, một chỗ bất ngờ nhỏ và kết thúc. Không viết thành các câu rời rạc.
- Dùng càng nhiều từ cần ôn càng tốt, mỗi từ ít nhất một lần, đúng nghĩa và tự nhiên. Từ nào gượng ép thì bỏ.
- Phần còn lại chỉ dùng từ trong danh sách đã biết và hư từ rất cơ bản. Tối đa ${payload.hskLevel <= 2 ? 3 : 5} từ mới, và phải liệt kê tất cả từ mới trong newWords.
- Ngữ pháp trong phạm vi HSK ${payload.hskLevel}. Câu ngắn. Chỉ dùng chữ giản thể (里, không phải 裡).
- Độ dài toàn truyện: ${LENGTHS[payload.length][payload.hskLevel]} chữ Hán.
- ${SETTING_RULES[payload.setting]}
- Pinyin có dấu thanh, viết đúng biến điệu của 不 và 一.
- 3 câu hỏi đọc hiểu bằng tiếng Việt, trả lời được chỉ nhờ truyện, mỗi câu 3 phương án và một đáp án đúng.`;

  const prompt = `Từ cần ôn: ${payload.focusWords.join('、')}
Từ đã biết: ${payload.knownWords.join('、') || '(chỉ có các từ cần ôn)'}
${payload.avoidTitles.length > 0 ? `Truyện đã viết, đừng lặp lại ý: ${payload.avoidTitles.join('; ')}` : ''}
Trả về JSON.`;

  const parsed = await generateStructuredJson({ contents: prompt, systemInstruction, responseSchema: STORY_SCHEMA });
  return cleanStory(parsed);
}

/** Keeps only usable parts of the AI answer; throws when there is no story in it. */
export function cleanStory(parsed: Record<string, unknown>): StoryResponsePayload {
  const items = (value: unknown, max: number) =>
    (Array.isArray(value) ? value : []).slice(0, max).map((item) => (item ?? {}) as Record<string, unknown>);

  const zh = (value: unknown, max: number) => toSimplified(sanitizeText(value, max));
  const py = (value: unknown, max: number) => fixNamesInPinyin(sanitizeText(value, max));
  const vi = (value: unknown, max: number) => fixNamesInVietnamese(toSimplified(sanitizeText(value, max)));

  let paragraph = 1;
  const sentences = items(parsed.sentences, 60)
    .map((s) => ({
      paragraph: Number(s.paragraph),
      hanzi: zh(s.hanzi, 200),
      pinyin: py(s.pinyin, 500),
      vi: vi(s.vi, 400),
    }))
    .filter((s) => /[㐀-鿿]/.test(s.hanzi))
    .map((s) => {
      if (Number.isInteger(s.paragraph) && s.paragraph > paragraph) paragraph = s.paragraph;
      return { ...s, paragraph };
    });
  if (sentences.length < 3) {
    throw Object.assign(new Error('AI chưa viết xong truyện. Vui lòng thử lại nhé.'), { statusCode: 502 });
  }

  const text = sentences.map((s) => s.hanzi).join('');
  const newWords = items(parsed.newWords, 12)
    .map((w) => ({ hanzi: zh(w.hanzi, 12), pinyin: py(w.pinyin, 60), vi: vi(w.vi, 120) }))
    .filter((w) => w.hanzi && w.vi && text.includes(w.hanzi));

  const questions = items(parsed.questions, 3)
    .map((q) => ({
      questionVi: vi(q.questionVi, 240),
      options: (Array.isArray(q.options) ? q.options : []).map((o) => vi(o, 160)).filter(Boolean),
      correctIndex: Number(q.correctIndex),
      explanationVi: vi(q.explanationVi, 300),
    }))
    .filter(
      (q) =>
        q.questionVi &&
        q.options.length === 3 &&
        new Set(q.options).size === 3 &&
        Number.isInteger(q.correctIndex) &&
        q.correctIndex >= 0 &&
        q.correctIndex < 3
    );

  return {
    titleHanzi: zh(parsed.titleHanzi, 40) || '无题',
    titleVi: vi(parsed.titleVi, 80),
    sentences,
    newWords,
    questions,
  };
}
