import { useEffect, useMemo, useRef, useState } from 'react';
import { shuffleChoicesDeep } from '../utils/shuffleChoices';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  Loader2,
  Play,
  Radio,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import type { SpeechSpeed } from '../data/changanData';
import { HEROINES, type HeroineId } from '../data/heroinesData';
import type { SrsHskLevel } from '../data/hskMasterDeck';
import { ancientSfx } from '../utils/ancientSound';
import { speakChinese, stopAllSpeech } from '../utils/speech';
import {
  AiMicButton,
  AiPronunciationFeedbackPanel,
  useAiPronunciation,
} from './AiPronunciationCoach';
import { readApiJson } from '../utils/apiJson';

interface AudioDramaLine {
  speaker: 'A' | 'B';
  speakerName: string;
  hanzi: string;
  pinyin: string;
  vi: string;
}

interface AudioDramaKeyPhrase {
  hanzi: string;
  pinyin: string;
  vi: string;
}

interface AudioDramaQuestion {
  id: string;
  questionVi: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanationVi: string;
}

interface AudioDramaData {
  titleVi: string;
  titleHanzi: string;
  settingVi: string;
  summaryVi: string;
  speakerAName: string;
  speakerBName: string;
  lines: AudioDramaLine[];
  keyPhrases: AudioDramaKeyPhrase[];
  questions: AudioDramaQuestion[];
  audioBase64: string | null;
  audioMimeType: string | null;
  audioFallbackNoteVi?: string;
}

type TranscriptMode = 'full' | 'no_pinyin' | 'listen_only';

interface AudioDramaStudioProps {
  activeArc: 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6';
  activeHeroineId: HeroineId;
  episodeTitle: string;
  episodeVocab: string[];
  speed: SpeechSpeed;
  onEarnReputation?: (delta: number) => void;
  onMasterPhrase?: (phraseLabel: string) => void;
}

function arcToHskLevel(arc: AudioDramaStudioProps['activeArc']): SrsHskLevel {
  if (arc === 'hsk6') return 6;
  if (arc === 'hsk5') return 5;
  if (arc === 'hsk4') return 4;
  if (arc === 'hsk3') return 3;
  if (arc === 'hsk2') return 2;
  return 1;
}

function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function createPlayableAudioBlobUrl(base64: string, mimeType: string | null): string {
  const bytes = base64ToBytes(base64);
  const normalized = (mimeType || 'audio/wav').toLowerCase();
  if (normalized.includes('pcm') || normalized.includes('l16')) {
    const rateMatch = normalized.match(/rate=(\d+)/);
    const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
    const wavBuffer = new ArrayBuffer(44 + bytes.length);
    const view = new DataView(wavBuffer);
    const writeStr = (offset: number, s: string) => {
      for (let i = 0; i < s.length; i += 1) view.setUint8(offset + i, s.charCodeAt(i));
    };
    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + bytes.length, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, bytes.length, true);
    new Uint8Array(wavBuffer, 44).set(bytes);
    return URL.createObjectURL(new Blob([wavBuffer], { type: 'audio/wav' }));
  }
  return URL.createObjectURL(new Blob([bytes.buffer as ArrayBuffer], { type: mimeType || 'audio/wav' }));
}

