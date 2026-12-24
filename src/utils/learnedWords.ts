import type { SrsVocabCard } from '../data/hskMasterDeck';
import type { SrsDeckState } from './srsEngine';

export interface LearnedWord {
  /** Flashcard id, so a review from the story lands on the same card. */
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  hskLevel: number;
  /** The flashcard schedule says this word should be reviewed now. */
  due: boolean;
  lastReviewedAt: number;
}

interface CollectInput {
  deck: SrsVocabCard[];
  customCards: SrsVocabCard[];
  srs: SrsDeckState;
  /** Finished episodes of every level: HSK n owns ids (n-1)*12+1 … n*12. */
  completedEpisodeIds: number[];
  /** Level the placement test recommended; everything below it counts as known. */
  placementLevel: number | null;
  now?: number;
}

/**
 * Words the learner knows: flashcards remembered at least once, words of finished
 * episodes, and levels the placement test showed they have mastered. A card they
 * have just forgotten is left out until they remember it again.
 */
export function collectLearnedWords({
  deck,
  customCards,
  srs,
  completedEpisodeIds,
  placementLevel,
  now = Date.now(),
}: CollectInput): LearnedWord[] {
  const completed = new Set(completedEpisodeIds);
  const byHanzi = new Map<string, LearnedWord>();
  const taught = (card: SrsVocabCard) =>
    completed.has((card.hskLevel - 1) * 12 + card.hoiNumber) || (placementLevel !== null && card.hskLevel < placementLevel);
  // Photo cards belong to no episode, so only a flashcard review makes them known.
  const candidates = [...deck.map((card) => ({ card, inCourse: true })), ...customCards.map((card) => ({ card, inCourse: false }))];
  for (const { card, inCourse } of candidates) {
    const state = srs[card.id];
    if (state ? state.repetitions === 0 : !inCourse || !taught(card)) continue;
    const existing = byHanzi.get(card.hanzi);
    if (existing && (existing.lastReviewedAt > 0 || !state)) continue;
    byHanzi.set(card.hanzi, {
      id: card.id,
      hanzi: card.hanzi,
      pinyin: card.pinyin,
      meaning: card.meaning,
      hskLevel: card.hskLevel,
      due: Boolean(state && state.dueAt <= now),
      lastReviewedAt: state?.lastReviewedAt ?? 0,
    });
  }
  return [...byHanzi.values()];
}

/** The highest level where the learner knows enough words to carry a story. */
export function storyLevelFor(words: LearnedWord[], minWords = 10): number {
  for (let level = 6; level > 1; level -= 1) {
    if (words.filter((w) => w.hskLevel === level).length >= minWords) return level;
  }
  return 1;
}

/** Every story contains these anyway, so asking for them would waste a review slot. */
const EVERYDAY_WORDS = new Set(
  '我 你 您 他 她 它 我们 你们 他们 她们 咱们 自己 这 那 哪 这儿 那儿 这里 那里 是 不 没 没有 有 在 的 地 得 了 着 过 吗 呢 吧 啊 很 也 都 就 和 跟 个 一 二 三 四 五 六 七 八 九 十'.split(' ')
);

/**
 * Words the story should bring back: due cards first, then the ones not seen for the
 * longest time. Words used in recent stories wait for their next turn, and pronouns
 * and particles only fill empty places. `random` breaks ties, so words of one episode mix.
 */
export function pickFocusWords(words: LearnedWord[], count: number, recentlyUsed: ReadonlySet<string> = new Set(), random: () => number = Math.random): LearnedWord[] {
  const order = new Map(words.map((w) => [w, random()]));
  const rank = (w: LearnedWord) => (EVERYDAY_WORDS.has(w.hanzi) ? 4 : 0) + (recentlyUsed.has(w.hanzi) ? 2 : 0) + (w.due ? 0 : 1);
  return [...words]
    .sort((a, b) => rank(a) - rank(b) || a.lastReviewedAt - b.lastReviewedAt || b.hskLevel - a.hskLevel || order.get(a)! - order.get(b)!)
    .slice(0, count);
}

export interface TextToken {
  text: string;
  /** Set when the token is a known dictionary entry. */
  word?: string;
}

/** Splits Chinese text into dictionary words, longest match first. */
export function segmentText(text: string, dictionary: { has: (word: string) => boolean }, maxLength = 8): TextToken[] {
  const tokens: TextToken[] = [];
  let i = 0;
  while (i < text.length) {
    let match = '';
    for (let len = Math.min(maxLength, text.length - i); len > 0; len -= 1) {
      const part = text.slice(i, i + len);
      if (dictionary.has(part)) {
        match = part;
        break;
      }
    }
    if (match) {
      tokens.push({ text: match, word: match });
      i += match.length;
      continue;
    }
    const last = tokens[tokens.length - 1];
    if (last && !last.word) last.text += text[i];
    else tokens.push({ text: text[i] });
    i += 1;
  }
  return tokens;
}

/** Share of Chinese characters in the text that belong to words the reader knows, 0–100. */
export function knownShare(tokens: TextToken[], isKnown: (word: string) => boolean): number {
  let total = 0;
  let known = 0;
  for (const token of tokens) {
    const length = (token.text.match(/[㐀-鿿]/g) ?? []).length;
    total += length;
    if (token.word && isKnown(token.word)) known += length;
  }
  return total === 0 ? 0 : Math.round((known / total) * 100);
}
