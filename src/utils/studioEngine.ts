import type { HeroineId } from '../data/heroinesData';

export interface RoleplayProfile {
  name: string;
  heroineId?: HeroineId;
  tone: string;
  starterHanzi: string;
  starterPinyin: string;
  starterVi: string;
}

export interface MistakeRecord {
  id: string;
  course: 'HSK 1' | 'HSK 2' | 'HSK 3' | 'HSK 4' | 'HSK 5' | 'HSK 6';
  chapterId: number;
  chapterTitle: string;
  prompt: string;
  wrongOption: string;
  correctOption: string;
  hints: string[];
  wrongCount: number;
}

export interface SentenceTile {
  id: string;
  text: string;
}

export interface SentenceCheckOutcome {
  isCorrect: boolean;
  hintLevel: 0 | 1 | 2;
  hintText: string;
}

export const ROLEPLAY_PROFILES: RoleplayProfile[] = [
  {
    name: 'Lý Triêu Tu',
    tone: 'Điềm tĩnh, thâm trầm, giữ mực thước',
    starterHanzi: '我们先把线索对清楚，再决定下一步。',
    starterPinyin: 'Wǒmen xiān bǎ xiànsuǒ duì qīngchu, zài juédìng xià yí bù.',
    starterVi: 'Chúng ta đối chiếu rõ manh mối trước rồi hẵng quyết định bước tiếp theo.',
  },
  {
    name: 'Bùi Chiêu Ly',
    heroineId: 'pei_zhaoli',
    tone: 'Đoan trang, sắc sảo, am hiểu thư tịch',
    starterHanzi: '这句话虽然听起来平静，但是里面有很重要的意思。',
    starterPinyin: 'Zhè jù huà suīrán tīng qǐlái píngjìng, dànshì lǐmiàn yǒu hěn zhòngyào de yìsi.',
    starterVi: 'Câu này tuy nghe có vẻ bình lặng, nhưng bên trong ẩn chứa ý nghĩa rất quan trọng.',
  },
  {
    name: 'Thẩm Thanh Loan',
    heroineId: 'shen_qingluan',
    tone: 'Lanh lợi, nhanh nhẹn, nắm chắc sổ sách',
    starterHanzi: '大人，账本和档案我都已经准备好了，您随时可以看。',
    starterPinyin: "Dàrén, zhàngběn hé dàng'àn wǒ dōu yǐjīng zhǔnbèi hǎo le, nín suíshí kěyǐ kàn.",
    starterVi: 'Đại nhân, sổ sách và hồ sơ ta đều đã chuẩn bị xong rồi, ngài có thể xem bất cứ lúc nào.',
  },
  {
    name: 'Tô Minh Nguyệt',
    heroineId: 'su_mingyue',
    tone: 'Tự tin, hào sảng, am hiểu thương lộ',
    starterHanzi: '西市的消息我都打听清楚了，只要你想知道，我随时告诉你。',
    starterPinyin: 'Xīshì de xiāoxi wǒ dōu dǎting qīngchu le, zhǐyào nǐ xiǎng zhīdào, wǒ suíshí gàosu nǐ.',
    starterVi: 'Tin tức ở chợ Tây Thị ta đều đã dò hỏi rõ ràng rồi, chỉ cần ngài muốn biết, ta sẽ nói ngay.',
  },
  {
    name: 'Diệp Thanh Dao',
    heroineId: 'ye_qingyao',
    tone: 'Dịu dàng, tỉ mỉ, quan tâm sức khỏe & dược lý',
    starterHanzi: '最近事务多，别太累了，记得按时喝茶休息。',
    starterPinyin: 'Zuìjìn shìwù duō, bié tài lèi le, jìde ànshí hē chá xiūxi.',
    starterVi: 'Gần đây việc nhiều, đừng mệt quá, nhớ uống trà và nghỉ ngơi đúng giờ.',
  },
  {
    name: 'Mộ Dung Sương',
    heroineId: 'murong_shuang',
    tone: 'Thẳng thắn, khí khái, dứt khoát như gió biên ải',
    starterHanzi: '不管前面有多难，只要我们齐心，就一定能过去！',
    starterPinyin: 'Bùguǎn qiánmiàn yǒu duō nán, zhǐyào wǒmen qíxīn, jiù yídìng néng guòqù!',
    starterVi: 'Bất kể phía trước khó khăn tới đâu, chỉ cần chúng ta đồng lòng thì nhất định vượt qua được!',
  },
];

