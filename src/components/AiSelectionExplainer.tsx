import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { BookmarkPlus, Check, Loader2, RotateCcw, Sparkles, Volume2, X } from 'lucide-react';
import ThuDongAvatar from './ThuDongAvatar';
import type { SpeechSpeed } from '../data/changanData';
import type { SrsHskLevel } from '../data/hskMasterDeck';
import { addCustomSrsCards } from '../utils/customSrsStorage';
import { speakChinese } from '../utils/speech';
import { glazeFor } from '../utils/sancai';
import { readApiJson } from '../utils/apiJson';

interface ExplainWord {
  hanzi: string;
  pinyin: string;
  hanViet: string;
  meaningVi: string;
  hskLevel: number;
}

interface ExplainResult {
  text: string;
  pinyin: string;
  meaningVi: string;
  words: ExplainWord[];
  grammarNoteVi: string;
  exampleHanzi: string;
  examplePinyin: string;
  exampleVi: string;
  memoryTipVi: string;
}

interface AiSelectionExplainerProps {
  hskLevel: number;
  speed: SpeechSpeed;
}

interface Anchor {
  text: string;
  context: string;
  /** Viewport rect of the selection. */
  top: number;
  bottom: number;
  left: number;
  right: number;
}

const CJK_RE = /[㐀-鿿]/;
const MAX_SELECTION = 60;
const clientCache = new Map<string, ExplainResult>();

function readSelection(): Anchor | null {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed || sel.rangeCount === 0) return null;
  const text = sel.toString().replace(/\s+/g, ' ').trim();
  if (!text || text.length > MAX_SELECTION || !CJK_RE.test(text)) return null;

  const range = sel.getRangeAt(0);
  const host =
    range.commonAncestorContainer instanceof Element
      ? range.commonAncestorContainer
      : range.commonAncestorContainer.parentElement;
  if (!host) return null;
  // Never hijack selections inside inputs, editors or the explainer itself.
  if (host.closest('input, textarea, [contenteditable="true"], [data-ai-explainer]')) return null;

  const rect = range.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return null;

  const block = host.closest('p, li, button, h1, h2, h3, h4, blockquote, div') ?? host;
  const context = (block.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 300);

  return {
    text,
    context,
    top: rect.top,
    bottom: rect.bottom,
    left: rect.left,
    right: rect.right,
  };
}

/**
 * "Bôi đen là hiểu": select any Chinese word or sentence anywhere in the app and an
 * "AI giải thích" pill appears; one tap gives pinyin, contextual meaning, a word-by-word
 * breakdown with Hán-Việt, a grammar note and a fresh example, plus "add to flashcards".
 */
