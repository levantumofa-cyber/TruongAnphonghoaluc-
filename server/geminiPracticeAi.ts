import { Type } from '@google/genai';
import { generateStructuredJson, parseHskLevel, sanitizeText } from './geminiAdvancedAi.ts';
import type { HskLevelNumber } from './geminiLearningAi.ts';

const CJK_RE = /[㐀-鿿]/;

function sanitizeList(raw: unknown, maxItems: number, maxLen: number): string[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => sanitizeText(item, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

// ============================================================================
// 1. "Vì sao chưa đúng?" — Socratic explanation of a wrong challenge choice.
//    Explains what is wrong with the chosen option WITHOUT revealing the answer.
// ============================================================================

export interface WrongChoiceRequestPayload {
  hskLevel: HskLevelNumber;
  prompt: string;
  options: string[];
  correctIndex: number;
  chosenIndex: number;
  grammarFocus: string;
  attempt: number;
}

export interface WrongChoiceResponsePayload {
  whyWrongVi: string;
  guidingQuestionVi: string;
  ruleVi: string;
  exampleHanzi: string;
  examplePinyin: string;
  exampleVi: string;
}

export function validateWrongChoicePayload(
  raw: unknown
): { ok: true; data: WrongChoiceRequestPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Dữ liệu câu hỏi không hợp lệ.' };
  }
  const obj = raw as Record<string, unknown>;
  const prompt = sanitizeText(obj.prompt, 400);
  const options = sanitizeList(obj.options, 6, 160);
  const correctIndex = Number(obj.correctIndex);
  const chosenIndex = Number(obj.chosenIndex);
  if (!prompt || options.length < 2) {
    return { ok: false, error: 'Câu hỏi thiếu nội dung hoặc phương án.' };
  }
  if (
    !Number.isInteger(correctIndex) ||
    !Number.isInteger(chosenIndex) ||
    correctIndex < 0 ||
    chosenIndex < 0 ||
    correctIndex >= options.length ||
    chosenIndex >= options.length ||
    correctIndex === chosenIndex
  ) {
    return { ok: false, error: 'Lựa chọn không hợp lệ.' };
  }
  const attempt = Number(obj.attempt);
  return {
    ok: true,
    data: {
      hskLevel: parseHskLevel(obj.hskLevel),
      prompt,
      options,
      correctIndex,
      chosenIndex,
      grammarFocus: sanitizeText(obj.grammarFocus, 200),
      attempt: Number.isFinite(attempt) ? Math.max(1, Math.min(9, Math.round(attempt))) : 1,
    },
  };
}

const WRONG_CHOICE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    whyWrongVi: {
      type: Type.STRING,
      description: 'Vietnamese, 1–2 sentences: what exactly is wrong in the chosen option.',
    },
    guidingQuestionVi: {
      type: Type.STRING,
      description: 'One Vietnamese question that nudges the learner toward the rule, without naming the answer.',
    },
    ruleVi: { type: Type.STRING, description: 'The grammar/word-use rule in one short Vietnamese sentence.' },
    exampleHanzi: {
      type: Type.STRING,
      description: 'A NEW correct example sentence using the rule; must not be any of the options.',
    },
    examplePinyin: { type: Type.STRING },
    exampleVi: { type: Type.STRING },
  },
  required: ['whyWrongVi', 'guidingQuestionVi', 'ruleVi', 'exampleHanzi', 'examplePinyin', 'exampleVi'],
};