export const MISTAKES_STORAGE_KEY = 'truong_an_studio_mistakes_v1';
export const FLASHCARD_MASTERED_KEY = 'truong_an_studio_mastered_v1';

export function getRoleplayProfileByName(name: string): RoleplayProfile {
  return (
    ROLEPLAY_PROFILES.find((profile) => profile.name === name) ??
    ROLEPLAY_PROFILES[1]
  );
}

/** Story-specific words a generic segmenter does not know (names, Tang offices, places). */
const STORY_LEXICON = [
  '李朝修', '沈清鸾', '裴昭璃', '苏明月', '叶青瑶', '慕容霜',
  '录事', '长安', '西市', '东市', '朱雀', '大人', '小姐', '公子', '府衙', '京兆府',
  '玉佩', '密诏', '令牌', '档案', '账本', '茶馆', '药铺',
];

const PARTICLES = new Set(['的', '了', '吗', '呢', '吧', '啊', '着', '过', '地', '得']);

function segmentClause(clause: string): string[] {
  const Seg = (Intl as unknown as { Segmenter?: typeof Intl.Segmenter }).Segmenter;
  if (typeof Seg === 'function') {
    try {
      const seg = new Seg('zh', { granularity: 'word' });
      return Array.from(seg.segment(clause))
        .map((part) => part.segment.trim())
        .filter(Boolean);
    } catch {
      // fall through to the character fallback
    }
  }
  return Array.from(clause);
}

/**
 * Splits a Chinese sentence into word-level learning tiles.
 *
 * Uses the browser's dictionary-based word segmenter (Intl.Segmenter) so a word such as
 * 录事 or 准备 is never cut in half, then lets story/lesson vocabulary override the
 * segmenter (names, offices…). Long lines are kept to a comfortable number of tiles by
 * attaching particles (的/了/吗…) to the word before them.
 */
