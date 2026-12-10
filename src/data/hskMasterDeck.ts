import {
  getHsk1WordsForHoi12,
  type Hsk1MasterWord,
  type VocabTier,
} from './hsk1Complete150Data';
import { HSK2_HOI_WORD_GROUPS } from './hsk2Complete150Data';
import { HSK3_HOI_WORD_GROUPS } from './hsk3Complete300Data';
import { HSK4_HOI_WORD_GROUPS } from './hsk4Complete600Data';
import { getHsk5WordsForHoi12 } from './hsk5Complete600Data';
import { getHsk6WordsForHoi12 } from './hsk6Complete600Data';

export type SrsHskLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface SrsVocabCard {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  tip: string;
  topic: string;
  tier: VocabTier;
  hskLevel: SrsHskLevel;
  hoiNumber: number;
  arcName: string;
}

const ARC_LABELS: Record<SrsHskLevel, string> = {
  1: 'Thiên 1 · Tiềm Long Tại Dã',
  2: 'Thiên 2 · Phủ Doãn Kỳ Án',
  3: 'Thiên 3 · Khâm Sai Tây Hành',
  4: 'Thiên 4 · Triều Đường Phong Vân',
  5: 'Thiên 5 · Phụng Chỉ Nhập Các',
  6: 'Thiên 6 · Thịnh Thế Trường An',
};

function mapGroupToCards(
  words: Hsk1MasterWord[],
  hskLevel: SrsHskLevel,
  hoiNumber: number
): SrsVocabCard[] {
  return words.map((word) => ({
    id: `hsk${hskLevel}-${word.hanzi}`,
    hanzi: word.hanzi,
    pinyin: word.pinyin,
    meaning: word.meaning,
    tip: word.tip,
    topic: word.topic,
    tier: word.tier,
    hskLevel,
    hoiNumber,
    arcName: ARC_LABELS[hskLevel],
  }));
}

function buildMaster1200Deck(): SrsVocabCard[] {
  const deck: SrsVocabCard[] = [];

  for (let hoi = 1; hoi <= 12; hoi += 1) {
    deck.push(...mapGroupToCards(getHsk1WordsForHoi12(hoi), 1, hoi));
  }

  for (let hoi = 1; hoi <= 12; hoi += 1) {
    const words = HSK2_HOI_WORD_GROUPS[hoi] ?? [];
    deck.push(...mapGroupToCards(words, 2, hoi));
  }

  for (let hoi = 1; hoi <= 12; hoi += 1) {
    const words = HSK3_HOI_WORD_GROUPS[hoi] ?? [];
    deck.push(...mapGroupToCards(words, 3, hoi));
  }

  for (let hoi = 1; hoi <= 12; hoi += 1) {
    const words = HSK4_HOI_WORD_GROUPS[hoi] ?? [];
    deck.push(...mapGroupToCards(words, 4, hoi));
  }

  return deck;
}

function buildMaster2400Deck(base1200: SrsVocabCard[]): SrsVocabCard[] {
  const deck: SrsVocabCard[] = [...base1200];

  for (let hoi = 1; hoi <= 12; hoi += 1) {
    deck.push(...mapGroupToCards(getHsk5WordsForHoi12(hoi), 5, hoi));
  }

  for (let hoi = 1; hoi <= 12; hoi += 1) {
    deck.push(...mapGroupToCards(getHsk6WordsForHoi12(hoi), 6, hoi));
  }

  return deck;
}

/**
 * Complete 1,200-word vocabulary deck across HSK 1 (150), HSK 2 (150), HSK 3 (300), and HSK 4 (600).
 */
export const HSK_MASTER_1200_DECK: SrsVocabCard[] = buildMaster1200Deck();

/**
 * Full 2,400-word vocabulary deck across HSK 1-6 (150 + 150 + 300 + 600 + 600 + 600).
 */
export const HSK_MASTER_2400_DECK: SrsVocabCard[] = buildMaster2400Deck(HSK_MASTER_1200_DECK);

export const HSK_MASTER_LEVEL_COUNTS: Record<1 | 2 | 3 | 4, number> = {
  1: HSK_MASTER_1200_DECK.filter((c) => c.hskLevel === 1).length,
  2: HSK_MASTER_1200_DECK.filter((c) => c.hskLevel === 2).length,
  3: HSK_MASTER_1200_DECK.filter((c) => c.hskLevel === 3).length,
  4: HSK_MASTER_1200_DECK.filter((c) => c.hskLevel === 4).length,
};

export const HSK_MASTER_2400_LEVEL_COUNTS: Record<SrsHskLevel, number> = {
  1: HSK_MASTER_2400_DECK.filter((c) => c.hskLevel === 1).length,
  2: HSK_MASTER_2400_DECK.filter((c) => c.hskLevel === 2).length,
  3: HSK_MASTER_2400_DECK.filter((c) => c.hskLevel === 3).length,
  4: HSK_MASTER_2400_DECK.filter((c) => c.hskLevel === 4).length,
  5: HSK_MASTER_2400_DECK.filter((c) => c.hskLevel === 5).length,
  6: HSK_MASTER_2400_DECK.filter((c) => c.hskLevel === 6).length,
};

export interface MasterDeckFilter {
  hskLevel: 'all' | SrsHskLevel;
  hoiNumber: 'all' | number;
  query?: string;
}

function filterDeck(deck: SrsVocabCard[], filter: MasterDeckFilter): SrsVocabCard[] {
  const q = (filter.query ?? '').trim().toLowerCase();
  return deck.filter((card) => {
    if (filter.hskLevel !== 'all' && card.hskLevel !== filter.hskLevel) {
      return false;
    }
    if (filter.hoiNumber !== 'all' && card.hoiNumber !== filter.hoiNumber) {
      return false;
    }
    if (!q) return true;
    return (
      card.hanzi.toLowerCase().includes(q) ||
      card.pinyin.toLowerCase().includes(q) ||
      card.meaning.toLowerCase().includes(q) ||
      card.topic.toLowerCase().includes(q)
    );
  });
}

export function getMasterDeckByFilter(filter: MasterDeckFilter): SrsVocabCard[] {
  return filterDeck(HSK_MASTER_1200_DECK, filter);
}

export function getMaster2400DeckByFilter(filter: MasterDeckFilter): SrsVocabCard[] {
  return filterDeck(HSK_MASTER_2400_DECK, filter);
}
