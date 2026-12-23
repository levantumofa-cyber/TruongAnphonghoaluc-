import { useState } from 'react';
import { shuffleChoicesDeep } from '../utils/shuffleChoices';
import {
  AlertCircle,
  CheckCircle2,
  Lightbulb,
  Loader2,
  ScrollText,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type { SpeechSpeed } from '../data/changanData';
import { ancientSfx } from '../utils/ancientSound';
import { speakChinese } from '../utils/speech';
import type { MistakeRecord } from '../utils/studioEngine';
import { readApiJson } from '../utils/apiJson';

interface MistakeQuestStage {
  stageNumber: 1 | 2 | 3;
  speakerName: string;
  sceneSetupVi: string;
  clueHanzi: string;
  cluePinyin: string;
  clueVi: string;
  questionVi: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  hintVi: string;
  resolutionVi: string;
}

interface MistakeQuestData {
  caseTitleVi: string;
  caseTitleHanzi: string;
  locationVi: string;
  leadHeroineId: string;
  openingNarrativeVi: string;
  targetWords: string[];
  rewardReputation: number;
  stages: MistakeQuestStage[];
  caseConclusionVi: string;
}

interface MistakeQuestPanelProps {
  hskLevel: 1 | 2 | 3 | 4 | 5 | 6;
  episodeTitle: string;
  episodeVocab: string[];
  speed: SpeechSpeed;
  mistakes: MistakeRecord[];
  onMarkMistakeReviewed: (id: string) => void;
  onEarnReputation?: (delta: number) => void;
}

export default function MistakeQuestPanel({
  hskLevel,
  episodeTitle,
  episodeVocab,
  speed,
  mistakes,
  onMarkMistakeReviewed,
  onEarnReputation,
}: MistakeQuestPanelProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [quest, setQuest] = useState<MistakeQuestData | null>(null);
  const [stageIdx, setStageIdx] = useState(0);
  const [wrongCountOnStage, setWrongCountOnStage] = useState(0);
  const [solvedStages, setSolvedStages] = useState<Record<number, number>>({});
  const [rewardClaimed, setRewardClaimed] = useState(false);

  const handleGenerateQuest = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/ai/mistake-quest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          hskLevel,
          episodeTitle,
          mistakes: mistakes.slice(0, 8).map((m) => ({
            prompt: m.prompt,
            wrongOption: m.wrongOption,
            correctOption: m.correctOption,
            course: m.course,
          })),
          weakWords: episodeVocab.slice(0, 10),
        }),
      });
      const data = (await readApiJson(res)) as MistakeQuestData & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Không thể dựng ngoại truyện phá án lúc này.');
      }
      setQuest(shuffleChoicesDeep(data));
      setStageIdx(0);
      setWrongCountOnStage(0);
      setSolvedStages({});
      setRewardClaimed(false);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Lỗi kết nối Ngoại Truyện AI.');
    } finally {
      setLoading(false);
    }
  };

  const currentStage = quest?.stages[stageIdx];
  const isCurrentSolved = currentStage ? typeof solvedStages[currentStage.stageNumber] === 'number' : false;
  const allSolved = Boolean(
    quest && quest.stages.every((s) => typeof solvedStages[s.stageNumber] === 'number')
  );

  const handlePickOption = (optIndex: number) => {
    if (!quest || !currentStage || isCurrentSolved) return;
    if (optIndex === currentStage.correctIndex) {
      ancientSfx.playChime(true);
      const nextSolved = { ...solvedStages, [currentStage.stageNumber]: optIndex };
      setSolvedStages(nextSolved);
      setWrongCountOnStage(0);
      speakChinese(currentStage.options[optIndex], speed);

      const solvedAllNow = quest.stages.every((s) => typeof nextSolved[s.stageNumber] === 'number');
      if (solvedAllNow && !rewardClaimed) {
        setRewardClaimed(true);
        onEarnReputation?.(quest.rewardReputation);
      }
    } else {
      ancientSfx.playChime(false);
      setWrongCountOnStage((prev) => prev + 1);
    }
  };

  return (
    <div
      data-testid="mistake-quest-panel"
      className="rounded-2xl bg-[#FFFDF8] border border-[#C88A2E]/65 p-4 sm:p-5 shadow-sm space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#992425] uppercase tracking-wider">
            <ScrollText className="w-3.5 h-3.5" />
            <span>Ngoại Truyện Phá Án Tự Sinh Từ Sổ Lỗi Sai</span>
          </div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#1F120A]">
            Vụ Án Củng Cố Phản Xạ ({mistakes.length > 0 ? `${mistakes.length} lỗi sai đang chờ` : episodeTitle})
          </h3>
        </div>

        <button
          type="button"
          data-testid="generate-mistake-quest-btn"
          disabled={loading}
          onClick={() => void handleGenerateQuest()}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#992425] hover:bg-[#7A1B1C] disabled:opacity-60 text-[#FFFDF8] text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4 text-[#F5CF76]" />
          )}
          <span>{quest ? 'Tạo vụ án mới' : 'Tạo Ngoại Truyện Phá Án (AI)'}</span>
        </button>
      </div>

      {error && (
        <div className="rounded-xl bg-[#FFF0EC] border border-[#B84233]/50 p-3 text-xs text-[#8E2323] flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {!quest && !loading && (
        <p className="text-xs sm:text-sm text-[#4A301F] bg-[#FAF3E3] rounded-xl border border-[#E2D1B5] p-3.5 leading-relaxed">
          AI sẽ lấy trực tiếp các mẫu câu bạn từng làm sai trong <strong>Sổ Lỗi Sai</strong> cùng từ vựng của{' '}
          <strong>{episodeTitle}</strong> để dựng ngay một vụ án phụ 3 chặng tại Trường An. Phá án xong bạn có thể đánh dấu ôn xong hàng loạt lỗi sai liên quan.
        </p>
      )}

      {quest && currentStage && (
        <div className="space-y-4">
          <div className="rounded-xl bg-[#F3E5CA]/65 border border-[#C88A2E]/50 p-3.5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-baseline gap-2">
                <h4 className="font-display text-lg font-bold text-[#1F120A]">{quest.caseTitleVi}</h4>
                <span className="font-hanzi text-base font-bold text-[#992425]">
                  {quest.caseTitleHanzi}
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#28664B] text-[#FFFDF8] text-[11px] font-bold">
                {quest.locationVi} · +{quest.rewardReputation} Danh vọng
              </span>
            </div>
            <p className="text-xs sm:text-[13px] text-[#3B2416] leading-relaxed">
              {quest.openingNarrativeVi}
            </p>
            {quest.targetWords.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] font-bold text-[#7A4A10]">Từ khóa phá án:</span>
                {quest.targetWords.map((w) => (
                  <span
                    key={w}
                    className="px-2 py-0.5 rounded-md bg-[#FFFDF8] border border-[#C88A2E]/45 font-hanzi text-xs font-bold text-[#1F120A]"
                  >
                    {w}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* 3-Stage Stepper */}
          <div className="flex items-center gap-2">
            {quest.stages.map((st, idx) => {
              const solved = typeof solvedStages[st.stageNumber] === 'number';
              const active = idx === stageIdx;
              return (
                <button
                  key={st.stageNumber}
                  type="button"
                  onClick={() => {
                    setStageIdx(idx);
                    setWrongCountOnStage(0);
                  }}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#3B2416] text-[#FFE3A3] border-[#3B2416]'
                      : solved
                        ? 'bg-[#ECF6F0] text-[#1E4F3A] border-[#28664B]/45'
                        : 'bg-[#FAF3E3] text-[#5C3D24] border-[#3B2416]/15'
                  }`}
                >
                  Chặng {st.stageNumber}/3 {solved ? '✓' : ''}
                </button>
              );
            })}
          </div>

          {/* Active Stage Card */}
          <div className="rounded-xl bg-[#FAF3E3]/70 border border-[#3B2416]/15 p-4 space-y-3">
            <p className="text-xs font-bold text-[#992425]">
              Nhân vật gợi manh mối: {currentStage.speakerName}
            </p>
            <p className="text-xs sm:text-sm text-[#1F120A] leading-relaxed">
              {currentStage.sceneSetupVi}
            </p>

            <div className="rounded-xl bg-[#FFFDF8] border border-[#C88A2E]/45 p-3 flex items-start justify-between gap-2.5">
              <div className="space-y-0.5">
                <p className="font-hanzi text-base sm:text-lg font-bold text-[#1F120A]">
                  {currentStage.clueHanzi}
                </p>
                {currentStage.cluePinyin && (
                  <p className="text-xs font-semibold text-[#28664B]">{currentStage.cluePinyin}</p>
                )}
                {currentStage.clueVi && (
                  <p className="text-xs text-[#4A301F]">{currentStage.clueVi}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => speakChinese(currentStage.clueHanzi, speed)}
                aria-label="Nghe manh mối"
                className="p-2 rounded-lg bg-[#F3E5CA] hover:bg-[#E7D0A4] text-[#992425] shrink-0 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm font-bold text-[#1F120A]">{currentStage.questionVi}</p>

            <div className="space-y-2">
              {currentStage.options.map((opt, idx) => {
                const isSolvedRight = isCurrentSolved && idx === currentStage.correctIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isCurrentSolved}
                    onClick={() => handlePickOption(idx)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer disabled:cursor-default ${
                      isSolvedRight
                        ? 'bg-[#ECF6F0] border-[#28664B] text-[#1E4F3A] font-bold'
                        : 'bg-[#FFFDF8] hover:bg-[#F3E5CA] border-[#3B2416]/20 text-[#1F120A]'
                    }`}
                  >
                    <span className="font-mono-tabular font-bold mr-2">{idx + 1}.</span>
                    <span className="font-hanzi">{opt}</span>
                  </button>
                );
              })}
            </div>

            {wrongCountOnStage > 0 && !isCurrentSolved && (
              <div className="rounded-lg bg-[#FFF7E6] border border-[#C88A2E]/60 p-2.5 text-xs text-[#7A4A10] flex items-start gap-2">
                <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-[#C88A2E]" />
                <span>
                  <strong>Gợi ý Socratic:</strong> {currentStage.hintVi}
                </span>
              </div>
            )}

            {isCurrentSolved && (
              <div className="rounded-lg bg-[#ECF6F0] border border-[#28664B]/45 p-3 text-xs text-[#1E4F3A] flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium">
                  <strong>✓ Chuẩn xác!</strong> {currentStage.resolutionVi}
                </span>
                {stageIdx < quest.stages.length - 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      setStageIdx((s) => s + 1);
                      setWrongCountOnStage(0);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#28664B] text-[#FFFDF8] font-bold cursor-pointer"
                  >
                    Sang Chặng {stageIdx + 2}
                  </button>
                )}
              </div>
            )}
          </div>

          {allSolved && (
            <div className="rounded-xl bg-[#ECF6F0] border-2 border-[#28664B]/60 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#1E4F3A]">
                <CheckCircle2 className="w-5 h-5" />
                <span>Phá Án Thành Công! (+{quest.rewardReputation} Danh vọng)</span>
              </div>
              <p className="text-xs sm:text-sm text-[#1F120A] leading-relaxed">
                {quest.caseConclusionVi}
              </p>
              {mistakes.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    mistakes.slice(0, 8).forEach((m) => onMarkMistakeReviewed(m.id));
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#28664B] hover:bg-[#1E503A] text-[#FFFDF8] text-xs font-bold cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Đánh dấu đã ôn xong {Math.min(8, mistakes.length)} lỗi sai liên quan</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
