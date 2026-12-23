import { useEffect, useMemo, useState } from 'react';
import { shuffleChoicesDeep } from '../utils/shuffleChoices';
import {
  AlertCircle,
  BookMarked,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FlipHorizontal2,
  Loader2,
  MessageSquareQuote,
  Puzzle,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import type { Hsk1Episode, SpeechSpeed } from '../data/changanData';
import { getEpisodeChallenge } from '../data/episodeChallenges';
import { HEROINES, PROTAGONIST } from '../data/heroinesData';
import { HSK1_HOI1_EXTENDED } from '../data/hoi1ExtendedData';
import { HSK1_HOI2_EXTENDED } from '../data/hoi2ExtendedData';
import { HSK1_HOI3_EXTENDED } from '../data/hoi3ExtendedData';
import { HSK1_HOI4_EXTENDED } from '../data/hoi4ExtendedData';
import { HSK1_HOI5_EXTENDED } from '../data/hoi5ExtendedData';
import { getRelicForEpisode, getSceneForEpisode } from '../data/worldAssets';
import { ancientSfx } from '../utils/ancientSound';
import { speakChinese } from '../utils/speech';
import {
  buildShuffledTiles,
  evaluateSentenceOrder,
  getRoleplayProfileByName,
  loadMasteredCardIds,
  ROLEPLAY_PROFILES,
  saveMasteredCardIds,
  tokenizeChineseSentence,
  type MistakeRecord,
  type SentenceTile,
} from '../utils/studioEngine';
import LessonAiQuiz from './LessonAiQuiz';
import MistakeQuestPanel from './MistakeQuestPanel';
import { readApiJson } from '../utils/apiJson';

interface TruongAnStudioPanelProps {
  episode: Hsk1Episode;
  speed: SpeechSpeed;
  mistakes: MistakeRecord[];
  onMarkMistakeReviewed: (id: string) => void;
  onMasterPhrase: (phraseLabel: string) => void;
  onEarnReputation?: (delta: number) => void;
}

function getCharacterAvatarUrl(name: string): string {
  if (name === PROTAGONIST.name) return PROTAGONIST.portraitUrl;
  const heroine = HEROINES.find((h) => h.name === name);
  return heroine ? heroine.portraitUrl : PROTAGONIST.portraitUrl;
}

interface MistakeWeakPattern {
  patternTitleVi: string;
  diagnosisVi: string;
  memoryHookVi: string;
}

interface MistakeRemedialDrill {
  id: string;
  questionVi: string;
  hanziPrompt: string;
  options: string[];
  correctIndex: 0 | 1 | 2;
  explanationVi: string;
}

interface MistakeCoachAnalysis {
  summaryVi: string;
  weakPatterns: MistakeWeakPattern[];
  drills: MistakeRemedialDrill[];
}

export default function TruongAnStudioPanel({
  episode,
  speed,
  mistakes,
  onMarkMistakeReviewed,
  onMasterPhrase,
  onEarnReputation,
}: TruongAnStudioPanelProps) {
  const hskLevel: 1 | 2 | 3 | 4 | 5 | 6 =
    episode.id > 60
      ? 6
      : episode.id > 48
        ? 5
        : episode.id > 36
          ? 4
          : episode.id > 24
            ? 3
            : episode.id > 12
              ? 2
              : 1;
  const episodeVocab = useMemo(
    () =>
      (episode.vocabFocus || '')
        .split(/[,，、]/)
        .map((s) => s.trim())
        .filter(Boolean),
    [episode.vocabFocus]
  );
  const challenge = useMemo(() => getEpisodeChallenge(episode.id), [episode.id]);
  const sceneAsset = useMemo(() => getSceneForEpisode(episode.id), [episode.id]);
  const relicAsset = useMemo(() => getRelicForEpisode(episode.id), [episode.id]);

  // 1. Flashcard Relic Deck state
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [masteredIds, setMasteredIds] = useState<string[]>(() => loadMasteredCardIds());

  // 2. Sentence Builder Quest state
  const [sentenceIndex, setSentenceIndex] = useState<number>(0);
  const [targetTokens, setTargetTokens] = useState<string[]>([]);
  const [poolTiles, setPoolTiles] = useState<SentenceTile[]>([]);
  const [selectedTiles, setSelectedTiles] = useState<SentenceTile[]>([]);
  const [sbHintLevel, setSbHintLevel] = useState<0 | 1 | 2>(0);
  const [sbFeedback, setSbFeedback] = useState<{
    status: 'idle' | 'correct' | 'wrong';
    message: string;
  }>({ status: 'idle', message: '' });

  // 3. Roleplay Coach & AI Mistake Notebook Analyzer state
  const defaultSpeaker = useMemo(() => {
    const firstNpc = challenge.dialogue.find((d) => d.speaker !== PROTAGONIST.name)?.speaker;
    return firstNpc ?? 'Bùi Chiêu Ly';
  }, [challenge.dialogue]);
  const [selectedRoleplayName, setSelectedRoleplayName] = useState<string>(defaultSpeaker);
  const [isAnalyzingMistakes, setIsAnalyzingMistakes] = useState<boolean>(false);
  const [mistakeAnalysis, setMistakeAnalysis] = useState<MistakeCoachAnalysis | null>(null);
  const [mistakeAnalysisError, setMistakeAnalysisError] = useState<string | null>(null);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});

  // Build flashcards: Hồi 1–5 drill full extended vocab; other episodes drill scene phrases
  const vocabCards = useMemo(() => {
    const extended =
      episode.id === 1
        ? HSK1_HOI1_EXTENDED
        : episode.id === 2
          ? HSK1_HOI2_EXTENDED
          : episode.id === 3
            ? HSK1_HOI3_EXTENDED
            : episode.id === 4
              ? HSK1_HOI4_EXTENDED
              : episode.id === 5
                ? HSK1_HOI5_EXTENDED
                : null;
    if (extended) {
      return extended.vocab12.map((item, idx) => {
        const matchedPage =
          extended.storyPages.find((pg) => pg.vocabFocus.includes(item.hanzi)) ??
          extended.storyPages[0];
        const samplePanel = matchedPage.panels[0];
        return {
          id: `ep-${episode.id}-v-${idx + 1}`,
          hanzi: item.hanzi,
          pinyin: item.pinyin,
          meaning: item.meaning,
          tip: item.tip,
          example: samplePanel ? `${samplePanel.hanzi} — ${samplePanel.vi}` : matchedPage.title,
        };
      });
    }
    return episode.scenes.map((sc) => ({
      id: `ep-${episode.id}-sc-${sc.id}`,
      hanzi: sc.hanzi,
      pinyin: sc.pinyin,
      meaning: sc.vietnamese,
      tip: sc.strokeHint.mnemonic || sc.toneRule,
      example: sc.speakerQuote || sc.narration,
    }));
  }, [episode]);

  const setupSentence = (dialogueIndex: number) => {
    const lines = challenge.dialogue;
    if (!lines.length) return;
    const activeLine = lines[dialogueIndex % lines.length];
    const tokens = tokenizeChineseSentence(activeLine.hanzi, [
      ...episodeVocab,
      ...vocabCards.map((card) => card.hanzi),
    ]);
    setTargetTokens(tokens);
    setSelectedTiles([]);
    setPoolTiles(buildShuffledTiles(tokens));
    setSbHintLevel(0);
    setSbFeedback({ status: 'idle', message: '' });
  };

  // Sync automatically whenever the learner switches Hồi (episode.id)
  useEffect(() => {
    setCardIndex(0);
    setIsFlipped(false);
    setSentenceIndex(0);
    setSelectedRoleplayName(defaultSpeaker);
    setupSentence(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [episode.id]);

  // Persist mastered flashcard IDs
  useEffect(() => {
    saveMasteredCardIds(masteredIds);
  }, [masteredIds]);

  const activeCard = vocabCards[cardIndex % Math.max(1, vocabCards.length)] ?? vocabCards[0];
  const isCardMastered = activeCard ? masteredIds.includes(activeCard.id) : false;

  const activeDialogueLine =
    challenge.dialogue[sentenceIndex % Math.max(1, challenge.dialogue.length)] ??
    challenge.dialogue[0];

  const activeRoleplay = getRoleplayProfileByName(selectedRoleplayName);

  const handleToggleMastered = () => {
    if (!activeCard) return;
    setMasteredIds((prev) => {
      if (prev.includes(activeCard.id)) {
        return prev.filter((id) => id !== activeCard.id);
      }
      onMasterPhrase(`${activeCard.hanzi} (${activeCard.pinyin}) — ${activeCard.meaning}`);
      return [...prev, activeCard.id];
    });
  };

  const handlePickTile = (tileId: string) => {
    const tile = poolTiles.find((t) => t.id === tileId);
    if (!tile) return;
    setPoolTiles((prev) => prev.filter((t) => t.id !== tileId));
    setSelectedTiles((prev) => [...prev, tile]);
    setSbFeedback({ status: 'idle', message: '' });
  };

  const handleUnpickTile = (tileId: string) => {
    const tile = selectedTiles.find((t) => t.id === tileId);
    if (!tile) return;
    setSelectedTiles((prev) => prev.filter((t) => t.id !== tileId));
    setPoolTiles((prev) => [...prev, tile]);
    setSbFeedback({ status: 'idle', message: '' });
  };

  const handleCheckSentence = () => {
    const outcome = evaluateSentenceOrder(selectedTiles, targetTokens, sbHintLevel);
    if (outcome.isCorrect) {
      ancientSfx.playChime(true);
      setSbHintLevel(0);
      setSbFeedback({
        status: 'correct',
        message: `${activeDialogueLine.hanzi} (${activeDialogueLine.pinyin})`,
      });
      speakChinese(activeDialogueLine.hanzi, speed);
    } else {
      ancientSfx.playChime(false);
      setSbHintLevel(outcome.hintLevel);
      setSbFeedback({
        status: 'wrong',
        message: outcome.hintText,
      });
    }
  };

  const handleNextSentence = () => {
    const nextIdx = (sentenceIndex + 1) % Math.max(1, challenge.dialogue.length);
    setSentenceIndex(nextIdx);
    setupSentence(nextIdx);
  };

  const handleAnalyzeMistakes = async () => {
    if (mistakes.length === 0) return;
    setIsAnalyzingMistakes(true);
    setMistakeAnalysisError(null);
    setDrillAnswers({});
    try {
      const res = await fetch('/api/ai/mistake-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mistakes: mistakes.slice(0, 15).map((m) => ({
            course: m.course,
            chapterTitle: m.chapterTitle,
            prompt: m.prompt,
            wrongOption: m.wrongOption,
            correctOption: m.correctOption,
            wrongCount: m.wrongCount,
          })),
        }),
      });
      const data = (await readApiJson(res)) as MistakeCoachAnalysis & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Không thể phân tích Sổ lỗi sai lúc này. Vui lòng thử lại.');
      }
      setMistakeAnalysis(shuffleChoicesDeep(data));
    } catch (err: unknown) {
      setMistakeAnalysisError(
        err instanceof Error
          ? err.message
          : 'Không thể phân tích Sổ lỗi sai bằng AI lúc này. Vui lòng thử lại.'
      );
    } finally {
      setIsAnalyzingMistakes(false);
    }
  };

  return (
    <section
      id="taStudioExtension"
      data-testid="ta-studio-extension"
      aria-label="Xưởng Luyện Tập Tương Tác — Thẻ Lật Vật Tín, Ghép Câu Thoại & Sổ Lỗi Sai"
      className="mt-6 pt-5 border-t border-[#C88A2E]/35"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 px-1">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#B84233]" />
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#1F120A]">
            Luyện Tập Thực Chiến · {episode.title}
          </h2>
        </div>
        <span className="text-xs font-semibold text-[#5C3D24]">
          Tự động đồng bộ bối cảnh, vật tín & hội thoại theo từng Hồi
        </span>
      </div>

      {/* 3-Column Interactive Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        {/* CARD 1: Thẻ Lật Vật Tín (3D Flip Relic Flashcards) */}
        <article className="rounded-2xl bg-[#FFFDF8] border border-[#C88A2E]/45 p-4 shadow-[0_8px_22px_rgba(48,30,15,0.08)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#E2D1B5]">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#992425]">
                <FlipHorizontal2 className="w-4 h-4 shrink-0" />
                <span>
                  Thẻ Lật Vật Tín ({(cardIndex % vocabCards.length) + 1}/{vocabCards.length})
                </span>
              </h3>
              <span
                data-testid="flashcard-mastered-count"
                className="text-xs font-bold text-[#28664B] font-mono-tabular"
              >
                Đã nhớ: {masteredIds.length}
              </span>
            </div>

            {/* 3D Flip Scene */}
            <button
              type="button"
              data-testid="relic-flashcard-btn"
              onClick={() => {
                ancientSfx.playPanelRustle();
                setIsFlipped((prev) => !prev);
              }}
              aria-label={isFlipped ? 'Lật lại mặt trước thẻ Hán tự' : 'Lật xem nghĩa và mẹo nhớ thẻ Hán tự'}
              className="ta-fc-scene block w-full h-[238px] text-left cursor-pointer mb-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A2E] rounded-xl"
            >
              <div className={`ta-fc-card ${isFlipped ? 'is-flipped' : ''}`}>
                {/* Front Face */}
                <div
                  className="ta-fc-face rounded-xl border-2 border-[#C18B2C] overflow-hidden flex flex-col justify-between p-3.5 text-[#FFF8EB] bg-cover bg-center"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(28,18,14,0.58) 0%, rgba(36,20,14,0.86) 100%), url('${sceneAsset.imageUrl}')`,
                  }}
                >
                  <div className="inline-flex items-center gap-2 bg-[#140E0C]/80 border border-[#F5CF76]/60 rounded-full py-1 pl-1 pr-3 text-[11px] font-semibold text-[#FFE2A8] self-start">
                    <img
                      src={relicAsset.imageUrl}
                      alt={relicAsset.name}
                      className="w-5 h-5 rounded-full object-cover border border-[#F5CF76]"
                    />
                    <span>{relicAsset.name} · Bấm để lật</span>
                  </div>

                  <div className="text-center font-hanzi text-4xl font-bold text-[#FFF6E0] tracking-wide drop-shadow">
                    {activeCard.hanzi}
                  </div>

                  <div className="text-[11px] text-[#F3DFC1] text-center font-medium truncate">
                    {sceneAsset.name} · {sceneAsset.hanzi}
                  </div>
                </div>

                {/* Back Face */}
                <div className="ta-fc-face ta-fc-back rounded-xl border-2 border-[#C18B2C] bg-gradient-to-b from-[#FFFCF5] to-[#F6EAD4] p-3.5 flex flex-col justify-between text-[#241C18]">
                  <div>
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="font-hanzi text-2xl font-bold text-[#992425]">
                        {activeCard.hanzi}
                      </span>
                      <span className="text-sm font-bold text-[#28664B]">({activeCard.pinyin})</span>
                    </div>
                    <p className="text-sm font-bold text-[#1F120A] mt-1">
                      Nghĩa: {activeCard.meaning}
                    </p>
                    <p className="text-xs text-[#4A301F] mt-1.5 leading-relaxed line-clamp-3">
                      <strong className="text-[#1F120A]">Mẹo nhớ:</strong> {activeCard.tip}
                    </p>
                  </div>
                  <div className="text-xs bg-[#FFF8EB] px-2.5 py-2 rounded-lg border border-[#E2D1B5] text-[#3B2416]">
                    <strong className="text-[#992425]">Ngữ cảnh:</strong> {activeCard.example}
                  </div>
                </div>
              </div>
            </button>
          </div>

          {/* Flashcard Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setCardIndex((prev) => (prev - 1 + vocabCards.length) % vocabCards.length);
                  setIsFlipped(false);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F3E5CA] hover:bg-[#E7D0A8] border border-[#3B2416]/20 text-xs font-bold text-[#1F120A] cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Trước</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCardIndex((prev) => (prev + 1) % vocabCards.length);
                  setIsFlipped(false);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F3E5CA] hover:bg-[#E7D0A8] border border-[#3B2416]/20 text-xs font-bold text-[#1F120A] cursor-pointer"
              >
                <span>Sau</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => speakChinese(activeCard.hanzi, speed)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FAF3E3] hover:bg-[#EFE0C2] border border-[#C88A2E]/45 text-xs font-bold text-[#1F120A] cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5 text-[#B84233]" />
                <span>Nghe âm</span>
              </button>
              <button
                type="button"
                data-testid="flashcard-master-btn"
                onClick={handleToggleMastered}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  isCardMastered
                    ? 'bg-[#28664B] text-[#FFFDF8] border border-[#28664B]'
                    : 'bg-[#FFFDF8] hover:bg-[#EFE0C2] text-[#1F120A] border border-[#3B2416]/25'
                }`}
              >
                {isCardMastered && <Check className="w-3.5 h-3.5" />}
                <span>{isCardMastered ? 'Đã nhớ' : 'Đánh dấu nhớ'}</span>
              </button>
            </div>
          </div>
        </article>

        {/* CARD 2: Ghép Câu Thoại (Interactive Sentence Builder Quest) */}
        <article className="rounded-2xl bg-[#FFFDF8] border border-[#C88A2E]/45 p-4 shadow-[0_8px_22px_rgba(48,30,15,0.08)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#E2D1B5]">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#992425]">
                <Puzzle className="w-4 h-4 shrink-0" />
                <span>
                  Ghép Câu Thoại ({(sentenceIndex % challenge.dialogue.length) + 1}/
                  {challenge.dialogue.length})
                </span>
              </h3>
              <button
                type="button"
                data-testid="sb-next-sentence-btn"
                onClick={handleNextSentence}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#F3E5CA] hover:bg-[#E7D0A8] text-xs font-bold text-[#1F120A] cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Đổi câu</span>
              </button>
            </div>

            <div className="text-xs sm:text-[13px] text-[#3B2416] mb-2.5 space-y-1">
              <div>
                <span className="font-semibold text-[#5C3D24]">Nhân vật: </span>
                <span className="font-bold text-[#992425]">{activeDialogueLine.speaker}</span>
              </div>
              <p className="font-medium text-[#1F120A] leading-snug">
                <span className="font-semibold text-[#5C3D24]">Ý cần ghép: </span>“
                {activeDialogueLine.vi}”
              </p>
            </div>

            {/* Dashed Answer Zone */}
            <div
              data-testid="sb-answer-zone"
              className="min-h-[54px] rounded-xl border-2 border-dashed border-[#C18B2C] bg-[#FAF3E4] p-2 flex flex-wrap gap-1.5 items-center mb-2.5"
            >
              {selectedTiles.length === 0 ? (
                <span className="text-xs text-[#7D654E] px-1">
                  Bấm thẻ chữ Hán bên dưới để xếp thành câu hoàn chỉnh...
                </span>
              ) : (
                selectedTiles.map((tile) => (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => handleUnpickTile(tile.id)}
                    className="px-2.5 py-1.5 rounded-lg bg-[#28664B] hover:bg-[#1E503A] border border-[#95D5B2] text-[#FFF8EB] font-hanzi text-base font-bold transition-colors cursor-pointer"
                  >
                    {tile.text}
                  </button>
                ))
              )}
            </div>

            {/* Shuffled Tile Pool */}
            <div data-testid="sb-pool-zone" className="flex flex-wrap gap-1.5 mb-3">
              {poolTiles.map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => handlePickTile(tile.id)}
                  className="px-2.5 py-1.5 rounded-lg bg-[#2B1C17] hover:bg-[#992425] border border-[#C18B2C] text-[#FFF8EB] font-hanzi text-base font-bold transition-colors cursor-pointer"
                >
                  {tile.text}
                </button>
              ))}
            </div>

            {/* Feedback Banner */}
            {sbFeedback.status === 'correct' && (
              <div
                data-testid="sb-feedback-correct"
                className="rounded-lg bg-[#E8F5EE] border-l-4 border-[#28664B] px-3 py-2 text-xs text-[#1B4332] mb-2"
              >
                <div className="flex items-center gap-1.5 font-bold mb-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Chính xác!</span>
                </div>
                <p className="font-hanzi text-sm font-semibold">{sbFeedback.message}</p>
              </div>
            )}

            {sbFeedback.status === 'wrong' && (
              <div
                data-testid="sb-feedback-wrong"
                className="rounded-lg bg-[#FFF6E0] border-l-4 border-[#C18B2C] px-3 py-2 text-xs text-[#5B3C11] mb-2 leading-relaxed"
              >
                <p className="font-bold">Chưa đúng trật tự — thử sắp lại nhé!</p>
                <p>{sbFeedback.message}</p>
              </div>
            )}
          </div>

          {/* Sentence Builder Controls */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              data-testid="sb-check-btn"
              onClick={handleCheckSentence}
              disabled={selectedTiles.length === 0}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#28664B] hover:bg-[#1F513B] disabled:opacity-45 text-[#FFFDF8] text-xs font-bold transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Kiểm tra</span>
            </button>
            <button
              type="button"
              onClick={() => setupSentence(sentenceIndex)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#F3E5CA] hover:bg-[#E7D0A8] border border-[#3B2416]/20 text-xs font-bold text-[#1F120A] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Xếp lại</span>
            </button>
            <button
              type="button"
              onClick={() => speakChinese(activeDialogueLine.hanzi, speed)}
              aria-label="Nghe mẫu câu cần ghép"
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-[#FAF3E3] hover:bg-[#EFE0C2] border border-[#C88A2E]/45 text-xs font-bold text-[#1F120A] cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5 text-[#B84233]" />
            </button>
          </div>
        </article>

        {/* CARD 3: Nhập Vai 6 Nhân Vật & Sổ Tay Lỗi Sai */}
        <article className="rounded-2xl bg-[#FFFDF8] border border-[#C88A2E]/45 p-4 shadow-[0_8px_22px_rgba(48,30,15,0.08)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#E2D1B5]">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#992425]">
                <MessageSquareQuote className="w-4 h-4 shrink-0" />
                <span>Nhập Vai &amp; Sổ Lỗi Sai</span>
              </h3>
              <span
                data-testid="mistake-count-badge"
                className={`text-xs font-bold font-mono-tabular px-2 py-0.5 rounded-md ${
                  mistakes.length > 0
                    ? 'bg-[#FCE8E6] text-[#992425]'
                    : 'bg-[#E8F5EE] text-[#28664B]'
                }`}
              >
                {mistakes.length} lỗi cần ôn
              </span>
            </div>

            {/* 6-Character Roleplay Selector Strip */}
            <div className="flex flex-wrap gap-1 mb-2.5" role="group" aria-label="Chọn nhân vật nhập vai">
              {ROLEPLAY_PROFILES.map((profile) => {
                const isSelected = profile.name === activeRoleplay.name;
                return (
                  <button
                    key={profile.name}
                    type="button"
                    onClick={() => setSelectedRoleplayName(profile.name)}
                    className={`px-2 py-1 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#241613] text-[#F5CF76]'
                        : 'bg-[#F3E5CA]/80 hover:bg-[#E7D0A8] text-[#3B2416]'
                    }`}
                  >
                    {profile.name.split(' ').slice(-2).join(' ')}
                  </button>
                );
              })}
            </div>

            {/* Roleplay Starter Card */}
            <div className="rounded-xl bg-[#241613] text-[#FFF8EB] p-3 mb-3 border border-[#C18B2C]/45">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2 min-w-0">
                  <img
                    src={getCharacterAvatarUrl(activeRoleplay.name)}
                    alt={activeRoleplay.name}
                    className="w-8 h-8 rounded-full object-cover object-top border border-[#F5CF76] shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#F5CF76] truncate">
                      Mở lời cùng {activeRoleplay.name}
                    </div>
                    <div className="text-[10px] text-[#E6D3B3] truncate">{activeRoleplay.tone}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => speakChinese(activeRoleplay.starterHanzi, speed)}
                  aria-label={`Nghe câu mở đầu của ${activeRoleplay.name}`}
                  className="w-7 h-7 rounded-lg bg-[#3A241E] hover:bg-[#B84233] text-[#FFE2A8] flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="font-hanzi text-base font-bold text-[#FFFDF8] leading-snug">
                {activeRoleplay.starterHanzi}
              </p>
              <p className="text-[11px] text-[#95D5B2] mt-0.5">{activeRoleplay.starterPinyin}</p>
              <p className="text-xs text-[#F2E5D0] mt-1 leading-snug">{activeRoleplay.starterVi}</p>
            </div>

            {/* Mistake Notebook + AI Analyzer Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#28664B]">
                <BookMarked className="w-3.5 h-3.5" />
                <span>Sổ tay lỗi sai cần ôn:</span>
              </div>
              {mistakes.length > 0 && (
                <button
                  type="button"
                  data-testid="analyze-mistakes-ai-btn"
                  disabled={isAnalyzingMistakes}
                  onClick={handleAnalyzeMistakes}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#B84233] hover:bg-[#963124] disabled:opacity-60 text-[#FFFDF8] text-[11px] font-bold shadow-xs cursor-pointer"
                >
                  {isAnalyzingMistakes ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Sparkles className="w-3 h-3" />
                  )}
                  <span>{isAnalyzingMistakes ? 'Đang chẩn đoán...' : 'Phân tích & Ôn AI'}</span>
                </button>
              )}
            </div>

            {mistakeAnalysisError && (
              <div
                role="alert"
                className="mb-2 rounded-lg bg-[#FFF2F0] border border-[#B84233]/40 px-2.5 py-2 text-[11px] text-[#8E2F23] flex items-start justify-between gap-2"
              >
                <div className="flex items-start gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{mistakeAnalysisError}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMistakeAnalysisError(null)}
                  aria-label="Đóng lỗi phân tích"
                  className="p-0.5 text-[#8E2F23] cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}

            {mistakeAnalysis && (
              <div
                data-testid="mistake-ai-coach-panel"
                className="mb-3 rounded-xl bg-[#FAF3E3] border border-[#C88A2E]/65 p-3 space-y-2.5 text-xs text-[#3B2416]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#992425] inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Chẩn Đoán AI & 3 Câu Củng Cố</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setMistakeAnalysis(null)}
                    aria-label="Đóng chẩn đoán AI"
                    className="p-0.5 rounded hover:bg-[#E7D0A8] text-[#6B4C35] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-[11.5px] leading-relaxed text-[#1F120A]">
                  {mistakeAnalysis.summaryVi}
                </p>

                {mistakeAnalysis.weakPatterns.length > 0 && (
                  <div className="space-y-1.5">
                    {mistakeAnalysis.weakPatterns.map((pat, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg bg-[#FFFDF8] border border-[#C88A2E]/35 p-2 space-y-0.5 text-[11px]"
                      >
                        <p className="font-bold text-[#992425]">{pat.patternTitleVi}</p>
                        <p className="text-[#3B2416]">{pat.diagnosisVi}</p>
                        <p className="text-[#28664B]">
                          <strong>Mẹo nhớ:</strong> {pat.memoryHookVi}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {mistakeAnalysis.drills.length > 0 && (
                  <div className="space-y-2 pt-1 border-t border-[#C88A2E]/30">
                    <p className="text-[11px] font-bold text-[#28664B]">
                      Luyện lại ngay ({Object.keys(drillAnswers).length}/{mistakeAnalysis.drills.length} câu):
                    </p>
                    {mistakeAnalysis.drills.map((drill, dIdx) => {
                      const picked = drillAnswers[drill.id];
                      const answered = typeof picked === 'number';
                      const isCorrect = answered && picked === drill.correctIndex;
                      return (
                        <div
                          key={drill.id}
                          className="rounded-lg bg-[#FFFDF8] border border-[#3B2416]/15 p-2.5 space-y-1.5"
                        >
                          <div className="flex items-start justify-between gap-1.5">
                            <p className="text-[11.5px] font-bold text-[#1F120A]">
                              Câu {dIdx + 1}: {drill.questionVi}
                            </p>
                            {drill.hanziPrompt && (
                              <button
                                type="button"
                                onClick={() => speakChinese(drill.hanziPrompt, speed)}
                                aria-label="Nghe câu luyện tập"
                                className="p-1 rounded bg-[#F3E5CA] hover:bg-[#E7D0A4] text-[#992425] shrink-0 cursor-pointer"
                              >
                                <Volume2 className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                          {drill.hanziPrompt && (
                            <p className="font-hanzi text-sm font-bold text-[#992425]">
                              {drill.hanziPrompt}
                            </p>
                          )}
                          <div className="space-y-1">
                            {drill.options.map((opt, oIdx) => {
                              const selected = picked === oIdx;
                              const isRightOpt = oIdx === drill.correctIndex;
                              let btnStyle =
                                'bg-[#FAF3E3] hover:bg-[#F3E5CA] border-[#3B2416]/15 text-[#1F120A]';
                              if (answered) {
                                if (isRightOpt) {
                                  btnStyle =
                                    'bg-[#E8F5EE] border-[#28664B] text-[#1B4332] font-bold';
                                } else if (selected) {
                                  btnStyle =
                                    'bg-[#FCE8E6] border-[#992425] text-[#7D1D1D]';
                                }
                              }
                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  disabled={answered}
                                  onClick={() => {
                                    ancientSfx.playChime(oIdx === drill.correctIndex);
                                    setDrillAnswers((prev) => ({
                                      ...prev,
                                      [drill.id]: oIdx,
                                    }));
                                  }}
                                  className={`w-full text-left px-2.5 py-1.5 rounded-md border text-[11.5px] transition-colors cursor-pointer disabled:cursor-default ${btnStyle}`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          {answered && (
                            <p
                              className={`text-[11px] leading-snug pt-0.5 ${
                                isCorrect ? 'text-[#28664B]' : 'text-[#992425]'
                              }`}
                            >
                              {isCorrect ? '✓ Chuẩn xác! ' : '✗ Chưa khớp: '}
                              {drill.explanationVi}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            <div
              data-testid="mistake-notebook-list"
              className="space-y-2 max-h-[155px] overflow-y-auto pr-0.5"
            >
              {mistakes.length === 0 ? (
                <p className="text-xs text-[#5F5752] bg-[#FAF3E3] rounded-lg px-3 py-2.5 border border-[#E2D1B5]">
                  Chưa có lỗi sai nào cần ôn lại. Khi chọn nhầm trong Thử Thách Hồi hoặc Khảo Hạch,
                  hệ thống sẽ tự động ghi chép tại đây.
                </p>
              ) : (
                mistakes.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-lg border border-[#E2D1B5] bg-[#FFFCF6] p-2.5 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#1F120A] truncate">
                        [{m.course}] {m.chapterTitle}
                      </span>
                      <span className="text-[11px] font-bold text-[#992425] shrink-0">
                        Sai {m.wrongCount} lần
                      </span>
                    </div>
                    <p className="text-[#992425]">
                      Đã chọn: <span className="font-hanzi font-semibold">{m.wrongOption}</span>
                    </p>
                    <p className="text-[#28664B]">
                      Đáp án:{' '}
                      <strong className="font-hanzi">{m.correctOption}</strong>
                    </p>
                    <button
                      type="button"
                      data-testid={`mark-reviewed-${m.chapterId}`}
                      onClick={() => onMarkMistakeReviewed(m.id)}
                      className="mt-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#28664B] hover:bg-[#1E503A] text-[#FFFDF8] text-[11px] font-bold cursor-pointer"
                    >
                      <Check className="w-3 h-3" />
                      <span>Đã ôn xong</span>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </article>
      </div>

      <LessonAiQuiz
        hskLevel={hskLevel}
        episodeId={episode.id}
        episodeTitle={episode.title}
        vocab={Array.from(new Set([...episodeVocab, ...vocabCards.map((card) => card.hanzi)])).slice(0, 24)}
        sentences={challenge.dialogue.map((d) => `${d.hanzi} (${d.vi})`).slice(0, 10)}
        weakSpots={mistakes
          .filter((m) => m.chapterId === episode.id)
          .map((m) => `${m.prompt} → đúng: ${m.correctOption}`)
          .slice(0, 6)}
        speed={speed}
        onEarnReputation={onEarnReputation}
      />

      <MistakeQuestPanel
        hskLevel={hskLevel}
        episodeTitle={episode.title}
        episodeVocab={episodeVocab}
        speed={speed}
        mistakes={mistakes}
        onMarkMistakeReviewed={onMarkMistakeReviewed}
        onEarnReputation={onEarnReputation}
      />
    </section>
  );
}
