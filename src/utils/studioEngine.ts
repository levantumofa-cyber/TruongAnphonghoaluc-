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

/**
 * Splits a Chinese sentence into compact learning tiles (1-2 chars per chunk for longer lines).
 */
export function tokenizeChineseSentence(hanzi: string): string[] {
  const clean = (hanzi || '')
    .replace(/[！!？?。.,，、：:“”"（）()·—]/g, ' ')
    .trim();
  if (!clean) return [];

  const rawParts = clean.includes(' ')
    ? clean.split(/\s+/).flatMap((segment) => (segment.length > 4 ? Array.from(segment) : [segment]))
    : Array.from(clean);

  const merged: string[] = [];
  for (let i = 0; i < rawParts.length; i += 1) {
    if (
      rawParts[i].length === 1 &&
      i + 1 < rawParts.length &&
      rawParts[i + 1].length === 1 &&
      rawParts.length > 6
    ) {
      merged.push(rawParts[i] + rawParts[i + 1]);
      i += 1;
    } else {
      merged.push(rawParts[i]);
    }
  }
  return merged;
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
