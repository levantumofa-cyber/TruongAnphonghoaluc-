import type { SpeechSpeed } from '../data/changanData';
import { currentSpeechId, speakChinese, stopAllSpeech, type TtsVoiceName } from './speech';

export interface SpokenLine {
  text: string;
  voiceName?: TtsVoiceName;
}

interface SpeakLinesOptions {
  /** A line is about to be read (its sound may still be loading). */
  onLine?: (index: number) => void;
  /** The first sound came out of the speaker. */
  onStart?: () => void;
  /** Everything was read, or nothing could be: `heard` is false when no sound ever started. */
  onDone?: (heard: boolean) => void;
}

/** A phone without a Chinese voice may never report back, so silence ends by itself. */
const SILENCE_TIMEOUT_MS = 15_000;
const GAP_MS = 280;

/** Reads lines one after another. Returns a function that stops the reading without calling onDone. */
export function speakLines(lines: SpokenLine[], speed: SpeechSpeed, options: SpeakLinesOptions = {}): () => void {
  let finished = false;
  let heard = false;
  let timer = 0;
  let speechId = -1;

  const finish = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(timer);
    options.onDone?.(heard);
  };

  const play = (index: number) => {
    if (finished) return;
    if (index >= lines.length) {
      finish();
      return;
    }
    options.onLine?.(index);
    let ended = false;
    let ownId = -1;
    const next = () => {
      if (ended || finished) return;
      ended = true;
      window.clearTimeout(timer);
      // Another button started speaking: give way instead of talking over it.
      if (ownId !== -1 && currentSpeechId() !== ownId) finish();
      else timer = window.setTimeout(() => play(index + 1), GAP_MS);
    };
    timer = window.setTimeout(() => {
      if (finished) return;
      stopAllSpeech();
      finish();
    }, SILENCE_TIMEOUT_MS);
    speakChinese(lines[index].text, speed, next, {
      voiceName: lines[index].voiceName,
      onStart: () => {
        window.clearTimeout(timer);
        if (finished) return;
        if (!heard) options.onStart?.();
        heard = true;
      },
    });
    ownId = currentSpeechId();
    speechId = ownId;
  };

  play(0);

  return () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(timer);
    if (currentSpeechId() === speechId) stopAllSpeech();
  };
}