export function tokenizeChineseSentence(hanzi: string, knownWords: string[] = []): string[] {
  const clauses = (hanzi || '')
    .split(/[！!？?。.,，、：:；;“”"‘’'（）()《》·—…\s]+/)
    .map((c) => c.trim())
    .filter(Boolean);
  if (!clauses.length) return [];

  const lexicon = new Set(
    [...STORY_LEXICON, ...knownWords]
      .map((w) => (w || '').replace(/[^\u3400-\u9fff]/g, ''))
      .filter((w) => w.length >= 2 && w.length <= 6)
  );
  const maxLexLen = Math.max(2, ...Array.from(lexicon, (w) => w.length));

  const tokens: string[] = [];
  for (const clause of clauses) {
    const segments = segmentClause(clause);
    // Boundaries proposed by the segmenter, as character offsets in the clause.
    const boundaries = new Set<number>([0]);
    let offset = 0;
    for (const seg of segments) {
      offset += Array.from(seg).length;
      boundaries.add(offset);
    }
    const chars = Array.from(clause);
    let i = 0;
    while (i < chars.length) {
      let taken = 0;
      for (let len = Math.min(maxLexLen, chars.length - i); len >= 2; len -= 1) {
        if (lexicon.has(chars.slice(i, i + len).join(''))) {
          taken = len;
          break;
        }
      }
      if (!taken) {
        let j = i + 1;
        while (j < chars.length && !boundaries.has(j)) j += 1;
        taken = j - i;
      }
      tokens.push(chars.slice(i, i + taken).join(''));
      i += taken;
    }
  }

  // ICU often glues a pronoun to the verb after it (你是, 我想…); split those back.
  const PRONOUNS = '我你他她它您';
  const SPLIT_VERBS = '是想要叫在有去来会能看说';
  for (let k = tokens.length - 1; k >= 0; k -= 1) {
    const tok = tokens[k];
    if (tok.length === 2 && PRONOUNS.includes(tok[0]) && SPLIT_VERBS.includes(tok[1]) && !lexicon.has(tok)) {
      tokens.splice(k, 1, tok[0], tok[1]);
    }
  }

  // Keep the puzzle readable: glue particles onto the previous word when the line is long.
  if (tokens.length > 8) {
    const glued: string[] = [];
    for (const tok of tokens) {
      if (PARTICLES.has(tok) && glued.length > 0 && glued[glued.length - 1].length < 4) {
        glued[glued.length - 1] += tok;
      } else {
        glued.push(tok);
      }
    }
    // Still very long: pair up neighbouring single characters (我都, 请多…).
    for (let k = 0; glued.length > 10 && k < glued.length - 1; k += 1) {
      if (glued[k].length === 1 && glued[k + 1].length === 1) {
        glued.splice(k, 2, glued[k] + glued[k + 1]);
      }
    }
    return glued;
  }
  return tokens;
}

/**
 * Deterministically or randomly shuffles tokens into tile items, avoiding identical order when >= 2 tokens.
 */
export function buildShuffledTiles(tokens: string[], rng: () => number = Math.random): SentenceTile[] {
  const items: SentenceTile[] = tokens.map((text, idx) => ({
    id: `${idx}-${text}`,
    text,
  }));
  if (items.length <= 1) return items;

  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  // Ensure the shuffled order isn't accidentally identical to the target order
  const isSame = shuffled.every((item, idx) => item.text === tokens[idx]);
  if (isSame && shuffled.length >= 2) {
    [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
  }
  return shuffled;
}

/**
 * Checks selected tiles against target tokens and yields 2-step progressive hints on mismatch.
 */
export function evaluateSentenceOrder(
  selectedTiles: SentenceTile[],
  targetTokens: string[],
  previousHintLevel: 0 | 1 | 2
): SentenceCheckOutcome {
  const userStr = selectedTiles.map((t) => t.text).join('');
  const targetStr = targetTokens.join('');

  if (userStr.length > 0 && userStr === targetStr) {
    return {
      isCorrect: true,
      hintLevel: 0,
      hintText: '',
    };
  }

  const nextHintLevel = Math.min(2, previousHintLevel + 1) as 1 | 2;
  const first = targetTokens[0] ?? '';
  const second = targetTokens[1] ?? '';

  if (nextHintLevel === 1 || targetTokens.length <= 2) {
    return {
      isCorrect: false,
      hintLevel: nextHintLevel,
      hintText: `Gợi ý 1: Cụm mở đầu của câu là "${first}".`,
    };
  }

  return {
    isCorrect: false,
    hintLevel: 2,
    hintText: `Gợi ý 2: Hai cụm mở đầu theo đúng trật tự là "${first} → ${second}".`,
  };
}

export function addMistakeRecord(
  current: MistakeRecord[],
  entry: Omit<MistakeRecord, 'id' | 'wrongCount'>
): MistakeRecord[] {
  const existingIdx = current.findIndex(
    (m) =>
      m.course === entry.course &&
      m.chapterId === entry.chapterId &&
      m.prompt === entry.prompt
  );

  if (existingIdx >= 0) {
    return current.map((item, idx) =>
      idx === existingIdx
        ? {
            ...item,
            wrongOption: entry.wrongOption,
            wrongCount: item.wrongCount + 1,
          }
        : item
    );
  }

  const newRecord: MistakeRecord = {
    ...entry,
    id: `${entry.course}-${entry.chapterId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    wrongCount: 1,
  };
  return [newRecord, ...current];
}

export function removeMistakeRecord(current: MistakeRecord[], id: string): MistakeRecord[] {
  return current.filter((m) => m.id !== id);
}

export function loadMistakesFromStorage(): MistakeRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(MISTAKES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveMistakesToStorage(mistakes: MistakeRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MISTAKES_STORAGE_KEY, JSON.stringify(mistakes));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadMasteredCardIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(FLASHCARD_MASTERED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveMasteredCardIds(ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(FLASHCARD_MASTERED_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}
