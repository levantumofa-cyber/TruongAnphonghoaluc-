import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mic,
  Send,
  Sparkles,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import type { SpeechSpeed } from '../data/changanData';
import { ancientSfx } from '../utils/ancientSound';
import { speakChinese } from '../utils/speech';
import { readApiJson } from '../utils/apiJson';
import { logPronunciation } from '../utils/activityLog';

export interface ToneTipItem {
  char: string;
  expectedPinyin: string;
  issueVi: string;
}

export interface PronunciationResult {
  overallScore: number;
  toneScore: number;
  clarityScore: number;
  verdict: 'excellent' | 'good' | 'needs_work';
  heardHanzi: string;
  heardPinyin: string;
  feedbackVi: string;
  toneTips: ToneTipItem[];
  practiceTipVi: string;
}

export interface PronunciationTarget {
  id: string;
  hanzi: string;
  pinyin: string;
  vi: string;
  toneFocus?: string;
  hskLevel?: 1 | 2 | 3 | 4 | 5 | 6;
}

export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Không đọc được dữ liệu âm thanh.'));
    reader.readAsDataURL(blob);
  });
}

export function pickSupportedAudioMime(): string {
  if (typeof MediaRecorder === 'undefined') return 'audio/webm';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/ogg;codecs=opus',
    'audio/mp4',
  ];
  for (const mime of candidates) {
    if (MediaRecorder.isTypeSupported(mime)) return mime;
  }
  return 'audio/webm';
}

/** Asks the AI to grade one spoken line; throws an Error with a message for the learner. */
export async function requestPronunciation(
  target: PronunciationTarget,
  payload: { audioBase64?: string; audioMimeType?: string; spokenText?: string }
): Promise<PronunciationResult> {
  const res = await fetch('/api/ai/pronunciation', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      targetHanzi: target.hanzi,
      targetPinyin: target.pinyin,
      targetVi: target.vi,
      toneFocus: target.toneFocus ?? '',
      hskLevel: target.hskLevel ?? 1,
      ...payload,
    }),
  });
  const data = await readApiJson<PronunciationResult>(res);
  if (!res.ok) throw new Error(data.error || 'Không thể chấm phát âm lúc này. Vui lòng thử lại.');
  logPronunciation(data.overallScore);
  return data;
}