export async function explainWrongChoice(
  payload: WrongChoiceRequestPayload
): Promise<WrongChoiceResponsePayload> {
  const correct = payload.options[payload.correctIndex];
  const systemInstruction = `Bạn là thầy đồ dạy tiếng Trung theo lối Socrates cho người Việt trong ứng dụng "Trường An Phong Hoa Lục" (HSK ${payload.hskLevel}).
Người học vừa chọn sai một câu trắc nghiệm. Nhiệm vụ: giúp họ tự nhận ra lỗi.
Quy tắc bắt buộc:
- TUYỆT ĐỐI không nói ra đáp án đúng, không chép lại phương án đúng, không nói "phương án thứ mấy" là đúng.
- Chỉ ra cụ thể chỗ sai trong phương án người học chọn (trật tự từ, lượng từ, bổ ngữ, từ dùng sai ngữ cảnh, thiếu/thừa chữ…).
- Câu ví dụ phải là câu MỚI, cùng quy tắc, nằm trong phạm vi HSK ${payload.hskLevel}, khác hẳn mọi phương án.
- Lời lẽ ngắn gọn, ấm áp, tiếng Việt tự nhiên. ${payload.attempt >= 2 ? 'Người học đã sai nhiều lần: giải thích quy tắc rõ ràng hơn.' : ''}`;

  const prompt = `Câu hỏi: ${payload.prompt}
Các phương án:
${payload.options.map((o, i) => `${i + 1}. ${o}`).join('\n')}
Người học chọn: ${payload.chosenIndex + 1}. ${payload.options[payload.chosenIndex]}
(Chỉ để bạn biết, KHÔNG được nói ra: đáp án đúng là "${correct}")
Trọng tâm ngữ pháp của bài: ${payload.grammarFocus || '(không ghi)'}
Trả về JSON.`;

  const parsed = await generateStructuredJson({
    contents: prompt,
    systemInstruction,
    responseSchema: WRONG_CHOICE_SCHEMA,
  });

  let exampleHanzi = sanitizeText(parsed.exampleHanzi, 160);
  let examplePinyin = sanitizeText(parsed.examplePinyin, 240);
  let exampleVi = sanitizeText(parsed.exampleVi, 240);
  // Never let the example leak the correct option.
  const normalize = (s: string) => s.replace(/[\s，。！？、,.!?]/g, '');
  if (exampleHanzi && normalize(exampleHanzi) === normalize(correct)) {
    exampleHanzi = '';
    examplePinyin = '';
    exampleVi = '';
  }
  const scrub = (text: string) => (correct && text.includes(correct) ? text.split(correct).join('…') : text);

  return {
    whyWrongVi: scrub(sanitizeText(parsed.whyWrongVi, 400)) || 'Phương án này chưa đúng quy tắc của bài.',
    guidingQuestionVi: scrub(sanitizeText(parsed.guidingQuestionVi, 240)),
    ruleVi: scrub(sanitizeText(parsed.ruleVi, 240)),
    exampleHanzi,
    examplePinyin,
    exampleVi,
  };
}

// ============================================================================
// 2. "Nhật ký Trường An" — AI corrects a short piece of Chinese writing.
// ============================================================================

export interface JournalRequestPayload {
  hskLevel: HskLevelNumber;
  text: string;
  topicVi: string;
  focusWords: string[];
}

export type JournalIssueKind = 'ok' | 'grammar' | 'word' | 'character' | 'style';

export interface JournalSentenceFeedback {
  original: string;
  corrected: string;
  pinyin: string;
  kind: JournalIssueKind;
  noteVi: string;
}

export interface JournalResponsePayload {
  score: number;
  summaryVi: string;
  sentences: JournalSentenceFeedback[];
  naturalVersion: string;
  naturalPinyin: string;
  naturalVi: string;
  usedFocusWords: string[];
  nextTipVi: string;
}

export function validateJournalPayload(
  raw: unknown
): { ok: true; data: JournalRequestPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Dữ liệu bài viết không hợp lệ.' };
  }
  const obj = raw as Record<string, unknown>;
  const text = typeof obj.text === 'string' ? obj.text.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, 600) : '';
  if (!text || !CJK_RE.test(text)) {
    return { ok: false, error: 'Hãy viết ít nhất một câu bằng chữ Hán để AI chữa bài nhé.' };
  }
  return {
    ok: true,
    data: {
      hskLevel: parseHskLevel(obj.hskLevel),
      text,
      topicVi: sanitizeText(obj.topicVi, 160),
      focusWords: sanitizeList(obj.focusWords, 12, 20),
    },
  };
}

