import { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Clock,
  Coffee,
  Loader2,
  RefreshCw,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import type { SpeechSpeed } from '../data/changanData';
import { HSK_MASTER_2400_DECK } from '../data/hskMasterDeck';
import { getSrsStats, loadSrsState } from '../utils/srsEngine';
import { speakChinese } from '../utils/speech';
import type { MistakeRecord } from '../utils/studioEngine';
import { readApiJson } from '../utils/apiJson';

export type TeaPlanActionType =
  | 'srs'
  | 'lesson'
  | 'mistakes'
  | 'roleplay'
  | 'audio_drama'
  | 'vision_lens';

interface DailyPlanBlock {
  id: string;
  minutes: number;
  titleVi: string;
  descriptionVi: string;
  actionType: TeaPlanActionType;
  actionLabelVi: string;
}

interface DailyPlanResult {
  greetingVi: string;
  focusThemeVi: string;
  totalMinutes: number;
  motivationalQuoteHanzi: string;
  motivationalQuotePinyin: string;
  motivationalQuoteVi: string;
  blocks: DailyPlanBlock[];
}

interface TeaStovePlannerModalProps {
  isOpen: boolean;
  activeArc: 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6';
  activeEpisodeTitle: string;
  completedCount: number;
  totalEpisodes: number;
  mistakes: MistakeRecord[];
  activeHeroineName: string;
  activeBond: number;
  teaSecondsRemaining: number;
  speed: SpeechSpeed;
  onClose: () => void;
  onStartTeaTimer: () => void;
  onNavigateAction: (action: TeaPlanActionType) => void;
}

export default function TeaStovePlannerModal({
  isOpen,
  activeArc,
  activeEpisodeTitle,
  completedCount,
  totalEpisodes,
  mistakes,
  activeHeroineName,
  activeBond,
  teaSecondsRemaining,
  speed,
  onClose,
  onStartTeaTimer,
  onNavigateAction,
}: TeaStovePlannerModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [plan, setPlan] = useState<DailyPlanResult | null>(null);
  const [refreshTick, setRefreshTick] = useState(0);

  const srsSnapshot = useMemo(() => {
    const srsState = loadSrsState();
    return getSrsStats(
      HSK_MASTER_2400_DECK.map((c) => c.id),
      srsState
    );
  }, [isOpen, refreshTick]);

  const remainingMinutes = Math.max(5, Math.min(60, Math.round(teaSecondsRemaining / 60) || 20));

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
      if (pressedOutside && isOutside(e)) dialog.close();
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
    if (!isOpen) return;
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch('/api/ai/daily-plan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        activeArc,
        activeEpisodeTitle,
        completedCount,
        totalEpisodes,
        dueSrsCount: srsSnapshot.due,
        learningSrsCount: srsSnapshot.learning,
        mistakeCount: mistakes.length,
        topMistakes: mistakes.slice(0, 4).map((m) => m.correctOption),
        activeHeroineName,
        activeBond,
        remainingMinutes,
      }),
    })
      .then(async (res) => {
        const data = (await readApiJson(res)) as DailyPlanResult & { error?: string };
        if (!res.ok) throw new Error(data.error || 'Không thể lập lộ trình Bếp Trà lúc này.');
        return data;
      })
      .then((data) => {
        if (!cancelled) setPlan(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Lỗi kết nối Cố Vấn Bếp Trà.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [
    isOpen,
    refreshTick,
    activeArc,
    activeEpisodeTitle,
    completedCount,
    totalEpisodes,
    srsSnapshot.due,
    srsSnapshot.learning,
    mistakes,
    activeHeroineName,
    activeBond,
    remainingMinutes,
  ]);

  return (
    <dialog
      ref={dialogRef}
      data-testid="tea-planner-dialog"
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      className="ta-native-dialog m-auto w-[calc(100%-1.5rem)] max-w-2xl rounded-2xl border-2 border-[#C88A2E]/75 bg-[#FAF3E3] text-[#1F120A] shadow-2xl p-0 overflow-hidden"
    >
      {isOpen && (
        <div className="flex flex-col max-h-[88dvh]">
          <div className="px-5 py-4 bg-[#F3E5CA]/85 border-b border-[#3B2416]/15 flex items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#992425] uppercase tracking-wider">
                <Coffee className="w-3.5 h-3.5" />
                <span>Cố Vấn Bếp Trà {remainingMinutes} Phút (AI)</span>
              </div>
              <h1 id={titleId} className="font-display text-xl sm:text-2xl font-bold text-[#1F120A] mt-0.5">
                Lộ Trình Học Hôm Nay Cùng {activeHeroineName}
              </h1>
            </div>
            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              aria-label="Đóng bảng Cố Vấn Bếp Trà"
              className="w-9 h-9 rounded-lg bg-[#FFFDF8] hover:bg-[#EBD5AE] border border-[#3B2416]/15 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
            {/* Live Telemetry Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-xl bg-[#FFFDF8] border border-[#3B2416]/12 p-2.5">
                <p className="text-[11px] text-[#6B4C35]">Cấp độ</p>
                <p className="font-bold text-[#1F120A]">
                  {activeArc.toUpperCase()} ({completedCount}/{totalEpisodes})
                </p>
              </div>
              <div className="rounded-xl bg-[#FFFDF8] border border-[#3B2416]/12 p-2.5">
                <p className="text-[11px] text-[#6B4C35]">SRS đến hạn</p>
                <p className="font-bold text-[#B84233] font-mono-tabular">{srsSnapshot.due} thẻ</p>
              </div>
              <div className="rounded-xl bg-[#FFFDF8] border border-[#3B2416]/12 p-2.5">
                <p className="text-[11px] text-[#6B4C35]">Sổ lỗi sai</p>
                <p className="font-bold text-[#992425] font-mono-tabular">{mistakes.length} câu</p>
              </div>
              <div className="rounded-xl bg-[#FFFDF8] border border-[#3B2416]/12 p-2.5">
                <p className="text-[11px] text-[#6B4C35]">Tâm Ý tri kỷ</p>
                <p className="font-bold text-[#28664B] font-mono-tabular">{activeBond}/100</p>
              </div>
            </div>

            {loading && (
              <div className="py-8 flex flex-col items-center justify-center gap-2 text-xs font-semibold text-[#5C3D24]">
                <Loader2 className="w-5 h-5 animate-spin text-[#B84233]" />
                <span>Đang đo nhịp học, thẻ SRS đến hạn và Sổ Lỗi Sai để chia lộ trình...</span>
              </div>
            )}

            {error && (
              <div className="rounded-xl bg-[#FFF0EC] border border-[#B84233]/50 p-3 text-xs text-[#8E2323] flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {plan && !loading && (
              <>
                <div className="rounded-xl bg-[#FFFDF8] border border-[#C88A2E]/50 p-3.5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#B84233] text-[#FFFDF8] text-[11px] font-bold">
                      <Sparkles className="w-3 h-3" />
                      {plan.focusThemeVi}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono-tabular font-bold text-[#7A4A10]">
                      <Clock className="w-3.5 h-3.5" />
                      {plan.totalMinutes} phút
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#1F120A] leading-relaxed">{plan.greetingVi}</p>
                  <div className="rounded-lg bg-[#FAF3E3] border border-[#C88A2E]/35 px-3 py-2 flex items-center justify-between gap-2">
                    <div>
                      <p className="font-hanzi text-sm font-bold text-[#992425]">
                        {plan.motivationalQuoteHanzi}
                      </p>
                      <p className="text-[11px] text-[#28664B] font-semibold">
                        {plan.motivationalQuotePinyin} · {plan.motivationalQuoteVi}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakChinese(plan.motivationalQuoteHanzi, speed)}
                      aria-label="Nghe câu châm ngôn"
                      className="p-1.5 rounded-lg bg-[#F3E5CA] hover:bg-[#E7D0A4] text-[#992425] shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {plan.blocks.map((block, idx) => (
                    <div
                      key={block.id}
                      className="rounded-xl bg-[#FFFDF8] border border-[#3B2416]/15 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-[#3B2416] text-[#FFE3A3] text-[11px] font-mono-tabular font-bold">
                            Chặng {idx + 1} · {block.minutes}p
                          </span>
                          <h2 className="text-sm font-bold text-[#1F120A] truncate">{block.titleVi}</h2>
                        </div>
                        <p className="text-xs text-[#4A301F] leading-relaxed">{block.descriptionVi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          dialogRef.current?.close();
                          onNavigateAction(block.actionType);
                        }}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#28664B] hover:bg-[#1E503A] text-[#FFFDF8] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{block.actionLabelVi}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="px-5 py-3.5 bg-[#F3E5CA]/75 border-t border-[#3B2416]/15 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setRefreshTick((t) => t + 1)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FFFDF8] hover:bg-[#EBD5AE] border border-[#3B2416]/20 text-xs font-bold text-[#1F120A] cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Lập lại kế hoạch</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onStartTeaTimer();
                dialogRef.current?.close();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#B84233] hover:bg-[#992425] text-[#FFFDF8] text-xs sm:text-sm font-bold cursor-pointer"
            >
              <Coffee className="w-4 h-4" />
              <span>Bắt đầu đun trà {remainingMinutes} phút</span>
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