export function useAiPronunciation(onPass?: (target: PronunciationTarget, result: PronunciationResult) => void) {
  const [recordingId, setRecordingId] = useState<string | null>(null);
  const [gradingId, setGradingId] = useState<string | null>(null);
  const [resultsById, setResultsById] = useState<Record<string, PronunciationResult>>({});
  const [errorsById, setErrorsById] = useState<Record<string, string>>({});
  const [fallbackOpenId, setFallbackOpenId] = useState<string | null>(null);
  const [fallbackInput, setFallbackInput] = useState<string>('');
  const [secondsLeft, setSecondsLeft] = useState<number>(8);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const activeTargetRef = useRef<PronunciationTarget | null>(null);
  const isMountedRef = useRef<boolean>(true);

  const cleanupRecording = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    mediaRecorderRef.current = null;
  };

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      cleanupRecording();
    };
  }, []);

  const submitToServer = async (
    target: PronunciationTarget,
    payload: { audioBase64?: string; audioMimeType?: string; spokenText?: string }
  ) => {
    setGradingId(target.id);
    setErrorsById((prev) => {
      const next = { ...prev };
      delete next[target.id];
      return next;
    });

    try {
      const data = await requestPronunciation(target, payload);
      if (!isMountedRef.current) return;

      setResultsById((prev) => ({ ...prev, [target.id]: data }));
      setFallbackOpenId((prev) => (prev === target.id ? null : prev));
      setFallbackInput('');
      ancientSfx.playChime(data.overallScore >= 75);
      if (data.overallScore >= 75 && onPass) {
        onPass(target, data);
      }
    } catch (err: unknown) {
      if (!isMountedRef.current) return;
      const msg =
        err instanceof Error
          ? err.message
          : 'Không thể chấm phát âm AI lúc này. Vui lòng thử lại.';
      setErrorsById((prev) => ({ ...prev, [target.id]: msg }));
    } finally {
      if (isMountedRef.current) {
        setGradingId((prev) => (prev === target.id ? null : prev));
      }
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        cleanupRecording();
        if (isMountedRef.current) setRecordingId(null);
      }
    } else {
      cleanupRecording();
      if (isMountedRef.current) setRecordingId(null);
    }
  };

  const startOrStopMic = async (target: PronunciationTarget) => {
    // If already recording this item -> stop & grade
    if (recordingId === target.id) {
      stopRecording();
      return;
    }

    // Stop any previous recording
    if (recordingId) {
      cleanupRecording();
      setRecordingId(null);
    }

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.getUserMedia !== 'function' ||
      typeof MediaRecorder === 'undefined'
    ) {
      setFallbackOpenId(target.id);
      setFallbackInput('');
      setErrorsById((prev) => ({
        ...prev,
        [target.id]:
          'Trình duyệt chưa hỗ trợ ghi âm trực tiếp. Bạn có thể gõ câu/Pinyin vừa đọc bên dưới để AI kiểm tra thanh điệu ngay.',
      }));
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      activeTargetRef.current = target;
      chunksRef.current = [];

      const mimeType = pickSupportedAudioMime();
      const recorder = new MediaRecorder(stream, { mimeType });
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          chunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = async () => {
        const currentTarget = activeTargetRef.current;
        const audioBlob = new Blob(chunksRef.current, { type: mimeType.split(';')[0] || 'audio/webm' });
        cleanupRecording();
        if (!isMountedRef.current) return;
        setRecordingId(null);

        if (!currentTarget) return;
        if (audioBlob.size < 400) {
          setErrorsById((prev) => ({
            ...prev,
            [currentTarget.id]: 'Chưa thu được giọng nói. Hãy bấm Mic và đọc rõ câu tiếng Trung nhé.',
          }));
          return;
        }

        try {
          const base64 = await blobToBase64(audioBlob);
          if (!isMountedRef.current) return;
          await submitToServer(currentTarget, {
            audioBase64: base64,
            audioMimeType: audioBlob.type || 'audio/webm',
          });
        } catch {
          if (!isMountedRef.current) return;
          setErrorsById((prev) => ({
            ...prev,
            [currentTarget.id]: 'Không xử lý được tệp ghi âm. Vui lòng thử lại nhé.',
          }));
        }
      };

      recorder.start();
      setRecordingId(target.id);
      setFallbackOpenId(null);
      setSecondsLeft(8);
      setErrorsById((prev) => {
        const next = { ...prev };
        delete next[target.id];
        return next;
      });

      let remaining = 8;
      timerRef.current = window.setInterval(() => {
        remaining -= 1;
        setSecondsLeft(remaining);
        if (remaining <= 0) {
          stopRecording();
        }
      }, 1000);
    } catch {
      cleanupRecording();
      setRecordingId(null);
      setFallbackOpenId(target.id);
      setFallbackInput('');
      setErrorsById((prev) => ({
        ...prev,
        [target.id]:
          'Chưa cấp quyền Micro trên trình duyệt. Bạn có thể cấp quyền Mic rồi bấm lại, hoặc gõ nhanh câu/Pinyin vừa đọc bên dưới để AI chấm thanh điệu.',
      }));
    }
  };

  const submitFallbackText = async (target: PronunciationTarget) => {
    const cleaned = fallbackInput.trim();
    if (!cleaned) return;
    await submitToServer(target, { spokenText: cleaned });
  };

  const clearResult = (id: string) => {
    setResultsById((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setErrorsById((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    if (fallbackOpenId === id) {
      setFallbackOpenId(null);
    }
  };

  return {
    recordingId,
    gradingId,
    secondsLeft,
    resultsById,
    errorsById,
    fallbackOpenId,
    fallbackInput,
    setFallbackInput,
    startOrStopMic,
    submitFallbackText,
    clearResult,
  };
}

interface AiMicButtonProps {
  target: PronunciationTarget;
  isRecording: boolean;
  isGrading: boolean;
  secondsLeft: number;
  hasScore?: number;
  compact?: boolean;
  onClick: () => void;
}

export function AiMicButton({
  target,
  isRecording,
  isGrading,
  secondsLeft,
  hasScore,
  compact = false,
  onClick,
}: AiMicButtonProps) {
  return (
    <button
      type="button"
      data-testid={`ai-mic-btn-${target.id}`}
      disabled={isGrading}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={
        isRecording
          ? `Dừng ghi âm và chấm phát âm ${target.hanzi}`
          : `Chấm phát âm & thanh điệu AI cho câu: ${target.hanzi}`
      }
      className={`inline-flex items-center gap-1 rounded-lg font-bold border transition-colors shrink-0 cursor-pointer disabled:opacity-60 ${
        compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1.5 text-xs'
      } ${
        isRecording
          ? 'bg-[#B84233] text-[#FFFDF8] border-[#B84233] animate-pulse shadow-sm'
          : isGrading
            ? 'bg-[#8A5A20] text-[#FFFDF8] border-[#8A5A20]'
            : typeof hasScore === 'number' && hasScore >= 80
              ? 'bg-[#28664B] hover:bg-[#1F513B] text-[#FFFDF8] border-[#28664B]'
              : 'bg-[#FFFDF8] hover:bg-[#F3E5CA] text-[#8E2323] border-[#B84233]/55'
      }`}
    >
      {isGrading ? (
        <>
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          <span>Chấm AI...</span>
        </>
      ) : isRecording ? (
        <>
          <Square className="w-3 h-3 fill-current" />
          <span className="font-mono-tabular">Dừng ({secondsLeft}s)</span>
        </>
      ) : (
        <>
          <Mic className="w-3.5 h-3.5" />
          <span>{typeof hasScore === 'number' ? `${hasScore}đ · Đọc lại` : 'Mic AI'}</span>
        </>
      )}
    </button>
  );
}

interface AiPronunciationFeedbackPanelProps {
  target: PronunciationTarget;
  speed: SpeechSpeed;
  result?: PronunciationResult;
  error?: string;
  showFallbackInput: boolean;
  fallbackInput: string;
  isGrading: boolean;
  onFallbackInputChange: (val: string) => void;
  onSubmitFallback: () => void;
  onRetryMic: () => void;
  onClose: () => void;
}

export function AiPronunciationFeedbackPanel({
  target,
  speed,
  result,
  error,
  showFallbackInput,
  fallbackInput,
  isGrading,
  onFallbackInputChange,
  onSubmitFallback,
  onRetryMic,
  onClose,
}: AiPronunciationFeedbackPanelProps) {
  if (!result && !error && !showFallbackInput) return null;

  const scoreToneClass =
    result && result.overallScore >= 85
      ? 'bg-[#28664B] text-[#FFFDF8]'
      : result && result.overallScore >= 65
        ? 'bg-[#A46716] text-[#FFFDF8]'
        : 'bg-[#A33325] text-[#FFFDF8]';

  const verdictLabel =
    result?.verdict === 'excellent'
      ? 'Phát âm chuẩn xác!'
      : result?.verdict === 'good'
        ? 'Khá tốt · Chỉnh nhẹ thanh điệu'
        : 'Cần luyện thêm thanh điệu';

  return (
    <div
      data-testid={`ai-pronunciation-card-${target.id}`}
      onClick={(e) => e.stopPropagation()}
      className="mt-2 rounded-xl bg-[#FFFDF8] border border-[#C88A2E]/65 px-3 py-2.5 shadow-sm space-y-2 text-xs text-[#3B2416]"
    >
      {/* Result view */}
      {result && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-mono-tabular font-bold text-[11px] ${scoreToneClass}`}
              >
                {result.overallScore >= 80 ? (
                  <CheckCircle2 className="w-3 h-3" />
                ) : (
                  <Sparkles className="w-3 h-3" />
                )}
                <span>{result.overallScore}/100</span>
              </span>
              <span className="font-bold text-[#1F120A]">{verdictLabel}</span>
              <span className="text-[11px] font-mono-tabular text-[#6B4C35]">
                Thanh điệu {result.toneScore} · Độ rõ {result.clarityScore}
              </span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => speakChinese(target.hanzi, 0.75)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#F3E5CA] hover:bg-[#E7D0A4] text-[#3B2416] text-[11px] font-semibold cursor-pointer"
              >
                <Volume2 className="w-3 h-3 text-[#B84233]" />
                <span>Mẫu 0.75x</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng bảng chấm phát âm"
                className="p-1 rounded hover:bg-[#F3E5CA] text-[#6B4C35] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {result.heardHanzi && (
            <div className="rounded-lg bg-[#FAF3E3] border border-[#C88A2E]/35 px-2.5 py-1.5">
              <span className="text-[11px] font-semibold text-[#7A5124]">AI nghe được: </span>
              <span className="font-hanzi font-bold text-[#1F120A] mr-1.5">
                {result.heardHanzi}
              </span>
              {result.heardPinyin && (
                <span className="text-[11px] font-medium text-[#2F5233]">
                  ({result.heardPinyin})
                </span>
              )}
            </div>
          )}

          <p className="leading-relaxed text-[#3B2416]">{result.feedbackVi}</p>

          {result.toneTips.length > 0 && (
            <div className="space-y-1">
              <p className="text-[11px] font-bold text-[#8E2323]">Chi tiết thanh điệu cần lưu ý:</p>
              <div className="space-y-1">
                {result.toneTips.map((tip, idx) => (
                  <div
                    key={`${tip.char}-${idx}`}
                    className="flex items-start gap-1.5 rounded-lg bg-[#FAF3E3]/80 px-2 py-1 border border-[#C88A2E]/30"
                  >
                    <span className="font-hanzi font-bold text-[#8E2323] shrink-0">
                      {tip.char}
                    </span>
                    <span className="font-mono-tabular font-semibold text-[#2F5233] shrink-0">
                      ({tip.expectedPinyin})
                    </span>
                    <span className="text-[11px] text-[#3B2416]">{tip.issueVi}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#C88A2E]/25">
            <p className="text-[11px] text-[#5C3A21]">
              <strong className="text-[#28664B]">Mẹo luyện:</strong> {result.practiceTipVi}
            </p>
            <button
              type="button"
              onClick={() => speakChinese(target.hanzi, speed)}
              className="text-[11px] font-bold text-[#B84233] hover:underline cursor-pointer shrink-0"
            >
              Nghe chuẩn ({speed}x)
            </button>
          </div>
        </>
      )}

      {/* Error banner */}
      {error && (
        <div
          role="alert"
          className="rounded-lg bg-[#FFF2F0] border border-[#B84233]/40 px-2.5 py-2 text-[11.5px] text-[#8E2F23] flex items-start justify-between gap-2"
        >
          <div className="flex items-start gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onRetryMic}
              className="px-2 py-0.5 rounded bg-[#B84233] text-[#FFFDF8] text-[11px] font-semibold cursor-pointer"
            >
              Thử Mic lại
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng thông báo lỗi"
              className="p-0.5 text-[#8E2F23] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Graceful text/Pinyin fallback when browser mic permission is unavailable */}
      {showFallbackInput && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmitFallback();
          }}
          className="flex items-center gap-1.5 pt-0.5"
        >
          <input
            type="text"
            data-testid={`ai-pronunciation-fallback-input-${target.id}`}
            value={fallbackInput}
            onChange={(e) => onFallbackInputChange(e.target.value)}
            disabled={isGrading}
            maxLength={200}
            placeholder={`Gõ nhanh câu hoặc Pinyin vừa đọc (VD: ${target.pinyin})...`}
            className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg bg-[#FAF3E3] border border-[#C88A2E]/55 text-xs text-[#1F120A] placeholder:text-[#8C6D4F] focus:outline-none focus:ring-2 focus:ring-[#B84233]/35"
          />
          <button
            type="submit"
            data-testid={`ai-pronunciation-fallback-send-${target.id}`}
            disabled={isGrading || !fallbackInput.trim()}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#28664B] hover:bg-[#1E503A] disabled:opacity-45 text-[#FFFDF8] text-xs font-bold cursor-pointer shrink-0"
          >
            {isGrading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3 h-3" />}
            <span>Chấm AI</span>
          </button>
        </form>
      )}
    </div>
  );
}
