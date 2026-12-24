import { useEffect, useId, useRef, useState } from 'react';
import { BookMarked, Loader2, NotebookPen, Sparkles, Volume2, X } from 'lucide-react';
import type { SpeechSpeed } from '../data/changanData';
import { logActivity } from '../utils/activityLog';
import { readApiJson } from '../utils/apiJson';
import { speakChinese } from '../utils/speech';
import type { MistakeRecord } from '../utils/studioEngine';

type IssueKind = 'ok' | 'grammar' | 'word' | 'character' | 'style';

interface JournalSentence {
  original: string;
  corrected: string;
  pinyin: string;
  kind: IssueKind;
  noteVi: string;
}

interface JournalResult {
  score: number;
  summaryVi: string;
  sentences: JournalSentence[];
  naturalVersion: string;
  naturalPinyin: string;
  naturalVi: string;
  usedFocusWords: string[];
  nextTipVi: string;
}

interface JournalEntry {
  id: string;
  date: string;
  hskLevel: number;
  text: string;
  score: number;
}

interface JournalModalProps {
  isOpen: boolean;
  hskLevel: number;
  episodeId: number;
  episodeTitle: string;
  focusWords: string[];
  speed: SpeechSpeed;
  onClose: () => void;
  onRecordMistake: (entry: Omit<MistakeRecord, 'id' | 'wrongCount'>) => void;
  onEarnReputation?: (delta: number) => void;
}

const DRAFT_KEY = 'truong_an_journal_draft_v1';
const HISTORY_KEY = 'truong_an_journal_history_v1';
const MAX_CHARS = 600;

const KIND_LABEL: Record<IssueKind, { label: string; className: string }> = {
  ok: { label: 'Đúng', className: 'bg-[#5F7A61]/15 text-[#2C422E] border-[#5F7A61]/40' },
  grammar: { label: 'Ngữ pháp', className: 'bg-[#A33325]/10 text-[#8E2323] border-[#A33325]/40' },
  word: { label: 'Dùng từ', className: 'bg-[#C88A2E]/15 text-[#734610] border-[#C88A2E]/50' },
  character: { label: 'Sai chữ', className: 'bg-[#6B4C9A]/10 text-[#4A3270] border-[#6B4C9A]/40' },
  style: { label: 'Chưa tự nhiên', className: 'bg-[#3F7894]/10 text-[#2B5468] border-[#3F7894]/40' },
};

const TOPICS = [
  'Hôm nay ta đã làm gì ở Trường An?',
  'Kể về một người bạn mới quen trong truyện',
  'Món ăn hoặc chén trà ta thích nhất',
  'Kế hoạch của ta cho ngày mai',
];

function loadHistory(): JournalEntry[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    const parsed = raw ? (JSON.parse(raw) as JournalEntry[]) : [];
    return Array.isArray(parsed) ? parsed.slice(0, 20) : [];
  } catch {
    return [];
  }
}

/**
 * "Nhật ký Trường An": the learner writes a few sentences in Chinese and the AI
 * corrects them sentence by sentence, offers a native rewrite, and files real errors
 * into the mistake notebook so later reviews can target them.
 */