export default function AiSelectionExplainer({ hskLevel, speed }: AiSelectionExplainerProps) {
  const [anchor, setAnchor] = useState<Anchor | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<ExplainResult | null>(null);
  const [savedHanzi, setSavedHanzi] = useState<Set<string>>(new Set());
  const debounceRef = useRef<number | null>(null);
  const requestIdRef = useRef(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setAnchor(null);
    setResult(null);
    setError('');
    setLoading(false);
    requestIdRef.current += 1;
  }, []);

  useEffect(() => {
    const onSelectionChange = () => {
      if (open) return;
      if (debounceRef.current) window.clearTimeout(debounceRef.current);
      debounceRef.current = window.setTimeout(() => setAnchor(readSelection()), 260);
    };
    const onScroll = () => {
      if (!open) setAnchor(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('selectionchange', onSelectionChange);
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('selectionchange', onSelectionChange);
      window.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('keydown', onKey);
      if (debounceRef.current) window.clearTimeout(debounceRef.current);
    };
  }, [open, close]);

  // Click outside the card closes it.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) close();
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, close]);

  const explain = useCallback(
    async (target: Anchor) => {
      const cacheKey = `${hskLevel}:${target.text}:${target.context.slice(0, 80)}`;
      setOpen(true);
      setError('');
      const cached = clientCache.get(cacheKey);
      if (cached) {
        setResult(cached);
        return;
      }
      setResult(null);
      setLoading(true);
      const reqId = ++requestIdRef.current;
      try {
        const res = await fetch('/api/ai/explain-text', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: target.text, context: target.context, hskLevel }),
        });
        const data = (await readApiJson(res)) as Partial<ExplainResult> & {
          error?: string;
        };
        if (reqId !== requestIdRef.current) return;
        if (!res.ok || !data.meaningVi) {
          throw new Error(data.error || 'AI chưa giải thích được đoạn này. Bạn thử lại nhé.');
        }
        const clean = data as ExplainResult;
        clientCache.set(cacheKey, clean);
        setResult(clean);
      } catch (err) {
        if (reqId !== requestIdRef.current) return;
        setError(err instanceof Error ? err.message : 'Không kết nối được AI.');
      } finally {
        if (reqId === requestIdRef.current) setLoading(false);
      }
    },
    [hskLevel]
  );

  const handleSave = (word: ExplainWord) => {
    addCustomSrsCards([
      {
        id: `explain-${word.hanzi}`,
        hanzi: word.hanzi,
        pinyin: word.pinyin,
        meaning: word.meaningVi,
        tip: word.hanViet ? `Hán-Việt: ${word.hanViet}` : '',
        topic: 'Bôi đen hỏi AI',
        tier: 'story',
        hskLevel: (word.hskLevel >= 1 && word.hskLevel <= 6 ? word.hskLevel : hskLevel) as SrsHskLevel,
        hoiNumber: 1,
        arcName: 'Từ tự tra',
      },
    ]);
    setSavedHanzi((prev) => new Set(prev).add(word.hanzi));
  };

  if (!anchor) return null;

  const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 768;
  const isNarrow = vw < 640;
  const pillLeft = Math.min(Math.max(8, (anchor.left + anchor.right) / 2 - 70), vw - 150);
  // On phones the OS copy/paste menu sits above the selection, so go below it.
  const pillTop = !isNarrow && anchor.top > 56 ? anchor.top - 44 : anchor.bottom + 10;

  if (!open) {
    return (
      <button
        type="button"
        data-ai-explainer
        data-testid="ai-explain-pill"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => explain(anchor)}
        style={{ position: 'fixed', left: pillLeft, top: pillTop, zIndex: 80 }}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2B1A12] text-[#FFE3A3] text-xs font-bold border border-[#D4A84F] shadow-[0_8px_22px_rgba(20,10,5,0.35)] hover:bg-[#992425] hover:text-white cursor-pointer"
      >
        <Sparkles className="w-3.5 h-3.5" />
        AI giải thích
      </button>
    );
  }

  const cardWidth = Math.min(400, vw - 16);
  const cardStyle: CSSProperties = isNarrow
    ? { position: 'fixed', left: 8, right: 8, bottom: 8, zIndex: 80, maxHeight: '72vh' }
    : {
        position: 'fixed',
        width: cardWidth,
        left: Math.min(Math.max(8, anchor.left), vw - cardWidth - 8),
        ...(anchor.bottom + 360 < vh
          ? { top: anchor.bottom + 10 }
          : { bottom: Math.max(8, vh - anchor.top + 10) }),
        zIndex: 80,
        maxHeight: '70vh',
      };

  return (
    <div
      ref={cardRef}
      data-ai-explainer
      data-testid="ai-explain-card"
      role="dialog"
      aria-label={`AI giải thích ${anchor.text}`}
      style={cardStyle}
      className="overflow-y-auto rounded-2xl bg-[#FFFBF2] border-2 border-[#C89F56] shadow-[0_18px_44px_rgba(30,16,8,0.35)] text-[#2B1A12]"
    >
      <div className="sticky top-0 flex items-start justify-between gap-2 px-4 pt-3 pb-2 bg-[#FFFBF2] border-b border-[#E8D3A8]">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#992425] uppercase tracking-wide">
            <Sparkles className="w-3.5 h-3.5" /> Bôi đen là hiểu · AI
          </div>
          <div className="font-hanzi text-2xl leading-tight break-words">{anchor.text}</div>
          {result?.pinyin && <div className="text-sm text-[#2F6B4F] font-medium">{result.pinyin}</div>}
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => speakChinese(anchor.text, speed)}
            aria-label="Nghe phát âm"
            className="w-8 h-8 rounded-lg bg-[#F3E4C4] hover:bg-[#EAD3A3] flex items-center justify-center cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={close}
            aria-label="Đóng"
            className="w-8 h-8 rounded-lg hover:bg-[#F3E4C4] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="px-4 py-3 space-y-3 text-sm">
        {loading && (
          <div className="flex items-center gap-2 text-[#5C4938]">
            <ThuDongAvatar pose="suynghi" className="h-10 w-10 motion-safe:animate-pulse" /> Gia sư AI đang soi từng chữ…
          </div>
        )}

        {error && (
          <div className="rounded-lg bg-[#FCE8E4] border border-[#E7A99B] px-3 py-2 text-[#7A1F17]">
            <p>{error}</p>
            <button
              type="button"
              onClick={() => explain(anchor)}
              className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold underline cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Thử lại
            </button>
          </div>
        )}

        {result && (
          <>
            <p className="text-[15px] font-semibold leading-snug">{result.meaningVi}</p>

            {result.words.length > 0 && (
              <ul className="space-y-1.5">
                {result.words.map((w) => {
                  const saved = savedHanzi.has(w.hanzi);
                  return (
                    <li
                      key={w.hanzi}
                      className="flex items-center gap-2 rounded-lg bg-[#F8EEDB] px-2.5 py-1.5"
                    >
                      <span className="font-hanzi text-lg leading-none">{w.hanzi}</span>
                      <span className="min-w-0 flex-1 leading-tight">
                        <span className="text-[#2F6B4F] font-medium">{w.pinyin}</span>
                        {w.hanViet && <span className="text-[#8A6A3E]"> · {w.hanViet}</span>}
                        <span className="block text-[#3D2A1E]">{w.meaningVi}</span>
                      </span>
                      {w.hskLevel > 0 && (
                        <span
                          className="text-[10px] font-bold border rounded px-1"
                          style={{ color: glazeFor(w.hskLevel).ink, background: glazeFor(w.hskLevel).light, borderColor: glazeFor(w.hskLevel).base }}
                          title={`Men tam thái ${glazeFor(w.hskLevel).name}`}
                        >
                          HSK{w.hskLevel}
                        </span>
                      )}
                      <button
                        type="button"
                        disabled={saved}
                        onClick={() => handleSave(w)}
                        aria-label={saved ? 'Đã thêm vào thẻ nhớ' : `Thêm ${w.hanzi} vào thẻ nhớ`}
                        title={saved ? 'Đã thêm vào Thẻ Nhớ SRS' : 'Thêm vào Thẻ Nhớ SRS'}
                        className="w-7 h-7 rounded-md flex items-center justify-center text-[#2B1A12] hover:bg-[#EAD3A3] disabled:text-[#2F6B4F] cursor-pointer disabled:cursor-default"
                      >
                        {saved ? <Check className="w-4 h-4" /> : <BookmarkPlus className="w-4 h-4" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            {result.grammarNoteVi && (
              <p className="rounded-lg border-l-4 border-[#C89F56] bg-[#FFF5E0] px-3 py-2">
                <span className="font-bold">Ngữ pháp: </span>
                {result.grammarNoteVi}
              </p>
            )}

            {result.exampleHanzi && (
              <div className="rounded-lg bg-[#2B1A12] text-[#FFF3D6] px-3 py-2">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-hanzi text-base">{result.exampleHanzi}</span>
                  <button
                    type="button"
                    onClick={() => speakChinese(result.exampleHanzi, speed)}
                    aria-label="Nghe câu ví dụ"
                    className="shrink-0 w-7 h-7 rounded-md hover:bg-[#4A2D1B] flex items-center justify-center cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4 text-[#FFD166]" />
                  </button>
                </div>
                <div className="text-xs text-[#B9E0C6]">{result.examplePinyin}</div>
                <div className="text-xs text-[#F1DDB4]">{result.exampleVi}</div>
              </div>
            )}

            {result.memoryTipVi && (
              <p className="text-xs text-[#5C4938]">
                <span className="font-bold text-[#992425]">Mẹo nhớ: </span>
                {result.memoryTipVi}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
