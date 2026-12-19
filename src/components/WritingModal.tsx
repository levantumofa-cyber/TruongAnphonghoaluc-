import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  PenTool,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { ancientSfx } from '../utils/ancientSound';
import type { SpeechSpeed } from '../data/changanData';
import { HANZI_ORIGINS, type HanziOriginEntry } from '../data/hanziOrigins';
import { getHanziOriginByText } from '../utils/learningEngine';
import { speakChinese } from '../utils/speech';
import AiTutorModal, { type AiTutorContext } from './AiTutorModal';
import HanziOriginArt from './HanziOriginArt';
import { readApiJson } from '../utils/apiJson';

interface WritingModalProps {
  initialText: string | null;
  speed: SpeechSpeed;
  onClose: () => void;
}

interface HandwritingGradeResult {
  overallScore: number;
  strokeAccuracyScore: number;
  balanceScore: number;
  recognizedChar: string;
  verdict: 'excellent' | 'good' | 'needs_work';
  feedbackVi: string;
  radicalNotes: string[];
  nextTryTipVi: string;
}

function captureMiZiGePngBase64(drawCanvas: HTMLCanvasElement): string | null {
  if (typeof document === 'undefined') return null;
  const off = document.createElement('canvas');
  off.width = drawCanvas.width;
  off.height = drawCanvas.height;
  const ctx = off.getContext('2d');
  if (!ctx) return null;

  // Warm parchment background matching Mễ Tự Cách square
  ctx.fillStyle = '#FDF9F0';
  ctx.fillRect(0, 0, off.width, off.height);

  // Subtle dashed Mễ Tự Cách reference lines so vision model perceives centering & quadrants
  ctx.save();
  ctx.strokeStyle = 'rgba(184, 66, 51, 0.35)';
  ctx.lineWidth = 1.2;
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(off.width / 2, 0);
  ctx.lineTo(off.width / 2, off.height);
  ctx.moveTo(0, off.height / 2);
  ctx.lineTo(off.width, off.height / 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(184, 66, 51, 0.22)';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(off.width, off.height);
  ctx.moveTo(off.width, 0);
  ctx.lineTo(0, off.height);
  ctx.stroke();
  ctx.restore();

  // Composite learner's dark ink strokes cleanly on top
  ctx.drawImage(drawCanvas, 0, 0);
  return off.toDataURL('image/png');
}

export default function WritingModal({ initialText, speed, onClose }: WritingModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  const [selectedChar, setSelectedChar] = useState<string>('茶');
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  const [highlightedPartId, setHighlightedPartId] = useState<string | null>(null);
  const [showGuide, setShowGuide] = useState(true);
  const [strokeCount, setStrokeCount] = useState(0);
  const [animStep, setAnimStep] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [tutorContext, setTutorContext] = useState<AiTutorContext | null>(null);
  const [isGradingHandwriting, setIsGradingHandwriting] = useState(false);
  const [handwritingResult, setHandwritingResult] = useState<HandwritingGradeResult | null>(null);
  const [handwritingError, setHandwritingError] = useState<string | null>(null);

  const entry: HanziOriginEntry = getHanziOriginByText(selectedChar);

  // Sync whenever opened from a scene or top nav
  useEffect(() => {
    if (!initialText) return;
    const matched = getHanziOriginByText(initialText);
    setSelectedChar(matched.char);
    setStage(0);
    setHighlightedPartId(null);
    setStrokeCount(0);
    setAnimStep(matched.svgPaths.length);
    setIsAnimating(false);
    setHandwritingResult(null);
    setHandwritingError(null);
  }, [initialText]);

  useEffect(() => {
    if (!initialText || tutorContext) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [initialText, tutorContext, onClose]);

  // Reset canvas state when switching character
  const handleSelectCharacter = (char: string) => {
    const matched = getHanziOriginByText(char);
    setSelectedChar(matched.char);
    setStage(0);
    setHighlightedPartId(null);
    setStrokeCount(0);
    setAnimStep(matched.svgPaths.length);
    setIsAnimating(false);
    setHandwritingResult(null);
    setHandwritingError(null);
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  useEffect(() => {
    if (!isAnimating) return;
    if (animStep >= entry.svgPaths.length) {
      setIsAnimating(false);
      return;
    }
    const id = window.setTimeout(() => {
      setAnimStep((prev) => prev + 1);
    }, 440);
    return () => window.clearTimeout(id);
  }, [entry, isAnimating, animStep]);

  if (!initialText) return null;

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getPoint(e);
    ctx.strokeStyle = '#3B2416';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const pt = getPoint(e);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    try {
      canvasRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer already released
    }
    setStrokeCount((prev) => prev + 1);
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    setStrokeCount(0);
    setHandwritingResult(null);
    setHandwritingError(null);
  };

  const handleGradeHandwriting = async () => {
    const canvas = canvasRef.current;
    if (!canvas || strokeCount === 0) {
      setHandwritingError('Hãy viết chữ vào ô Mễ Tự Cách trước khi bấm Chấm nét AI nhé.');
      return;
    }

    const dataUrl = captureMiZiGePngBase64(canvas);
    if (!dataUrl) {
      setHandwritingError('Không chụp được nét chữ trên khung vẽ. Vui lòng thử lại.');
      return;
    }

    setIsGradingHandwriting(true);
    setHandwritingError(null);

    try {
      const res = await fetch('/api/ai/handwriting', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetChar: entry.char,
          targetPinyin: entry.pinyin,
          meaningVi: entry.meaning,
          expectedRadicals: entry.parts
            .map((p) => `${p.symbol} (${p.vietnameseName})`)
            .join(', '),
          expectedStrokesCount: entry.strokes.length,
          drawnStrokeCount: strokeCount,
          imageBase64: dataUrl,
          imageMimeType: 'image/png',
        }),
      });
      const data = (await readApiJson(res)) as HandwritingGradeResult & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Không thể chấm nét viết lúc này. Vui lòng thử lại.');
      }
      setHandwritingResult(data);
      ancientSfx.playChime(data.overallScore >= 75);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Không thể chấm nét viết AI lúc này. Vui lòng thử lại.';
      setHandwritingError(msg);
    } finally {
      setIsGradingHandwriting(false);
    }
  };

  const handleAnimateStrokes = () => {
    setAnimStep(0);
    setIsAnimating(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Học nguồn gốc hình tượng và luyện viết chữ ${entry.char}`}
      className="fixed inset-0 z-50 bg-[#24150C]/68 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4"
    >
      <div className="w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-[#FAF3E3] border border-[#C88A2E]/75 shadow-2xl overflow-hidden text-[#3B2416]">
        {/* Header + Character Picker */}
        <div className="px-5 sm:px-6 pt-4 pb-3.5 border-b border-[#3B2416]/12 bg-[#F3E5CA]/75">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold">
                Giải Mã Hình Tượng Chữ Hán Xuyên Không
              </h3>
              <p className="text-xs text-[#6B4C35] mt-0.5">
                Nhìn hình vẽ nguồn gốc dễ thương để hiểu vì sao có chữ ấy, rồi tự tay tập viết vào ô Mễ Tự Cách
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng khung học chữ Hán"
              className="w-9 h-9 rounded-lg bg-[#FAF3E3] hover:bg-[#EBD5AE] border border-[#3B2416]/15 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* 6 Core Characters Strip */}
          <div
            className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-0.5"
            role="tablist"
            aria-label="Chọn chữ Hán để khám phá nguồn gốc"
          >
            {HANZI_ORIGINS.map((item) => {
              const isSelected = item.char === entry.char;
              return (
                <button
                  key={item.char}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectCharacter(item.char)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    isSelected
                      ? 'bg-[#3B2416] text-[#FAF3E3] border-[#3B2416]'
                      : 'bg-[#FAF3E3] text-[#3B2416] border-[#3B2416]/12 hover:border-[#C88A2E]'
                  }`}
                >
                  <span className="font-hanzi text-base font-bold">{item.char}</span>
                  <span className={isSelected ? 'text-[#F3E5CA]' : 'text-[#6B4C35]'}>
                    {item.meaning.split('·')[0].trim()}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Studio Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {/* 3-Step Etymology & Writing Progress Switcher */}
          <div className="mb-5 grid grid-cols-3 gap-2">
            {(
              [
                { idx: 0 as const, label: '1. Hình tượng ban đầu' },
                { idx: 1 as const, label: '2. Biến hóa thành chữ' },
                { idx: 2 as const, label: '3. Tập viết Mễ Tự Cách' },
              ] as const
            ).map((step) => {
              const active = stage === step.idx;
              return (
                <button
                  key={step.idx}
                  type="button"
                  onClick={() => setStage(step.idx)}
                  className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition-colors text-center cursor-pointer ${
                    active
                      ? 'bg-[#B84233] text-[#FAF3E3] border-[#B84233]'
                      : 'bg-[#F3E5CA]/75 text-[#6B4C35] border-[#3B2416]/12 hover:text-[#3B2416]'
                  }`}
                >
                  {step.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* LEFT COLUMN: Pictorial Origin Illustration (Stage 0-1) OR Mễ Tự Cách Canvas (Stage 2) */}
            <div className="md:col-span-5 flex flex-col items-center">
              {stage < 2 ? (
                <>
                  <HanziOriginArt
                    entry={entry}
                    stage={stage}
                    highlightedPartId={highlightedPartId}
                  />
                  <div className="mt-3 w-full max-w-[270px] flex items-center justify-between gap-2 text-xs text-[#6B4C35]">
                    <span>Chạm bộ thủ bên phải để soi hình</span>
                    <button
                      type="button"
                      onClick={() => setStage(stage === 0 ? 1 : 2)}
                      className="inline-flex items-center gap-1 font-semibold text-[#B84233] hover:text-[#8E2F23] cursor-pointer whitespace-nowrap"
                    >
                      <span>{stage === 0 ? 'Xem biến hóa' : 'Tập viết'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="relative w-full max-w-[272px] aspect-square sm:w-[272px] sm:h-[272px] rounded-2xl bg-[#FDF9F0] border-2 border-[#B84233]/60 overflow-hidden shadow-inner touch-none select-none">
                    {/* Mễ Tự Cách Grid + Animated Stroke Order */}
                    <svg
                      viewBox="0 0 100 100"
                      className="pointer-events-none absolute inset-0 w-full h-full"
                      aria-hidden="true"
                    >
                      <line x1="50" y1="0" x2="50" y2="100" stroke="#B84233" strokeWidth="0.6" strokeDasharray="3 3" strokeOpacity="0.4" />
                      <line x1="0" y1="50" x2="100" y2="50" stroke="#B84233" strokeWidth="0.6" strokeDasharray="3 3" strokeOpacity="0.4" />
                      <line x1="0" y1="0" x2="100" y2="100" stroke="#B84233" strokeWidth="0.5" strokeDasharray="3 3" strokeOpacity="0.28" />
                      <line x1="100" y1="0" x2="0" y2="100" stroke="#B84233" strokeWidth="0.5" strokeDasharray="3 3" strokeOpacity="0.28" />

                      {showGuide &&
                        entry.svgPaths.map((d, idx) => (
                          <path
                            key={idx}
                            d={d}
                            fill="none"
                            stroke={idx < animStep ? '#C88A2E' : '#3B2416'}
                            strokeOpacity={idx < animStep ? 0.55 : 0.14}
                            strokeWidth="5.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        ))}
                    </svg>

                    <canvas
                      ref={canvasRef}
                      width={272}
                      height={272}
                      data-testid="writing-canvas"
                      onPointerDown={handlePointerDown}
                      onPointerMove={handlePointerMove}
                      onPointerUp={handlePointerUp}
                      onPointerLeave={handlePointerUp}
                      className="relative z-10 w-full h-full cursor-crosshair touch-none select-none"
                    />
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={handleAnimateStrokes}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C88A2E] hover:bg-[#AE7522] text-[#FAF3E3] text-xs font-semibold cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Chạy nét mẫu</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowGuide((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3E5CA] hover:bg-[#E7D1A9] text-[#3B2416] text-xs font-medium cursor-pointer"
                    >
                      {showGuide ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{showGuide ? 'Ẩn chữ mờ' : 'Hiện chữ mờ'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleClear}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3E5CA] hover:bg-[#E7D1A9] text-[#3B2416] text-xs font-medium cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Xóa</span>
                    </button>

                    <button
                      type="button"
                      data-testid="writing-grade-ai-btn"
                      disabled={isGradingHandwriting}
                      onClick={handleGradeHandwriting}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#B84233] hover:bg-[#963124] disabled:opacity-60 text-[#FFFDF8] text-xs font-bold shadow-xs cursor-pointer"
                    >
                      {isGradingHandwriting ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5" />
                      )}
                      <span>{isGradingHandwriting ? 'Đang soi nét...' : 'Chấm nét AI'}</span>
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-[#6B4C35] font-mono-tabular">
                    Số nét đã vẽ: {strokeCount} / {entry.strokes.length} nét chuẩn
                  </p>
                </>
              )}
            </div>

            {/* RIGHT COLUMN: Cute Time-Travel Origin Story + Radical Breakdown + Stroke Guide */}
            <div className="md:col-span-7 space-y-4">
              {/* Character Title & Audio */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#3B2416]/12">
                <div className="flex items-baseline gap-3">
                  <span
                    data-testid="hanzi-origin-char"
                    className="font-hanzi text-5xl font-bold text-[#3B2416]"
                  >
                    {entry.char}
                  </span>
                  <div>
                    <p className="text-lg font-semibold text-[#3B2416]">
                      {entry.pinyin} · <span className="text-[#B84233]">{entry.meaning}</span>
                    </p>
                    <p className="text-xs text-[#6B4C35]">{entry.tagline}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    data-testid="writing-modal-ask-ai-btn"
                    onClick={() =>
                      setTutorContext({
                        mode: 'writing',
                        hskLevel: 1,
                        topicTitle: `Luyện Viết & Chiết Tự Chữ "${entry.char}" (${entry.pinyin})`,
                        contextSnippet: `Nghĩa: ${entry.meaning}. Bộ thủ: ${entry.parts
                          .map((p) => `${p.symbol} (${p.vietnameseName})`)
                          .join(', ')}. Thứ tự nét (${entry.strokes.length} nét): ${entry.strokes.join(' → ')}.`,
                        starterQuestions: [
                          `Mẹo nhớ nhanh bộ thủ và thứ tự ${entry.strokes.length} nét của chữ "${entry.char}"?`,
                          `Có chữ Hán nào gần giống chữ "${entry.char}" mà người học hay viết nhầm không?`,
                          `Cho 2 câu ví dụ HSK dùng chữ "${entry.char}" dễ nhớ nhất.`,
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#B84233] hover:bg-[#963124] text-[#FFFDF8] text-xs font-bold shadow-sm transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Hỏi Gia Sư AI</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => speakChinese(entry.word, speed)}
                    aria-label={`Nghe phát âm ${entry.word}`}
                    className="w-10 h-10 rounded-full bg-[#5F7A61] hover:bg-[#4D664F] text-[#FAF3E3] flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Time-Travel Origin Story */}
              <div className="rounded-xl bg-[#FDF9F0] border border-[#C88A2E]/45 p-4 space-y-1.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B84233]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Góc Xuyên Không · Vì sao có chữ "{entry.char}"?</span>
                </p>
                <p className="text-sm text-[#3B2416] leading-relaxed">{entry.timeTravelStory}</p>
                <p className="text-xs text-[#6B4C35] leading-relaxed pt-1">
                  {entry.visualExplanation}
                </p>
              </div>

              {/* Interactive Color-Coded Pictorial Radicals */}
              {stage < 2 ? (
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#6B4C35]">
                    Chạm từng bộ phận hình tượng để làm nổi bật trên tranh:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {entry.parts.map((part) => {
                      const isFocused = highlightedPartId === part.id;
                      return (
                        <button
                          key={part.id}
                          type="button"
                          onClick={() =>
                            setHighlightedPartId((prev) => (prev === part.id ? null : part.id))
                          }
                          onMouseEnter={() => setHighlightedPartId(part.id)}
                          onMouseLeave={() => setHighlightedPartId(null)}
                          className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                            isFocused
                              ? 'bg-[#F3E5CA] border-[#B84233]'
                              : 'bg-[#FDF9F0] border-[#3B2416]/12 hover:border-[#C88A2E]'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className="font-hanzi text-xl font-bold"
                              style={{ color: part.color }}
                            >
                              {part.symbol}
                            </span>
                            <span className="text-xs font-semibold text-[#3B2416]">
                              {part.vietnameseName}
                            </span>
                          </div>
                          <p className="text-xs text-[#6B4C35] mt-1 leading-relaxed">
                            {part.meaningCue}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setStage(stage === 0 ? 1 : 0)}
                      className="px-3.5 py-2 rounded-lg bg-[#F3E5CA] hover:bg-[#E7D1A9] text-[#3B2416] text-xs font-semibold cursor-pointer"
                    >
                      {stage === 0 ? 'Chồng nét chữ Hán lên hình' : 'Xem lại tranh cổ nguyên bản'}
                    </button>

                    <button
                      type="button"
                      onClick={() => setStage(2)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#B84233] hover:bg-[#9E3527] text-[#FAF3E3] text-xs sm:text-sm font-semibold cursor-pointer"
                    >
                      <PenTool className="w-4 h-4" />
                      <span>Tập viết chữ "{entry.char}" ngay</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-[#6B4C35]">
                      Thứ tự {entry.strokes.length} nét chuẩn của chữ "{entry.char}"
                    </p>
                    <button
                      type="button"
                      onClick={() => setStage(0)}
                      className="text-xs font-semibold text-[#B84233] underline underline-offset-4 cursor-pointer"
                    >
                      Xem lại hình tượng
                    </button>
                  </div>

                  <ol className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-xs text-[#3B2416]">
                    {entry.strokes.map((stroke, idx) => (
                      <li
                        key={idx}
                        className={`px-2.5 py-1.5 rounded-md border ${
                          idx < animStep
                            ? 'bg-[#F3E5CA] border-[#C88A2E]/50 font-medium'
                            : 'bg-[#FDF9F0] border-[#3B2416]/10 text-[#6B4C35]'
                        }`}
                      >
                        <span className="font-mono-tabular mr-1.5 text-[#8A5A20]">{idx + 1}.</span>
                        {stroke}
                      </li>
                    ))}
                  </ol>

                  {handwritingError && (
                    <div
                      role="alert"
                      className="rounded-xl bg-[#FFF2F0] border border-[#B84233]/45 px-3 py-2.5 text-xs text-[#8E2F23] flex items-start justify-between gap-2"
                    >
                      <div className="flex items-start gap-1.5">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{handwritingError}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setHandwritingError(null)}
                        aria-label="Đóng lỗi chấm nét"
                        className="p-0.5 text-[#8E2F23] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {handwritingResult && (
                    <div
                      data-testid="writing-ai-feedback"
                      className="rounded-xl bg-[#FFFDF8] border border-[#C88A2E]/65 p-3.5 shadow-sm space-y-2 text-xs text-[#3B2416]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-mono-tabular font-bold ${
                              handwritingResult.overallScore >= 85
                                ? 'bg-[#28664B] text-[#FFFDF8]'
                                : handwritingResult.overallScore >= 65
                                  ? 'bg-[#A46716] text-[#FFFDF8]'
                                  : 'bg-[#A33325] text-[#FFFDF8]'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{handwritingResult.overallScore}/100</span>
                          </span>
                          <span className="font-bold text-[#1F120A]">
                            {handwritingResult.verdict === 'excellent'
                              ? 'Bút pháp đẹp chuẩn mực!'
                              : handwritingResult.verdict === 'good'
                                ? 'Khá vững nét · Chỉnh nhẹ cân đối'
                                : 'Cần luyện lại cấu trúc nét'}
                          </span>
                        </div>
                        <span className="font-mono-tabular text-[11px] text-[#6B4C35]">
                          Nét {handwritingResult.strokeAccuracyScore} · Cân đối {handwritingResult.balanceScore}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 rounded-lg bg-[#FAF3E3] px-2.5 py-1.5 border border-[#C88A2E]/35">
                        <span>
                          Thầy đồ AI nhận diện chữ bạn viết:{' '}
                          <strong className="font-hanzi text-base text-[#992425]">
                            {handwritingResult.recognizedChar}
                          </strong>
                        </span>
                        <button
                          type="button"
                          onClick={handleClear}
                          className="text-[11px] font-bold text-[#B84233] hover:underline cursor-pointer"
                        >
                          Xóa & viết lại
                        </button>
                      </div>

                      <p className="leading-relaxed text-[#1F120A]">{handwritingResult.feedbackVi}</p>

                      {handwritingResult.radicalNotes.length > 0 && (
                        <ul className="space-y-1 text-[11.5px] text-[#4A301F] list-disc pl-4">
                          {handwritingResult.radicalNotes.map((note, idx) => (
                            <li key={idx}>{note}</li>
                          ))}
                        </ul>
                      )}

                      <p className="text-[11.5px] pt-1 border-t border-[#C88A2E]/25 text-[#28664B]">
                        <strong>Mẹo viết đẹp lần tới:</strong> {handwritingResult.nextTryTipVi}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <AiTutorModal
        context={tutorContext}
        speed={speed}
        onClose={() => setTutorContext(null)}
      />
    </div>
  );
}
