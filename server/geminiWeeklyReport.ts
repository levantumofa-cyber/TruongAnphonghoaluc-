import { Type } from '@google/genai';
import { generateStructuredJson, parseHskLevel, sanitizeText } from './geminiAdvancedAi.ts';
import type { HskLevelNumber } from './geminiLearningAi.ts';

// ============================================================================
// Weekly study report: the app counts, the AI only comments on the numbers.
// ============================================================================

export const REPORT_ACTIONS = ['lesson', 'flashcards', 'story', 'shadowing', 'journal', 'mistakes'] as const;
export type ReportAction = (typeof REPORT_ACTIONS)[number];

const STAT_KEYS = ['activeDays', 'minutes', 'reviews', 'episodes', 'mistakes', 'journal', 'stories', 'shadowing'] as const;
type WeekStats = Record<(typeof STAT_KEYS)[number], number> & { pronAverage: number | null };

export interface WeeklyReportRequestPayload {
  hskLevel: HskLevelNumber;
  episodeTitle: string;
  weekFinished: boolean;
  week: WeekStats;
  /** Null when there is no record of the week before. */
  previous: WeekStats | null;
  dueCards: number;
  topMistakes: string[];
}

export interface WeeklyReportResponsePayload {
  headlineVi: string;
  summaryVi: string;
  strengthsVi: string[];
  improveVi: string[];
  plan: { titleVi: string; detailVi: string; action: ReportAction }[];
}

function count(raw: unknown, max: number): number {
  const n = Number(raw);
  return Number.isFinite(n) ? Math.max(0, Math.min(max, Math.round(n))) : 0;
}

function parseStats(raw: unknown): WeekStats | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const stats = Object.fromEntries(STAT_KEYS.map((key) => [key, count(obj[key], key === 'activeDays' ? 7 : 20_000)]));
  return { ...stats, pronAverage: typeof obj.pronAverage === 'number' ? count(obj.pronAverage, 100) : null } as WeekStats;
}

export function validateWeeklyReportPayload(
  raw: unknown
): { ok: true; data: WeeklyReportRequestPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') return { ok: false, error: 'Dữ liệu báo cáo không hợp lệ.' };
  const obj = raw as Record<string, unknown>;
  const week = parseStats(obj.week);
  if (!week || week.activeDays === 0) {
    return { ok: false, error: 'Tuần này chưa có buổi học nào để viết báo cáo.' };
  }
  return {
    ok: true,
    data: {
      hskLevel: parseHskLevel(obj.hskLevel),
      episodeTitle: sanitizeText(obj.episodeTitle, 160),
      weekFinished: obj.weekFinished === true,
      week,
      previous: parseStats(obj.previous),
      dueCards: count(obj.dueCards, 5000),
      topMistakes: Array.isArray(obj.topMistakes)
        ? obj.topMistakes.map((m) => sanitizeText(m, 200)).filter(Boolean).slice(0, 5)
        : [],
    },
  };
}

const REPORT_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    headlineVi: { type: Type.STRING, description: 'One Vietnamese sentence, at most 14 words, naming the most important thing of the week.' },
    summaryVi: { type: Type.STRING, description: '2–3 Vietnamese sentences about the week.' },
    strengthsVi: { type: Type.ARRAY, items: { type: Type.STRING }, description: '1–2 things that went well, each tied to a number given.' },
    improveVi: { type: Type.ARRAY, items: { type: Type.STRING }, description: '1–2 things to improve, concrete and kind.' },
    plan: {
      type: Type.ARRAY,
      description: 'Exactly 3 things to do next, most important first.',
      items: {
        type: Type.OBJECT,
        properties: {
          titleVi: { type: Type.STRING, description: 'Short instruction, at most 8 words.' },
          detailVi: { type: Type.STRING, description: 'How much, how often, and why. One sentence.' },
          action: { type: Type.STRING, enum: [...REPORT_ACTIONS] },
        },
        required: ['titleVi', 'detailVi', 'action'],
      },
    },
  },
  required: ['headlineVi', 'summaryVi', 'strengthsVi', 'improveVi', 'plan'],
};

