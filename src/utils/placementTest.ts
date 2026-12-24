import { getPlacementSet, type PlacementQuestion } from '../data/placementQuestions';
import type { AnyHskLevel } from '../data/hskLevelBundles';
import { shuffleChoice } from './shuffleChoices';

/**
 * Placement test: five questions per HSK level. Four right moves the learner up,
 * three wrong moves them down, and exactly three right means "this is your level".
 * The recommendation is the first level the learner has not mastered yet.
 */
export const QUESTIONS_PER_LEVEL = 5;
const PASS_CORRECT = 4;
const FAIL_WRONG = 3;

export interface PlacementAnswer {
  questionId: string;
  level: AnyHskLevel;
  /** Index into the shuffled options; null means "Chưa biết". */
  picked: number | null;
  correct: boolean;
}

export type LevelOutcome = 'pass' | 'partial' | 'fail';

export interface LevelScore {
  level: AnyHskLevel;
  correct: number;
  asked: number;
  outcome: LevelOutcome;
}

export type PlacementStep =
  | { done: false; level: AnyHskLevel; indexInLevel: number; round: number }
  | { done: true; level: AnyHskLevel; masteredAll: boolean; scores: LevelScore[] };

function levelOutcome(correct: number, wrong: number): LevelOutcome | null {
  if (correct >= PASS_CORRECT) return 'pass';
  if (wrong >= FAIL_WRONG) return 'fail';
  return correct + wrong >= QUESTIONS_PER_LEVEL ? 'partial' : null;
}

/** Replays the answers so far and says what comes next. */
export function getPlacementStep(startLevel: AnyHskLevel, answers: PlacementAnswer[]): PlacementStep {
  const scores = new Map<AnyHskLevel, LevelScore>();
  let level = startLevel;
  for (let round = 1; ; round += 1) {
    const own = answers.filter((a) => a.level === level);
    const correct = own.filter((a) => a.correct).length;
    const outcome = levelOutcome(correct, own.length - correct);
    if (!outcome) return { done: false, level, indexInLevel: own.length, round };
    scores.set(level, { level, correct, asked: own.length, outcome });

    const next = (outcome === 'pass' ? level + 1 : level - 1) as AnyHskLevel;
    const finish = (recommended: AnyHskLevel, masteredAll = false): PlacementStep => ({
      done: true,
      level: recommended,
      masteredAll,
      scores: [...scores.values()].sort((a, b) => a.level - b.level),
    });
    if (outcome === 'pass') {
      if (level === 6) return finish(6, true);
      if (scores.has(next)) return finish(next);
    } else if (outcome === 'partial' || level === 1 || scores.has(next)) {
      return finish(level);
    }
    level = next;
  }
}

export function getPlacementQuestion(
  level: AnyHskLevel,
  indexInLevel: number,
  attempt: number,
  withListening = true
): PlacementQuestion {
  return shuffleChoice(getPlacementSet(level, attempt, withListening)[indexInLevel]);
}

/** The question behind a given answer, as it was shown. */
export function getAnsweredQuestion(answer: PlacementAnswer, attempt: number): PlacementQuestion | undefined {
  for (const withListening of [true, false]) {
    const found = getPlacementSet(answer.level, attempt, withListening).find((q) => q.id === answer.questionId);
    if (found) return shuffleChoice(found);
  }
  return undefined;
}

export interface PlacementRecord {
  level: AnyHskLevel;
  date: string;
  /** Finished attempts so far; also picks the question set for the next one. */
  attempts: number;
}

const RECORD_KEY = 'truong_an_placement_v1';
const INVITE_KEY = 'truong_an_placement_invite_closed_v1';

export function loadPlacementRecord(): PlacementRecord | null {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(RECORD_KEY) ?? 'null') as PlacementRecord | null;
    const valid =
      parsed && Number.isInteger(parsed.level) && parsed.level >= 1 && parsed.level <= 6 && Number.isInteger(parsed.attempts);
    return valid ? parsed : null;
  } catch {
    return null;
  }
}

export function savePlacementRecord(level: AnyHskLevel): PlacementRecord {
  const record = { level, date: new Date().toISOString(), attempts: (loadPlacementRecord()?.attempts ?? 0) + 1 };
  try {
    window.localStorage.setItem(RECORD_KEY, JSON.stringify(record));
  } catch {
    // Private mode: the result still shows, it just isn't remembered.
  }
  return record;
}

export function isPlacementInviteClosed(): boolean {
  try {
    return window.localStorage.getItem(INVITE_KEY) === '1';
  } catch {
    return false;
  }
}

export function closePlacementInvite(): void {
  try {
    window.localStorage.setItem(INVITE_KEY, '1');
  } catch {
    // Private mode: the invitation stays closed for this visit only.
  }
}