export default function AudioDramaStudio({
  activeArc,
  activeHeroineId,
  episodeTitle,
  episodeVocab,
  speed,
  onEarnReputation,
  onMasterPhrase,
}: AudioDramaStudioProps) {
  const [hskLevel, setHskLevel] = useState<SrsHskLevel>(() => arcToHskLevel(activeArc));
  const [heroineId, setHeroineId] = useState<HeroineId>(activeHeroineId);
  const [customTopic, setCustomTopic] = useState('');
  const [transcriptMode, setTranscriptMode] = useState<TranscriptMode>('full');
  const [playbackSpeed, setPlaybackSpeed] = useState<SpeechSpeed>(speed);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [drama, setDrama] = useState<AudioDramaData | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlayingSeq, setIsPlayingSeq] = useState(false);
  const [activeSeqLine, setActiveSeqLine] = useState<number | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const seqAbortRef = useRef<boolean>(false);

  const pronunciation = useAiPronunciation((target, res) => {
    if (res.overallScore >= 75) {
      onEarnReputation?.(4);
      onMasterPhrase?.(`${target.hanzi} (${target.pinyin}) — ${target.vi}`);
    }
  });

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackSpeed;
    }
  }, [playbackSpeed, audioUrl]);

  useEffect(() => {
    return () => {
      seqAbortRef.current = true;
      stopAllSpeech();
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const stopSequentialPlay = () => {
    seqAbortRef.current = true;
    stopAllSpeech();
    setIsPlayingSeq(false);
    setActiveSeqLine(null);
  };

  const handleGenerateDrama = async () => {
    stopSequentialPlay();
    setLoading(true);
    setError(null);
    setQuizAnswers({});

    try {
      const res = await fetch('/api/ai/audio-drama', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          hskLevel,
          heroineId,
          topicTitle: customTopic.trim() || episodeTitle,
          setting: 'Trường An Đại Đường',
          targetVocab: episodeVocab.slice(0, 8),
          withAudio: true,
        }),
      });
      const data = (await readApiJson(res)) as AudioDramaData & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Không thể tạo Kịch Truyền Thanh lúc này.');
      }

      if (audioUrl) URL.revokeObjectURL(audioUrl);
      const nextUrl =
        data.audioBase64 ? createPlayableAudioBlobUrl(data.audioBase64, data.audioMimeType) : null;
      setAudioUrl(nextUrl);
      setDrama(shuffleChoicesDeep(data));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Lỗi kết nối Kịch Truyền Thanh AI.');
    } finally {
      setLoading(false);
    }
  };

  const handlePlayAllLinesSequentially = () => {
    if (!drama || drama.lines.length === 0) return;
    if (isPlayingSeq) {
      stopSequentialPlay();
      return;
    }

    seqAbortRef.current = false;
    setIsPlayingSeq(true);

    const playIndex = (idx: number) => {
      if (seqAbortRef.current || !drama || idx >= drama.lines.length) {
        setIsPlayingSeq(false);
        setActiveSeqLine(null);
        return;
      }
      setActiveSeqLine(idx);
      const line = drama.lines[idx];
      speakChinese(line.hanzi, playbackSpeed, () => {
        if (seqAbortRef.current) return;
        window.setTimeout(() => playIndex(idx + 1), 280);
      });
    };

    playIndex(0);
  };

  const selectedHeroine = useMemo(
    () => HEROINES.find((h) => h.id === heroineId) ?? HEROINES[0],
    [heroineId]
  );

  return (
    <div data-testid="audio-drama-studio" className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h4 className="font-display text-2xl font-bold text-[#1F120A]">
            Kịch Truyền Thanh Nghe Hiểu Chuẩn HSK (Đa Giọng Đọc AI)
          </h4>
          <p className="text-xs sm:text-sm text-[#5C3D24] mt-0.5">
            Tạo đoạn hội thoại 2 nhân vật chuẩn HSK 1–6 kèm trắc nghiệm nghe hiểu và chế độ nhại giọng (Shadowing) ẩn dần Pinyin.
          </p>
        </div>
      </div>

      {/* Controls Strip */}
      <div className="rounded-2xl bg-[#FDF9F0] border border-[#C88A2E]/60 p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="block space-y-1 text-xs">
            <span className="font-bold text-[#3B2416]">Cấp độ HSK</span>
            <select
              value={hskLevel}
              onChange={(e) => setHskLevel(Number(e.target.value) as SrsHskLevel)}
              className="w-full rounded-xl border border-[#3B2416]/20 bg-[#FFFDF8] px-3 py-2 font-semibold text-[#1F120A]"
            >
              {([1, 2, 3, 4, 5, 6] as const).map((lvl) => (
                <option key={lvl} value={lvl}>
                  HSK {lvl}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1 text-xs">
            <span className="font-bold text-[#3B2416]">Nhân vật diễn cùng Lý Triêu Tu</span>
            <select
              value={heroineId}
              onChange={(e) => setHeroineId(e.target.value as HeroineId)}
              className="w-full rounded-xl border border-[#3B2416]/20 bg-[#FFFDF8] px-3 py-2 font-semibold text-[#1F120A]"
            >
              {HEROINES.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.name} ({h.hanzi})
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1 text-xs">
            <span className="font-bold text-[#3B2416]">Chủ đề tùy chọn</span>
            <input
              type="text"
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              placeholder={episodeTitle}
              className="w-full rounded-xl border border-[#3B2416]/20 bg-[#FFFDF8] px-3 py-2 text-[#1F120A] placeholder:text-[#8C6D53]"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <span className="text-[11px] text-[#6B4C35]">
            Giọng đối thoại: <strong>Lý Triêu Tu</strong> ↔ <strong>{selectedHeroine.name}</strong>
          </span>

          <button
            type="button"
            data-testid="generate-audio-drama-btn"
            disabled={loading}
            onClick={() => void handleGenerateDrama()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#B84233] hover:bg-[#992425] disabled:opacity-55 text-[#FFFDF8] text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Radio className="w-4 h-4 text-[#FFE3A3]" />
            )}
            <span>{loading ? 'Đang thu âm Kịch Truyền Thanh...' : 'Tạo Kịch Truyền Thanh AI'}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl bg-[#FFF0EC] border border-[#B84233]/50 p-3 text-xs text-[#8E2323] flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {drama && (
        <div className="rounded-2xl bg-[#FFFDF8] border border-[#C88A2E]/65 p-4 sm:p-5 space-y-4">
          {/* Header & Player */}
          <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#3B2416]/12">
            <div>
              <div className="flex flex-wrap items-baseline gap-2">
                <h5 className="font-display text-xl font-bold text-[#1F120A]">{drama.titleVi}</h5>
                <span className="font-hanzi text-base font-bold text-[#992425]">
                  {drama.titleHanzi}
                </span>
              </div>
              <p className="text-xs text-[#6B4C35] mt-0.5">
                {drama.settingVi} · {drama.summaryVi}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              {([0.75, 1.0] as const).map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setPlaybackSpeed(sp)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                    playbackSpeed === sp
                      ? 'bg-[#3B2416] text-[#FFE3A3] border-[#3B2416]'
                      : 'bg-[#FAF3E3] text-[#4A301F] border-[#3B2416]/20'
                  }`}
                >
                  {sp}x
                </button>
              ))}
            </div>
          </div>

          {/* Native Audio Player + Line-by-line Sequential Player */}
          <div className="rounded-xl bg-[#FAF3E3] border border-[#C88A2E]/45 p-3.5 space-y-2.5">
            {audioUrl ? (
              <audio
                ref={audioRef}
                controls
                src={audioUrl}
                className="w-full h-10"
              />
            ) : (
              drama.audioFallbackNoteVi && (
                <p className="text-xs text-[#7A4A10] font-medium flex items-center gap-1.5">
                  <Headphones className="w-4 h-4 shrink-0" />
                  <span>{drama.audioFallbackNoteVi}</span>
                </p>
              )
            )}

            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={handlePlayAllLinesSequentially}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  isPlayingSeq
                    ? 'bg-[#992425] text-[#FFFDF8]'
                    : 'bg-[#28664B] hover:bg-[#1E503A] text-[#FFFDF8]'
                }`}
              >
                {isPlayingSeq ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlayingSeq ? 'Dừng đọc từng câu' : 'Đọc chậm từng lượt (Shadowing)'}</span>
              </button>

              {/* Transcript Visibility Toggle */}
              <div className="inline-flex items-center gap-1 rounded-lg bg-[#FFFDF8] p-0.5 border border-[#3B2416]/15 text-[11px]">
                <button
                  type="button"
                  onClick={() => setTranscriptMode('full')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-bold cursor-pointer ${
                    transcriptMode === 'full' ? 'bg-[#3B2416] text-[#FFE3A3]' : 'text-[#5C3D24]'
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  <span>Đầy đủ</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTranscriptMode('no_pinyin')}
                  className={`px-2.5 py-1 rounded-md font-bold cursor-pointer ${
                    transcriptMode === 'no_pinyin'
                      ? 'bg-[#3B2416] text-[#FFE3A3]'
                      : 'text-[#5C3D24]'
                  }`}
                >
                  Ẩn Pinyin
                </button>
                <button
                  type="button"
                  onClick={() => setTranscriptMode('listen_only')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-bold cursor-pointer ${
                    transcriptMode === 'listen_only'
                      ? 'bg-[#992425] text-[#FFFDF8]'
                      : 'text-[#5C3D24]'
                  }`}
                >
                  <EyeOff className="w-3 h-3" />
                  <span>Chỉ nghe (Thi HSK)</span>
                </button>
              </div>
            </div>
          </div>

          {/* Dialogue Script & Shadowing Lines */}
          {transcriptMode === 'listen_only' ? (
            <div className="rounded-xl bg-[#231511] text-[#FFE3A3] border border-[#C88A2E]/60 p-5 text-center space-y-1.5">
              <Headphones className="w-6 h-6 mx-auto text-[#F5CF76]" />
              <p className="text-sm font-bold">Chế độ Thi Nghe Đang Bật</p>
              <p className="text-xs text-[#F3E5CE]">
                Hãy nghe băng kịch truyền thanh rồi trả lời câu hỏi bên dưới trước khi bật lại chữ Hán để kiểm chứng.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {drama.lines.map((line, idx) => {
                const targetId = `drama-line-${idx}`;
                const target = {
                  id: targetId,
                  hanzi: line.hanzi,
                  pinyin: line.pinyin,
                  vi: line.vi,
                  hskLevel,
                };
                const isSeqActive = activeSeqLine === idx;
                return (
                  <div
                    key={targetId}
                    className={`rounded-xl border p-3 transition-colors space-y-1.5 ${
                      isSeqActive
                        ? 'bg-[#FFF7E6] border-[#B84233] ring-1 ring-[#C88A2E]/50'
                        : line.speaker === 'A'
                          ? 'bg-[#FAF3E3]/75 border-[#3B2416]/15'
                          : 'bg-[#FDF9F0] border-[#C88A2E]/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="min-w-0 flex-1">
                        <span
                          className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded-full mb-1 ${
                            line.speaker === 'A'
                              ? 'bg-[#3B2416] text-[#FFE3A3]'
                              : 'bg-[#992425] text-[#FFFDF8]'
                          }`}
                        >
                          {line.speakerName}
                        </span>
                        <p className="font-hanzi text-base sm:text-lg font-bold text-[#1F120A]">
                          {line.hanzi}
                        </p>
                        {transcriptMode === 'full' && (
                          <p className="text-xs font-semibold text-[#28664B]">{line.pinyin}</p>
                        )}
                        <p className="text-xs text-[#4A301F] mt-0.5">{line.vi}</p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => speakChinese(line.hanzi, playbackSpeed)}
                          aria-label={`Nghe lượt thoại ${idx + 1}`}
                          className="p-1.5 rounded-lg bg-[#F3E5CA] hover:bg-[#E4CCA1] text-[#992425] cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <AiMicButton
                          compact
                          target={target}
                          isRecording={pronunciation.recordingId === targetId}
                          isGrading={pronunciation.gradingId === targetId}
                          secondsLeft={pronunciation.secondsLeft}
                          hasScore={pronunciation.resultsById[targetId]?.overallScore}
                          onClick={() => void pronunciation.startOrStopMic(target)}
                        />
                      </div>
                    </div>

                    <AiPronunciationFeedbackPanel
                      target={target}
                      speed={playbackSpeed}
                      result={pronunciation.resultsById[targetId]}
                      error={pronunciation.errorsById[targetId]}
                      showFallbackInput={pronunciation.fallbackOpenId === targetId}
                      fallbackInput={pronunciation.fallbackInput}
                      isGrading={pronunciation.gradingId === targetId}
                      onFallbackInputChange={pronunciation.setFallbackInput}
                      onSubmitFallback={() => void pronunciation.submitFallbackText(target)}
                      onRetryMic={() => void pronunciation.startOrStopMic(target)}
                      onClose={() => pronunciation.clearResult(targetId)}
                    />
                  </div>
                );
              })}
            </div>
          )}

          {/* Key Phrases */}
          {drama.keyPhrases.length > 0 && transcriptMode !== 'listen_only' && (
            <div className="rounded-xl bg-[#FAF3E3] border border-[#3B2416]/12 p-3 space-y-1.5">
              <p className="text-xs font-bold text-[#7A4A10] flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Cụm từ đinh trong vở kịch:</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {drama.keyPhrases.map((kp) => (
                  <button
                    key={kp.hanzi}
                    type="button"
                    onClick={() => speakChinese(kp.hanzi, playbackSpeed)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FFFDF8] hover:bg-[#F3E5CA] border border-[#C88A2E]/45 text-xs cursor-pointer"
                  >
                    <span className="font-hanzi font-bold text-[#992425]">{kp.hanzi}</span>
                    <span className="text-[#28664B]">{kp.pinyin}</span>
                    <span className="text-[#4A301F]">— {kp.vi}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Listening Comprehension Quiz */}
          {drama.questions.length > 0 && (
            <div className="space-y-3 pt-2 border-t border-[#3B2416]/12">
              <h6 className="text-xs sm:text-sm font-bold text-[#1F120A]">
                Câu hỏi Nghe Hiểu HSK ({Object.keys(quizAnswers).length}/{drama.questions.length} câu)
              </h6>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {drama.questions.map((q, qIdx) => {
                  const picked = quizAnswers[q.id];
                  const answered = typeof picked === 'number';
                  const isRight = answered && picked === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className="rounded-xl bg-[#FDF9F0] border border-[#3B2416]/15 p-3 space-y-2"
                    >
                      <p className="text-xs font-bold text-[#1F120A]">
                        Câu {qIdx + 1}: {q.questionVi}
                      </p>
                      <div className="space-y-1.5">
                        {q.options.map((opt, oIdx) => {
                          const rightOpt = oIdx === q.correctIndex;
                          const selected = picked === oIdx;
                          let cls =
                            'bg-[#FFFDF8] hover:bg-[#F3E5CA] border-[#3B2416]/18 text-[#1F120A]';
                          if (answered) {
                            if (rightOpt) {
                              cls = 'bg-[#ECF6F0] border-[#28664B] text-[#1E4F3A] font-bold';
                            } else if (selected) {
                              cls = 'bg-[#FFF0EC] border-[#B84233] text-[#8E2323]';
                            }
                          }
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              disabled={answered}
                              onClick={() => {
                                const ok = oIdx === q.correctIndex;
                                ancientSfx.playChime(ok);
                                if (ok) onEarnReputation?.(6);
                                setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                              }}
                              className={`w-full text-left px-3 py-1.5 rounded-lg border text-xs transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <p
                          className={`text-[11px] flex items-start gap-1 ${
                            isRight ? 'text-[#1E4F3A]' : 'text-[#8E2323]'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span>{q.explanationVi}</span>
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
