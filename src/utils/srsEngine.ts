export type SrsRating = 'again' | 'hard' | 'good' | 'easy';

export type SrsStudyMode = 'due' | 'new' | 'listening' | 'all';

export interface SrsCardState {
  cardId: string;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  lapses: number;
  dueAt: number;
  lastReviewedAt: number;
}

export type SrsDeckState = Record<string, SrsCardState>;

export interface SrsStats {
  total: number;
  due: number;
  learning: number;
  mastered: number;
  unseen: number;
  reviewedToday: number;
}

const SRS_STORAGE_KEY = 'truong_an_srs_v1';
const MINUTE_MS = 60 * 1000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

/**
 * Pure SM-2 spaced repetition state transition.
 * Guarantees easeFactor >= 1.3 and deterministic next due timestamp.
 */
export function reviewSrsCard(
  prev: SrsCardState | undefined,
  cardId: string,
  rating: SrsRating,
  nowMs: number = Date.now()
): SrsCardState {
  const prevEF = prev?.easeFactor ?? 2.5;
  const prevInterval = prev?.intervalDays ?? 0;
  const prevReps = prev?.repetitions ?? 0;
  const prevLapses = prev?.lapses ?? 0;

  if (rating === 'again') {
    return {
      cardId,
      easeFactor: Math.max(1.3, round2(prevEF - 0.2)),
      intervalDays: 0,
      repetitions: 0,
      lapses: prevLapses + 1,
      dueAt: nowMs + 10 * MINUTE_MS,
      lastReviewedAt: nowMs,
    };
  }

  if (rating === 'hard') {
    const easeFactor = Math.max(1.3, round2(prevEF - 0.15));
    if (prevReps === 0) {
      return {
        cardId,
        easeFactor,
        intervalDays: 0.5,
        repetitions: 1,
        lapses: prevLapses,
        dueAt: nowMs + 12 * HOUR_MS,
        lastReviewedAt: nowMs,
      };
    }
    const intervalDays = Math.max(1, Math.round(prevInterval * 1.2));
    return {
      cardId,
      easeFactor,
      intervalDays,
      repetitions: prevReps + 1,
      lapses: prevLapses,
      dueAt: nowMs + intervalDays * DAY_MS,
      lastReviewedAt: nowMs,
    };
  }

  if (rating === 'good') {
    const easeFactor = Math.max(1.3, round2(prevEF));
    let intervalDays: number;
    if (prevReps === 0) {
      intervalDays = 1;
    } else if (prevReps === 1) {
      intervalDays = 6;
    } else {
      intervalDays = Math.max(prevInterval + 1, Math.round(prevInterval * easeFactor));
    }
    return {
      cardId,
      easeFactor,
      intervalDays,
      repetitions: prevReps + 1,
      lapses: prevLapses,
      dueAt: nowMs + intervalDays * DAY_MS,
      lastReviewedAt: nowMs,
    };
  }

  // rating === 'easy'
  const easeFactor = Math.max(1.3, round2(prevEF + 0.15));
  let intervalDays: number;
  if (prevReps === 0) {
    intervalDays = 4;
  } else if (prevReps === 1) {
    intervalDays = 8;
  } else {
    intervalDays = Math.max(prevInterval + 2, Math.round(prevInterval * easeFactor * 1.3));
  }
  return {
    cardId,
    easeFactor,
    intervalDays,
    repetitions: prevReps + 1,
    lapses: prevLapses,
    dueAt: nowMs + intervalDays * DAY_MS,
    lastReviewedAt: nowMs,
  };
}

/**
 * Formats the next scheduled interval for a candidate rating button in Vietnamese.
 */
export function formatNextIntervalLabel(
  prev: SrsCardState | undefined,
  cardId: string,
  rating: SrsRating,
  nowMs: number = Date.now()
): string {
  const next = reviewSrsCard(prev, cardId, rating, nowMs);
  const deltaMs = Math.max(MINUTE_MS, next.dueAt - nowMs);
  if (deltaMs < HOUR_MS) {
    return `${Math.round(deltaMs / MINUTE_MS)} phút`;
  }
  if (deltaMs < DAY_MS) {
    return `${Math.round(deltaMs / HOUR_MS)} giờ`;
  }
  const days = Math.round(deltaMs / DAY_MS);
  if (days < 30) {
    return `${days} ngày`;
  }
  const months = (days / 30).toFixed(1).replace(/\.0$/, '');
  return `${months} tháng`;
}

