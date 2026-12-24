import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, Headphones, Loader2, RotateCcw, Square, X } from 'lucide-react';
import { HSK_ROADMAP_6_PARTS } from '../data/changanData';
import type { AnyHskLevel } from '../data/hskLevelBundles';
import type { PlacementQuestion, PlacementSkill } from '../data/placementQuestions';
import {
  getAnsweredQuestion,
  getPlacementQuestion,
  getPlacementStep,
  loadPlacementRecord,
  QUESTIONS_PER_LEVEL,
  savePlacementRecord,
  type LevelOutcome,
  type PlacementAnswer,
  type PlacementStep,
} from '../utils/placementTest';
import { glazeFor } from '../utils/sancai';
import { speakLines } from '../utils/speakSequence';
import ThuDongAvatar from './ThuDongAvatar';

interface PlacementTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Called once when a test is finished and saved. */
  onFinished: () => void;
  onStartLevel: (level: AnyHskLevel) => void;
}

type FinishedStep = Extract<PlacementStep, { done: true }>;

const STARTS: { level: AnyHskLevel; label: string; hint: string }[] = [
  { level: 1, label: 'Mới biết vài từ', hint: 'Chào hỏi, đếm số, gọi tên đồ vật' },
  { level: 3, label: 'Nói được chuyện hằng ngày', hint: 'Đi chợ, hỏi đường, kể việc đã làm' },
  { level: 5, label: 'Đọc được bài báo ngắn', hint: 'Hiểu ý chính, chỉ vướng vài từ khó' },
];

const LEVELS: AnyHskLevel[] = [1, 2, 3, 4, 5, 6];
const CHOICE_LETTERS = ['A', 'B', 'C', 'D'];
const SKILL_LABEL: [PlacementSkill, string][] = [
  ['word', 'Từ vựng'],
  ['grammar', 'Ngữ pháp'],
  ['listening', 'Nghe'],
  ['reading', 'Đọc'],
];
const OUTCOME_LABEL: Record<LevelOutcome, string> = { pass: 'Đã vững', partial: 'Đang tới', fail: 'Chưa vững' };

function arcTitle(level: AnyHskLevel) {
  return HSK_ROADMAP_6_PARTS[level - 1].title.replace(/^Thiên\s+\d+:\s*/i, '');
}

function resultSentence(result: FinishedStep): string {
  if (result.masteredAll) {
    return 'Bạn trả lời tốt cả phần HSK 6. Hãy vào thẳng Thiên 6 để đọc truyện, luyện nói và lấp những từ còn thiếu.';
  }
  const own = result.scores.find((s) => s.level === result.level);
  if (own?.outcome === 'partial') {
    return `Bạn đúng ${own.correct}/${own.asked} câu HSK ${result.level}: đã có nền, nên học tiếp ở đúng cấp này là vừa sức.`;
  }
  if (result.level === 1) return 'Phần HSK 1 còn nhiều chỗ mới. Bắt đầu từ đầu sẽ chắc nhất, mỗi hồi chỉ khoảng 20 phút.';
  return `Bạn đã vững HSK ${result.level - 1}, còn HSK ${result.level} có nhiều từ mới. Đây là chỗ học được nhiều nhất.`;
}

