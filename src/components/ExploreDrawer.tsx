import { lazy, Suspense, useEffect, useState } from 'react';
import { shuffleChoicesDeep } from '../utils/shuffleChoices';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Download,
  Heart,
  KeyRound,
  Lightbulb,
  Lock,
  MapPin,
  MessageCircle,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import {
  FINAL_EXAM_QUIZ,
  FOUR_TONES_DATA,
  HSK1_EPISODES,
  HSK_ROADMAP_6_PARTS,
  LEARNING_MODULES,
  MIDTERM_EXAM_QUIZ,
  type SpeechSpeed,
} from '../data/changanData';
import { getEpisodeChallenge } from '../data/episodeChallenges';
import {
  getHeroineById,
  HEROINES,
  PROTAGONIST,
  type HeroineId,
} from '../data/heroinesData';
import { HSK2_EPISODES, HSK2_EXAM_QUIZ } from '../data/hsk2Data';
import { HSK3_EXAM_QUIZ, HSK4_EXAM_QUIZ, HSK5_EXAM_QUIZ, HSK6_EXAM_QUIZ } from '../data/hsk34MilestoneExams';
import { HSK3_EPISODES } from '../data/hsk3EpisodesData';
import { HSK4_EPISODES } from '../data/hsk4EpisodesData';
import { HSK5_EPISODES } from '../data/hsk5EpisodesData';
import { HSK6_EPISODES } from '../data/hsk6EpisodesData';
import { getSceneForEpisode, TANG_COMIC_PAGES, TANG_RELICS, TANG_SCENES } from '../data/worldAssets';
import {
  evaluateSocraticAnswer,
  getBondStage,
  getRankByReputation,
  type MilestoneExamKey,
  type SocraticCheckResult,
} from '../utils/learningEngine';
import { speakChinese } from '../utils/speech';
import type { ScriptHskLevel } from '../data/scriptBibleTypes';

const AudioDramaStudio = lazy(() => import('./AudioDramaStudio'));
const CoreBundleExamHub = lazy(() => import('./CoreBundleExamHub'));
const ScriptBibleSection = lazy(() => import('./ScriptBibleSection'));
const SrsFlashcardTrainer = lazy(() => import('./SrsFlashcardTrainer'));
const SupportingCastSection = lazy(() => import('./SupportingCastSection'));
const VisionLensStudio = lazy(() => import('./VisionLensStudio'));

export type ExploreTab =
  | 'heroines'
  | 'cast'
  | 'srs'
  | 'audioDrama'
  | 'visionLens'
  | 'scripts'
  | 'coreExams'
  | 'world'
  | 'episodes'
  | 'roadmap'
  | 'tones'
  | 'modules';
type ExamKey = MilestoneExamKey;

interface ExploreDrawerProps {
  isOpen: boolean;
  initialTab: ExploreTab;
  initialCoreHoi?: number;
  initialScriptLevel?: ScriptHskLevel;
  activeArc: 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6';
  activeEpisodeId: number;
  completedEpisodeIds: number[];
  completedHsk2EpisodeIds: number[];
  completedHsk3EpisodeIds: number[];
  completedHsk4EpisodeIds: number[];
  completedHsk5EpisodeIds?: number[];
  completedHsk6EpisodeIds?: number[];
  activeHeroineId: HeroineId;
  heroineBonds: Record<HeroineId, number>;
  reputation: number;
  midtermPassed: boolean;
  finalPassed: boolean;
  hsk2Passed: boolean;
  hsk3Passed: boolean;
  hsk4Passed: boolean;
  hsk5Passed?: boolean;
  hsk6Passed?: boolean;
  speed: SpeechSpeed;
  onClose: () => void;
  onSelectArc: (arc: 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6') => void;
  onSelectEpisode: (episodeId: number) => void;
  onStartDialogueWithHeroine: (heroineId: HeroineId) => void;
  onEarnReputation: (delta: number) => void;
  onEarnBond: (heroineId: HeroineId, delta: number) => void;
  onMasterPhrase?: (phraseLabel: string) => void;
  onOpenWriting?: (hanzi: string) => void;
  onCompleteExam: (exam: ExamKey) => void;
  onResetProgress: () => void;
  onExportMarkdown: () => void;
}

interface QuestionFeedbackState {
  wrongCount: number;
  result: SocraticCheckResult | null;
  awarded: boolean;
}

export default function ExploreDrawer({
  isOpen,
  initialTab,
  initialCoreHoi = 1,
  initialScriptLevel = 2,
  activeArc,
  activeEpisodeId,
  completedEpisodeIds,
  completedHsk2EpisodeIds,
  completedHsk3EpisodeIds,
  completedHsk4EpisodeIds,
  completedHsk5EpisodeIds = [],
  completedHsk6EpisodeIds = [],
  activeHeroineId,
  heroineBonds,
  reputation,
  midtermPassed,
  finalPassed,
  hsk2Passed,
  hsk3Passed,
  hsk4Passed,
  hsk5Passed = false,
  hsk6Passed = false,
  speed,
  onClose,
  onSelectArc,
  onSelectEpisode,
  onStartDialogueWithHeroine,
  onEarnReputation,
  onEarnBond,
  onMasterPhrase,
  onOpenWriting,
  onCompleteExam,
  onResetProgress,
  onExportMarkdown,
}: ExploreDrawerProps) {
  const [tab, setTab] = useState<ExploreTab>(initialTab);
  const [coreTargetHoi, setCoreTargetHoi] = useState<number>(initialCoreHoi);
  const [scriptTargetLevel, setScriptTargetLevel] = useState<ScriptHskLevel>(initialScriptLevel);
  const [drawerArc, setDrawerArc] = useState<'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6'>(activeArc);
  const [activeExam, setActiveExam] = useState<ExamKey>(
    activeArc === 'hsk6'
      ? 'hsk6'
      : activeArc === 'hsk5'
        ? 'hsk5'
        : activeArc === 'hsk4'
          ? 'hsk4'
          : activeArc === 'hsk3'
            ? 'hsk3'
            : activeArc === 'hsk2'
              ? 'hsk2'
              : 'midterm'
  );
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [questionStates, setQuestionStates] = useState<Record<string, QuestionFeedbackState>>({});
  const [validationMessage, setValidationMessage] = useState<Record<string, string>>({});
  const [activeToneAudio, setActiveToneAudio] = useState<number | null>(null);
  const [speakingHeroineId, setSpeakingHeroineId] = useState<HeroineId | null>(null);
  const [altOutfitMap, setAltOutfitMap] = useState<Partial<Record<HeroineId, boolean>>>({});
  const [confirmReset, setConfirmReset] = useState<boolean>(false);
  const [zoomedPortrait, setZoomedPortrait] = useState<{
    name: string;
    hanzi: string;
    role: string;
    url: string;
  } | null>(null);

  const [lastInitialTab, setLastInitialTab] = useState<ExploreTab>(initialTab);
  if (initialTab !== lastInitialTab) {
    setLastInitialTab(initialTab);
    setTab(initialTab);
  }

  const [lastInitialCoreHoi, setLastInitialCoreHoi] = useState<number>(initialCoreHoi);
  if (initialCoreHoi !== lastInitialCoreHoi) {
    setLastInitialCoreHoi(initialCoreHoi);
    setCoreTargetHoi(initialCoreHoi);
  }

  const [lastInitialScriptLevel, setLastInitialScriptLevel] =
    useState<ScriptHskLevel>(initialScriptLevel);
  if (initialScriptLevel !== lastInitialScriptLevel) {
    setLastInitialScriptLevel(initialScriptLevel);
    setScriptTargetLevel(initialScriptLevel);
  }

  const [lastArcProp, setLastArcProp] = useState<'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6'>(activeArc);
  if (activeArc !== lastArcProp) {
    setLastArcProp(activeArc);
    setDrawerArc(activeArc);
    if (activeArc === 'hsk6') {
      setActiveExam('hsk6');
    } else if (activeArc === 'hsk5') {
      setActiveExam('hsk5');
    } else if (activeArc === 'hsk4') {
      setActiveExam('hsk4');
    } else if (activeArc === 'hsk3') {
      setActiveExam('hsk3');
    } else if (activeArc === 'hsk2') {
      setActiveExam('hsk2');
    }
  }

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomedPortrait) {
          setZoomedPortrait(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, zoomedPortrait, onClose]);

  if (!isOpen) return null;

  const rank = getRankByReputation(reputation);
  const activeQuestions = shuffleChoicesDeep(
    activeExam === 'hsk6'
      ? HSK6_EXAM_QUIZ
      : activeExam === 'hsk5'
        ? HSK5_EXAM_QUIZ
        : activeExam === 'hsk4'
          ? HSK4_EXAM_QUIZ
          : activeExam === 'hsk3'
            ? HSK3_EXAM_QUIZ
            : activeExam === 'hsk2'
              ? HSK2_EXAM_QUIZ
              : activeExam === 'final'
                ? FINAL_EXAM_QUIZ
                : MIDTERM_EXAM_QUIZ,
  );
  const solvedCount = activeQuestions.filter((q) => questionStates[q.id]?.result?.isCorrect).length;
  const currentExamAlreadyPassed =
    activeExam === 'hsk6'
      ? hsk6Passed
      : activeExam === 'hsk5'
        ? hsk5Passed
        : activeExam === 'hsk4'
          ? hsk4Passed
          : activeExam === 'hsk3'
            ? hsk3Passed
            : activeExam === 'hsk2'
              ? hsk2Passed
              : activeExam === 'final'
                ? finalPassed
                : midtermPassed;

