import type { SrsHskLevel, SrsVocabCard } from '../data/hskMasterDeck';

export const CUSTOM_SRS_STORAGE_KEY = 'truong_an_custom_srs_cards_v1';
export const CUSTOM_SRS_UPDATED_EVENT = 'truong-an-custom-srs-updated';

const VALID_LEVELS = new Set<number>([1, 2, 3, 4, 5, 6]);

function normalizeHskLevel(raw: unknown): SrsHskLevel {
  const n = Number(raw);
  return (VALID_LEVELS.has(n) ? n : 1) as SrsHskLevel;
}

function sanitizeCard(raw: unknown): SrsVocabCard | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const hanzi = typeof obj.hanzi === 'string' ? obj.hanzi.trim() : '';
  const pinyin = typeof obj.pinyin === 'string' ? obj.pinyin.trim() : '';
  const meaning = typeof obj.meaning === 'string' ? obj.meaning.trim() : '';
  if (!hanzi || !meaning) return null;

  const hskLevel = normalizeHskLevel(obj.hskLevel);
  const id =
    typeof obj.id === 'string' && obj.id.trim().length > 0
      ? obj.id.trim()
      : `vision-hsk${hskLevel}-${hanzi}`;

  return {
    id,
    hanzi,
    pinyin: pinyin || hanzi,
    meaning,
    tip: typeof obj.tip === 'string' ? obj.tip.trim() : '',
    topic:
      typeof obj.topic === 'string' && obj.topic.trim().length > 0
        ? obj.topic.trim()
        : 'Ống Kính Trường An (Ảnh thực tế)',
    tier: 'story',
    hskLevel,
    hoiNumber:
      typeof obj.hoiNumber === 'number' && Number.isFinite(obj.hoiNumber) && obj.hoiNumber > 0
        ? Math.round(obj.hoiNumber)
        : 1,
    arcName:
      typeof obj.arcName === 'string' && obj.arcName.trim().length > 0
        ? obj.arcName.trim()
        : 'Vật Tín Ảnh Thực Tế',
  };
}

export function loadCustomSrsCards(): SrsVocabCard[] {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(CUSTOM_SRS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map(sanitizeCard)
      .filter((item): item is SrsVocabCard => item !== null);
  } catch {
    return [];
  }
}

export function saveCustomSrsCards(cards: SrsVocabCard[]): SrsVocabCard[] {
  const sanitized = cards
    .map(sanitizeCard)
    .filter((item): item is SrsVocabCard => item !== null);

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(CUSTOM_SRS_STORAGE_KEY, JSON.stringify(sanitized));
      window.dispatchEvent(new CustomEvent(CUSTOM_SRS_UPDATED_EVENT));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }
  return sanitized;
}

export function addCustomSrsCards(newCards: SrsVocabCard[]): {
  cards: SrsVocabCard[];
  addedCount: number;
} {
  const existing = loadCustomSrsCards();
  const seenIds = new Set(existing.map((c) => c.id));
  const seenHanzi = new Set(existing.map((c) => c.hanzi));
  let addedCount = 0;
  const merged = [...existing];

  for (const raw of newCards) {
    const clean = sanitizeCard(raw);
    if (!clean) continue;
    if (seenIds.has(clean.id) || seenHanzi.has(clean.hanzi)) continue;
    seenIds.add(clean.id);
    seenHanzi.add(clean.hanzi);
    merged.unshift(clean);
    addedCount += 1;
  }

  const saved = saveCustomSrsCards(merged);
  return { cards: saved, addedCount };
}

export function removeCustomSrsCard(id: string): SrsVocabCard[] {
  const remaining = loadCustomSrsCards().filter((card) => card.id !== id);
  return saveCustomSrsCards(remaining);
}