function describe(stats: WeekStats): string {
  return [
    `số ngày có học: ${stats.activeDays}/7`,
    `số phút học: ${stats.minutes}`,
    `lượt ôn thẻ nhớ: ${stats.reviews}`,
    `số hồi học xong: ${stats.episodes}`,
    `lần trả lời sai trong thử thách: ${stats.mistakes}`,
    `bài nhật ký đã viết: ${stats.journal}`,
    `truyện đã đọc: ${stats.stories}`,
    `cảnh đã nhại: ${stats.shadowing}`,
    `điểm phát âm trung bình: ${stats.pronAverage ?? 'chưa luyện nói'}`,
  ].join('; ');
}

export async function writeWeeklyReport(payload: WeeklyReportRequestPayload): Promise<WeeklyReportResponsePayload> {
  const systemInstruction = `Bạn là thầy giáo tiếng Trung viết nhận xét tuần cho một người Việt tự học HSK ${payload.hskLevel} trong ứng dụng "Trường An Phong Hoa Lục".
Quy tắc:
- Chỉ dùng số liệu được đưa. Không bịa thêm con số, kỹ năng hay sự kiện nào. Thiếu dữ liệu thì không nhắc.
- Nói thẳng và ấm áp, gọi người học là "bạn". Không tâng bốc, không trách móc.
- Tuần học ít thì đề nghị mục tiêu nhỏ hơn, dễ giữ.
- Kế hoạch gồm 3 việc vừa sức, mỗi ngày không quá 20 phút, gắn với chỗ yếu nhất. Ba việc dùng ba action khác nhau.
- action: lesson (học hồi đang mở), flashcards (ôn thẻ nhớ), story (đọc truyện từ vốn từ), shadowing (nhại cả cảnh hội thoại), journal (viết nhật ký), mistakes (ôn sổ lỗi sai).`;

  const prompt = `${payload.weekFinished ? 'Tuần đã kết thúc.' : 'Tuần này chưa hết, số liệu tính đến hôm nay.'}
Tuần được nhận xét: ${describe(payload.week)}
Tuần liền trước: ${payload.previous ? describe(payload.previous) : 'không có dữ liệu, đừng so sánh'}
Thẻ nhớ đang đến hạn ôn: ${payload.dueCards}
Hồi đang học: ${payload.episodeTitle || '(không rõ)'}
Lỗi hay gặp trong sổ: ${payload.topMistakes.length > 0 ? payload.topMistakes.map((m) => `"${m}"`).join('; ') : '(không có)'}
Trả về JSON.`;

  const parsed = await generateStructuredJson({ contents: prompt, systemInstruction, responseSchema: REPORT_SCHEMA });
  return cleanWeeklyReport(parsed);
}

export function cleanWeeklyReport(parsed: Record<string, unknown>): WeeklyReportResponsePayload {
  const list = (value: unknown) => (Array.isArray(value) ? value.map((v) => sanitizeText(v, 300)).filter(Boolean).slice(0, 2) : []);
  const summaryVi = sanitizeText(parsed.summaryVi, 700);
  if (!summaryVi) {
    throw Object.assign(new Error('AI chưa viết xong báo cáo. Vui lòng thử lại nhé.'), { statusCode: 502 });
  }
  const plan = (Array.isArray(parsed.plan) ? parsed.plan : [])
    .map((item) => (item ?? {}) as Record<string, unknown>)
    .map((item) => ({
      titleVi: sanitizeText(item.titleVi, 100),
      detailVi: sanitizeText(item.detailVi, 300),
      action: item.action as ReportAction,
    }))
    .filter((item) => item.titleVi && REPORT_ACTIONS.includes(item.action))
    .slice(0, 3);
  return {
    headlineVi: sanitizeText(parsed.headlineVi, 160),
    summaryVi,
    strengthsVi: list(parsed.strengthsVi),
    improveVi: list(parsed.improveVi),
    plan,
  };
}