export function isSrsCardMastered(card: SrsCardState | undefined): boolean {
  return Boolean(card && card.repetitions >= 2 && card.intervalDays >= 6);
}

export function getSrsStats(
  cardIds: string[],
  state: SrsDeckState,
  nowMs: number = Date.now()
): SrsStats {
  let due = 0;
  let learning = 0;
  let mastered = 0;
  let unseen = 0;
  let reviewedToday = 0;

  for (const id of cardIds) {
    const entry = state[id];
    if (!entry) {
      unseen += 1;
      continue;
    }
    if (entry.dueAt <= nowMs) {
      due += 1;
    }
    if (isSrsCardMastered(entry)) {
      mastered += 1;
    } else {
      learning += 1;
    }
    if (nowMs - entry.lastReviewedAt < DAY_MS) {
      reviewedToday += 1;
    }
  }

  return {
    total: cardIds.length,
    due,
    learning,
    mastered,
    unseen,
    reviewedToday,
  };
}

/**
 * Builds an ordered study queue prioritizing overdue cards first, then unseen words.
 */
export function buildSrsStudyQueue<T extends { id: string }>(
  cards: T[],
  state: SrsDeckState,
  mode: SrsStudyMode,
  nowMs: number = Date.now()
): T[] {
  const dueCards: T[] = [];
  const unseenCards: T[] = [];
  const scheduledCards: T[] = [];

  for (const card of cards) {
    const entry = state[card.id];
    if (!entry) {
      unseenCards.push(card);
    } else if (entry.dueAt <= nowMs) {
      dueCards.push(card);
    } else {
      scheduledCards.push(card);
    }
  }

  dueCards.sort((a, b) => (state[a.id]?.dueAt ?? 0) - (state[b.id]?.dueAt ?? 0));
  scheduledCards.sort((a, b) => (state[a.id]?.dueAt ?? 0) - (state[b.id]?.dueAt ?? 0));

  if (mode === 'new') {
    return unseenCards;
  }
  if (mode === 'due') {
    // Classic Anki flow: overdue cards first, followed by fresh unseen cards.
    return [...dueCards, ...unseenCards];
  }
  // 'listening' or 'all': due -> unseen -> upcoming scheduled cards
  return [...dueCards, ...unseenCards, ...scheduledCards];
}

export function loadSrsState(): SrsDeckState {
  try {
    const raw = window.localStorage.getItem(SRS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    const clean: SrsDeckState = {};
    for (const [key, val] of Object.entries(parsed as Record<string, unknown>)) {
      if (
        val &&
        typeof val === 'object' &&
        typeof (val as SrsCardState).cardId === 'string' &&
        typeof (val as SrsCardState).easeFactor === 'number' &&
        typeof (val as SrsCardState).dueAt === 'number'
      ) {
        const c = val as SrsCardState;
        clean[key] = {
          cardId: c.cardId,
          easeFactor: Math.max(1.3, Number.isFinite(c.easeFactor) ? c.easeFactor : 2.5),
          intervalDays: Number.isFinite(c.intervalDays) ? Math.max(0, c.intervalDays) : 0,
          repetitions: Number.isFinite(c.repetitions) ? Math.max(0, Math.floor(c.repetitions)) : 0,
          lapses: Number.isFinite(c.lapses) ? Math.max(0, Math.floor(c.lapses)) : 0,
          dueAt: Number.isFinite(c.dueAt) ? c.dueAt : 0,
          lastReviewedAt: Number.isFinite(c.lastReviewedAt) ? c.lastReviewedAt : 0,
        };
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function saveSrsState(state: SrsDeckState): void {
  try {
    window.localStorage.setItem(SRS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota / sandboxed iframe restrictions
  }
}

export function resetSrsState(): SrsDeckState {
  try {
    window.localStorage.removeItem(SRS_STORAGE_KEY);
  } catch {
    // Ignore storage restrictions
  }
  return {};
}
