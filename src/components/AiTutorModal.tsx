import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Lightbulb,
  Loader2,
  PenTool,
  Send,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import ThuDongAvatar from './ThuDongAvatar';
import type { SpeechSpeed } from '../data/changanData';
import { speakChinese } from '../utils/speech';
import { readApiJson } from '../utils/apiJson';

export interface AiTutorContext {
  mode: 'grammar' | 'writing';
  hskLevel: 1 | 2 | 3 | 4 | 5 | 6;
  topicTitle: string;
  contextSnippet: string;
  starterQuestions: string[];
}

interface TutorExampleItem {
  hanzi: string;
  pinyin: string;
  vi: string;
}

interface TutorApiResponse {
  answerVi: string;
  keyRuleVi: string;
  examples: TutorExampleItem[];
  commonMistakeVi: string;
  followUpQuestions: string[];
  error?: string;
}

interface TutorChatEntry {
  id: string;
  role: 'user' | 'model';
  text: string;
  structured?: TutorApiResponse;
}

interface AiTutorModalProps {
  context: AiTutorContext | null;
  speed: SpeechSpeed;
  onClose: () => void;
}

export default function AiTutorModal({ context, speed, onClose }: AiTutorModalProps) {
  const [entries, setEntries] = useState<TutorChatEntry[]>([]);
  const [question, setQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedQuestion, setLastFailedQuestion] = useState<string | null>(null);
  const [speakingText, setSpeakingText] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setEntries([]);
    setQuestion('');
    setErrorMsg(null);
    setLastFailedQuestion(null);
  }, [context?.mode, context?.topicTitle, context?.contextSnippet]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [entries, isLoading]);

  if (!context) return null;

  const handleSpeak = (hanzi: string) => {
    setSpeakingText(hanzi);
    speakChinese(hanzi, speed, () => setSpeakingText(null));
    window.setTimeout(() => setSpeakingText((prev) => (prev === hanzi ? null : prev)), 2400);
  };

  const askTutor = async (overrideQuestion?: string) => {
    const trimmed = (overrideQuestion ?? question).trim();
    if (!trimmed || isLoading) return;

    const userEntry: TutorChatEntry = {
      id: `q-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const history = entries.slice(-6).map((item) => ({
      role: item.role,
      text: item.text,
    }));

    setEntries((prev) => [...prev, userEntry]);
    if (!overrideQuestion) {
      setQuestion('');
    }
    setErrorMsg(null);
    setLastFailedQuestion(null);
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: context.mode,
          hskLevel: context.hskLevel,
          topicTitle: context.topicTitle,
          contextSnippet: context.contextSnippet,
          question: trimmed,
          history,
        }),
      });

      const data = (await readApiJson(res)) as TutorApiResponse;
      if (!res.ok) {
        throw new Error(data.error || 'Không thể kết nối Gia sư AI lúc này. Vui lòng thử lại.');
      }

      const modelEntry: TutorChatEntry = {
        id: `a-${Date.now()}`,
        role: 'model',
        text: data.answerVi,
        structured: data,
      };
      setEntries((prev) => [...prev, modelEntry]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Không thể kết nối Gia sư AI lúc này. Vui lòng thử lại.';
      setErrorMsg(msg);
      setLastFailedQuestion(trimmed);
      setEntries((prev) => prev.filter((item) => item.id !== userEntry.id));
    } finally {
      setIsLoading(false);
    }
  };

  const latestModelEntry = [...entries].reverse().find((e) => e.role === 'model');
  const quickQuestions =
    latestModelEntry?.structured?.followUpQuestions &&
    latestModelEntry.structured.followUpQuestions.length > 0
      ? latestModelEntry.structured.followUpQuestions
      : context.starterQuestions;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Hỏi Gia Sư AI — ${context.topicTitle}`}
      data-testid="ai-tutor-modal"
      className="fixed inset-0 z-[60] bg-[#1F120A]/65 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[88vh] flex flex-col rounded-2xl bg-[#FAF3E3] border-2 border-[#C88A2E]/80 shadow-2xl overflow-hidden text-[#3B2416]"
      >
        {/* Header */}
        <div className="px-5 py-3.5 bg-[#26170F] text-[#FFF6E5] border-b border-[#C88A2E]/60 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#F5CF76]">
              {context.mode === 'grammar' ? (
                <BookOpen className="w-3.5 h-3.5" />
              ) : (
                <PenTool className="w-3.5 h-3.5" />
              )}
              <span>
                Gia Sư AI Trường An · {context.mode === 'grammar' ? 'Ngữ Pháp' : 'Luyện Viết Chữ Hán'} · HSK {context.hskLevel}
              </span>
            </div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#FFFDF8] mt-0.5 truncate">
              {context.topicTitle}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ Hỏi Gia Sư AI"
            className="w-8 h-8 rounded-lg bg-[#3A2317] hover:bg-[#523221] border border-[#C88A2E]/50 flex items-center justify-center text-[#FFE8B3] shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Context strip */}
        {context.contextSnippet && (
          <div className="px-5 py-2.5 bg-[#F3E5CA]/85 border-b border-[#C88A2E]/35 text-xs text-[#4A301F] leading-relaxed">
            <strong className="text-[#8E2323]">Đang xem:</strong> {context.contextSnippet}
          </div>
        )}

        {/* Chat stream */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3.5 bg-[#FDF9F0]">
          {entries.length === 0 && (
            <div className="rounded-xl bg-[#FAF3E3] border border-[#C88A2E]/45 p-4 space-y-2 text-xs text-[#4A301F]">
              <p className="inline-flex items-center gap-1.5 font-bold text-[#8E2323]">
                <Sparkles className="w-4 h-4" />
                <span>Chào Công tử! Gia Sư AI sẵn sàng giải đáp ngay.</span>
              </p>
              <p className="leading-relaxed">
                {context.mode === 'grammar'
                  ? 'Bạn có thể hỏi cách dùng công thức, so sánh với tiếng Việt, đặt thử câu để Gia sư chấm, hoặc xin thêm ví dụ giao tiếp HSK.'
                  : 'Bạn có thể hỏi mẹo nhớ bộ thủ, thứ tự nét viết dễ nhầm, phân biệt chữ gần giống nhau, hoặc cách sắp xếp trật tự câu chuẩn Hán ngữ.'}
              </p>
            </div>
          )}

          {entries.map((entry) =>
            entry.role === 'user' ? (
              <div key={entry.id} className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#3B2416] text-[#FAF3E3] px-3.5 py-2 text-xs sm:text-sm leading-relaxed">
                  {entry.text}
                </div>
              </div>
            ) : (
              <div
                key={entry.id}
                data-testid="ai-tutor-answer-card"
                className="rounded-2xl rounded-tl-sm bg-[#FFFDF8] border border-[#C88A2E]/60 p-4 shadow-sm space-y-3 text-xs sm:text-[13px] text-[#3B2416]"
              >
                <div className="flex items-center gap-1.5 font-bold text-[#28664B] text-xs">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Gia Sư Trường An giải đáp</span>
                </div>

                <p className="leading-relaxed whitespace-pre-line">{entry.text}</p>

                {entry.structured?.keyRuleVi && (
                  <div className="rounded-xl bg-[#F3E5CA]/80 border border-[#C88A2E]/45 px-3 py-2 flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-[#A46716] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-[#8E2323]">Quy tắc vàng: </span>
                      <span className="text-[#1F120A] font-medium">{entry.structured.keyRuleVi}</span>
                    </div>
                  </div>
                )}

                {entry.structured?.examples && entry.structured.examples.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A5124]">
                      Ví dụ thực tế (bấm để nghe chuẩn zh-CN)
                    </p>
                    {entry.structured.examples.map((ex, idx) => (
                      <button
                        key={`${ex.hanzi}-${idx}`}
                        type="button"
                        onClick={() => handleSpeak(ex.hanzi)}
                        className="w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#FAF3E3] hover:bg-[#EFE0C2] border border-[#C88A2E]/40 transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="font-hanzi text-sm sm:text-base font-bold text-[#1F120A]">
                            {ex.hanzi}
                          </p>
                          <p className="text-[11.5px] font-semibold text-[#2F5233]">{ex.pinyin}</p>
                          <p className="text-[11.5px] text-[#4A301F]">{ex.vi}</p>
                        </div>
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                            speakingText === ex.hanzi
                              ? 'bg-[#B84233] text-[#FFFDF8] border-[#B84233]'
                              : 'bg-[#FFFDF8] text-[#8E2323] border-[#C88A2E]/45'
                          }`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {entry.structured?.commonMistakeVi && (
                  <p className="text-xs text-[#6B2D22] bg-[#FFF2F0] border border-[#B84233]/30 rounded-lg px-3 py-2 leading-relaxed">
                    <strong>Lỗi người Việt hay gặp:</strong> {entry.structured.commonMistakeVi}
                  </p>
                )}
              </div>
            )
          )}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs font-semibold text-[#7A5124] px-1">
              <ThuDongAvatar pose="suynghi" className="h-10 w-10 motion-safe:animate-pulse" />
              <span>Gia sư AI đang soạn câu trả lời...</span>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              data-testid="ai-tutor-error"
              className="rounded-xl bg-[#FFF2F0] border border-[#B84233]/45 px-3.5 py-2.5 text-xs text-[#8E2F23] flex items-start justify-between gap-3"
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
              {lastFailedQuestion && (
                <button
                  type="button"
                  onClick={() => void askTutor(lastFailedQuestion)}
                  className="shrink-0 px-2.5 py-1 rounded-md bg-[#B84233] text-[#FFFDF8] font-semibold cursor-pointer"
                >
                  Thử lại
                </button>
              )}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Starter / Follow-up Quick Question Chips */}
        {quickQuestions.length > 0 && (
          <div className="px-5 pt-2.5 pb-2 bg-[#FAF3E3] border-t border-[#C88A2E]/35">
            <p className="text-[11px] font-bold text-[#7A5124] mb-1.5">
              {entries.length === 0 ? 'Câu hỏi gợi ý (bấm để hỏi ngay):' : 'Hỏi tiếp Gia sư:'}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {quickQuestions.map((q, idx) => (
                <button
                  key={`${q}-${idx}`}
                  type="button"
                  disabled={isLoading}
                  data-testid={`ai-tutor-quick-${idx}`}
                  onClick={() => void askTutor(q)}
                  className="text-left px-3 py-1.5 rounded-lg bg-[#FFFDF8] hover:bg-[#F3E5CA] disabled:opacity-50 border border-[#C88A2E]/55 text-xs font-medium text-[#3B2416] transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void askTutor();
          }}
          className="px-5 py-3 bg-[#F3E5CA]/90 border-t border-[#C88A2E]/45 flex items-center gap-2"
        >
          <input
            type="text"
            data-testid="ai-tutor-input"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            disabled={isLoading}
            maxLength={340}
            placeholder={
              context.mode === 'grammar'
                ? 'Hỏi về ngữ pháp hoặc gõ câu tiếng Trung nhờ Gia sư kiểm tra...'
                : 'Hỏi về bộ thủ, thứ tự nét, mẹo nhớ chữ Hán hoặc trật tự câu...'
            }
            className="flex-1 min-w-0 px-3.5 py-2 rounded-xl bg-[#FFFDF8] border border-[#C88A2E]/60 text-xs sm:text-sm text-[#1F120A] placeholder:text-[#8C6D4F] focus:outline-none focus:ring-2 focus:ring-[#B84233]/35"
          />
          <button
            type="submit"
            data-testid="ai-tutor-send"
            disabled={isLoading || !question.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B84233] hover:bg-[#963124] disabled:opacity-45 text-[#FFFDF8] text-xs sm:text-sm font-bold cursor-pointer disabled:cursor-not-allowed shrink-0"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            <span>Hỏi AI</span>
          </button>
        </form>
      </div>
    </div>
  );
}
