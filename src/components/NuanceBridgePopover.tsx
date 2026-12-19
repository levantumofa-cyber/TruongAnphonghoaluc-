import { useEffect, useId, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Languages,
  Loader2,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import type { SpeechSpeed } from '../data/changanData';
import { speakChinese } from '../utils/speech';
import { readApiJson } from '../utils/apiJson';

export interface NuanceBridgeTarget {
  hanzi: string;
  pinyin?: string;
  vi?: string;
  hskLevel: 1 | 2 | 3 | 4 | 5 | 6;
  speaker?: string;
}

interface HanVietItem {
  hanzi: string;
  pinyin: string;
  hanViet: string;
  meaningVi: string;
  memoryTipVi: string;
}

interface NuanceBridgeResult {
  registerLevel: 'modern_everyday' | 'semi_formal' | 'classical_period';
  registerLabelVi: string;
  registerWarningVi: string;
  modernHanzi: string;
  modernPinyin: string;
  modernVi: string;
  modernUsageNoteVi: string;
  hanVietItems: HanVietItem[];
  realLifeTipVi: string;
}

const clientCache = new Map<string, NuanceBridgeResult>();

export function NuanceBridgeButton({
  onClick,
  compact = false,
}: {
  onClick: () => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      data-testid="nuance-bridge-btn"
      onClick={onClick}
      title="Soi cách nói đời thực hiện đại & âm Hán-Việt cho câu thoại này"
      className={`inline-flex items-center gap-1 rounded-lg border border-[#22577A]/45 bg-[#EAF3F8] hover:bg-[#D5E7F2] text-[#163B54] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
        compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1.5 text-xs'
      }`}
    >
      <Languages className="w-3.5 h-3.5 text-[#22577A] shrink-0" />
      <span>{compact ? 'Đời thực & Hán-Việt' : 'Cổ ↔ Hiện đại & Hán-Việt'}</span>
    </button>
  );
}

export function NuanceBridgeModal({
  target,
  speed,
  onClose,
}: {
  target: NuanceBridgeTarget | null;
  speed: SpeechSpeed;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<NuanceBridgeResult | null>(null);

  // Manage native modal <dialog> open/close + pointer light-dismiss fallback (Modern Web Guidance)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (target) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [target]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  useEffect(() => {
    if (!target) return;
    const key = `${target.hskLevel}:${target.hanzi}`;
    const hit = clientCache.get(key);
    if (hit) {
      setResult(hit);
      setError(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);
    setResult(null);

    fetch('/api/ai/nuance-bridge', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(target),
    })
      .then(async (res) => {
        const data = (await readApiJson(res)) as NuanceBridgeResult & { error?: string };
        if (!res.ok) {
          throw new Error(data.error || 'Không thể phân tích sắc thái cổ phong lúc này.');
        }
        return data;
      })
      .then((data) => {
        if (cancelled) return;
        clientCache.set(key, data);
        setResult(data);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Lỗi kết nối phân tích câu thoại.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [target]);

  const registerBadgeStyle =
    result?.registerLevel === 'modern_everyday'
      ? 'bg-[#ECF6F0] text-[#1E4F3A] border-[#28664B]/45'
      : result?.registerLevel === 'classical_period'
        ? 'bg-[#FFF0EC] text-[#8E2323] border-[#B84233]/45'
        : 'bg-[#FFF7E6] text-[#7A4A10] border-[#C88A2E]/55';

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      className="ta-native-dialog m-auto w-[calc(100%-1.5rem)] max-w-2xl rounded-2xl border-2 border-[#C88A2E]/75 bg-[#FAF3E3] text-[#1F120A] shadow-2xl p-0 overflow-hidden"
    >
      {target && (
        <div className="flex flex-col max-h-[88dvh]">
          <div className="px-5 py-4 bg-[#F3E5CA]/85 border-b border-[#3B2416]/15 flex items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#22577A] uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Cầu Nối Cổ Phong ↔ Đời Thực & Âm Hán-Việt</span>
              </div>
              <h1 id={titleId} className="font-display text-xl sm:text-2xl font-bold text-[#1F120A] mt-0.5">
                Phân Tích Sắc Thái & Ghi Nhớ Nhanh
              </h1>
            </div>
            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              aria-label="Đóng bảng phân tích"
              className="w-9 h-9 rounded-lg bg-[#FFFDF8] hover:bg-[#EBD5AE] border border-[#3B2416]/15 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
            {/* Original Story Line */}
            <div className="rounded-xl bg-[#FFFDF8] border border-[#C88A2E]/45 p-3.5 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-[#8A5A20] uppercase tracking-wider">
                  Câu trong truyện {target.speaker ? `(${target.speaker})` : ''} · HSK {target.hskLevel}
                </span>
                <button
                  type="button"
                  onClick={() => speakChinese(target.hanzi, speed)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F3E5CA] hover:bg-[#E4CCA1] text-[11px] font-bold text-[#1F120A] cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5 text-[#992425]" />
                  <span>Nghe</span>
                </button>
              </div>
              <p className="font-hanzi text-lg font-bold text-[#1F120A]">{target.hanzi}</p>
              {target.pinyin && <p className="text-xs font-semibold text-[#28664B]">{target.pinyin}</p>}
              {target.vi && <p className="text-xs text-[#4A301F]">{target.vi}</p>}
            </div>

            {loading && (
              <div className="py-8 flex flex-col items-center justify-center gap-2 text-xs font-semibold text-[#5C3D24]">
                <Loader2 className="w-5 h-5 animate-spin text-[#992425]" />
                <span>Đang tách sắc thái cổ trang ↔ khẩu ngữ hiện đại & âm Hán-Việt...</span>
              </div>
            )}

            {error && (
              <div className="rounded-xl bg-[#FFF0EC] border border-[#B84233]/50 p-3 text-xs text-[#8E2323] flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {result && (
              <>
                {/* Register Warning */}
                <div className={`rounded-xl border p-3 text-xs space-y-1 ${registerBadgeStyle}`}>
                  <p className="font-bold">Mức độ sắc thái: {result.registerLabelVi}</p>
                  <p>{result.registerWarningVi}</p>
                </div>

                {/* Modern Everyday Equivalent */}
                <div className="rounded-xl bg-[#EAF3F8] border border-[#22577A]/35 p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#163B54] uppercase tracking-wider">
                      Nói ngoài đời thực ngày nay
                    </span>
                    <button
                      type="button"
                      onClick={() => speakChinese(result.modernHanzi, speed)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#22577A] hover:bg-[#163B54] text-[#FFFDF8] text-[11px] font-bold cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Nghe câu hiện đại</span>
                    </button>
                  </div>
                  <p className="font-hanzi text-lg font-bold text-[#163B54]">{result.modernHanzi}</p>
                  <p className="text-xs font-semibold text-[#28664B]">{result.modernPinyin}</p>
                  <p className="text-xs font-medium text-[#1F120A]">{result.modernVi}</p>
                  <p className="text-[11.5px] text-[#3B2416] pt-1 border-t border-[#22577A]/15">
                    {result.modernUsageNoteVi}
                  </p>
                </div>

                {/* Han-Viet Breakdown */}
                {result.hanVietItems.length > 0 && (
                  <div className="space-y-2">
                    <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3B2416]">
                      <BookOpen className="w-3.5 h-3.5 text-[#992425]" />
                      <span>Giải mã âm Hán-Việt để nhớ sâu</span>
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {result.hanVietItems.map((item, idx) => (
                        <div
                          key={`${item.hanzi}-${idx}`}
                          className="rounded-xl bg-[#FFFDF8] border border-[#3B2416]/15 p-3 space-y-1"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-hanzi text-lg font-bold text-[#992425]">
                              {item.hanzi}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#F3E5CA] text-[11px] font-bold text-[#7A4A10]">
                              {item.hanViet}
                            </span>
                          </div>
                          <p className="text-[11px] font-semibold text-[#28664B]">
                            {item.pinyin} · {item.meaningVi}
                          </p>
                          <p className="text-[11px] text-[#4A301F] leading-snug">{item.memoryTipVi}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <p className="text-xs text-[#28664B] bg-[#ECF6F0] border border-[#28664B]/30 rounded-xl p-3 font-medium">
                  <strong>Mẹo áp dụng:</strong> {result.realLifeTipVi}
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
