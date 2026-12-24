import { useEffect, useRef, useState } from 'react';
import { Check, Loader2, Mic, Play, RotateCcw, Volume2 } from 'lucide-react';
import type { SpeechSpeed } from '../data/changanData';
import { getHoi1SpeakerPortrait, getPortraitThumb, type Hoi1StoryPanel } from '../data/hoi1ExtendedData';
import { logActivity } from '../utils/activityLog';
import { ancientSfx } from '../utils/ancientSound';
import { isLearnerLine, recordingWindowMs, voiceForSpeaker, type ShadowMode } from '../utils/sceneShadowing';
import { speakLines } from '../utils/speakSequence';
import {
  blobToBase64,
  pickSupportedAudioMime,
  requestPronunciation,
  type PronunciationResult,
  type PronunciationTarget,
} from './AiPronunciationCoach';
import StudyDialog from './StudyDialog';

interface SceneShadowingProps {
  sceneTitle: string;
  panels: Hoi1StoryPanel[];
  hskLevel: PronunciationTarget['hskLevel'];
  speed: SpeechSpeed;
  onClose: () => void;
  onPassLine: (label: string) => void;
  onEarnReputation?: (delta: number) => void;
}

type Phase = 'setup' | 'running' | 'grading' | 'done';
type LineState = 'model' | 'speak' | null;

interface Take {
  url: string;
  blob: Blob;
}

const PASS_SCORE = 75;
const SCENE_REWARD = 8;

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

