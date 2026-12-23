import { useEffect, useState } from 'react';
import { shuffleChoicesDeep } from '../utils/shuffleChoices';
import { CheckCircle2, Headphones, Loader2, RotateCcw, Sparkles, Volume2, XCircle } from 'lucide-react';
import ThuDongAvatar from './ThuDongAvatar';
import type { SpeechSpeed } from '../data/changanData';
import { ancientSfx } from '../utils/ancientSound';
import { speakChinese } from '../utils/speech';
import { readApiJson } from '../utils/apiJson';

type QuizKind = 'meaning' | 'fill_blank' | 'reorder' | 'listening' | 'usage';

interface QuizQuestion {
  kind: QuizKind;
  promptVi: string;
  promptHanzi: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

interface QuizPayload {
  titleVi: string;
  questions: QuizQuestion[];
}

interface LessonAiQuizProps {
  hskLevel: number;
  episodeId: number;
  episodeTitle: string;
  vocab: string[];
  sentences: string[];
  weakSpots: string[];
  speed: SpeechSpeed;
  onEarnReputation?: (delta: number) => void;
}

const KIND_LABEL: Record<QuizKind, string> = {
  meaning: 'Chọn nghĩa',
  fill_blank: 'Điền từ',
  reorder: 'Trật tự câu',
  listening: 'Nghe hiểu',
  usage: 'Dùng từ đúng',
};

/**
 * "Đề Luyện AI": every press builds a brand-new 6-question quiz from the current Hồi's
 * words and dialogue (plus what the learner got wrong before), with instant feedback.
 */
export default function LessonAiQuiz({
  hskLevel,
  episodeId,
  episodeTitle,
  vocab,
  sentences,
  weakSpots,
  speed,
  onEarnReputation,
}: LessonAiQuizProps) {
  const [quiz, setQuiz] = useState<QuizPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // A new Hồi means a new quiz.
  useEffect(() => {
    setQuiz(null);
    setError('');
    setFinished(false);
  }, [episodeId]);

  const question = quiz?.questions[index] ?? null;

  useEffect(() => {
    if (question?.kind === 'listening' && question.promptHanzi && picked === null) {
      speakChinese(question.promptHanzi, speed);
    }
    // Only when a new question appears.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quiz, index]);

  const generate = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/ai/lesson-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hskLevel, episodeTitle, vocab, sentences, weakSpots }),
      });
      const data = (await readApiJson(res)) as Partial<QuizPayload> & { error?: string };
      if (!res.ok || !Array.isArray(data.questions) || data.questions.length === 0) {
        throw new Error(data.error || 'AI chưa ra được đề. Bạn thử lại nhé.');
      }
      setQuiz({ titleVi: data.titleVi || 'Đề luyện AI', questions: shuffleChoicesDeep(data.questions) });
      setIndex(0);
      setPicked(null);
      setScore(0);
      setFinished(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không kết nối được AI.');
    } finally {
      setLoading(false);
    }
  };

  const handlePick = (optIdx: number) => {
    if (!question || picked !== null) return;
    setPicked(optIdx);
    const correct = optIdx === question.correctIndex;
    if (correct) setScore((s) => s + 1);
    ancientSfx.playChime(correct);
  };

  const handleNext = () => {
    if (!quiz) return;
    if (index + 1 >= quiz.questions.length) {
      setFinished(true);
      const finalScore = score;
      if (finalScore >= Math.ceil(quiz.questions.length * 0.8)) onEarnReputation?.(5);
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
  };

  return (
    <section
      data-testid="lesson-ai-quiz"
      aria-label="Đề luyện AI theo Hồi"
      className="mt-5 rounded-2xl border-2 border-[#C89F56] bg-gradient-to-b from-[#FFFDF7] to-[#F6EBD5] p-4 sm:p-5 shadow-[0_10px_26px_rgba(36,22,16,0.1)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#992425] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Đề luyện AI · mỗi lần một đề mới
          </p>
          <h3 className="font-serif text-lg sm:text-xl text-[#2B1A12]">
            {quiz?.titleVi || `Kiểm tra nhanh: ${episodeTitle}`}
          </h3>
          <p className="text-xs text-[#5C4938]">
            6 câu trộn dạng chọn nghĩa, điền từ, nghe hiểu, trật tự câu, có giải thích từng câu.
          </p>
        </div>
        <button
          type="button"
          onClick={generate}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#992425] hover:bg-[#7E1D1B] disabled:opacity-60 text-white text-sm font-bold shadow cursor-pointer"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          {loading ? 'AI đang ra đề…' : quiz ? 'Tạo đề mới' : 'Tạo đề luyện AI'}
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-3 rounded-lg bg-[#FCE8E4] border border-[#E7A99B] px-3 py-2 text-sm text-[#7A1F17]">
          {error}
        </p>
      )}

      {quiz && !finished && question && (
        <div className="mt-4 rounded-xl bg-white/70 border border-[#E3CB98] p-4">
          <div className="flex items-center justify-between text-xs font-bold text-[#8A6A3E]">
            <span>
              Câu {index + 1}/{quiz.questions.length} · {KIND_LABEL[question.kind]}
            </span>
            <span>Đúng: {score}</span>
          </div>
          <div className="mt-1.5 h-1.5 rounded-full bg-[#EFE0BF] overflow-hidden">
            <div
              className="h-full bg-[#2F6B4F] transition-all duration-300"
              style={{ width: `${(index / quiz.questions.length) * 100}%` }}
            />
          </div>

          <p className="mt-3 font-semibold text-[#2B1A12]">{question.promptVi}</p>
          {question.kind === 'listening' ? (
            <button
              type="button"
              onClick={() => speakChinese(question.promptHanzi, speed)}
              className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#2B1A12] text-[#FFE3A3] text-sm font-bold cursor-pointer"
            >
              <Headphones className="w-4 h-4" /> Nghe lại
            </button>
          ) : (
            question.promptHanzi && (
              <p className="mt-2 font-hanzi text-xl text-[#2B1A12] flex items-center gap-2">
                {question.promptHanzi}
                <button
                  type="button"
                  aria-label="Nghe"
                  onClick={() => speakChinese(question.promptHanzi.replace(/＿+|_+/g, ''), speed)}
                  className="w-7 h-7 rounded-md hover:bg-[#F3E4C4] flex items-center justify-center cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </p>
            )
          )}

          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {question.options.map((opt, i) => {
              const isCorrect = i === question.correctIndex;
              const isPicked = i === picked;
              const state =
                picked === null
                  ? 'idle'
                  : isCorrect
                    ? 'correct'
                    : isPicked
                      ? 'wrong'
                      : 'dim';
              return (
                <button
                  key={`${index}-${i}`}
                  type="button"
                  onClick={() => handlePick(i)}
                  disabled={picked !== null}
                  className={`text-left px-3 py-2.5 rounded-lg border-2 text-sm transition-colors cursor-pointer disabled:cursor-default ${
                    state === 'idle'
                      ? 'border-[#E3CB98] bg-[#FFFBF2] hover:border-[#992425]'
                      : state === 'correct'
                        ? 'border-[#2F6B4F] bg-[#E4F3EA] text-[#1D4A33] font-semibold'
                        : state === 'wrong'
                          ? 'border-[#B4372A] bg-[#FCE8E4] text-[#7A1F17]'
                          : 'border-[#EFE0BF] bg-[#FFFBF2] opacity-60'
                  }`}
                >
                  <span className="font-bold mr-1.5">{String.fromCharCode(65 + i)}.</span>
                  <span className="font-hanzi">{opt}</span>
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className="mt-3 flex flex-col sm:flex-row sm:items-start gap-3">
              <p
                className={`flex-1 rounded-lg px-3 py-2 text-sm ${
                  picked === question.correctIndex ? 'bg-[#E4F3EA] text-[#1D4A33]' : 'bg-[#FFF3E0] text-[#5C3A12]'
                }`}
              >
                <span className="inline-flex items-center gap-1 font-bold mr-1">
                  {picked === question.correctIndex ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <XCircle className="w-4 h-4" />
                  )}
                  {picked === question.correctIndex ? 'Chính xác!' : 'Chưa đúng.'}
                </span>
                {question.explanationVi}
                {question.kind === 'listening' && (
                  <span className="block mt-1 font-hanzi text-[#2B1A12]">Câu đã nghe: {question.promptHanzi}</span>
                )}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="shrink-0 px-4 py-2 rounded-lg bg-[#2B1A12] text-[#FFE3A3] text-sm font-bold cursor-pointer"
              >
                {index + 1 >= quiz.questions.length ? 'Xem kết quả' : 'Câu tiếp'}
              </button>
            </div>
          )}
        </div>
      )}

      {quiz && finished && (
        <div className="mt-4 rounded-xl bg-[#2B1A12] text-[#FFF3D6] p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <ThuDongAvatar
              pose={score >= Math.ceil(quiz.questions.length * 0.8) ? 'khen' : 'nhac'}
              crop="nguoi"
              className="h-20 w-20"
            />
            <div>
              <p className="text-lg font-bold">
                {score}/{quiz.questions.length} câu đúng
              </p>
              <p className="text-xs text-[#F1DDB4]">
                {score >= Math.ceil(quiz.questions.length * 0.8)
                  ? 'Xuất sắc! +5 Danh vọng. Bạn đã nắm chắc Hồi này.'
                  : 'Làm thêm một đề mới để củng cố những chỗ còn hổng nhé.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={generate}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FFD166] text-[#2B1A12] text-sm font-bold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Đề mới
          </button>
        </div>
      )}
    </section>
  );
}
