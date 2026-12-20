import { useEffect, useState } from 'react';
import { HelpCircle, Loader2, Sparkles, Volume2 } from 'lucide-react';
import type { SpeechSpeed } from '../data/changanData';
import { readApiJson } from '../utils/apiJson';
import { speakChinese } from '../utils/speech';

interface WrongChoiceResult {
  whyWrongVi: string;
  guidingQuestionVi: string;
  ruleVi: string;
  exampleHanzi: string;
  examplePinyin: string;
  exampleVi: string;
}

interface AiWrongChoiceCoachProps {
  hskLevel: number;
  prompt: string;
  options: string[];
  correctIndex: number;
  chosenIndex: number;
  attempt: number;
  grammarFocus: string;
  speed: SpeechSpeed;
}

/**
 * "Vì sao chưa đúng?" — after a wrong pick in Thử Thách, the AI explains what is wrong
 * with the chosen option and asks a guiding question, without revealing the answer.
 */
export default function AiWrongChoiceCoach({
  hskLevel,
  prompt,
  options,
  correctIndex,
  chosenIndex,
  attempt,
  grammarFocus,
  speed,
}: AiWrongChoiceCoachProps) {
  const [result, setResult] = useState<WrongChoiceResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // A new wrong pick clears the previous explanation.
  useEffect(() => {
    setResult(null);
    setError('');
  }, [chosenIndex, attempt]);

  const ask = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/ai/wrong-choice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hskLevel, prompt, options, correctIndex, chosenIndex, attempt, grammarFocus }),
      });
      const data = await readApiJson<WrongChoiceResult>(res);
      if (!res.ok) throw new Error(data.error || 'Thầy AI chưa trả lời được. Vui lòng thử lại.');
      setResult(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Thầy AI chưa trả lời được. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  if (!result) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          data-testid="ai-wrong-choice-btn"
          onClick={() => void ask()}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#2C1B12] hover:bg-[#3E271A] disabled:opacity-60 text-[#FFE3A3] border border-[#D7A348]/50 text-xs font-bold cursor-pointer"
        >
          {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 text-[#F5CF76]" />}
          {loading ? 'Thầy AI đang xem…' : 'Hỏi thầy AI: vì sao câu này chưa đúng?'}
        </button>
        {error && <p className="text-[11px] text-[#A33325] font-semibold">{error}</p>}
      </div>
    );
  }

  return (
    <div
      data-testid="ai-wrong-choice-result"
      className="p-2.5 rounded-lg bg-[#FFFDF8] border border-[#B84233]/40 text-xs text-[#3B2416] space-y-1.5"
    >
      <p className="flex items-center gap-1.5 font-bold text-[#8E2323]">
        <Sparkles className="w-3.5 h-3.5" /> Thầy AI chỉ ra (chưa lộ đáp án)
      </p>
      <p className="leading-relaxed">{result.whyWrongVi}</p>
      {result.ruleVi && (
        <p className="leading-relaxed">
          <span className="font-bold text-[#734610]">Quy tắc: </span>
          {result.ruleVi}
        </p>
      )}
      {result.exampleHanzi && (
        <div className="flex items-start gap-2 p-2 rounded-md bg-[#F5E8CD]/70">
          <button
            type="button"
            aria-label="Nghe câu ví dụ"
            onClick={() => speakChinese(result.exampleHanzi, speed)}
            className="shrink-0 w-7 h-7 rounded-md bg-[#FFFDF8] border border-[#C88A2E]/60 flex items-center justify-center cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5 text-[#A33325]" />
          </button>
          <div>
            <p className="font-hanzi text-sm text-[#1F120A]">{result.exampleHanzi}</p>
            <p className="text-[11px] text-[#2F5233]">{result.examplePinyin}</p>
            <p className="text-[11px]">{result.exampleVi}</p>
          </div>
        </div>
      )}
      {result.guidingQuestionVi && (
        <p className="flex items-start gap-1.5 font-semibold text-[#2F5233]">
          <HelpCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          {result.guidingQuestionVi}
        </p>
      )}
    </div>
  );
}