  const displayedEpisodes =
    drawerArc === 'hsk6'
      ? HSK6_EPISODES
      : drawerArc === 'hsk5'
        ? HSK5_EPISODES
        : drawerArc === 'hsk4'
          ? HSK4_EPISODES
          : drawerArc === 'hsk3'
            ? HSK3_EPISODES
            : drawerArc === 'hsk2'
              ? HSK2_EPISODES
              : HSK1_EPISODES;
  const displayedCompletedIds =
    drawerArc === 'hsk6'
      ? completedHsk6EpisodeIds
      : drawerArc === 'hsk5'
        ? completedHsk5EpisodeIds
        : drawerArc === 'hsk4'
          ? completedHsk4EpisodeIds
          : drawerArc === 'hsk3'
            ? completedHsk3EpisodeIds
            : drawerArc === 'hsk2'
              ? completedHsk2EpisodeIds
              : completedEpisodeIds;
  const activeContextEpisode =
    displayedEpisodes.find((ep) => ep.id === activeEpisodeId) ?? displayedEpisodes[0];
  const activeContextVocab = (activeContextEpisode?.vocabFocus || '')
    .split(/[,，、]/)
    .map((w) => w.trim())
    .filter(Boolean);
  const currentHskLevel: 1 | 2 | 3 | 4 | 5 | 6 =
    activeArc === 'hsk6'
      ? 6
      : activeArc === 'hsk5'
        ? 5
        : activeArc === 'hsk4'
          ? 4
          : activeArc === 'hsk3'
            ? 3
            : activeArc === 'hsk2'
              ? 2
              : 1;

  const handleCheckQuestion = (questionId: string, correctIndex: number) => {
    const selected = selectedAnswers[questionId];
    if (selected === undefined) {
      setValidationMessage((prev) => ({
        ...prev,
        [questionId]: 'Hãy chọn một phương án trước khi kiểm tra nhé.',
      }));
      return;
    }

    setValidationMessage((prev) => ({ ...prev, [questionId]: '' }));
    const prevState = questionStates[questionId] ?? {
      wrongCount: 0,
      result: null,
      awarded: false,
    };

    const evalResult = evaluateSocraticAnswer(selected, correctIndex, prevState.wrongCount);
    const shouldAward = evalResult.isCorrect && !prevState.awarded;

    if (shouldAward) {
      onEarnReputation(evalResult.reputationDelta);
      onEarnBond(activeHeroineId, 10);
    }

    const nextStates: Record<string, QuestionFeedbackState> = {
      ...questionStates,
      [questionId]: {
        wrongCount: evalResult.isCorrect ? prevState.wrongCount : prevState.wrongCount + 1,
        result: evalResult,
        awarded: prevState.awarded || shouldAward,
      },
    };
    setQuestionStates(nextStates);

    const allSolvedNow = activeQuestions.every((q) => nextStates[q.id]?.result?.isCorrect);
    if (allSolvedNow && !currentExamAlreadyPassed) {
      onCompleteExam(activeExam);
    }
  };

  const handleResetCurrentExam = () => {
    const nextSelected = { ...selectedAnswers };
    const nextStates = { ...questionStates };
    const nextValidation = { ...validationMessage };
    for (const q of activeQuestions) {
      delete nextSelected[q.id];
      delete nextStates[q.id];
      delete nextValidation[q.id];
    }
    setSelectedAnswers(nextSelected);
    setQuestionStates(nextStates);
    setValidationMessage(nextValidation);
  };

  const handlePlayTone = (tone: number, hanzi: string) => {
    setActiveToneAudio(tone);
    speakChinese(hanzi, speed);
    window.setTimeout(() => setActiveToneAudio(null), 900);
  };