export default function JournalModal({
  isOpen,
  hskLevel,
  episodeId,
  episodeTitle,
  focusWords,
  speed,
  onClose,
  onRecordMistake,
  onEarnReputation,
}: JournalModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [topic, setTopic] = useState(TOPICS[0]);
  const [text, setText] = useState(() => {
    try {
      return window.localStorage.getItem(DRAFT_KEY) ?? '';
    } catch {
      return '';
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<JournalResult | null>(null);
  const [history, setHistory] = useState<JournalEntry[]>(() => loadHistory());
  const [savedMistakes, setSavedMistakes] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    try {
      window.localStorage.setItem(DRAFT_KEY, text);
    } catch {
      /* storage full or blocked: the draft simply isn't kept */
    }
  }, [text]);

  const submit = async () => {
    setLoading(true);
    setError('');
    setSavedMistakes(false);
    try {
      const res = await fetch('/api/ai/journal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hskLevel, text, topicVi: topic, focusWords }),
      });
      const data = await readApiJson<JournalResult>(res);
      if (!res.ok) throw new Error(data.error || 'Thầy AI chưa chữa được bài. Vui lòng thử lại.');
      setResult(data);
      const entry: JournalEntry = {
        id: `j-${Date.now()}`,
        date: new Date().toISOString(),
        hskLevel,
        text: text.trim(),
        score: data.score,
      };
      const nextHistory = [entry, ...history].slice(0, 20);
      setHistory(nextHistory);
      try {
        window.localStorage.setItem(HISTORY_KEY, JSON.stringify(nextHistory));
      } catch {
        /* ignore */
      }
      logActivity('journal');
      onEarnReputation?.(data.score >= 80 ? 8 : 4);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Thầy AI chưa chữa được bài. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  const errors = result?.sentences.filter((s) => s.kind !== 'ok' && s.kind !== 'style') ?? [];

  const saveMistakes = () => {
    const course = `HSK ${Math.min(6, Math.max(1, hskLevel))}` as MistakeRecord['course'];
    for (const s of errors) {
      onRecordMistake({
        course,
        chapterId: episodeId,
        chapterTitle: `Nhật ký · ${episodeTitle}`,
        prompt: `Viết lại cho đúng: ${s.original}`,
        wrongOption: s.original,
        correctOption: s.corrected,
        hints: [s.noteVi || KIND_LABEL[s.kind].label, ''],
      });
    }
    setSavedMistakes(true);
  };

  const startNew = () => {
    setResult(null);
    setText('');
    setSavedMistakes(false);
  };

  return (
    <dialog
      ref={dialogRef}
      data-testid="journal-dialog"
      aria-labelledby={titleId}
      onClose={onClose}
      className="ta-native-dialog m-auto w-[calc(100%-1.5rem)] max-w-2xl rounded-2xl border-2 border-[#C88A2E]/75 bg-[#FAF3E3] text-[#1F120A] shadow-2xl p-0 overflow-hidden"
    >
      {isOpen && (
        <div className="flex flex-col max-h-[88dvh]">
          <div className="px-5 py-4 bg-[#F3E5CA]/85 border-b border-[#3B2416]/15 flex items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#992425] uppercase tracking-wider">
                <NotebookPen className="w-3.5 h-3.5" />
                <span>Nhật ký Trường An · HSK {hskLevel} · Thầy AI chữa bài</span>
              </div>
              <h1 id={titleId} className="font-display text-xl sm:text-2xl font-bold text-[#1F120A] mt-0.5">
                Viết vài câu tiếng Trung, thầy AI chữa từng câu
              </h1>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Đóng nhật ký"
              className="shrink-0 w-9 h-9 rounded-lg bg-[#FFFDF8] border border-[#3B2416]/20 flex items-center justify-center hover:bg-[#EFE0C2] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {!result ? (
              <>
                <div>
                  <p className="text-xs font-bold text-[#5C3D24] mb-1.5">Chủ đề gợi ý</p>
                  <div className="flex flex-wrap gap-1.5">
                    {TOPICS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={topic === t}
                        onClick={() => setTopic(t)}
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                          topic === t
                            ? 'bg-[#1F120A] text-[#FFF3D6] border-[#1F120A]'
                            : 'bg-[#FFFDF8] text-[#3B2416] border-[#B87D28]/50 hover:bg-[#F5E8CD]'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {focusWords.length > 0 && (
                  <p className="text-xs text-[#5C3D24]">
                    <span className="font-bold">Thử dùng từ của hồi đang học: </span>
                    <span className="font-hanzi text-sm text-[#8E2323]">{focusWords.join('、')}</span>
                  </p>
                )}

                <label className="block">
                  <span className="sr-only">Bài viết tiếng Trung</span>
                  <textarea
                    data-testid="journal-textarea"
                    value={text}
                    onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS))}
                    rows={6}
                    lang="zh"
                    placeholder="今天我在长安喝茶。我的朋友很好…"
                    className="w-full rounded-xl border border-[#B87D28]/60 bg-[#FFFDF8] p-3 font-hanzi text-base leading-relaxed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A2E]"
                  />
                </label>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-[#7A5A3A] font-mono-tabular">
                    {text.length}/{MAX_CHARS} ký tự · bản nháp tự lưu
                  </span>
                  <button
                    type="button"
                    data-testid="journal-submit-btn"
                    onClick={() => void submit()}
                    disabled={loading || !/[㐀-鿿]/.test(text)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#A33325] hover:bg-[#8E2323] disabled:opacity-50 text-[#FFFDF8] text-sm font-bold cursor-pointer disabled:cursor-not-allowed"
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    {loading ? 'Thầy đang chữa…' : 'Nhờ thầy AI chữa bài'}
                  </button>
                </div>
                {error && <p className="text-xs font-semibold text-[#A33325]">{error}</p>}

                {history.length > 0 && (
                  <div>
                    <p className="text-xs font-bold text-[#5C3D24] mb-1.5 flex items-center gap-1">
                      <BookMarked className="w-3.5 h-3.5" /> Các trang nhật ký trước
                    </p>
                    <ul className="space-y-1">
                      {history.slice(0, 5).map((h) => (
                        <li key={h.id} className="flex items-center gap-2 text-xs">
                          <span className="font-mono-tabular text-[#7A5A3A] shrink-0">
                            {new Date(h.date).toLocaleDateString('vi-VN')}
                          </span>
                          <span className="font-hanzi truncate flex-1">{h.text}</span>
                          <span className="font-mono-tabular font-bold text-[#8E2323] shrink-0">{h.score}đ</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <div data-testid="journal-result" className="space-y-4">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-[#FFFDF8] border border-[#C88A2E]/50">
                  <div className="shrink-0 w-14 h-14 rounded-full bg-[#8E2323] text-[#FFE9C2] flex flex-col items-center justify-center">
                    <span className="font-mono-tabular text-lg font-black leading-none">{result.score}</span>
                    <span className="text-[9px] font-bold">điểm</span>
                  </div>
                  <div className="text-sm leading-relaxed">
                    <p>{result.summaryVi}</p>
                    {result.usedFocusWords.length > 0 && (
                      <p className="mt-1 text-xs text-[#2F5233] font-semibold">
                        Đã dùng từ của hồi: <span className="font-hanzi">{result.usedFocusWords.join('、')}</span>
                      </p>
                    )}
                  </div>
                </div>

                <ol className="space-y-2">
                  {result.sentences.map((s, i) => (
                    <li key={`${i}-${s.original}`} className="p-3 rounded-xl bg-[#FFFDF8] border border-[#3B2416]/15">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-1.5 py-0.5 rounded border text-[10px] font-bold ${KIND_LABEL[s.kind].className}`}>
                          {KIND_LABEL[s.kind].label}
                        </span>
                        <button
                          type="button"
                          aria-label="Nghe câu đã sửa"
                          onClick={() => speakChinese(s.corrected, speed)}
                          className="ml-auto w-7 h-7 rounded-md bg-[#F5E8CD] border border-[#C88A2E]/50 flex items-center justify-center cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5 text-[#A33325]" />
                        </button>
                      </div>
                      {s.kind !== 'ok' && (
                        <p className="font-hanzi text-sm text-[#7A5A3A] line-through decoration-[#A33325]/60">{s.original}</p>
                      )}
                      <p className="font-hanzi text-base text-[#1F120A]">{s.corrected}</p>
                      <p className="text-[11px] text-[#2F5233]">{s.pinyin}</p>
                      {s.noteVi && <p className="mt-1 text-xs text-[#4A2E1A]">{s.noteVi}</p>}
                    </li>
                  ))}
                </ol>

                {result.naturalVersion && (
                  <div className="p-3 rounded-xl bg-[#F5E8CD]/70 border border-[#C88A2E]/50">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-xs font-bold text-[#734610]">Người bản xứ sẽ viết</p>
                      <button
                        type="button"
                        aria-label="Nghe bản viết tự nhiên"
                        onClick={() => speakChinese(result.naturalVersion, speed)}
                        className="ml-auto w-7 h-7 rounded-md bg-[#FFFDF8] border border-[#C88A2E]/50 flex items-center justify-center cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-[#A33325]" />
                      </button>
                    </div>
                    <p className="font-hanzi text-base">{result.naturalVersion}</p>
                    <p className="text-[11px] text-[#2F5233]">{result.naturalPinyin}</p>
                    <p className="text-xs mt-0.5">{result.naturalVi}</p>
                  </div>
                )}

                {result.nextTipVi && (
                  <p className="text-xs text-[#4A2E1A]">
                    <span className="font-bold text-[#8E2323]">Lần sau thử: </span>
                    {result.nextTipVi}
                  </p>
                )}

                <div className="flex flex-wrap gap-2">
                  {errors.length > 0 && (
                    <button
                      type="button"
                      data-testid="journal-save-mistakes-btn"
                      onClick={saveMistakes}
                      disabled={savedMistakes}
                      className="px-3 py-2 rounded-lg bg-[#1F120A] text-[#FFF3D6] text-xs font-bold disabled:opacity-60 cursor-pointer"
                    >
                      {savedMistakes ? `Đã lưu ${errors.length} câu vào Sổ lỗi sai` : `Lưu ${errors.length} câu sai vào Sổ lỗi sai`}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={startNew}
                    className="px-3 py-2 rounded-lg bg-[#FFFDF8] border border-[#B87D28]/60 text-xs font-bold cursor-pointer"
                  >
                    Viết trang mới
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