const JOURNAL_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    score: { type: Type.INTEGER, description: '0–100 overall score for accuracy and naturalness at this HSK level.' },
    summaryVi: { type: Type.STRING, description: 'Two warm Vietnamese sentences: what went well and the main thing to fix.' },
    sentences: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          original: { type: Type.STRING, description: 'One sentence exactly as the learner wrote it.' },
          corrected: { type: Type.STRING, description: 'Minimal correction; identical to original if already correct.' },
          pinyin: { type: Type.STRING, description: 'Pinyin with tone marks of the corrected sentence.' },
          kind: { type: Type.STRING, enum: ['ok', 'grammar', 'word', 'character', 'style'] },
          noteVi: { type: Type.STRING, description: 'Short Vietnamese explanation of the fix (empty if ok).' },
        },
        required: ['original', 'corrected', 'pinyin', 'kind', 'noteVi'],
      },
    },
    naturalVersion: { type: Type.STRING, description: 'The whole text rewritten the way a native speaker would, still within the HSK level.' },
    naturalPinyin: { type: Type.STRING },
    naturalVi: { type: Type.STRING, description: 'Vietnamese translation of naturalVersion.' },
    usedFocusWords: { type: Type.ARRAY, items: { type: Type.STRING } },
    nextTipVi: { type: Type.STRING, description: 'One concrete suggestion for the next entry, in Vietnamese.' },
  },
  required: ['score', 'summaryVi', 'sentences', 'naturalVersion', 'naturalPinyin', 'naturalVi', 'usedFocusWords', 'nextTipVi'],
};

const JOURNAL_KINDS = new Set<JournalIssueKind>(['ok', 'grammar', 'word', 'character', 'style']);

export async function correctJournalEntry(payload: JournalRequestPayload): Promise<JournalResponsePayload> {
  const systemInstruction = `Bạn là thầy giáo tiếng Trung tận tâm chữa "Nhật ký Trường An" cho người Việt đang học HSK ${payload.hskLevel}.
Quy tắc:
- Tách bài thành từng câu theo đúng thứ tự người học viết; mỗi câu một mục.
- Sửa tối thiểu: chỉ sửa chỗ sai thật (ngữ pháp, dùng từ, chữ viết sai/nhầm chữ đồng âm). Câu đúng thì giữ nguyên và kind = "ok".
- kind: grammar (ngữ pháp/trật tự), word (dùng từ sai nghĩa/ngữ cảnh), character (sai chữ), style (đúng nhưng chưa tự nhiên).
- Giải thích bằng tiếng Việt, ngắn, dễ hiểu; có thể nhắc nghĩa Hán Việt nếu giúp nhớ.
- Bản viết lại tự nhiên vẫn phải nằm trong phạm vi HSK ${payload.hskLevel}.
- Chấm điểm công bằng, khích lệ; người mới viết đúng câu đơn giản vẫn được điểm khá.`;

  const prompt = `Chủ đề gợi ý: ${payload.topicVi || '(tự do)'}
Từ trọng tâm nên dùng: ${payload.focusWords.join('、') || '(không có)'}
Bài viết của người học:
"""
${payload.text}
"""
Trả về JSON.`;

  const parsed = await generateStructuredJson({
    contents: prompt,
    systemInstruction,
    responseSchema: JOURNAL_SCHEMA,
  });

  const sentences: JournalSentenceFeedback[] = [];
  for (const item of (Array.isArray(parsed.sentences) ? parsed.sentences : []).slice(0, 20)) {
    const obj = (item ?? {}) as Record<string, unknown>;
    const original = sanitizeText(obj.original, 200);
    if (!original) continue;
    const corrected = sanitizeText(obj.corrected, 200) || original;
    const kind = JOURNAL_KINDS.has(obj.kind as JournalIssueKind) ? (obj.kind as JournalIssueKind) : 'ok';
    sentences.push({
      original,
      corrected,
      pinyin: sanitizeText(obj.pinyin, 300),
      kind: corrected === original && kind !== 'style' ? 'ok' : kind,
      noteVi: sanitizeText(obj.noteVi, 300),
    });
  }
  const score = Number(parsed.score);

  return {
    score: Number.isFinite(score) ? Math.max(0, Math.min(100, Math.round(score))) : 0,
    summaryVi: sanitizeText(parsed.summaryVi, 400),
    sentences,
    naturalVersion: sanitizeText(parsed.naturalVersion, 800),
    naturalPinyin: sanitizeText(parsed.naturalPinyin, 1200),
    naturalVi: sanitizeText(parsed.naturalVi, 1000),
    usedFocusWords: sanitizeList(parsed.usedFocusWords, 12, 20).filter((w) => payload.focusWords.includes(w)),
    nextTipVi: sanitizeText(parsed.nextTipVi, 300),
  };
}