  const handleSpeakHeartToHeart = (heroineId: HeroineId, hanzi: string) => {
    setSpeakingHeroineId(heroineId);
    speakChinese(hanzi, speed, () => setSpeakingHeroineId(null));
    window.setTimeout(() => setSpeakingHeroineId(null), 2200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Thư Các Trường An — Hồng Nhan Các, Bối Cảnh & Vật Tín, HSK 1–6 và 4 Thanh Điệu"
      className="fixed inset-0 z-50 bg-[#24150C]/72 flex items-center justify-center p-2 sm:p-4"
    >
      <div className="w-full max-w-5xl max-h-[94dvh] sm:max-h-[90vh] flex flex-col rounded-2xl bg-[#FAF3E3] border border-[#C88A2E]/70 shadow-2xl overflow-hidden text-[#3B2416]">
        {/* Header & Tab Strip */}
        <div className="px-4 sm:px-6 pt-4 sm:pt-5 pb-3 sm:pb-4 border-b border-[#3B2416]/12 bg-[#F3E5CA]/65">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                Thư Các Trường An · Nhân Vật, Vật Tín & HSK 1–6
              </h3>
              <p className="text-xs sm:text-sm text-[#6B4C35] mt-1">
                <strong className="text-[#3B2416]">
                  {PROTAGONIST.name} ({PROTAGONIST.hanzi} · Tự: {PROTAGONIST.courtesyName})
                </strong>{' '}
                · {rank.title}
                {hsk6Passed
                  ? ' · Thiên Tử Đại Đường'
                  : hsk5Passed
                    ? ' · Cửu Ngũ Chí Tôn'
                    : hsk4Passed
                      ? ' · Thông Quan HSK 4'
                      : hsk3Passed
                        ? ' · Khâm Sai Tây Hành'
                        : hsk2Passed
                          ? ' · Phá Án Phủ Doãn'
                          : midtermPassed
                            ? ' · Lục Sự Thạo Việc'
                            : ''}{' '}
                ·{' '}
                <span className="font-mono-tabular font-semibold text-[#B84233]">
                  {reputation} Danh vọng
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng cửa sổ khám phá"
              className="w-9 h-9 rounded-lg bg-[#FAF3E3] hover:bg-[#EBD5AE] border border-[#3B2416]/15 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Danh mục Thư Các Trường An"
            className="mt-3 sm:mt-4 flex overflow-x-auto sm:flex-wrap gap-1.5 sm:gap-2 pb-1 sm:pb-0"
          >
            {(
              [
                { id: 'heroines', label: 'Hồng Nhan Các (5)' },
                { id: 'cast', label: 'Tuyến Nhân Vật (12)' },
                { id: 'srs', label: 'Thẻ Nhớ SRS (2.400)' },
                { id: 'audioDrama', label: 'Kịch Truyền Thanh AI' },
                { id: 'visionLens', label: 'Ống Kính Trường An' },
                { id: 'scripts', label: 'Kịch Bản HSK 2–6 (60 Hồi)' },
                { id: 'coreExams', label: '12 Đề Thi HSK 1–6' },
                { id: 'world', label: 'Truyện Tranh, Cảnh & Vật Tín' },
                { id: 'episodes', label: 'HSK 1–6 & 7 Khảo Hạch' },
                { id: 'roadmap', label: '6 Thiên HSK 1–6' },
                { id: 'tones', label: '4 Thanh & Biến Điệu' },
                { id: 'modules', label: '9 Bước Học' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                role="tab"
                type="button"
                data-testid={`explore-tab-${item.id}`}
                aria-selected={tab === item.id}
                onClick={() => setTab(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tab === item.id
                    ? 'bg-[#3B2416] text-[#FAF3E3]'
                    : 'bg-[#FAF3E3] text-[#6B4C35] hover:text-[#3B2416] border border-[#3B2416]/12'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-6">
          {/* TAB 0: Hồng Nhan Các — 16:10 Widescreen Banners + Outfit Switcher */}
          {tab === 'heroines' && (
            <div className="space-y-5">
              {/* Featured Protagonist Card: Lý Triêu Tu */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#FDF9F0] border border-[#C88A2E]/60 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setZoomedPortrait({
                      name: `${PROTAGONIST.name} (Tự: ${PROTAGONIST.courtesyName})`,
                      hanzi: PROTAGONIST.hanzi,
                      role: `${PROTAGONIST.title} · ${rank.title}`,
                      url: PROTAGONIST.portraitUrl,
                    })
                  }
                  aria-label={`Phóng to chân dung ${PROTAGONIST.name}`}
                  className="w-full sm:w-52 aspect-[16/10] rounded-xl overflow-hidden border-2 border-[#C88A2E]/80 shrink-0 shadow-sm hover:opacity-95 transition-opacity cursor-pointer bg-[#2A1B12]"
                >
                  <img
                    src={PROTAGONIST.portraitUrl}
                    alt={`Chân dung ${PROTAGONIST.name}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </button>
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h4 className="font-display text-2xl font-bold text-[#3B2416]">
                      {PROTAGONIST.name}
                    </h4>
                    <span className="font-hanzi text-lg font-semibold text-[#8A5A20]">
                      {PROTAGONIST.hanzi}
                    </span>
                    <span className="text-xs font-semibold text-[#B84233]">
                      · Tự: {PROTAGONIST.courtesyName}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-[#3B2416]">
                    {PROTAGONIST.title} · Phẩm hàm hiện tại: <strong>{rank.title}</strong> ({rank.tier})
                  </p>
                  <p className="text-xs text-[#6B4C35] leading-relaxed">
                    Lưu lạc dân gian với <strong>{PROTAGONIST.heirloom}</strong>, ẩn danh nơi phủ nha Trường An tích lũy Danh vọng, ghép nối manh mối vụ án ngân khố HSK 2 và bồi đắp Tâm Ý cùng Ngũ Mỹ Nhân qua 6 Thiên HSK 1 → HSK 6.
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-display text-2xl font-bold">
                  Hồng Nhan Các · Mạng Lưới Manh Mối & Thanh Tâm Ý
                </h4>
                <p className="text-xs sm:text-sm text-[#6B4C35] mt-0.5">
                  Trọn bộ tranh 16:9 Đại Đường · Chạm ảnh để phóng to hoặc nhấn Đổi phục trang trên từng nhân vật
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {HEROINES.map((heroine) => {
                  const bond = heroineBonds[heroine.id] ?? heroine.defaultBond;
                  const stage = getBondStage(bond);
                  const isActiveCompanion = heroine.id === activeHeroineId;
                  const isSpeakingQuote = speakingHeroineId === heroine.id;
                  const useAlt = Boolean(altOutfitMap[heroine.id] && heroine.altPortraitUrl);
                  const currentUrl =
                    useAlt && heroine.altPortraitUrl ? heroine.altPortraitUrl : heroine.portraitUrl;
                  const currentOutfitLabel = useAlt
                    ? heroine.altOutfitLabel ?? 'Thường phục'
                    : heroine.primaryOutfitLabel;

                  return (
                    <div
                      key={heroine.id}
                      data-testid={`heroine-card-${heroine.id}`}
                      className={`rounded-xl border overflow-hidden flex flex-col justify-between ${
                        isActiveCompanion
                          ? 'bg-[#FDF9F0] border-[#B84233] shadow-sm'
                          : 'bg-[#FDF9F0]/85 border-[#3B2416]/14'
                      }`}
                    >
                      {/* Widescreen 16:10 Character Banner + Outfit Toggle */}
                      <div>
                        <div className="relative w-full aspect-[16/10] bg-[#2A1B12] overflow-hidden border-b border-[#C88A2E]/35">
                          <button
                            type="button"
                            onClick={() =>
                              setZoomedPortrait({
                                name: heroine.name,
                                hanzi: heroine.hanzi,
                                role: `${heroine.role} · ${currentOutfitLabel}`,
                                url: currentUrl,
                              })
                            }
                            aria-label={`Phóng to chân dung ${heroine.name}`}
                            className="w-full h-full block cursor-pointer"
                          >
                            <img
                              src={currentUrl}
                              alt={`Chân dung ${heroine.name} (${heroine.hanzi})`}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-300"
                            />
                          </button>

                          <span className="pointer-events-none absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md bg-[#24150D]/80 text-[#F5CF76] text-[11px] font-mono-tabular font-semibold border border-[#C88A2E]/50">
                            {heroine.hskScope}
                          </span>

                          {heroine.altPortraitUrl && (
                            <button
                              type="button"
                              data-testid={`outfit-switch-${heroine.id}`}
                              onClick={() =>
                                setAltOutfitMap((prev) => ({
                                  ...prev,
                                  [heroine.id]: !prev[heroine.id],
                                }))
                              }
                              className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-md bg-[#FAF3E3]/94 hover:bg-[#F3E5CA] text-[#3B2416] text-[11px] font-semibold border border-[#C88A2E]/70 shadow-sm cursor-pointer"
                            >
                              {useAlt ? 'Về Thịnh Đường' : 'Đổi phục trang'}
                            </button>
                          )}
                        </div>

                        <div className="p-4 sm:p-5 space-y-3">
                          <div>
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <div className="flex flex-wrap items-baseline gap-1.5">
                                <h5 className="font-display text-xl font-bold text-[#3B2416]">
                                  {heroine.name}
                                </h5>
                                <span className="font-hanzi text-base font-semibold text-[#8A5A20]">
                                  {heroine.hanzi}
                                </span>
                              </div>
                              <span className="text-[11px] font-medium text-[#6B4C35]">
                                {currentOutfitLabel}
                              </span>
                            </div>
                            <p className="text-xs font-semibold text-[#B84233] mt-0.5">
                              {heroine.role}
                            </p>
                            <p className="text-xs text-[#6B4C35] leading-relaxed mt-2">
                              <strong className="text-[#3B2416]">Tính cách:</strong> {heroine.personality}
                            </p>
                            <p className="text-xs text-[#6B4C35] leading-relaxed mt-1 inline-flex items-start gap-1">
                              <KeyRound className="w-3.5 h-3.5 text-[#C88A2E] shrink-0 mt-0.5" />
                              <span>
                                <strong className="text-[#3B2416]">Manh mối:</strong> {heroine.clue}
                              </span>
                            </p>
                          </div>

                          {/* Thanh Tâm Ý Progress Meter */}
                          <div>
                            <div className="flex items-center justify-between text-xs mb-1">
                              <span className="inline-flex items-center gap-1 font-semibold text-[#3B2416]">
                                <Heart className="w-3.5 h-3.5 text-[#B84233] fill-[#B84233]" />
                                <span>Tâm Ý: {stage.label}</span>
                              </span>
                              <span className="font-mono-tabular font-semibold text-[#B84233]">
                                {bond}/100
                              </span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-[#E8D5B3] overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all duration-300"
                                style={{
                                  width: `${bond}%`,
                                  backgroundColor: heroine.accentHex,
                                }}
                              />
                            </div>
                          </div>

                          {/* Heart-to-Heart Bilingual Unlock Card */}
                          {stage.unlockedHeartToHeart ? (
                            <div className="p-3 rounded-lg bg-[#FAF3E3] border border-[#C88A2E]/45 space-y-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-semibold text-[#5F7A61]">
                                  Đã mở · Hội thoại tâm tình ({stage.label})
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleSpeakHeartToHeart(heroine.id, heroine.heartToHeart.hanzi)
                                  }
                                  aria-label={`Nghe câu tâm tình của ${heroine.name}`}
                                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold cursor-pointer ${
                                    isSpeakingQuote
                                      ? 'bg-[#B84233] text-[#FAF3E3]'
                                      : 'bg-[#F3E5CA] text-[#3B2416] hover:bg-[#E7D1A9]'
                                  }`}
                                >
                                  <Volume2 className="w-3 h-3" />
                                  <span>Nghe</span>
                                </button>
                              </div>
                              <p className="font-hanzi text-base font-bold text-[#3B2416]">
                                {heroine.heartToHeart.hanzi}
                              </p>
                              <p className="text-xs text-[#8A5A20]">{heroine.heartToHeart.pinyin}</p>
                              <p className="text-xs text-[#6B4C35] italic">
                                “{heroine.heartToHeart.vietnamese}”
                              </p>
                            </div>
                          ) : (
                            <div className="p-3 rounded-lg bg-[#F3E5CA]/55 border border-[#3B2416]/10 flex items-center gap-2 text-xs text-[#6B4C35]">
                              <Lock className="w-3.5 h-3.5 shrink-0 text-[#8A5A20]" />
                              <span>
                                Đạt <strong>{heroine.heartToHeart.unlockBond} Tâm Ý</strong> (Tri âm) để mở hội thoại tâm tình riêng cùng {heroine.name}.
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Footer Action */}
                      <div className="px-4 sm:px-5 py-3 border-t border-[#3B2416]/10 bg-[#FAF3E3]/60 flex items-center justify-between gap-2">
                        <span className="text-[11px] text-[#6B4C35]">
                          {heroine.unlockRequirementLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            onStartDialogueWithHeroine(heroine.id);
                            onClose();
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#B84233] hover:bg-[#9E3527] text-[#FAF3E3] text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>
                            {isActiveCompanion ? 'Tiếp tục 1:1' : `Đối thoại cùng ${heroine.name.split(' ').pop()}`}
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 0.5: Tuyến Nhân Vật & Gia Phả Tuyến Phụ (12 Nhân Vật) */}
          {tab === 'cast' && (
            <Suspense
              fallback={
                <div className="p-8 text-center text-sm text-[#5C3D24]">
                  Đang tải hồ sơ Tuyến Nhân Vật...
                </div>
              }
            >
              <SupportingCastSection
                activeEpisodeId={activeEpisodeId}
                activeArc={activeArc}
                speed={speed}
                onZoomPortrait={setZoomedPortrait}
              />
            </Suspense>
          )}

          {/* TAB 0.6: Kịch Bản Chi Tiết HSK 2–6 (60 Hồi × 6 Cảnh = 360 Cảnh) */}
          {tab === 'scripts' && (
            <Suspense
              fallback={
                <div className="p-8 text-center text-sm text-[#5C3D24]">
                  Đang tải bộ kịch bản HSK 2–6...
                </div>
              }
            >
              <ScriptBibleSection
                initialLevel={scriptTargetLevel}
                speed={speed}
                onJumpToExams={(coreHoi) => {
                  setCoreTargetHoi(coreHoi);
                  setTab('coreExams');
                }}
                onPlayHsk2={(epId) => {
                  onSelectArc('hsk2');
                  if (epId !== undefined) {
                    onSelectEpisode(epId);
                  }
                  onClose();
                }}
                onPlayArc={(targetArc, epId) => {
                  onSelectArc(targetArc);
                  onSelectEpisode(epId);
                  onClose();
                }}
              />
            </Suspense>
          )}

          {/* TAB 0.8: Complete Core Bundle (HSK 1 - HSK 6) · 12 Hồi, 4-Skill Quick Review & 12 Six-Section Exams */}
          {tab === 'coreExams' && (
            <Suspense
              fallback={
                <div className="p-8 text-center text-sm text-[#5C3D24]">
                  Đang tải kho 12 Đề Thi HSK 1–6...
                </div>
              }
            >
              <CoreBundleExamHub
                initialHoi={coreTargetHoi}
                speed={speed}
                onEarnReputation={onEarnReputation}
              />
            </Suspense>
          )}

          {/* TAB 1: 7 Trang Truyện Tranh Dễ Thương + 3 Vật Tín + 4 Bối Cảnh Đại Đường */}
          {tab === 'world' && (
            <div data-testid="world-assets-tab" className="space-y-7">
              {/* 7-Page Cute Watercolor Story Comics Gallery */}
              <div className="space-y-3.5">
                <div>
                  <h4 className="font-display text-2xl font-bold text-[#1F120A]">
                    7 Trang Truyện Tranh Xuyên Không · Nét Vẽ Dễ Thương (HSK 1–2)
                  </h4>
                  <p className="text-xs sm:text-sm text-[#4A301F] mt-0.5">
                    Trọn bộ 7 trang truyện 4 ô đồng bộ cùng Lý Triêu Tu và 5 Hồng Nhan — nhấn phóng to hoặc chọn Hồi để vào học kèm bóng thoại ngay
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {TANG_COMIC_PAGES.map((comic) => (
                    <div
                      key={comic.id}
                      data-testid={`comic-card-${comic.id}`}
                      className="rounded-xl bg-[#FFFDF8] border border-[#B87D28]/65 overflow-hidden flex flex-col justify-between shadow-sm"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            setZoomedPortrait({
                              name: comic.title,
                              hanzi: comic.castLabel,
                              role: `“${comic.openingSpeech}” — ${comic.openingThought}`,
                              url: comic.imageUrl,
                            })
                          }
                          aria-label={`Phóng to ${comic.title}`}
                          className="w-full aspect-[4/3] bg-[#24150D] overflow-hidden block cursor-pointer"
                        >
                          <img
                            src={comic.imageUrl}
                            alt={`${comic.title} (${comic.castLabel})`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                          />
                        </button>
                        <div className="p-3.5 space-y-1.5">
                          <h5 className="font-display text-base font-bold text-[#1F120A] leading-snug">
                            {comic.title}
                          </h5>
                          <p className="text-xs font-semibold text-[#734610]">{comic.castLabel}</p>
                          <p className="text-xs text-[#3B2416] italic leading-snug">
                            “{comic.openingSpeech}”
                          </p>
                        </div>
                      </div>
                      <div className="px-3.5 py-2.5 border-t border-[#3B2416]/12 bg-[#FAF3E3]/80 flex flex-wrap items-center gap-1.5">
                        {comic.linkedEpisodes.map((epId) => (
                          <button
                            key={epId}
                            type="button"
                            onClick={() => {
                              onSelectArc(epId >= 13 ? 'hsk2' : 'hsk1');
                              onSelectEpisode(epId);
                              onClose();
                            }}
                            className={`px-2 py-0.5 rounded text-[11px] font-semibold cursor-pointer ${
                              epId >= 13
                                ? 'bg-[#A33325] text-[#FFFDF8] hover:bg-[#82251A]'
                                : 'bg-[#1F120A] text-[#FFFDF8] hover:bg-[#3B2416]'
                            }`}
                          >
                            Hồi {epId}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3 Relics Section */}
              <div className="space-y-3.5 pt-2 border-t border-[#3B2416]/15">
                <div>
                  <h4 className="font-display text-2xl font-bold text-[#1F120A]">
                    Tam Đại Vật Tín · Mảnh Ghép Phá Án HSK 1 → HSK 6
                  </h4>
                  <p className="text-xs sm:text-sm text-[#4A301F] mt-0.5">
                    3 tín vật nối liền thân phận Tứ Hoàng tử, mạng lưới thương hội Tây Thị và mật chiếu Phủ Doãn Kỳ Án
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {TANG_RELICS.map((relic) => (
                    <div
                      key={relic.id}
                      data-testid={`relic-card-${relic.id}`}
                      className="rounded-xl bg-[#FDF9F0] border border-[#C88A2E]/60 overflow-hidden flex flex-col justify-between shadow-sm"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            setZoomedPortrait({
                              name: relic.name,
                              hanzi: relic.hanzi,
                              role: `Người nắm giữ: ${relic.holders}`,
                              url: relic.imageUrl,
                            })
                          }
                          aria-label={`Phóng to vật tín ${relic.name}`}
                          className="w-full aspect-[16/9] bg-[#2A1B12] overflow-hidden block cursor-pointer"
                        >
                          <img
                            src={relic.imageUrl}
                            alt={`${relic.name} (${relic.hanzi})`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                          />
                        </button>
                        <div className="p-4 space-y-2">
                          <div>
                            <h5 className="font-display text-lg font-bold text-[#3B2416]">
                              {relic.name}
                            </h5>
                            <p className="font-hanzi text-xs font-semibold text-[#8A5A20]">
                              {relic.hanzi}
                            </p>
                          </div>
                          <p className="text-xs text-[#3B2416] leading-relaxed">{relic.lore}</p>
                          <p className="text-[11px] font-semibold text-[#5F7A61]">{relic.hskClue}</p>
                        </div>
                      </div>
                      <div className="px-4 py-2.5 border-t border-[#3B2416]/10 bg-[#FAF3E3]/70 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-medium text-[#6B4C35] truncate">
                          {relic.holders}
                        </span>
                        <div className="flex items-center -space-x-1.5 shrink-0">
                          {relic.holderIds.map((hid) => {
                            const h = getHeroineById(hid);
                            return (
                              <img
                                key={hid}
                                src={h.portraitUrl}
                                alt={h.name}
                                title={h.name}
                                loading="lazy"
                                decoding="async"
                                className="w-6 h-6 rounded-full object-cover object-top border border-[#FAF3E3]"
                              />
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4 Tang Scenic Backgrounds Section */}
              <div className="space-y-3.5 pt-2 border-t border-[#3B2416]/12">
                <div>
                  <h4 className="font-display text-2xl font-bold">
                    Tứ Đại Bối Cảnh Trường An · Sân Khấu HSK 1 & HSK 2
                  </h4>
                  <p className="text-xs sm:text-sm text-[#6B4C35] mt-0.5">
                    4 khung cảnh Đại Đường được kết nối trực tiếp vào từng Hồi học — nhấn nút Hồi để tới ngay hiện trường
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {TANG_SCENES.map((scene) => (
                    <div
                      key={scene.id}
                      data-testid={`scene-card-${scene.id}`}
                      className="rounded-xl bg-[#FDF9F0] border border-[#3B2416]/16 overflow-hidden flex flex-col justify-between shadow-sm"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            setZoomedPortrait({
                              name: scene.name,
                              hanzi: scene.hanzi,
                              role: scene.subtitle,
                              url: scene.imageUrl,
                            })
                          }
                          aria-label={`Phóng to bối cảnh ${scene.name}`}
                          className="w-full aspect-[16/9] bg-[#2A1B12] overflow-hidden block cursor-pointer"
                        >
                          <img
                            src={scene.imageUrl}
                            alt={`${scene.name} (${scene.hanzi})`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                          />
                        </button>
                        <div className="p-4 space-y-1.5">
                          <div className="flex items-baseline justify-between gap-2">
                            <h5 className="font-display text-xl font-bold text-[#3B2416] inline-flex items-center gap-1.5">
                              <MapPin className="w-4 h-4 text-[#B84233] shrink-0" />
                              <span>{scene.name}</span>
                            </h5>
                            <span className="font-hanzi text-xs font-semibold text-[#8A5A20] shrink-0">
                              {scene.hanzi}
                            </span>
                          </div>
                          <p className="text-xs text-[#6B4C35]">{scene.atmosphere}</p>
                          <p className="text-xs text-[#3B2416] leading-relaxed">{scene.storyRole}</p>
                        </div>
                      </div>

                      <div className="px-4 py-2.5 border-t border-[#3B2416]/10 bg-[#FAF3E3]/70 flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-semibold text-[#8A5A20] mr-1">
                          Mở nhanh hồi:
                        </span>
                        {scene.linkedEpisodes.map((epId) => (
                          <button
                            key={epId}
                            type="button"
                            onClick={() => {
                              onSelectEpisode(epId);
                              onClose();
                            }}
                            className={`px-2 py-0.5 rounded text-[11px] font-semibold cursor-pointer transition-colors ${
                              epId >= 13
                                ? 'bg-[#B84233]/12 hover:bg-[#B84233] text-[#B84233] hover:text-[#FAF3E3] border border-[#B84233]/35'
                                : 'bg-[#F3E5CA] hover:bg-[#3B2416] text-[#3B2416] hover:text-[#FAF3E3]'
                            }`}
                          >
                            Hồi {epId}
                            {epId >= 13 ? ' (HSK 2)' : ''}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: HSK 1 (12 Hồi) + HSK 2 (6 Hồi) & 3 Milestone Socratic Exams */}
          {tab === 'episodes' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Sticky Column: Ngọc Bội Plaque + Arc Switcher + Episode List */}
              <div className="lg:col-span-5 lg:sticky lg:top-0 self-start space-y-2.5 max-h-[66vh] overflow-y-auto pr-1">
                {/* Lệnh Bài & Ngọc Bội Mây Rồng Plaque */}
                <div className="p-3.5 rounded-xl bg-gradient-to-br from-[#2D1C17] to-[#4A231D] text-[#FFF6E5] border border-[#C88A2E] shadow-sm space-y-2.5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#74C69D] via-[#2D6A4F] to-[#1B4332] border-2 border-[#F5CF76] flex items-center justify-center font-hanzi text-lg font-bold text-[#FFFBE6] shrink-0">
                      龙
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] text-[#F5CF76] font-medium leading-snug">
                        Ngọc Bội Mây Rồng · HSK 1 → HSK 6 (2.400 Từ)
                      </p>
                      <p className="text-sm font-bold leading-snug">
                        {hsk6Passed
                          ? 'Thiên tử Đại Đường'
                          : hsk5Passed
                            ? 'Cửu Ngũ Chí Tôn'
                            : hsk4Passed
                              ? 'Nhất phẩm Nhiếp chính'
                              : hsk3Passed
                                ? 'Tam phẩm Thượng thư'
                                : hsk2Passed
                                  ? 'Ngũ phẩm Khâm sai'
                                  : finalPassed
                                    ? 'Thất phẩm Phán quan'
                                    : midtermPassed
                                      ? 'Lục Sự Thạo Việc'
                                      : rank.title}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 pt-1.5 border-t border-white/10 font-mono-tabular text-[11px] font-bold text-[#F5CF76]">
                    <div className="rounded-md bg-white/8 px-2 py-1 text-center">HSK 1: {completedEpisodeIds.length}/12</div>
                    <div className="rounded-md bg-white/8 px-2 py-1 text-center">HSK 2: {completedHsk2EpisodeIds.length}/12</div>
                    <div className="rounded-md bg-white/8 px-2 py-1 text-center">HSK 3: {completedHsk3EpisodeIds.length}/12</div>
                    <div className="rounded-md bg-white/8 px-2 py-1 text-center">HSK 4: {completedHsk4EpisodeIds.length}/12</div>
                    <div className="rounded-md bg-white/8 px-2 py-1 text-center">HSK 5: {completedHsk5EpisodeIds.length}/12</div>
                    <div className="rounded-md bg-white/8 px-2 py-1 text-center">HSK 6: {completedHsk6EpisodeIds.length}/12</div>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#E9B949] to-[#52B788] transition-all duration-300"
                      style={{
                        width: `${Math.round(
                          ((completedEpisodeIds.length +
                            completedHsk2EpisodeIds.length +
                            completedHsk3EpisodeIds.length +
                            completedHsk4EpisodeIds.length +
                            completedHsk5EpisodeIds.length +
                            completedHsk6EpisodeIds.length) /
                            (HSK1_EPISODES.length +
                              HSK2_EPISODES.length +
                              HSK3_EPISODES.length +
                              HSK4_EPISODES.length +
                              HSK5_EPISODES.length +
                              HSK6_EPISODES.length)) *
                            100
                        )}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Arc Switcher inside Drawer */}
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-1 p-1 rounded-xl bg-[#F3E5CA] border border-[#C88A2E]/40">
                  <button
                    type="button"
                    onClick={() => setDrawerArc('hsk1')}
                    className={`py-1.5 px-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                      drawerArc === 'hsk1'
                        ? 'bg-[#3B2416] text-[#FAF3E3]'
                        : 'text-[#6B4C35] hover:text-[#3B2416]'
                    }`}
                  >
                    HSK 1 (12)
                  </button>
                  <button
                    type="button"
                    data-testid="drawer-arc-hsk2"
                    onClick={() => {
                      setDrawerArc('hsk2');
                      setActiveExam('hsk2');
                    }}
                    className={`py-1.5 px-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                      drawerArc === 'hsk2'
                        ? 'bg-[#B84233] text-[#FAF3E3]'
                        : 'text-[#6B4C35] hover:text-[#3B2416]'
                    }`}
                  >
                    HSK 2 (12)
                  </button>
                  <button
                    type="button"
                    data-testid="drawer-arc-hsk3"
                    onClick={() => {
                      setDrawerArc('hsk3');
                      setActiveExam('hsk3');
                    }}
                    className={`py-1.5 px-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                      drawerArc === 'hsk3'
                        ? 'bg-[#22577A] text-[#FAF3E3]'
                        : 'text-[#6B4C35] hover:text-[#3B2416]'
                    }`}
                  >
                    HSK 3 (12)
                  </button>
                  <button
                    type="button"
                    data-testid="drawer-arc-hsk4"
                    onClick={() => {
                      setDrawerArc('hsk4');
                      setActiveExam('hsk4');
                    }}
                    className={`py-1.5 px-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                      drawerArc === 'hsk4'
                        ? 'bg-[#7C2D12] text-[#FAF3E3]'
                        : 'text-[#6B4C35] hover:text-[#3B2416]'
                    }`}
                  >
                    HSK 4 (12)
                  </button>
                  <button
                    type="button"
                    data-testid="drawer-arc-hsk5"
                    onClick={() => {
                      setDrawerArc('hsk5');
                      setActiveExam('hsk5');
                    }}
                    className={`py-1.5 px-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                      drawerArc === 'hsk5'
                        ? 'bg-[#581C4C] text-[#FAF3E3]'
                        : 'text-[#6B4C35] hover:text-[#3B2416]'
                    }`}
                  >
                    HSK 5 (12)
                  </button>
                  <button
                    type="button"
                    data-testid="drawer-arc-hsk6"
                    onClick={() => {
                      setDrawerArc('hsk6');
                      setActiveExam('hsk6');
                    }}
                    className={`py-1.5 px-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                      drawerArc === 'hsk6'
                        ? 'bg-[#13263E] text-[#FAF3E3]'
                        : 'text-[#6B4C35] hover:text-[#3B2416]'
                    }`}
                  >
                    HSK 6 (12)
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <h4 className="font-display text-lg font-bold">
                    {drawerArc === 'hsk6'
                      ? 'Thiên 6: Thịnh Thế Trường An (12 Hồi · 600 Từ)'
                      : drawerArc === 'hsk5'
                        ? 'Thiên 5: Cửu Ngũ Chí Tôn (12 Hồi · 600 Từ)'
                        : drawerArc === 'hsk4'
                          ? 'Thiên 4: Triều Đường Phong Vân (12 Hồi · 600 Từ)'
                          : drawerArc === 'hsk3'
                            ? 'Thiên 3: Khâm Sai Tây Hành (12 Hồi · 300 Từ)'
                            : drawerArc === 'hsk2'
                              ? 'Thiên 2: Phủ Doãn Kỳ Án (12 Hồi)'
                              : 'Thiên 1: Tiềm Long Tại Dã (12 Hồi)'}
                  </h4>
                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6B4C35] hover:text-[#B84233] cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Đặt lại</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5 text-[11px]">
                      <button
                        type="button"
                        onClick={() => {
                          onResetProgress();
                          setConfirmReset(false);
                        }}
                        className="px-2 py-0.5 rounded bg-[#B84233] text-[#FAF3E3] font-semibold cursor-pointer"
                      >
                        Xác nhận
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="px-2 py-0.5 rounded bg-[#F3E5CA] text-[#3B2416] cursor-pointer"
                      >
                        Hủy
                      </button>
                    </div>
                  )}
                </div>

                {displayedEpisodes.map((ep) => {
                  const isActive = ep.id === activeEpisodeId;
                  const isDone = displayedCompletedIds.includes(ep.id);
                  const epMeta = getEpisodeChallenge(ep.id);
                  const epScene = getSceneForEpisode(ep.id);
                  return (
                    <div key={ep.id} className="space-y-2">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectEpisode(ep.id);
                          onClose();
                        }}
                        className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#FDF9F0] border-[#B84233] shadow-sm'
                            : 'bg-[#FDF9F0]/75 border-[#3B2416]/14 hover:border-[#C88A2E]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-semibold text-[#3B2416] leading-snug">
                            {ep.title}
                          </p>
                          <span
                            className={`text-[11px] font-semibold shrink-0 mt-0.5 ${
                              isActive
                                ? 'text-[#B84233]'
                                : isDone
                                  ? 'text-[#5F7A61]'
                                  : 'text-[#8A5A20]'
                            }`}
                          >
                            {isActive ? 'Đang học' : isDone ? 'Đã xong ✓' : 'Mở hồi'}
                          </span>
                        </div>
                        <p className="text-xs text-[#6B4C35] mt-1">{epScene.name}</p>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <p className="text-[11px] text-[#8A5A20] font-medium truncate">
                            {ep.grammarFocus}
                          </p>
                          <div className="flex items-center -space-x-1.5 shrink-0">
                            {epMeta.npcs.map((npcId) => {
                              const npc = getHeroineById(npcId);
                              return (
                                <img
                                  key={npcId}
                                  src={npc.portraitUrl}
                                  alt={npc.name}
                                  title={npc.name}
                                  className="w-6 h-6 rounded-full object-cover object-top border border-[#FAF3E3]"
                                />
                              );
                            })}
                          </div>
                        </div>
                      </button>

                      {ep.id === 6 && (
                        <button
                          type="button"
                          onClick={() => setActiveExam('midterm')}
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer ${
                            midtermPassed
                              ? 'bg-[#5F7A61]/15 border-[#5F7A61]/55 text-[#2C422E]'
                              : 'bg-[#FFF6E5] border-[#C88A2E] text-[#8A5A20]'
                          }`}
                        >
                          <span>Mốc Khảo Hạch Giữa Kỳ (Sau Hồi 6 · +50 đ)</span>
                          <span>{midtermPassed ? 'Đã đỗ' : 'Làm bài →'}</span>
                        </button>
                      )}
                      {ep.id === 12 && (
                        <button
                          type="button"
                          onClick={() => setActiveExam('final')}
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer ${
                            finalPassed
                              ? 'bg-[#5F7A61]/15 border-[#5F7A61]/55 text-[#2C422E]'
                              : 'bg-[#FFF0EC] border-[#B84233]/65 text-[#8E2F23]'
                          }`}
                        >
                          <span>Mốc Đại Khảo Cuối Kỳ HSK 1 (Sau Hồi 12 · +100 đ)</span>
                          <span>{finalPassed ? 'Đã đỗ' : 'Làm bài →'}</span>
                        </button>
                      )}
                      {ep.id === 18 && (
                        <button
                          type="button"
                          onClick={() => setActiveExam('hsk2')}
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer ${
                            hsk2Passed
                              ? 'bg-[#5F7A61]/15 border-[#5F7A61]/55 text-[#2C422E]'
                              : 'bg-[#FFF0EC] border-[#B84233]/65 text-[#8E2F23]'
                          }`}
                        >
                          <span>Khảo Hạch Phủ Doãn Kỳ Án (HSK 2 · +120 đ)</span>
                          <span>{hsk2Passed ? 'Đã đỗ' : 'Làm bài →'}</span>
                        </button>
                      )}
                      {ep.id === 36 && (
                        <button
                          type="button"
                          onClick={() => setActiveExam('hsk3')}
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer ${
                            hsk3Passed
                              ? 'bg-[#5F7A61]/15 border-[#5F7A61]/55 text-[#2C422E]'
                              : 'bg-[#EAF3F8] border-[#22577A]/60 text-[#163B54]'
                          }`}
                        >
                          <span>Khảo Hạch Khâm Sai Tây Hành (HSK 3 · +150 đ)</span>
                          <span>{hsk3Passed ? 'Đã đỗ' : 'Làm bài →'}</span>
                        </button>
                      )}
                      {ep.id === 48 && (
                        <button
                          type="button"
                          onClick={() => setActiveExam('hsk4')}
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer ${
                            hsk4Passed
                              ? 'bg-[#5F7A61]/15 border-[#5F7A61]/55 text-[#2C422E]'
                              : 'bg-[#F8EAE2] border-[#7C2D12]/60 text-[#7C2D12]'
                          }`}
                        >
                          <span>Đại Khảo Triều Đường Phong Vân (HSK 4 · +200 đ)</span>
                          <span>{hsk4Passed ? 'Đã đỗ' : 'Làm bài →'}</span>
                        </button>
                      )}
                      {ep.id === 60 && (
                        <button
                          type="button"
                          onClick={() => setActiveExam('hsk5')}
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer ${
                            hsk5Passed
                              ? 'bg-[#5F7A61]/15 border-[#5F7A61]/55 text-[#2C422E]'
                              : 'bg-[#F5E8F2] border-[#581C4C]/60 text-[#581C4C]'
                          }`}
                        >
                          <span>Đại Khảo Cửu Ngũ Chí Tôn (HSK 5 · +250 đ)</span>
                          <span>{hsk5Passed ? 'Đã đỗ' : 'Làm bài →'}</span>
                        </button>
                      )}
                      {ep.id === 72 && (
                        <button
                          type="button"
                          onClick={() => setActiveExam('hsk6')}
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer ${
                            hsk6Passed
                              ? 'bg-[#5F7A61]/15 border-[#5F7A61]/55 text-[#2C422E]'
                              : 'bg-[#EBF2FA] border-[#13263E]/60 text-[#13263E]'
                          }`}
                        >
                          <span>Đại Khảo Thiên Tử (HSK 6 · +300 đ)</span>
                          <span>{hsk6Passed ? 'Đã đỗ' : 'Làm bài →'}</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Right Column: 5 Official Milestone Socratic Exams */}
              <div className="lg:col-span-7 bg-[#FDF9F0] border border-[#C88A2E]/55 rounded-xl p-5 flex flex-col">
                <div className="flex flex-wrap items-center gap-1.5 pb-3 border-b border-[#3B2416]/10">
                  <button
                    type="button"
                    onClick={() => setActiveExam('midterm')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeExam === 'midterm'
                        ? 'bg-[#3B2416] text-[#FAF3E3]'
                        : 'bg-[#F3E5CA] text-[#6B4C35] hover:text-[#3B2416]'
                    }`}
                  >
                    1. Giữa Kỳ HSK 1 {midtermPassed ? '✓' : ''}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveExam('final')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeExam === 'final'
                        ? 'bg-[#3B2416] text-[#FAF3E3]'
                        : 'bg-[#F3E5CA] text-[#6B4C35] hover:text-[#3B2416]'
                    }`}
                  >
                    2. Cuối Kỳ HSK 1 {finalPassed ? '✓' : ''}
                  </button>
                  <button
                    type="button"
                    data-testid="exam-tab-hsk2"
                    onClick={() => setActiveExam('hsk2')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeExam === 'hsk2'
                        ? 'bg-[#B84233] text-[#FAF3E3]'
                        : 'bg-[#F3E5CA] text-[#6B4C35] hover:text-[#3B2416]'
                    }`}
                  >
                    3. HSK 2 {hsk2Passed ? '✓' : ''}
                  </button>
                  <button
                    type="button"
                    data-testid="exam-tab-hsk3"
                    onClick={() => setActiveExam('hsk3')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeExam === 'hsk3'
                        ? 'bg-[#22577A] text-[#FAF3E3]'
                        : 'bg-[#F3E5CA] text-[#6B4C35] hover:text-[#3B2416]'
                    }`}
                  >
                    4. Khâm Sai (HSK 3) {hsk3Passed ? '✓' : ''}
                  </button>
                  <button
                    type="button"
                    data-testid="exam-tab-hsk4"
                    onClick={() => setActiveExam('hsk4')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeExam === 'hsk4'
                        ? 'bg-[#7C2D12] text-[#FAF3E3]'
                        : 'bg-[#F3E5CA] text-[#6B4C35] hover:text-[#3B2416]'
                    }`}
                  >
                    5. Triều Đường (HSK 4) {hsk4Passed ? '✓' : ''}
                  </button>
                  <button
                    type="button"
                    data-testid="exam-tab-hsk5"
                    onClick={() => setActiveExam('hsk5')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeExam === 'hsk5'
                        ? 'bg-[#581C4C] text-[#FAF3E3]'
                        : 'bg-[#F3E5CA] text-[#6B4C35] hover:text-[#3B2416]'
                    }`}
                  >
                    6. Chí Tôn (HSK 5) {hsk5Passed ? '✓' : ''}
                  </button>
                  <button
                    type="button"
                    data-testid="exam-tab-hsk6"
                    onClick={() => setActiveExam('hsk6')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeExam === 'hsk6'
                        ? 'bg-[#13263E] text-[#FAF3E3]'
                        : 'bg-[#F3E5CA] text-[#6B4C35] hover:text-[#3B2416]'
                    }`}
                  >
                    7. Thiên Tử (HSK 6) {hsk6Passed ? '✓' : ''}
                  </button>
                </div>

                <div className="pt-3 pb-3 border-b border-[#3B2416]/10 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="font-display text-xl font-bold">
                      {activeExam === 'hsk6'
                        ? 'Đại Khảo Thiên Tử Đại Đường (HSK 6 · Hồi 61–72)'
                        : activeExam === 'hsk5'
                          ? 'Đại Khảo Cửu Ngũ Chí Tôn (HSK 5 · Hồi 49–60)'
                          : activeExam === 'hsk4'
                            ? 'Đại Khảo Triều Đường Phong Vân (HSK 4 · Hồi 37–48)'
                            : activeExam === 'hsk3'
                              ? 'Khảo Hạch Khâm Sai Tây Hành (HSK 3 · Hồi 25–36)'
                              : activeExam === 'hsk2'
                                ? 'Khảo Hạch Phủ Doãn Kỳ Án (HSK 2 · Hồi 13–24)'
                                : activeExam === 'midterm'
                                  ? 'Sát Hạch Lục Sự Nhập Phủ (Giữa Kỳ · Hồi 1–6)'
                                  : 'Đại Khảo Cuối Kỳ HSK 1: Đêm Giao Thừa Thăng Phẩm'}
                    </h4>
                    <p className="text-xs text-[#6B4C35] mt-0.5">
                      {activeExam === 'hsk6'
                        ? 'Hoàn thành 6/6 câu thành ngữ điển cố & thượng tầng chính sự HSK 6 nhận danh hiệu Thiên Tử Đại Đường & +300 Danh vọng'
                        : activeExam === 'hsk5'
                          ? 'Hoàn thành 6/6 câu văn ngôn & chính luận HSK 5 nhận ngôi vị Cửu Ngũ Chí Tôn & +250 Danh vọng'
                          : activeExam === 'hsk4'
                            ? 'Hoàn thành 6/6 câu câu phức triều chính nhận danh hiệu Nhất phẩm Nhiếp chính & +200 Danh vọng'
                            : activeExam === 'hsk3'
                              ? 'Hoàn thành 6/6 câu ngữ pháp Tây Hành nhận danh hiệu Tam phẩm Thượng thư & +150 Danh vọng'
                              : activeExam === 'hsk2'
                                ? 'Hoàn thành 3/3 câu phá án ngân khố nhận danh hiệu Ngũ phẩm Khâm sai & +120 Danh vọng'
                                : activeExam === 'midterm'
                                  ? 'Hoàn thành 3/3 câu nhận danh hiệu Lục Sự Thạo Việc & thưởng +50 Danh vọng'
                                  : 'Hoàn thành 3/3 câu thăng Thất phẩm Phán quan & thưởng +100 Danh vọng'}
                    </p>
                  </div>
                  <span className="text-xs font-mono-tabular font-semibold text-[#5F7A61]">
                    Đúng {solvedCount}/{activeQuestions.length}
                  </span>
                </div>

                <div className="mt-4 space-y-4">
                  {activeQuestions.map((q, qIdx) => {
                    const qState = questionStates[q.id];
                    const isSolved = qState?.result?.isCorrect ?? false;
                    const isThinking = qState?.result && !qState.result.isCorrect;

                    return (
                      <fieldset
                        key={q.id}
                        className="p-4 rounded-xl bg-[#FAF3E3]/75 border border-[#3B2416]/10 space-y-2.5"
                      >
                        <legend className="text-sm font-semibold text-[#3B2416] px-1">
                          Câu {qIdx + 1}: {q.prompt}
                        </legend>

                        <div className="space-y-1.5">
                          {q.options.map((opt, optIdx) => {
                            const isSelected = selectedAnswers[q.id] === optIdx;
                            const showCorrect = isSolved && optIdx === q.correctIndex;
                            const showWrongAttempt = isThinking && isSelected;
                            return (
                              <label
                                key={optIdx}
                                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border text-xs sm:text-sm cursor-pointer transition-colors ${
                                  showCorrect
                                    ? 'bg-[#5F7A61]/15 border-[#5F7A61] text-[#2C422E] font-medium'
                                    : showWrongAttempt
                                      ? 'bg-[#C88A2E]/14 border-[#C88A2E] text-[#5C3A13]'
                                      : isSelected
                                        ? 'bg-[#F3E5CA] border-[#C88A2E] text-[#3B2416]'
                                        : 'bg-[#FDF9F0] border-[#3B2416]/12 hover:border-[#C88A2E]/60'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={q.id}
                                  checked={isSelected}
                                  disabled={isSolved}
                                  onChange={() => {
                                    setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                                    setValidationMessage((prev) => ({ ...prev, [q.id]: '' }));
                                  }}
                                  className="accent-[#B84233]"
                                />
                                <span>{opt}</span>
                              </label>
                            );
                          })}
                        </div>

                        {validationMessage[q.id] && (
                          <p role="alert" className="text-xs font-semibold text-[#B84233]">
                            {validationMessage[q.id]}
                          </p>
                        )}

                        {isThinking && qState?.result && (
                          <div
                            data-testid={`socratic-hint-${q.id}`}
                            className="p-3 rounded-lg bg-[#FFF8EB] border border-[#C88A2E]/60 text-xs text-[#4A2E1A] flex items-start gap-2.5"
                          >
                            <Lightbulb className="w-4 h-4 text-[#C88A2E] shrink-0 mt-0.5" />
                            <div>
                              <p className="font-semibold text-[#8A5A20]">
                                Suy tư · Gợi ý bước {qState.result.hintLevel} (Chưa lộ đáp án)
                              </p>
                              <p className="mt-0.5 leading-relaxed">
                                {qState.result.hintLevel === 1 ? q.hintStep1 : q.hintStep2}
                              </p>
                            </div>
                          </div>
                        )}

                        {isSolved && (
                          <div
                            data-testid={`socratic-praise-${q.id}`}
                            className="p-3 rounded-lg bg-[#5F7A61]/12 border border-[#5F7A61]/45 text-xs text-[#2C422E] flex items-start gap-2.5"
                          >
                            <Sparkles className="w-4 h-4 text-[#5F7A61] shrink-0 mt-0.5" />
                            <div>
                              <p className="font-semibold">
                                Thán phục (+20 Danh vọng · +10 Tâm Ý)
                              </p>
                              <p className="mt-0.5 leading-relaxed text-[#3B2416]">
                                {q.explanation}
                              </p>
                            </div>
                          </div>
                        )}

                        {!isSolved && (
                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={() => handleCheckQuestion(q.id, q.correctIndex)}
                              className="px-3.5 py-1.5 rounded-lg bg-[#B84233] hover:bg-[#9E3527] text-[#FAF3E3] text-xs font-semibold cursor-pointer"
                            >
                              Kiểm tra câu {qIdx + 1}
                            </button>
                          </div>
                        )}
                      </fieldset>
                    );
                  })}
                </div>

                {(solvedCount === activeQuestions.length || currentExamAlreadyPassed) && (
                  <div
                    data-testid="quiz-result-banner"
                    className="mt-4 p-4 rounded-xl bg-[#5F7A61]/14 border border-[#5F7A61]/45 flex items-center gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#5F7A61] text-[#FAF3E3] flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div className="text-xs sm:text-sm">
                      <p className="font-semibold text-[#2C422E] flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#5F7A61]" />
                        {activeExam === 'hsk6'
                          ? 'Thông Quan Đại Khảo HSK 6 · Thiên Tử Đại Đường (Thịnh Thế Trường An · +300 đ)!'
                          : activeExam === 'hsk5'
                            ? 'Thông Quan Đại Khảo HSK 5 · Đăng Cơ Cửu Ngũ Chí Tôn (+250 đ)!'
                            : activeExam === 'hsk4'
                              ? 'Thông Quan Đại Khảo HSK 4 · Phong Nhất Phẩm Nhiếp Chính (+200 đ)!'
                              : activeExam === 'hsk3'
                                ? 'Đỗ Khảo Hạch Khâm Sai Tây Hành (HSK 3) · Thăng Tam Phẩm Thượng Thư (+150 đ)!'
                                : activeExam === 'hsk2'
                                  ? 'Phá Án Phủ Doãn Kỳ Án · Thăng Ngũ Phẩm Khâm Sai (+120 đ)!'
                                  : activeExam === 'midterm'
                                    ? 'Đỗ Sát Hạch Giữa Kỳ · Danh hiệu Lục Sự Thạo Việc (+50 đ)!'
                                    : 'Đỗ Đại Khảo HSK 1 · Thăng Thất Phẩm Phán Quan (+100 đ)!'}
                      </p>
                      <p className="text-xs text-[#3B2416] mt-0.5">
                        {activeExam === 'hsk6'
                          ? 'Lý Triêu Tu cùng Ngũ Mỹ Nhân khai mở Thịnh thế Trường An, vạn bang triều bái — bạn đã làm chủ trọn vẹn 2.400 từ vựng HSK 1–6!'
                          : activeExam === 'hsk5'
                            ? 'Lý Triêu Tu đăng cơ Hoàng đế Đại Đường, sắc phong Bùi Chiêu Ly làm Hoàng hậu — bạn đã làm chủ trọn vẹn 1.800 từ vựng HSK 1–5!'
                            : activeExam === 'hsk4'
                              ? 'Lý Triêu Tu cùng Ngũ Mỹ Nhân luận tội quyền thần thành công trước ngai vàng — bạn đã làm chủ trọn vẹn 1.200 từ vựng HSK 1–4!'
                              : activeExam === 'hsk3'
                                ? 'Chúc mừng Khâm sai phá trọn âm mưu Tây Vực — sẵn sàng bước vào Thiên 4: Triều Đường Phong Vân (HSK 4)!'
                                : activeExam === 'hsk2'
                                  ? 'Chúc mừng Lý Triêu Tu cùng Ngũ Mỹ Nhân phá trọn vụ ngân khố — sẵn sàng mở Thiên 3: Khâm Sai Tây Hành (HSK 3)!'
                                  : activeExam === 'midterm'
                                    ? 'Bùi Chiêu Ly & Thẩm Thanh Loan chúc mừng Vô Trần công tử! Hãy tiếp tục Hồi 7–12.'
                                    : 'Chúc mừng Lý Triêu Tu nhận mật chiếu ngân khố — chuyển sang Thiên 2: Phủ Doãn Kỳ Án (HSK 2) ngay thôi!'}
                      </p>
                    </div>
                  </div>
                )}

                {activeQuestions.some((q) => questionStates[q.id]) && (
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleResetCurrentExam}
                      className="px-3.5 py-2 rounded-lg bg-[#F3E5CA] hover:bg-[#E7D1A9] text-[#3B2416] text-xs font-medium cursor-pointer"
                    >
                      Ôn lại bài khảo hạch này
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: 6 Thiên HSK 1 -> HSK 6 Imperial Story Roadmap */}
          {tab === 'roadmap' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-display text-2xl font-bold">
                    Hành Trình Phục Vị · 6 Thiên Tiểu Thuyết HSK 1 → HSK 6
                  </h4>
                  <p className="text-xs sm:text-sm text-[#6B4C35] mt-0.5">
                    Đã mở trọn vẹn cả 6 Thiên HSK 1 → HSK 6 · 72 Hồi tương tác · 2.400 từ vựng & 4 kỹ năng
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#5F7A61]">
                  HSK 1 ({completedEpisodeIds.length}/12) · HSK 2 ({completedHsk2EpisodeIds.length}/12) · HSK 3 ({completedHsk3EpisodeIds.length}/12) · HSK 4 ({completedHsk4EpisodeIds.length}/12) · HSK 5 ({completedHsk5EpisodeIds.length}/12) · HSK 6 ({completedHsk6EpisodeIds.length}/12)
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {HSK_ROADMAP_6_PARTS.map((part, idx) => {
                  const isPlayable = idx >= 0 && idx <= 5;
                  return (
                    <div
                      key={part.level}
                      className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${
                        isPlayable
                          ? idx === 5
                            ? 'bg-[#FDF9F0] border-[#13263E] shadow-sm'
                            : idx === 4
                              ? 'bg-[#FDF9F0] border-[#581C4C] shadow-sm'
                              : idx === 3
                                ? 'bg-[#FDF9F0] border-[#7C2D12] shadow-sm'
                                : idx === 2
                                  ? 'bg-[#FDF9F0] border-[#22577A] shadow-sm'
                                  : 'bg-[#FDF9F0] border-[#B84233] shadow-sm'
                          : 'bg-[#FDF9F0]/70 border-[#3B2416]/12'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                          <span
                            className={`font-bold ${
                              idx === 5
                                ? 'text-[#13263E]'
                                : idx === 4
                                  ? 'text-[#581C4C]'
                                  : idx === 3
                                    ? 'text-[#7C2D12]'
                                    : idx === 2
                                      ? 'text-[#22577A]'
                                      : 'text-[#B84233]'
                            }`}
                          >
                            {part.level}
                          </span>
                          <span className={isPlayable ? 'text-[#5F7A61] font-semibold' : 'text-[#6B4C35]'}>
                            {idx === 0
                              ? 'Đang mở · 12 Hồi'
                              : idx === 1
                                ? 'Đang mở · 12 Hồi HSK 2'
                                : idx === 2
                                  ? 'Đang mở · 12 Hồi · 300 Từ'
                                  : idx >= 3 && idx <= 5
                                    ? 'Đang mở · 12 Hồi · 600 Từ'
                                    : 'Lộ trình tiếp theo'}
                          </span>
                        </div>
                        <h5 className="font-display text-xl font-bold text-[#3B2416] mt-1">
                          {part.title}
                        </h5>
                        <p className="text-xs font-semibold text-[#8A5A20] mt-1">
                          Phẩm hàm: {part.rank}
                        </p>
                        <p className="text-xs text-[#6B4C35] mt-1">
                          Bối cảnh: {part.setting}
                        </p>
                        <p className="text-xs text-[#3B2416] mt-2 leading-relaxed">
                          {part.plotSummary}
                        </p>
                        <p className="text-xs text-[#6B4C35] mt-2.5 pt-2.5 border-t border-[#3B2416]/10 leading-relaxed">
                          <strong className="text-[#3B2416]">Ngữ pháp:</strong> {part.grammarSummary}
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        {isPlayable ? (
                          <button
                            type="button"
                            onClick={() => {
                              onSelectArc(
                                idx === 5
                                  ? 'hsk6'
                                  : idx === 4
                                    ? 'hsk5'
                                    : idx === 3
                                      ? 'hsk4'
                                      : idx === 2
                                        ? 'hsk3'
                                        : idx === 1
                                          ? 'hsk2'
                                          : 'hsk1'
                              );
                              onClose();
                            }}
                            className={`w-full py-2 px-3 rounded-lg text-[#FAF3E3] text-xs font-semibold cursor-pointer transition-colors ${
                              idx === 5
                                ? 'bg-[#13263E] hover:bg-[#0B1726]'
                                : idx === 4
                                  ? 'bg-[#581C4C] hover:bg-[#3F1236]'
                                  : idx === 3
                                    ? 'bg-[#7C2D12] hover:bg-[#5A1E0A]'
                                    : idx === 2
                                      ? 'bg-[#22577A] hover:bg-[#163B54]'
                                      : 'bg-[#B84233] hover:bg-[#9E3527]'
                            }`}
                          >
                            {idx === 5
                              ? 'Vào học Thiên 6 (HSK 6 · 600 Từ) →'
                              : idx === 4
                                ? 'Vào học Thiên 5 (HSK 5 · 600 Từ) →'
                                : idx === 3
                                  ? 'Vào học Thiên 4 (HSK 4 · 600 Từ) →'
                                  : idx === 2
                                    ? 'Vào học Thiên 3 (HSK 3 · 300 Từ) →'
                                    : idx === 1
                                      ? 'Vào học Thiên 2 (HSK 2) →'
                                      : 'Vào học Thiên 1 (HSK 1) →'}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setCoreTargetHoi(idx * 2 + 1);
                              setTab('coreExams');
                            }}
                            className="w-full py-2 px-3 rounded-lg bg-[#3B2416] hover:bg-[#1F120A] text-[#FAF3E3] text-xs font-semibold cursor-pointer transition-colors"
                          >
                            Mở Đề Thi & Ôn Bù {part.level} →
                          </button>
                        )}

                        {idx >= 1 && idx <= 5 && (
                          <button
                            type="button"
                            onClick={() => {
                              setScriptTargetLevel((idx + 1) as ScriptHskLevel);
                              setTab('scripts');
                            }}
                            className="w-full py-1.5 px-3 rounded-lg bg-[#FAF3E3] hover:bg-[#EBD5AE] border border-[#C88A2E]/65 text-[#3B2416] text-xs font-semibold cursor-pointer transition-colors"
                          >
                            Đọc Kịch Bản 12 Hồi ({part.level} · 72 Cảnh)
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: Interactive 4 Tones & Full Sandhi Lab */}
          {tab === 'tones' && (
            <div className="space-y-5">
              <div>
                <h4 className="font-display text-2xl font-bold">
                  Phòng Luyện 4 Thanh Điệu & Quy Tắc Biến Điệu
                </h4>
                <p className="text-xs sm:text-sm text-[#6B4C35] mt-0.5">
                  Chạm từng thẻ để nghe chuẩn âm Bắc Kinh ở tốc độ hiện tại ({speed}x) và nắm trọn bộ biến điệu Thanh 3 · 不 · 一
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {FOUR_TONES_DATA.map((card) => {
                  const isPlaying = activeToneAudio === card.tone;
                  return (
                    <button
                      key={card.tone}
                      type="button"
                      onClick={() => handlePlayTone(card.tone, card.exampleHanzi)}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                        isPlaying
                          ? 'bg-[#FDF9F0] border-[#B84233] shadow-md'
                          : 'bg-[#FDF9F0] border-[#C88A2E]/45 hover:border-[#B84233]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs text-[#8A5A20] font-semibold">
                          <span>{card.name}</span>
                          <Volume2 className={`w-4 h-4 ${isPlaying ? 'text-[#B84233]' : 'text-[#5F7A61]'}`} />
                        </div>

                        <div className="my-3 rounded-lg bg-[#FAF3E3] border border-[#3B2416]/10 p-2">
                          <svg
                            viewBox="0 0 100 90"
                            className="w-full h-20"
                            role="img"
                            aria-label={`Đường cao độ ${card.name}`}
                          >
                            <line x1="10" y1="20" x2="90" y2="20" stroke="#3B2416" strokeOpacity="0.14" strokeDasharray="3 3" />
                            <line x1="10" y1="46" x2="90" y2="46" stroke="#3B2416" strokeOpacity="0.14" strokeDasharray="3 3" />
                            <line x1="10" y1="72" x2="90" y2="72" stroke="#3B2416" strokeOpacity="0.14" strokeDasharray="3 3" />
                            <path
                              d={card.svgPath}
                              fill="none"
                              stroke={isPlaying ? '#B84233' : '#C88A2E'}
                              strokeWidth="5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>

                        <div className="flex items-baseline justify-between">
                          <span className="font-hanzi text-3xl font-bold text-[#3B2416]">
                            {card.exampleHanzi}
                          </span>
                          <span className="text-lg font-semibold text-[#B84233]">
                            {card.examplePinyin}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-[#3B2416] mt-1">
                          Nghĩa: {card.meaning}
                        </p>
                        <p className="text-xs text-[#6B4C35] mt-1 leading-relaxed">
                          {card.pitchDesc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-[#FDF9F0] border border-[#3B2416]/12">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#8A5A20]">
                    Quy tắc 1 · Biến điệu thanh 3
                  </p>
                  <p className="text-sm font-semibold text-[#3B2416] mt-1">
                    nǐ hǎo → ní hǎo · hěn hǎo → hén hǎo
                  </p>
                  <p className="text-xs text-[#6B4C35] mt-1 leading-relaxed">
                    Hai thanh 3 đứng sát nhau, thanh đầu tự động nâng lên thanh 2 cho mượt hơi.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FDF9F0] border border-[#3B2416]/12">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#8A5A20]">
                    Quy tắc 2 · Biến điệu 不 & 一
                  </p>
                  <p className="text-sm font-semibold text-[#3B2416] mt-1">
                    不是 → bú shì · 一个 → yí gè · 一起 → yìqǐ
                  </p>
                  <p className="text-xs text-[#6B4C35] mt-1 leading-relaxed">
                    Trước thanh 4: bù → bú, yī → yí. Trước thanh 1, 2, 3: yī đọc thành thanh 4 (yì).
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FDF9F0] border border-[#3B2416]/12">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#8A5A20]">
                    Quy tắc 3 · j / q / x / y gặp ü
                  </p>
                  <p className="text-sm font-semibold text-[#3B2416] mt-1">
                    xué (学) · qù (去) · yǔ (语)
                  </p>
                  <p className="text-xs text-[#6B4C35] mt-1 leading-relaxed">
                    Lược hai dấu chấm trên mặt chữ nhưng miệng vẫn giữ tròn môi như âm ü.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: Full 9 Learning Modules + Markdown Export */}
          {tab === 'modules' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-display text-2xl font-bold">
                    Quy Trình 9 Bước Học Chuẩn (20 Phút/Ngày)
                  </h4>
                  <p className="text-xs sm:text-sm text-[#6B4C35] mt-0.5">
                    Tiến độ HSK 1–3, 3 Kỳ Khảo Hạch và Thanh Tâm Ý Ngũ Mỹ Nhân được lưu tự động và xuất ra Markdown
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onExportMarkdown}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#5F7A61] hover:bg-[#4D664F] text-[#FAF3E3] text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>Xuất Tóm Tắt Tiến Độ (.md)</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {LEARNING_MODULES.map((mod) => (
                  <div
                    key={mod.id}
                    className="p-4 rounded-xl bg-[#FDF9F0] border border-[#3B2416]/12 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#8A5A20] font-medium">
                        <span className="font-mono-tabular inline-flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5" />
                          Bước {String(mod.id).padStart(2, '0')}
                        </span>
                        <span>{mod.duration}</span>
                      </div>
                      <h5 className="font-semibold text-sm text-[#3B2416] mt-1.5">{mod.title}</h5>
                      <p className="text-xs text-[#6B4C35] mt-1.5 leading-relaxed">{mod.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB SRS: 2,400-Word Spaced Repetition Flashcard Trainer (HSK 1-6) */}
          {tab === 'srs' && (
            <Suspense
              fallback={
                <div className="p-10 text-center text-sm font-semibold text-[#5C3D24]">
                  Đang tải bộ Thẻ Nhớ SRS 2.400 từ Trường An...
                </div>
              }
            >
              <SrsFlashcardTrainer
                speed={speed}
                initialLevel={
                  activeArc === 'hsk6'
                    ? 6
                    : activeArc === 'hsk5'
                      ? 5
                      : activeArc === 'hsk4'
                        ? 4
                        : activeArc === 'hsk3'
                          ? 3
                          : activeArc === 'hsk2'
                            ? 2
                            : 'all'
                }
                onEarnReputation={onEarnReputation}
                onMasterPhrase={onMasterPhrase}
                onOpenWriting={onOpenWriting}
              />
            </Suspense>
          )}

          {/* TAB AUDIO DRAMA: Multi-Speaker HSK Listening Studio */}
          {tab === 'audioDrama' && (
            <Suspense
              fallback={
                <div className="p-10 text-center text-sm font-semibold text-[#5C3D24]">
                  Đang mở phòng thu Kịch Truyền Thanh AI Trường An...
                </div>
              }
            >
              <AudioDramaStudio
                activeArc={activeArc}
                activeHeroineId={activeHeroineId}
                episodeTitle={activeContextEpisode?.title ?? 'Hồi 1: Trường An Phong Hoa Lục'}
                episodeVocab={activeContextVocab}
                speed={speed}
                onEarnReputation={onEarnReputation}
                onMasterPhrase={onMasterPhrase}
              />
            </Suspense>
          )}

          {/* TAB VISION LENS: Real-World Image to SRS Cards */}
          {tab === 'visionLens' && (
            <Suspense
              fallback={
                <div className="p-10 text-center text-sm font-semibold text-[#5C3D24]">
                  Đang mở Ống Kính Trường An (Gemini Vision)...
                </div>
              }
            >
              <VisionLensStudio
                defaultHskLevel={currentHskLevel}
                speed={speed}
                onEarnReputation={onEarnReputation}
              />
            </Suspense>
          )}
        </div>

        {/* Full Widescreen Lightbox Modal (Characters, Scenes & Relics) */}
        {zoomedPortrait && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Xem tranh ${zoomedPortrait.name}`}
            className="fixed inset-0 z-60 bg-[#1B100A]/82 flex items-center justify-center p-4"
            onClick={() => setZoomedPortrait(null)}
          >
            <div
              className="relative w-full max-w-3xl rounded-2xl bg-[#FAF3E3] border-2 border-[#C88A2E] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setZoomedPortrait(null)}
                aria-label="Đóng xem tranh"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#FAF3E3]/95 hover:bg-[#EBD5AE] border border-[#3B2416]/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4 text-[#3B2416]" />
              </button>
              <div className="aspect-[16/9] w-full bg-[#2A1B12]">
                <img
                  src={zoomedPortrait.url}
                  alt={zoomedPortrait.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="px-5 py-3.5 bg-[#FAF3E3] border-t border-[#C88A2E]/40 flex items-baseline justify-between gap-3">
                <div>
                  <p className="font-display text-2xl font-bold text-[#3B2416]">
                    {zoomedPortrait.name}{' '}
                    <span className="font-hanzi text-lg text-[#8A5A20]">{zoomedPortrait.hanzi}</span>
                  </p>
                  <p className="text-xs text-[#6B4C35] mt-0.5">{zoomedPortrait.role}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