/** 分级考 placement test: finds the HSK level a learner should start from. */
export default function PlacementTestModal({ isOpen, onClose, onFinished, onStartLevel }: PlacementTestModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const titleId = useId();
  const [startLevel, setStartLevel] = useState<AnyHskLevel | null>(null);
  const [answers, setAnswers] = useState<PlacementAnswer[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [withListening, setWithListening] = useState(true);
  const [attempt, setAttempt] = useState(() => loadPlacementRecord()?.attempts ?? 0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    else if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const step = useMemo(() => (startLevel ? getPlacementStep(startLevel, answers) : null), [startLevel, answers]);
  const question = step && !step.done ? getPlacementQuestion(step.level, step.indexInLevel, attempt, withListening) : null;
  const screenKey = question?.id ?? (step ? 'result' : 'intro');

  // Each new screen starts at its heading, for screen readers and for scroll position.
  useEffect(() => {
    if (screenKey !== 'intro') headingRef.current?.focus();
  }, [screenKey]);

  const answer = (choice: number | null) => {
    if (!startLevel || !question) return;
    const next = [
      ...answers,
      { questionId: question.id, level: question.level, picked: choice, correct: choice === question.correctIndex },
    ];
    setAnswers(next);
    setPicked(null);
    const nextStep = getPlacementStep(startLevel, next);
    if (nextStep.done) {
      savePlacementRecord(nextStep.level);
      onFinished();
    }
  };

  const goBack = () => {
    const last = answers[answers.length - 1];
    if (!last || !startLevel) {
      setPicked(null);
      setStartLevel(null);
      return;
    }
    const before = answers.slice(0, -1);
    const step = getPlacementStep(startLevel, before);
    // A spoken question turned off since then comes back as its written replacement.
    const same = !step.done && getPlacementQuestion(step.level, step.indexInLevel, attempt, withListening).id === last.questionId;
    setPicked(same ? last.picked : null);
    setAnswers(before);
  };

  const restart = () => {
    setAttempt(loadPlacementRecord()?.attempts ?? attempt + 1);
    setAnswers([]);
    setPicked(null);
    setStartLevel(null);
    setWithListening(true);
  };

  return (
    <dialog
      ref={dialogRef}
      data-testid="placement-dialog"
      aria-labelledby={titleId}
      onClose={onClose}
      className="ta-native-dialog m-auto w-[calc(100%-1.5rem)] max-w-xl overflow-hidden rounded-2xl border-2 border-[#C88A2E]/75 bg-[#FAF3E3] p-0 text-[#1F120A] shadow-2xl"
    >
      {isOpen && (
        <div className="flex max-h-[88dvh] flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-[#3B2416]/15 bg-[#F3E5CA]/85 py-2 pl-5 pr-3">
            <p id={titleId} className="text-sm font-bold text-[#8E2323]">
              Bài kiểm tra đầu vào
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Đóng bài kiểm tra"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg hover:bg-[#EFE0C2]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div key={screenKey} className="flex-1 overflow-y-auto px-5 py-5">
            {!step && <Intro onPick={setStartLevel} onBeginner={() => onStartLevel(1)} />}

            {step && !step.done && question && (
              <div data-testid="placement-question" data-question-id={question.id}>
                <div className="flex items-center justify-between gap-3">
                  <h1 ref={headingRef} tabIndex={-1} className="text-sm font-bold text-[#5C3D24] outline-none">
                    Câu {answers.length + 1}
                  </h1>
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {Array.from({ length: QUESTIONS_PER_LEVEL }, (_, i) => (
                      <span
                        key={i}
                        className={`h-5 w-2 rounded-[3px] border border-[#7A5A1E]/60 ${i < step.indexInLevel ? 'bg-[#B8772A]' : i === step.indexInLevel ? 'bg-[#F0CF8E]' : 'bg-[#FFFDF8]'}`}
                      />
                    ))}
                    <span className="ml-1.5 text-xs font-semibold text-[#6B4C35]">Chặng {step.round}</span>
                  </div>
                </div>

                {question.lines ? (
                  <ListenBox
                    question={question}
                    onCannotListen={() => {
                      setPicked(null);
                      setWithListening(false);
                    }}
                  />
                ) : (
                  <QuestionText question={question} />
                )}

                <fieldset className="mt-4">
                  <legend className="mb-2 text-sm font-bold">{question.prompt}</legend>
                  <div className="grid gap-2">
                    {question.options.map((option, i) => (
                      <label
                        key={option}
                        className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border-2 px-3 py-2 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#8E2323] ${
                          picked === i ? 'border-[#8E2323] bg-[#FFF3D6]' : 'border-[#B87D28]/40 bg-[#FFFDF8] hover:bg-[#F8ECD2]'
                        }`}
                      >
                        <input
                          type="radio"
                          name={question.id}
                          checked={picked === i}
                          onChange={() => setPicked(i)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${picked === i ? 'bg-[#8E2323] text-[#FFF3D6]' : 'bg-[#F3E5CA] text-[#5C3D24]'}`}
                        >
                          {CHOICE_LETTERS[i]}
                        </span>
                        <span lang={question.skill === 'grammar' ? 'zh' : undefined} className={question.skill === 'grammar' ? 'font-hanzi text-xl' : 'text-[15px] leading-snug'}>
                          {option}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
            )}

            {step?.done && (
              <Result result={step} answers={answers} attempt={attempt} headingRef={headingRef} onRestart={restart} onStartLevel={onStartLevel} />
            )}
          </div>

          {question && (
            <div className="flex items-center gap-2 border-t border-[#3B2416]/15 bg-[#FFF8EB] px-3 py-2.5 sm:px-5">
              <button
                type="button"
                onClick={goBack}
                aria-label="Quay lại câu trước"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#3B2416]/25 bg-[#FFFDF8] hover:bg-[#EFE0C2]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                data-testid="placement-skip-btn"
                onClick={() => answer(null)}
                className="ml-auto min-h-11 cursor-pointer rounded-lg px-3 text-sm font-bold text-[#5C3D24] hover:bg-[#EFE0C2]"
              >
                Chưa biết
              </button>
              <button
                type="button"
                data-testid="placement-next-btn"
                disabled={picked === null}
                onClick={() => answer(picked)}
                className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg bg-[#A33325] px-4 text-sm font-bold text-[#FFFDF8] hover:bg-[#8E2323] disabled:cursor-not-allowed disabled:opacity-45"
              >
                Câu tiếp <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}

function Intro({ onPick, onBeginner }: { onPick: (level: AnyHskLevel) => void; onBeginner: () => void }) {
  return (
    <div data-testid="placement-intro">
      <div className="flex items-center gap-4">
        <ThuDongAvatar pose="vui" crop="nguoi" className="h-24 w-20" />
        <div>
          <h1 className="font-display text-2xl font-bold leading-tight text-balance">Bạn nên bắt đầu từ cấp nào?</h1>
          <p className="mt-1.5 text-sm leading-relaxed text-[#4A301F]">
            Thường dưới 15 câu, có cả câu nghe nên bạn bật tiếng nhé. Câu hỏi tự khó lên hoặc dễ xuống theo câu trả lời.
          </p>
        </div>
      </div>
      <p className="mb-2 mt-5 text-sm font-bold">Hiện giờ tiếng Trung của bạn thế nào?</p>
      <div className="grid gap-2">
        <StartButton testId="placement-start-zero" label="Chưa học bao giờ" hint="Vào thẳng HSK 1, không cần làm bài" onClick={onBeginner} />
        {STARTS.map((s) => (
          <StartButton key={s.level} testId={`placement-start-${s.level}`} label={s.label} hint={s.hint} onClick={() => onPick(s.level)} />
        ))}
      </div>
    </div>
  );
}

function StartButton({ label, hint, testId, onClick }: { label: string; hint: string; testId: string; onClick: () => void }) {
  return (
    <button
      type="button"
      data-testid={testId}
      onClick={onClick}
      className="flex min-h-14 cursor-pointer items-center justify-between gap-3 rounded-xl border-2 border-[#B87D28]/40 bg-[#FFFDF8] px-4 py-2 text-left hover:border-[#8E2323] hover:bg-[#FFF3D6]"
    >
      <span>
        <span className="block text-[15px] font-bold">{label}</span>
        <span className="block text-[13px] text-[#6B4C35]">{hint}</span>
      </span>
      <ArrowRight className="h-4 w-4 shrink-0 text-[#8E2323]" />
    </button>
  );
}

/** Plays the spoken question. The words stay hidden until the review after the test. */
function ListenBox({ question, onCannotListen }: { question: PlacementQuestion; onCannotListen: () => void }) {
  const [state, setState] = useState<'ready' | 'loading' | 'playing' | 'played' | 'silent'>('ready');
  const stopRef = useRef<(() => void) | null>(null);
  useEffect(() => () => stopRef.current?.(), []);
  const busy = state === 'loading' || state === 'playing';

  const toggle = () => {
    stopRef.current?.();
    stopRef.current = null;
    if (busy) {
      setState('ready');
      return;
    }
    setState('loading');
    stopRef.current = speakLines(question.lines ?? [], question.level <= 2 ? 0.75 : 1, {
      onStart: () => setState('playing'),
      onDone: (heard) => setState(heard ? 'played' : 'silent'),
    });
  };

  return (
    <div className="mt-3 rounded-xl border border-[#C88A2E]/50 bg-[#FFFDF8] px-4 py-4 text-center">
      <button
        type="button"
        data-testid="placement-listen-btn"
        data-state={state}
        onClick={toggle}
        className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-xl bg-[#A33325] px-5 text-base font-bold text-[#FFFDF8] hover:bg-[#8E2323]"
      >
        {state === 'loading' ? <Loader2 className="h-5 w-5 animate-spin" /> : state === 'playing' ? <Square className="h-5 w-5" /> : <Headphones className="h-5 w-5" />}
        {state === 'loading' ? 'Đang mở tiếng…' : state === 'playing' ? 'Dừng' : state === 'played' ? 'Nghe lại' : 'Bấm để nghe'}
      </button>
      <p role="status" className="mt-2 text-[13px] text-[#6B4C35]">
        {state === 'silent' ? 'Máy chưa phát được tiếng Trung. Bạn thử lại hoặc đổi sang câu chữ.' : 'Nghe bao nhiêu lần cũng được.'}
      </p>
      <button
        type="button"
        data-testid="placement-no-listen-btn"
        onClick={onCannotListen}
        className="mt-1 min-h-11 cursor-pointer rounded-lg px-3 text-sm font-bold text-[#5C3D24] underline underline-offset-4 hover:bg-[#EFE0C2]"
      >
        Tôi không nghe được lúc này
      </button>
    </div>
  );
}

function QuestionText({ question }: { question: PlacementQuestion }) {
  const size =
    question.skill === 'word' ? 'text-center text-5xl py-3' : question.skill === 'grammar' ? 'text-2xl leading-relaxed' : 'text-xl leading-[1.8]';
  return (
    <div className="mt-3 rounded-xl border border-[#C88A2E]/50 bg-[#FFFDF8] px-4 py-3">
      <p lang="zh" className={`whitespace-pre-line font-hanzi ${size}`}>
        {question.text}
      </p>
      {question.pinyin && (
        <p className={`mt-1 whitespace-pre-line text-sm leading-relaxed text-[#6B4C35] ${question.skill === 'word' ? 'text-center' : ''}`}>{question.pinyin}</p>
      )}
    </div>
  );
}

function Result({
  result,
  answers,
  attempt,
  headingRef,
  onRestart,
  onStartLevel,
}: {
  result: FinishedStep;
  answers: PlacementAnswer[];
  attempt: number;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onRestart: () => void;
  onStartLevel: (level: AnyHskLevel) => void;
}) {
  const lowestPassed = result.scores.find((s) => s.outcome === 'pass')?.level;
  const reviewed = answers.flatMap((a) => {
    const question = getAnsweredQuestion(a, attempt);
    return question ? [{ answer: a, question }] : [];
  });
  const missed = reviewed.filter((r) => !r.answer.correct);

  return (
    <div data-testid="placement-result" data-level={result.level}>
      <div className="flex items-center gap-4">
        <ThuDongAvatar pose="khen" crop="nguoi" className="h-28 w-24" />
        <div className="min-w-0">
          <p className="text-sm font-bold text-[#5C3D24]">Bạn nên bắt đầu từ</p>
          <h1 ref={headingRef} tabIndex={-1} className="font-display text-4xl font-bold leading-tight text-[#8E2323] outline-none">
            HSK {result.level}
          </h1>
          <p className="text-sm font-semibold">
            Thiên {result.level}: {arcTitle(result.level)}
          </p>
        </div>
      </div>
      <p className="mt-3 text-[15px] leading-relaxed">{resultSentence(result)}</p>

      <button
        type="button"
        data-testid="placement-go-btn"
        onClick={() => onStartLevel(result.level)}
        className="mt-4 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#A33325] px-4 text-base font-bold text-[#FFFDF8] hover:bg-[#8E2323]"
      >
        Vào học HSK {result.level} <ArrowRight className="h-4 w-4" />
      </button>

      <ol className="mt-5 grid grid-cols-6 gap-1.5" aria-label="Kết quả theo từng cấp">
        {LEVELS.map((level) => {
          const score = result.scores.find((s) => s.level === level);
          const glaze = glazeFor(level);
          // Levels below the first passed one were skipped because a harder level went well.
          const status = score ? OUTCOME_LABEL[score.outcome] : lowestPassed && level < lowestPassed ? 'Bỏ qua' : 'Chưa thi';
          const here = level === result.level;
          return (
            <li
              key={level}
              className={`flex flex-col items-center rounded-lg border-2 px-0.5 py-1.5 text-center ${here ? 'border-[#8E2323] bg-[#FFF3D6]' : 'border-transparent bg-[#F3E5CA]/60'}`}
            >
              <span
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold"
                style={score?.outcome === 'pass' ? { background: glaze.base, color: '#FFFDF8' } : { background: glaze.light, color: glaze.ink }}
              >
                {score?.outcome === 'pass' ? <Check className="h-4 w-4" aria-hidden="true" /> : level}
              </span>
              <span className="mt-1 text-[11px] font-bold leading-tight">HSK {level}</span>
              <span className="text-[11px] leading-tight text-[#5C3D24]">{status}</span>
              {score && (
                <span className="font-mono-tabular text-[11px] text-[#5C3D24]">
                  {score.correct}/{score.asked}
                </span>
              )}
            </li>
          );
        })}
      </ol>

      <dl data-testid="placement-skills" className="mt-4 grid grid-cols-4 gap-1.5 text-center">
        {SKILL_LABEL.map(([skill, label]) => {
          const own = reviewed.filter((r) => r.question.skill === skill);
          return (
            <div key={skill}>
              <dt className="text-[13px] text-[#5C3D24]">{label}</dt>
              <dd className="text-[15px] font-bold">{own.length > 0 ? `${own.filter((r) => r.answer.correct).length}/${own.length}` : 'Chưa đo'}</dd>
            </div>
          );
        })}
      </dl>

      {missed.length > 0 && (
        <details className="mt-5 rounded-xl border border-[#C88A2E]/50 bg-[#FFFDF8]">
          <summary data-testid="placement-review-toggle" className="min-h-12 cursor-pointer px-4 py-3 text-sm font-bold">
            Xem lại {missed.length} câu chưa đúng
          </summary>
          <ul className="divide-y divide-[#C88A2E]/30 px-4">
            {missed.map(({ answer: a, question: q }) => {
              const optionClass = q.skill === 'grammar' ? 'font-hanzi text-base' : '';
              return (
                <li key={a.questionId} className="py-3 text-sm leading-relaxed">
                  <p lang="zh" className="whitespace-pre-line font-hanzi text-lg leading-relaxed">
                    {q.text}
                  </p>
                  <p>
                    <span className="text-[#6B4C35]">Đáp án: </span>
                    <strong className={`text-[#2F5233] ${optionClass}`}>{q.options[q.correctIndex]}</strong>
                    <span className="text-[#6B4C35]"> · Bạn chọn: </span>
                    <span className={optionClass}>{a.picked === null ? 'Chưa biết' : q.options[a.picked]}</span>
                  </p>
                  <p className="mt-1 text-[#4A301F]">{q.explain}</p>
                </li>
              );
            })}
          </ul>
        </details>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[13px] text-[#6B4C35]">Bạn đổi cấp lúc nào cũng được trong bản đồ phường 坊.</p>
        <button
          type="button"
          data-testid="placement-retry-btn"
          onClick={onRestart}
          className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-sm font-bold text-[#5C3D24] hover:bg-[#EFE0C2]"
        >
          <RotateCcw className="h-4 w-4" /> Làm lại với đề khác
        </button>
      </div>
    </div>
  );
}