/** 跟读 whole-scene shadowing: listen and repeat line by line, or play one of the characters. */
export default function SceneShadowing({ sceneTitle, panels, hskLevel, speed, onClose, onPassLine, onEarnReputation }: SceneShadowingProps) {
  const speakers = [...new Set(panels.map((p) => p.speaker))];
  const [mode, setMode] = useState<ShadowMode>({ kind: 'repeat' });
  const [showText, setShowText] = useState(true);
  const [phase, setPhase] = useState<Phase>('setup');
  const [current, setCurrent] = useState(-1);
  const [lineState, setLineState] = useState<LineState>(null);
  const [windowMs, setWindowMs] = useState(0);
  const [recorded, setRecorded] = useState(true);
  const [takes, setTakes] = useState<Record<string, Take>>({});
  const [results, setResults] = useState<Record<string, PronunciationResult>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [micError, setMicError] = useState('');

  // Every run has its own number; a step that finds a newer number stops silently.
  const runRef = useRef(0);
  const stopVoiceRef = useRef<(() => void) | null>(null);
  const stopRecordingRef = useRef<(() => void) | null>(null);
  const urlsRef = useRef<string[]>([]);
  const rewardedRef = useRef(false);
  const lineRefs = useRef<(HTMLLIElement | null)[]>([]);
  const replayRef = useRef<HTMLAudioElement | null>(null);

  const halt = () => {
    runRef.current += 1;
    stopVoiceRef.current?.();
    stopVoiceRef.current = null;
    stopRecordingRef.current?.();
    stopRecordingRef.current = null;
    replayRef.current?.pause();
  };
  const dropTakes = () => {
    for (const url of urlsRef.current) URL.revokeObjectURL(url);
    urlsRef.current = [];
  };
  useEffect(
    () => () => {
      halt();
      dropTakes();
    },
    []
  );

  useEffect(() => {
    if (current >= 0) lineRefs.current[current]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [current, lineState]);

  /** Reads one line aloud and resolves with how long it took, or null when no sound came out. */
  const playModel = (panel: Hoi1StoryPanel) =>
    new Promise<number | null>((resolve) => {
      let startedAt = 0;
      stopVoiceRef.current = speakLines([{ text: panel.hanzi, voiceName: voiceForSpeaker(panel.speaker) }], speed, {
        onStart: () => {
          startedAt = Date.now();
        },
        onDone: (heard) => resolve(heard && startedAt ? Date.now() - startedAt : null),
      });
    });

  const recordLine = async (ms: number, run: number): Promise<Blob | null> => {
    // A fresh stream per line: an open microphone makes phones play the model voice quietly.
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (runRef.current !== run) {
      stream.getTracks().forEach((t) => t.stop());
      return null;
    }
    const mimeType = pickSupportedAudioMime();
    const recorder = new MediaRecorder(stream, MediaRecorder.isTypeSupported(mimeType) ? { mimeType } : undefined);
    const chunks: Blob[] = [];
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };
    return new Promise((resolve) => {
      const stop = () => {
        window.clearTimeout(timer);
        if (recorder.state !== 'inactive') recorder.stop();
      };
      const timer = window.setTimeout(stop, ms);
      recorder.onstop = () => {
        window.clearTimeout(timer);
        stream.getTracks().forEach((t) => t.stop());
        stopRecordingRef.current = null;
        const type = (recorder.mimeType || mimeType).split(';')[0];
        resolve(chunks.length > 0 ? new Blob(chunks, { type }) : null);
      };
      stopRecordingRef.current = stop;
      setWindowMs(ms);
      setLineState('speak');
      recorder.start();
    });
  };

  const grade = async (batch: Record<string, Take>, run: number) => {
    setPhase('grading');
    setErrors({});
    const scores: number[] = [];
    await Promise.all(
      panels
        .filter((p) => batch[p.panelId])
        .map(async (panel) => {
          const { blob } = batch[panel.panelId];
          try {
            if (blob.size < 400) throw new Error('Chưa thu được giọng của bạn ở câu này.');
            const result = await requestPronunciation(
              {
                id: panel.panelId,
                hanzi: panel.hanzi,
                pinyin: panel.pinyin,
                vi: panel.vi,
                toneFocus: `Lời thoại ${panel.speaker}`,
                hskLevel,
              },
              { audioBase64: await blobToBase64(blob), audioMimeType: blob.type || 'audio/webm' }
            );
            if (runRef.current !== run) return;
            scores.push(result.overallScore);
            setResults((prev) => ({ ...prev, [panel.panelId]: result }));
            if (result.overallScore >= PASS_SCORE) onPassLine(`${panel.hanzi} (${panel.pinyin}) — ${panel.vi}`);
          } catch (err: unknown) {
            if (runRef.current !== run) return;
            const message = err instanceof Error ? err.message : 'Chưa chấm được câu này.';
            setErrors((prev) => ({ ...prev, [panel.panelId]: message }));
          }
        })
    );
    if (runRef.current !== run) return;
    setPhase('done');
    if (scores.length === 0) return;
    const average = scores.reduce((a, b) => a + b, 0) / scores.length;
    ancientSfx.playChime(average >= PASS_SCORE);
    if (average >= PASS_SCORE && !rewardedRef.current) {
      rewardedRef.current = true;
      onEarnReputation?.(SCENE_REWARD);
    }
  };

  const start = async (withMic: boolean) => {
    halt();
    dropTakes();
    const run = runRef.current;
    const batch: Record<string, Take> = {};
    setTakes({});
    setResults({});
    setErrors({});
    setMicError('');
    setRecorded(withMic);
    setPhase('running');

    if (withMic) {
      try {
        // Ask before the scene starts, so the permission question doesn't interrupt a line.
        const probe = await navigator.mediaDevices.getUserMedia({ audio: true });
        probe.getTracks().forEach((t) => t.stop());
        if (typeof MediaRecorder === 'undefined') throw new Error('no recorder');
      } catch {
        if (runRef.current !== run) return;
        setPhase('setup');
        setMicError('Chưa dùng được micro. Hãy cho phép micro trong trình duyệt rồi thử lại, hoặc luyện không ghi âm.');
        return;
      }
      if (runRef.current !== run) return;
    }

    for (let i = 0; i < panels.length; i += 1) {
      const panel = panels[i];
      const mine = isLearnerLine(mode, panel.speaker);
      setCurrent(i);
      let modelMs: number | null = null;
      if (mode.kind === 'repeat' || !mine) {
        setLineState('model');
        modelMs = await playModel(panel);
        if (runRef.current !== run) return;
      }
      if (mine) {
        const ms = recordingWindowMs(panel.hanzi, modelMs);
        if (withMic) {
          try {
            const blob = await recordLine(ms, run);
            if (runRef.current !== run) return;
            if (blob) {
              const url = URL.createObjectURL(blob);
              urlsRef.current.push(url);
              batch[panel.panelId] = { url, blob };
              setTakes({ ...batch });
            }
          } catch {
            if (runRef.current !== run) return;
            setPhase('setup');
            setCurrent(-1);
            setLineState(null);
            setMicError('Micro bị ngắt giữa chừng. Bạn thử lại nhé.');
            return;
          }
        } else {
          setWindowMs(ms);
          setLineState('speak');
          await new Promise<void>((resolve) => {
            const timer = window.setTimeout(resolve, ms);
            stopRecordingRef.current = () => {
              window.clearTimeout(timer);
              resolve();
            };
          });
          stopRecordingRef.current = null;
          if (runRef.current !== run) return;
        }
      }
      setLineState(null);
      await wait(350);
      if (runRef.current !== run) return;
    }

    setCurrent(-1);
    logActivity('shadowing');
    if (Object.keys(batch).length > 0) await grade(batch, run);
    else setPhase('done');
  };

  const reset = () => {
    halt();
    setPhase('setup');
    setCurrent(-1);
    setLineState(null);
  };

  const replay = (url: string) => {
    stopVoiceRef.current?.();
    replayRef.current?.pause();
    replayRef.current = new Audio(url);
    void replayRef.current.play().catch(() => {});
  };

  const graded = Object.values(results);
  const average = graded.length > 0 ? Math.round(graded.reduce((sum, r) => sum + r.overallScore, 0) / graded.length) : null;
  const failed = Object.keys(errors).length;
  const running = phase === 'running';
  const textVisible = showText || phase === 'done' || phase === 'grading';

  const primary = 'inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#A33325] px-4 text-base font-bold text-[#FFFDF8] hover:bg-[#8E2323]';
  const secondary = 'inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#B87D28]/40 bg-[#FFFDF8] px-4 text-sm font-bold hover:bg-[#F8ECD2]';

  return (
    <StudyDialog
      title="Nhại cả cảnh"
      testId="shadowing-dialog"
      onClose={onClose}
      footer={
        phase === 'setup' ? (
          <div className="flex flex-wrap gap-2">
            <button type="button" data-testid="shadowing-start" onClick={() => void start(true)} className={`${primary} flex-1`}>
              <Mic className="h-4 w-4" /> Bắt đầu
            </button>
            <button type="button" data-testid="shadowing-start-nomic" onClick={() => void start(false)} className={secondary}>
              Luyện không ghi âm
            </button>
          </div>
        ) : running ? (
          <div className="flex items-center gap-2">
            <p data-testid="shadowing-status" role="status" className="min-w-0 flex-1 text-[15px] font-bold">
              {lineState === 'speak' ? 'Đến lượt bạn, đọc to nhé' : lineState === 'model' ? 'Nghe câu mẫu' : 'Chuẩn bị…'}
            </p>
            {lineState === 'speak' && (
              <button type="button" data-testid="shadowing-next" onClick={() => stopRecordingRef.current?.()} className={primary}>
                <Check className="h-4 w-4" /> Đọc xong
              </button>
            )}
            <button type="button" data-testid="shadowing-stop" onClick={reset} className={secondary}>
              Dừng
            </button>
          </div>
        ) : phase === 'grading' ? (
          <p role="status" className="flex min-h-12 items-center gap-2 text-[15px] font-bold">
            <Loader2 className="h-4 w-4 animate-spin" /> AI đang nghe và chấm từng câu…
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            <button type="button" data-testid="shadowing-again" onClick={reset} className={`${primary} flex-1`}>
              <RotateCcw className="h-4 w-4" /> Luyện lại cảnh này
            </button>
            {failed > 0 && (
              <button type="button" data-testid="shadowing-regrade" onClick={() => {
                  const missing = Object.fromEntries(Object.entries(takes).filter(([id]) => !results[id]));
                  void grade(missing, runRef.current);
                }} className={secondary}>
                Chấm lại
              </button>
            )}
          </div>
        )
      }
    >
      <h2 className="text-[15px] font-bold leading-snug">{sceneTitle}</h2>

      {phase === 'setup' && (
        <div className="mt-3 space-y-3">
          <fieldset>
            <legend className="mb-1.5 text-sm font-bold">Cách luyện</legend>
            <div className="grid gap-2">
              {[
                { value: { kind: 'repeat' } as ShadowMode, key: 'repeat', label: 'Nghe rồi nhại từng câu', hint: 'App đọc mẫu, bạn đọc lại ngay sau đó' },
                ...speakers.map((speaker) => ({
                  value: { kind: 'role', speaker } as ShadowMode,
                  key: speaker,
                  label: `Đóng vai ${speaker}`,
                  hint: speakers.length > 1 ? 'App đọc lời người kia, bạn tự đọc phần của mình' : 'Không có câu mẫu, bạn tự đọc cả cảnh',
                })),
              ].map((o) => {
                const active = o.value.kind === 'repeat' ? mode.kind === 'repeat' : mode.kind === 'role' && mode.speaker === o.key;
                return (
                  <button
                    key={o.key}
                    type="button"
                    data-testid={`shadowing-mode-${o.value.kind}`}
                    aria-pressed={active}
                    onClick={() => setMode(o.value)}
                    className={`min-h-14 cursor-pointer rounded-xl border-2 px-4 py-2 text-left ${active ? 'border-[#8E2323] bg-[#FFF3D6]' : 'border-[#B87D28]/40 bg-[#FFFDF8] hover:bg-[#F8ECD2]'}`}
                  >
                    <span className="block text-[15px] font-bold">{o.label}</span>
                    <span className="block text-[13px] text-[#6B4C35]">{o.hint}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>
          <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-[15px]">
            <input
              type="checkbox"
              data-testid="shadowing-hide-text"
              checked={!showText}
              onChange={(e) => setShowText(!e.target.checked)}
              className="h-5 w-5 accent-[#A33325]"
            />
            Giấu chữ, chỉ nghe và nói
          </label>
          {micError && (
            <p role="alert" className="text-sm font-semibold text-[#A33325]">
              {micError}
            </p>
          )}
        </div>
      )}

      {phase === 'done' && (
        <div data-testid="shadowing-summary" className="mt-3">
          {average !== null ? (
            <p className="text-[15px] leading-relaxed">
              <strong className="mr-1 font-display text-3xl text-[#8E2323]">{average}</strong> điểm trung bình cho {graded.length} câu.{' '}
              {average >= PASS_SCORE ? 'Cảnh này bạn nói tốt rồi.' : 'Nghe lại từng câu bên dưới rồi thử thêm một lượt.'}
            </p>
          ) : recorded ? (
            <p className="text-[15px] leading-relaxed">AI chưa chấm được, nhưng bạn vẫn nghe lại giọng mình và so với câu mẫu được.</p>
          ) : (
            <p className="text-[15px] leading-relaxed">Bạn đã nói hết cảnh. Lần sau bật micro để AI chấm từng câu nhé.</p>
          )}
        </div>
      )}

      <ol className="mt-4 space-y-2">
        {panels.map((panel, i) => {
          const active = running && current === i;
          const mine = isLearnerLine(mode, panel.speaker);
          const result = results[panel.panelId];
          const take = takes[panel.panelId];
          return (
            <li
              key={panel.panelId}
              ref={(el) => {
                lineRefs.current[i] = el;
              }}
              data-testid="shadowing-line"
              data-active={active}
              className={`relative overflow-hidden rounded-xl border-2 p-3 ${active ? 'border-[#8E2323] bg-[#FFF3D6]' : 'border-[#C88A2E]/35 bg-[#FFFDF8]'}`}
            >
              <div className="flex items-start gap-3">
                <img
                  src={getPortraitThumb(getHoi1SpeakerPortrait(panel.speaker))}
                  alt=""
                  className="h-10 w-10 shrink-0 rounded-full border border-[#B87D28]/75 object-cover object-top"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-bold text-[#8E2323]">
                    {panel.speaker}
                    {mode.kind === 'role' && mine && <span className="text-[#2F5233]"> · bạn</span>}
                  </p>
                  {textVisible ? (
                    <>
                      <p lang="zh" className="font-hanzi text-xl leading-snug">
                        {panel.hanzi}
                      </p>
                      <p className="text-sm text-[#2F5233]">{panel.pinyin}</p>
                      <p className="text-sm text-[#4A301F]">{panel.vi}</p>
                    </>
                  ) : (
                    <p className="text-sm text-[#6B4C35]">{panel.vi}</p>
                  )}
                </div>
                {result && (
                  <p className="shrink-0 text-right text-sm">
                    <strong className="block font-display text-2xl leading-none text-[#8E2323]">{result.overallScore}</strong>
                    điểm
                  </p>
                )}
              </div>

              {(phase === 'done' || phase === 'grading') && (
                <div className="mt-2 space-y-1.5 pl-[52px] text-sm leading-relaxed">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        replayRef.current?.pause();
                        void playModel(panel);
                      }}
                      className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg border border-[#C88A2E]/50 bg-[#F5E8CD] px-3 font-bold"
                    >
                      <Volume2 className="h-4 w-4 text-[#A33325]" /> Câu mẫu
                    </button>
                    {take && (
                      <button
                        type="button"
                        data-testid="shadowing-replay"
                        onClick={() => replay(take.url)}
                        className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg border border-[#C88A2E]/50 bg-[#F5E8CD] px-3 font-bold"
                      >
                        <Play className="h-4 w-4 text-[#A33325]" /> Giọng bạn
                      </button>
                    )}
                  </div>
                  {result && <p>{result.feedbackVi}</p>}
                  {result?.toneTips.map((tip, t) => (
                    <p key={t}>
                      <span lang="zh" className="font-hanzi text-base text-[#8E2323]">
                        {tip.char}
                      </span>{' '}
                      <span className="text-[#2F5233]">{tip.expectedPinyin}</span>: {tip.issueVi}
                    </p>
                  ))}
                  {errors[panel.panelId] && <p className="font-semibold text-[#A33325]">{errors[panel.panelId]}</p>}
                </div>
              )}

              {active && lineState === 'speak' && (
                <span
                  aria-hidden="true"
                  className="ta-shadow-timer absolute inset-x-0 bottom-0 h-1.5 origin-left bg-[#A33325]"
                  style={{ animationDuration: `${windowMs}ms` }}
                />
              )}
            </li>
          );
        })}
      </ol>
    </StudyDialog>
  );
}
