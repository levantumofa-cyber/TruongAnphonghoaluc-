import { HEROINES } from '../data/heroinesData';
import { SUPPORTING_CHARACTERS } from '../data/supportingCastData';
import type { TtsVoiceName } from './speech';

/** Recordings longer than this are refused by the grading API. */
const MAX_RECORD_MS = 14_000;

/** A steady voice for each character: women and men sound different, and Lý Triêu Tu keeps his own. */
export function voiceForSpeaker(speaker: string): TtsVoiceName {
  if (speaker.includes('Triêu Tu')) return 'Puck';
  if (HEROINES.some((h) => speaker.includes(h.name))) return 'Kore';
  const cast = SUPPORTING_CHARACTERS.find((c) => speaker.includes(c.name));
  return cast?.gender === 'Nữ' ? 'Zephyr' : 'Charon';
}

/** How long the microphone stays open for a line. Learners speak slower than the model voice. */
export function recordingWindowMs(hanzi: string, modelMs: number | null): number {
  const characters = (hanzi.match(/[㐀-鿿]/g) ?? []).length;
  const spoken = modelMs ?? characters * 280;
  return Math.round(Math.min(MAX_RECORD_MS, Math.max(3_000, spoken * 1.6 + 1_500)));
}

export type ShadowMode = { kind: 'repeat' } | { kind: 'role'; speaker: string };

/** In role play the learner only speaks one character's lines; otherwise every line. */
export function isLearnerLine(mode: ShadowMode, speaker: string): boolean {
  return mode.kind === 'repeat' || mode.speaker === speaker;
}
