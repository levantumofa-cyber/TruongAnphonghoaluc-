import { lazy, Suspense, useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  History,
  Lightbulb,
  Pause,
  PenTool,
  PhoneCall,
  Play,
  Settings,
  Sparkles,
  Star,
  Volume2,
  X,
} from 'lucide-react';
import {
  ASSETS,
  type Hsk1Episode,
  type SpeechSpeed,
  type VNChoice,
} from '../data/changanData';
import {
  getHeroineById,
  HEROINES,
  PROTAGONIST,
  type HeroineId,
} from '../data/heroinesData';
import { HSK2_VN_STEPS } from '../data/hsk2Data';
import { getEpisodeBackdrop } from '../data/episodeBackdrops';
import { TANG_SCENES, type TangSceneId } from '../data/worldAssets';
import { getBondStage, getNextVNIndex } from '../utils/learningEngine';
import { speakChinese } from '../utils/speech';
import type { MistakeRecord } from '../utils/studioEngine';
import AiRoleplayStage from './AiRoleplayStage';

const LiveVoiceRoleplayStage = lazy(() => import('./LiveVoiceRoleplayStage'));

interface HistoryEntry {
  speaker: string;
  text: string;
}

type CompanionMoodState = 'neutral' | 'praise' | 'thinking';

interface OptionTwoVisualNovelProps {
  activeArc: 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6';
  episode: Hsk1Episode;
  speed: SpeechSpeed;
  reputation: number;
  activeHeroineId: HeroineId;
  heroineBonds: Record<HeroineId, number>;
  onSelectArc: (arc: 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6') => void;
  onChangeSpeed: (speed: SpeechSpeed) => void;
  onSelectHeroine: (id: HeroineId) => void;
  onEarnReputation: (delta: number) => void;
  onEarnBond: (heroineId: HeroineId, delta: number) => void;
  onRecordMistake: (entry: Omit<MistakeRecord, 'id' | 'wrongCount'>) => void;
  onMasterPhrase: (phraseLabel: string) => void;
  onOpenWritingByHanzi: (hanzi: string) => void;
  onOpenHeroines: () => void;
  onOpenWorld: () => void;
  onOpenExplore: () => void;
  onBackToMain: () => void;
}

const HSK2_STEP_HEROINE_IDS: HeroineId[] = ['ye_qingyao', 'su_mingyue', 'pei_zhaoli'];

const HEROINE_DEFAULT_SCENE: Record<HeroineId, TangSceneId> = {
  pei_zhaoli: 'autumn_pavilion',
  shen_qingluan: 'magistrate_office',
  su_mingyue: 'west_market',
  ye_qingyao: 'autumn_pavilion',
  murong_shuang: 'snow_lanterns',
};

const SCENE_SHORT_LABELS: Record<TangSceneId, string> = {
  magistrate_office: 'Phủ Nha',
  west_market: 'Tây Thị',
  autumn_pavilion: 'Trà Đình',
  snow_lanterns: 'Đêm Tuyết',
};

const SPEAKER_THEME: Record<string, { accent: string; glow: string; badge: string }> = {
  'Lý Triêu Tu': { accent: '#f5cf76', glow: 'rgba(245, 207, 118, 0.55)', badge: 'Chủ nhân ngọc bội' },
  'Bùi Chiêu Ly': { accent: '#74c69d', glow: 'rgba(116, 198, 157, 0.55)', badge: 'Thư tịch & thế cục' },
  'Thẩm Thanh Loan': { accent: '#f4a261', glow: 'rgba(244, 162, 97, 0.55)', badge: 'Công văn phủ nha' },
  'Tô Minh Nguyệt': { accent: '#ff758f', glow: 'rgba(255, 117, 143, 0.55)', badge: 'Thương lộ Tây Thị' },
  'Diệp Thanh Dao': { accent: '#80ed99', glow: 'rgba(128, 237, 153, 0.55)', badge: 'Y đạo & dưỡng sinh' },
  'Mộ Dung Sương': { accent: '#90e0ef', glow: 'rgba(144, 224, 239, 0.55)', badge: 'Thống lĩnh biên ải' },
};

const NIGHT_CUES = ['đêm', 'khuya', 'tuyết', 'đèn lồng', 'đèn nến', 'hoàng hôn', 'chiều', '夜', '晚', '雪', '灯'];

export default function OptionTwoVisualNovel({
  activeArc,
  episode,
  speed,
  reputation,
  activeHeroineId,
  heroineBonds,
  onSelectArc,
  onChangeSpeed,
  onSelectHeroine,
  onEarnReputation,
  onEarnBond,
  onRecordMistake,
  onMasterPhrase,
  onOpenWritingByHanzi,
  onOpenHeroines,
  onOpenWorld,
  onOpenExplore,
  onBackToMain,
}: OptionTwoVisualNovelProps) {
  const [dialogueMode, setDialogueMode] = useState<'ai' | 'live' | 'scripted'>('ai');
  const [stepIndex, setStepIndex] = useState<number>(0);

  const displayedHeroineId: HeroineId =
    dialogueMode === 'scripted' && activeArc === 'hsk2'
      ? (HSK2_STEP_HEROINE_IDS[stepIndex] ?? 'ye_qingyao')
      : activeHeroineId;
  const activeHeroine = getHeroineById(displayedHeroineId);
  const steps = activeArc === 'hsk2' ? HSK2_VN_STEPS : activeHeroine.dialogueSteps;
  const activeBond = heroineBonds[activeHeroine.id] ?? activeHeroine.defaultBond;
  const bondStage = getBondStage(activeBond);

  // null = default: the Hồi's own backdrop when it has one, else the companion's usual scene.
  const [pickedSceneId, setPickedSceneId] = useState<TangSceneId | null>(null);
  const [sceneVariantMode, setSceneVariantMode] = useState<'auto' | 'primary' | 'secondary'>('auto');
  const [ambientEnabled, setAmbientEnabled] = useState<boolean>(true);
  const [feedbackLine, setFeedbackLine] = useState<string | null>(null);
  const [moodState, setMoodState] = useState<CompanionMoodState>('neutral');
  const [wrongAttemptsOnStep, setWrongAttemptsOnStep] = useState<number>(0);
  const [autoPlay, setAutoPlay] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [showPinyin, setShowPinyin] = useState<boolean>(true);
  const [showVietnamese, setShowVietnamese] = useState<boolean>(true);
  const [useAltOutfit, setUseAltOutfit] = useState<boolean>(false);
  const [masteredIds, setMasteredIds] = useState<string[]>(['vn-1']);
  const [rewardedSteps, setRewardedSteps] = useState<string[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      speaker: steps[0].speaker,
      text: steps[0].line,
    },
  ]);
  const [activeOverlay, setActiveOverlay] = useState<'none' | 'history' | 'settings'>('none');
  const [imgError, setImgError] = useState<boolean>(false);

  // Reset dialogue state cleanly when switching heroine or arc
  useEffect(() => {
    const initialSteps = activeArc === 'hsk2' ? HSK2_VN_STEPS : getHeroineById(activeHeroineId).dialogueSteps;
    setStepIndex(0);
    setFeedbackLine(null);
    setMoodState('neutral');
    setWrongAttemptsOnStep(0);
    setAutoPlay(false);
    setUseAltOutfit(false);
    setImgError(false);
    setPickedSceneId(null);
    setHistory([
      {
        speaker: initialSteps[0].speaker,
        text: initialSteps[0].line,
      },
    ]);
  }, [activeHeroineId, activeArc]);

  // A new Hồi brings its own backdrop.
  useEffect(() => {
    setPickedSceneId(null);
  }, [episode.id]);

  const currentStep = steps[stepIndex] ?? steps[0];
  const isMastered = masteredIds.includes(currentStep.id);
  const episodeBackdrop = getEpisodeBackdrop(episode.id);
  const shownEpisodeBackdrop = pickedSceneId === null ? episodeBackdrop : null;
  const vnSceneId = pickedSceneId ?? HEROINE_DEFAULT_SCENE[activeHeroineId] ?? 'autumn_pavilion';
  const tangScene = TANG_SCENES.find((s) => s.id === vnSceneId) ?? TANG_SCENES[0];
  const activeVnScene = shownEpisodeBackdrop ?? tangScene;
  const resolvedVariant: 'primary' | 'secondary' = (() => {
    if (sceneVariantMode === 'primary' || sceneVariantMode === 'secondary') {
      return sceneVariantMode;
    }
    const clue = `${currentStep.line} ${currentStep.hanzi} ${currentStep.note}`.toLowerCase();
    const hasNightCue = NIGHT_CUES.some((k) => clue.includes(k));
    if (hasNightCue && stepIndex % 2 === 1) return 'secondary';
    return stepIndex % 2 === 1 ? 'secondary' : 'primary';
  })();
  const activeBackdropUrl =
    shownEpisodeBackdrop?.imageUrl ??
    (resolvedVariant === 'secondary' ? tangScene.secondaryImageUrl : tangScene.imageUrl);
  const speakerTheme =
    SPEAKER_THEME[activeHeroine.name] ?? SPEAKER_THEME['Bùi Chiêu Ly'];
  const stageImageUrl =
    useAltOutfit && activeHeroine.altPortraitUrl
      ? activeHeroine.altPortraitUrl
      : activeHeroine.portraitUrl;

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= steps.length - 1) {
          setAutoPlay(false);
          return prev;
        }
        return prev + 1;
      });
      setFeedbackLine(null);
      setMoodState('neutral');
      setWrongAttemptsOnStep(0);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [autoPlay, steps.length]);

  const handleSpeak = (text = currentStep.hanzi) => {
    setIsSpeaking(true);
    speakChinese(text, speed, () => setIsSpeaking(false));
    window.setTimeout(() => setIsSpeaking(false), 1800);
  };

  const handleNavigate = (direction: 'prev' | 'next') => {
    setAutoPlay(false);
    setFeedbackLine(null);
    setMoodState('neutral');
    setWrongAttemptsOnStep(0);
    const nextIdx = getNextVNIndex(stepIndex, direction, steps.length);
    setStepIndex(nextIdx);
    const nextStep = steps[nextIdx];
    setHistory((prev) => {
      if (prev[prev.length - 1]?.text === nextStep.line) return prev;
      return [...prev, { speaker: nextStep.speaker, text: nextStep.line }];
    });
  };

  // Socratic Choice Evaluation: Praise + Reputation + Tâm Ý on right, Step-by-step hint on wrong (never spoils!)
  const handleChooseReply = (choice: VNChoice) => {
    setAutoPlay(false);
    handleSpeak(choice.hanzi);

    if (choice.isCorrect) {
      setMoodState('praise');
      setFeedbackLine(choice.praiseReply);
      setWrongAttemptsOnStep(0);
      setMasteredIds((prev) => (prev.includes(currentStep.id) ? prev : [...prev, currentStep.id]));
      onMasterPhrase(`${currentStep.hanzi} (${currentStep.pinyin}) — ${currentStep.vietnamese}`);

      if (!rewardedSteps.includes(currentStep.id)) {
        setRewardedSteps((prev) => [...prev, currentStep.id]);
        onEarnReputation(20);
        onEarnBond(activeHeroine.id, 15);
      }

      setHistory((prev) => [
        ...prev,
        {
          speaker: `${PROTAGONIST.name} (${PROTAGONIST.courtesyName})`,
          text: `${choice.hanzi} — ${choice.vietnamese}`,
        },
        { speaker: `${activeHeroine.name} (Thán phục)`, text: choice.praiseReply },
      ]);
    } else {
      const nextWrongCount = wrongAttemptsOnStep + 1;
      setWrongAttemptsOnStep(nextWrongCount);
      setMoodState('thinking');
      const hintText = nextWrongCount >= 2 ? choice.socraticHint2 : choice.socraticHint1;
      setFeedbackLine(hintText);
      const correctChoice = currentStep.choices?.find((c) => c.isCorrect);
      onRecordMistake({
        course:
          activeArc === 'hsk6'
            ? 'HSK 6'
            : activeArc === 'hsk5'
              ? 'HSK 5'
              : activeArc === 'hsk4'
                ? 'HSK 4'
                : activeArc === 'hsk3'
                  ? 'HSK 3'
                  : activeArc === 'hsk2'
                    ? 'HSK 2'
                    : 'HSK 1',
        chapterId:
          activeArc === 'hsk6'
            ? 61 + stepIndex
            : activeArc === 'hsk5'
              ? 49 + stepIndex
              : activeArc === 'hsk4'
                ? 37 + stepIndex
                : activeArc === 'hsk3'
                  ? 25 + stepIndex
                  : activeArc === 'hsk2'
                    ? 13 + stepIndex
                    : stepIndex + 1,
        chapterTitle: `Hội thoại 1:1 · ${activeHeroine.name}`,
        prompt: currentStep.line,
        wrongOption: `${choice.hanzi} — ${choice.vietnamese}`,
        correctOption: correctChoice
          ? `${correctChoice.hanzi} — ${correctChoice.vietnamese}`
          : currentStep.hanzi,
        hints: [choice.socraticHint1, choice.socraticHint2],
      });
      setHistory((prev) => [
        ...prev,
        {
          speaker: `${PROTAGONIST.name} (${PROTAGONIST.courtesyName})`,
          text: `${choice.hanzi} — ${choice.vietnamese}`,
        },
        { speaker: `${activeHeroine.name} (Gợi ý)`, text: hintText },
      ]);
    }
  };

  const toggleStarMastery = () => {
    setMasteredIds((prev) =>
      prev.includes(currentStep.id)
        ? prev.filter((id) => id !== currentStep.id)
        : [...prev, currentStep.id]
    );
  };

  const moodBadgeLabel =
    moodState === 'praise'
      ? 'Thán phục · Khen ngợi'
      : moodState === 'thinking'
        ? 'Suy tư · Gợi ý từng bước'
        : currentStep.mood;

  const nameplateBg =
    moodState === 'praise'
      ? 'bg-[#5F7A61]'
      : moodState === 'thinking'
        ? 'bg-[#C88A2E]'
        : 'bg-[#B5694B]';

  return (
    <section
      aria-label="Chế độ Hội Thoại 1:1 — Sân Khấu Visual Novel"
      className="w-full max-w-[1360px] min-[1700px]:max-w-[1760px] min-[2200px]:max-w-[2240px] mx-auto"
    >
      {/* Workspace Context Bar: Back · Arc Toggle · Reputation · Tâm Ý · 5-Heroine Switcher & Outfit Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 px-1">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#6B4C35]">
          <button
            type="button"
            onClick={onBackToMain}
            className="inline-flex items-center gap-1 font-semibold text-[#B84233] hover:text-[#8E2F23] cursor-pointer whitespace-nowrap"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Quay lại Học chính</span>
          </button>
          <span aria-hidden="true">·</span>

          <div
            role="group"
            aria-label="Chọn mạch đối thoại HSK 1, HSK 2, HSK 3, HSK 4, HSK 5 hoặc HSK 6"
            className="inline-flex flex-wrap items-center p-0.5 rounded-lg bg-[#F3E5CA] border border-[#C88A2E]/45"
          >
            <button
              type="button"
              onClick={() => onSelectArc('hsk1')}
              className={`px-2 py-0.5 rounded-md text-xs font-semibold cursor-pointer ${
                activeArc === 'hsk1'
                  ? 'bg-[#3B2416] text-[#FAF3E3]'
                  : 'text-[#6B4C35] hover:text-[#3B2416]'
              }`}
            >
              HSK 1
            </button>
            <button
              type="button"
              data-testid="vn-arc-hsk2"
              onClick={() => onSelectArc('hsk2')}
              className={`px-2 py-0.5 rounded-md text-xs font-semibold cursor-pointer ${
                activeArc === 'hsk2'
                  ? 'bg-[#B84233] text-[#FAF3E3]'
                  : 'text-[#6B4C35] hover:text-[#3B2416]'
              }`}
            >
              HSK 2 · Kỳ Án
            </button>
            <button
              type="button"
              data-testid="vn-arc-hsk3"
              onClick={() => onSelectArc('hsk3')}
              className={`px-2 py-0.5 rounded-md text-xs font-semibold cursor-pointer ${
                activeArc === 'hsk3'
                  ? 'bg-[#22577A] text-[#FAF3E3]'
                  : 'text-[#6B4C35] hover:text-[#3B2416]'
              }`}
            >
              HSK 3 · Tây Hành
            </button>
            <button
              type="button"
              data-testid="vn-arc-hsk4"
              onClick={() => onSelectArc('hsk4')}
              className={`px-2 py-0.5 rounded-md text-xs font-semibold cursor-pointer ${
                activeArc === 'hsk4'
                  ? 'bg-[#7C2D12] text-[#FAF3E3]'
                  : 'text-[#6B4C35] hover:text-[#3B2416]'
              }`}
            >
              HSK 4 · Triều Đường
            </button>
            <button
              type="button"
              data-testid="vn-arc-hsk5"
              onClick={() => onSelectArc('hsk5')}
              className={`px-2 py-0.5 rounded-md text-xs font-semibold cursor-pointer ${
                activeArc === 'hsk5'
                  ? 'bg-[#581C4C] text-[#FAF3E3]'
                  : 'text-[#6B4C35] hover:text-[#3B2416]'
              }`}
            >
              HSK 5 · Chí Tôn
            </button>
            <button
              type="button"
              data-testid="vn-arc-hsk6"
              onClick={() => onSelectArc('hsk6')}
              className={`px-2 py-0.5 rounded-md text-xs font-semibold cursor-pointer ${
                activeArc === 'hsk6'
                  ? 'bg-[#13263E] text-[#FAF3E3]'
                  : 'text-[#6B4C35] hover:text-[#3B2416]'
              }`}
            >
              HSK 6 · Thịnh Thế
            </button>
          </div>

          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular font-medium text-[#B84233]">
            Danh vọng: {reputation} đ
          </span>
          <span aria-hidden="true">·</span>
          <span
            data-testid="vn-bond-display"
            className="inline-flex items-center gap-1 font-medium text-[#3B2416]"
          >
            <Heart className="w-3.5 h-3.5 text-[#B84233] fill-[#B84233]" />
            <span>
              Tâm Ý {activeHeroine.name}: <strong className="font-mono-tabular">{activeBond}/100</strong> ({bondStage.label})
            </span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(activeArc !== 'hsk2' || dialogueMode === 'ai') && (
            <div
              role="group"
              aria-label="Chọn Hồng Nhan đối thoại 1:1"
              className="inline-flex flex-wrap items-center gap-1 p-0.5 rounded-lg bg-[#F3E5CA] border border-[#3B2416]/15"
            >
              {HEROINES.map((h) => {
                const selected = h.id === activeHeroine.id;
                return (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => onSelectHeroine(h.id)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'bg-[#3B2416] text-[#FAF3E3]'
                        : 'text-[#6B4C35] hover:text-[#3B2416]'
                    }`}
                  >
                    {h.name}
                  </button>
                );
              })}
            </div>
          )}

          {activeHeroine.altPortraitUrl && (
            <button
              type="button"
              data-testid="vn-outfit-toggle"
              onClick={() => setUseAltOutfit((prev) => !prev)}
              className="px-2.5 py-1.5 rounded-lg bg-[#FDF9F0] hover:bg-[#F3E5CA] border border-[#C88A2E]/65 text-xs font-semibold text-[#8A5A20] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Phục trang: {useAltOutfit ? activeHeroine.altOutfitLabel : activeHeroine.primaryOutfitLabel}
            </button>
          )}
        </div>
      </div>

      {/* Cinematic Visual Novel Theater Stage */}
      <div className="relative rounded-2xl overflow-hidden border border-[#3B2416]/25 bg-[#FAF3E3] shadow-[0_18px_45px_rgba(59,36,22,0.16)]">
        {/* Clean Solid Tang Header Bar */}
        <div className="relative z-20 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#FAF3E3] border-b border-[#C88A2E]/40">
          <div className="flex items-center gap-2">
            <div
              role="tablist"
              aria-label="Chọn chế độ Hội Thoại 1:1"
              className="inline-flex items-center p-0.5 rounded-xl bg-[#F3E5CA] border border-[#C88A2E]/60"
            >
              <button
                type="button"
                role="tab"
                aria-selected={dialogueMode === 'ai'}
                data-testid="vn-mode-ai"
                onClick={() => setDialogueMode('ai')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  dialogueMode === 'ai'
                    ? 'bg-[#B84233] text-[#FFFDF8] shadow-sm'
                    : 'text-[#6B4C35] hover:text-[#3B2416]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Nhập Vai AI</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={dialogueMode === 'live'}
                data-testid="vn-mode-live"
                onClick={() => setDialogueMode('live')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  dialogueMode === 'live'
                    ? 'bg-[#28664B] text-[#FFFDF8] shadow-sm'
                    : 'text-[#6B4C35] hover:text-[#3B2416]'
                }`}
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Đàm Đạo Live</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={dialogueMode === 'scripted'}
                data-testid="vn-mode-scripted"
                onClick={() => setDialogueMode('scripted')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  dialogueMode === 'scripted'
                    ? 'bg-[#3B2416] text-[#FAF3E3] shadow-sm'
                    : 'text-[#6B4C35] hover:text-[#3B2416]'
                }`}
              >
                Kịch Bản Mẫu
              </button>
            </div>
            {dialogueMode === 'scripted' && (
              <button
                type="button"
                onClick={() => setActiveOverlay((prev) => (prev === 'history' ? 'none' : 'history'))}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F3E5CA] hover:bg-[#EBD5AE] text-[#3B2416] border border-[#C88A2E]/55 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <History className="w-3.5 h-3.5 text-[#B84233]" />
                <span>Lịch sử ({history.length})</span>
              </button>
            )}
          </div>

          <h2 className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-[#3B2416] tracking-wide truncate">
            {activeHeroine.name} · {activeHeroine.hanzi}
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenWorld}
              className="hidden sm:inline-flex items-center px-3 py-2 rounded-xl bg-[#FDF9F0] hover:bg-[#F3E5CA] text-[#6B4C35] hover:text-[#3B2416] border border-[#3B2416]/15 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Bối Cảnh & Vật Tín
            </button>
            <button
              type="button"
              onClick={onOpenExplore}
              className="hidden md:inline-flex items-center px-3 py-2 rounded-xl bg-[#FDF9F0] hover:bg-[#F3E5CA] text-[#6B4C35] hover:text-[#3B2416] border border-[#3B2416]/15 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              HSK 1–6
            </button>
            <button
              type="button"
              onClick={() => setActiveOverlay((prev) => (prev === 'settings' ? 'none' : 'settings'))}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F3E5CA] hover:bg-[#EBD5AE] text-[#3B2416] border border-[#C88A2E]/55 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Settings className="w-4 h-4 text-[#8A5A20]" />
              <span>Cài đặt</span>
            </button>
          </div>
        </div>

        {/* TruongAnSceneDirector Control Strip: 4 Scenes · Auto/Primary/Secondary Variants · Ambient Toggle */}
        <div
          data-testid="vn-scene-director-bar"
          className="relative z-20 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-2 bg-[#1D120D] border-b border-[#C88A2E]/35 text-xs text-[#FFF6E5]"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-bold text-[#FFD166]">Cảnh động:</span>
            <span data-testid="vn-active-variant-label" className="text-[#FAF3E3]">
              {activeVnScene.name}{' '}
              ({shownEpisodeBackdrop ? 'Cảnh của hồi này' : resolvedVariant === 'secondary' ? 'Biến thể đêm/chiều' : 'Bản chính'})
            </span>
            <span aria-hidden="true" className="text-[#C88A2E]">·</span>
            <span className="text-[#95D5B2] font-semibold">
              {activeVnScene.ambientLabel}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <div
              role="group"
              aria-label="Chọn bối cảnh Đại Đường"
              className="inline-flex items-center gap-1 bg-[#2D1C14] rounded-lg p-0.5 border border-[#F5CF76]/30"
            >
              {episodeBackdrop && (
                <button
                  type="button"
                  data-testid="vn-scene-btn-episode"
                  aria-pressed={shownEpisodeBackdrop !== null}
                  onClick={() => setPickedSceneId(null)}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
                    shownEpisodeBackdrop
                      ? 'bg-[#C88A2E] text-[#1F120A]'
                      : 'text-[#FAF3E3] hover:bg-[#FAF3E3]/15'
                  }`}
                >
                  Hồi này
                </button>
              )}
              {TANG_SCENES.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  data-testid={`vn-scene-btn-${sc.id}`}
                  onClick={() => setPickedSceneId(sc.id)}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
                    !shownEpisodeBackdrop && sc.id === vnSceneId
                      ? 'bg-[#C88A2E] text-[#1F120A]'
                      : 'text-[#FAF3E3] hover:bg-[#FAF3E3]/15'
                  }`}
                >
                  {SCENE_SHORT_LABELS[sc.id]}
                </button>
              ))}
            </div>

            {!shownEpisodeBackdrop && (
            <div
              role="group"
              aria-label="Chọn biến thể ảnh nền"
              className="inline-flex items-center gap-1 bg-[#2D1C14] rounded-lg p-0.5 border border-[#F5CF76]/30"
            >
              {(
                [
                  { id: 'auto', label: 'Tự động' },
                  { id: 'primary', label: 'Bản chính' },
                  { id: 'secondary', label: 'Biến thể phụ' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  data-testid={`vn-variant-${opt.id}`}
                  onClick={() => setSceneVariantMode(opt.id)}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
                    sceneVariantMode === opt.id
                      ? 'bg-[#B84233] text-[#FFF8EB]'
                      : 'text-[#FAF3E3] hover:bg-[#FAF3E3]/15'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            )}

            <button
              type="button"
              data-testid="vn-ambient-toggle"
              onClick={() => setAmbientEnabled((prev) => !prev)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                ambientEnabled
                  ? 'bg-[#28664B] text-[#FFFDF8] border-[#95D5B2]/60'
                  : 'bg-[#2D1C14] text-[#D8C5A8] border-[#F5CF76]/30'
              }`}
            >
              {ambientEnabled ? 'Hiệu ứng: Bật' : 'Hiệu ứng: Tắt'}
            </button>
          </div>
        </div>

        {dialogueMode === 'ai' || dialogueMode === 'live' ? (
          <div className="relative">
            {dialogueMode === 'live' ? (
              <Suspense
                fallback={
                  <div className="p-10 text-center text-sm font-semibold text-[#5C3D24]">
                    Đang chuẩn bị phòng Đàm Đạo Live Gemini 4...
                  </div>
                }
              >
                <LiveVoiceRoleplayStage
                  activeArc={activeArc}
                  episode={episode}
                  activeHeroine={activeHeroine}
                  activeScene={activeVnScene}
                  backdropUrl={activeBackdropUrl}
                  portraitUrl={stageImageUrl}
                  activeBond={activeBond}
                  onEarnReputation={onEarnReputation}
                  onEarnBond={onEarnBond}
                  onMasterPhrase={onMasterPhrase}
                />
              </Suspense>
            ) : (
              <AiRoleplayStage
                activeArc={activeArc}
                episode={episode}
                activeHeroine={activeHeroine}
                activeScene={activeVnScene}
                backdropUrl={activeBackdropUrl}
                scenePictureUrl={shownEpisodeBackdrop?.imageUrl}
                portraitUrl={stageImageUrl}
                activeBond={activeBond}
                speed={speed}
                showPinyin={showPinyin}
                showVietnamese={showVietnamese}
                onEarnReputation={onEarnReputation}
                onEarnBond={onEarnBond}
                onMasterPhrase={onMasterPhrase}
                onOpenWritingByHanzi={onOpenWritingByHanzi}
              />
            )}
            {activeOverlay === 'settings' && (
              <div
                role="dialog"
                aria-label="Cài đặt sân khấu"
                className="absolute inset-0 z-30 bg-[#25160E]/72 flex items-center justify-center p-4"
              >
                <div className="w-full max-w-lg max-h-[88%] overflow-y-auto rounded-2xl bg-[#FAF3E3] border border-[#C88A2E]/70 p-5 sm:p-6 shadow-2xl text-[#3B2416]">
                  <div className="flex items-center justify-between pb-3 border-b border-[#3B2416]/12">
                    <h3 className="font-display text-2xl font-bold">Cài Đặt Đối Thoại</h3>
                    <button
                      type="button"
                      onClick={() => setActiveOverlay('none')}
                      aria-label="Đóng bảng"
                      className="w-8 h-8 rounded-lg bg-[#F3E5CA] hover:bg-[#E6D0A8] flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="mt-4 space-y-5">
                    <div>
                      <p className="text-sm font-semibold mb-2">Tốc độ giọng đọc tiếng Trung</p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => onChangeSpeed(0.75)}
                          className={`flex-1 py-2.5 px-3 rounded-lg text-sm font-medium border cursor-pointer ${
                            speed === 0.75
                              ? 'bg-[#3B2416] text-[#FAF3E3] border-[#3B2416]'
                              : 'bg-[#F3E5CA] text-[#3B2416] border-[#C88A2E]/40'
                          }`}
                        >
                          Chậm 0.75x
                        </button>
                        <button
                          type="button"
                          onClick={() => onChangeSpeed(1.0)}
                          className={`flex-1 py-2.5 px-3 rounded-lg text-sm font-medium border cursor-pointer ${
                            speed === 1.0
                              ? 'bg-[#3B2416] text-[#FAF3E3] border-[#3B2416]'
                              : 'bg-[#F3E5CA] text-[#3B2416] border-[#C88A2E]/40'
                          }`}
                        >
                          Chuẩn 1.0x
                        </button>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-[#3B2416]/12 flex gap-2">
                      <button
                        type="button"
                        onClick={() => setShowPinyin((prev) => !prev)}
                        className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium border cursor-pointer ${
                          showPinyin
                            ? 'bg-[#5F7A61] text-[#FAF3E3] border-[#5F7A61]'
                            : 'bg-[#F3E5CA] text-[#3B2416] border-[#C88A2E]/40'
                        }`}
                      >
                        {showPinyin ? 'Đang hiện Pinyin' : 'Đang ẩn Pinyin'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowVietnamese((prev) => !prev)}
                        className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium border cursor-pointer ${
                          showVietnamese
                            ? 'bg-[#5F7A61] text-[#FAF3E3] border-[#5F7A61]'
                            : 'bg-[#F3E5CA] text-[#3B2416] border-[#C88A2E]/40'
                        }`}
                      >
                        {showVietnamese ? 'Đang hiện nghĩa Việt' : 'Đang ẩn nghĩa Việt'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
        <>
        {/* Full-Bleed Widescreen Tang Scene Stage with Dynamic Primary/Secondary Backdrop + Atmospheric Particles + Character Spotlight */}
        <div
          data-testid="vn-stage-backdrop"
          className="relative w-full aspect-[16/9] lg:aspect-[16/8.6] min-h-[280px] lg:min-h-[600px] overflow-hidden bg-[#2A1B12]"
        >
          {/* Animated Scene Background Layer */}
          <div
            key={activeBackdropUrl}
            className="absolute inset-0 bg-cover bg-center transition-all duration-700 scale-[1.02]"
            style={{ backgroundImage: `url('${activeBackdropUrl}')` }}
          />

          {/* Atmospheric Dark Tang Vignette */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#140E0C]/35 via-[#140E0C]/18 to-[#120C0A]/82" />

          {/* Dynamic Atmospheric Particle Layer (Lantern Orbs / Falling Autumn Leaves / Falling Snow) */}
          {ambientEnabled && activeVnScene.ambientType !== 'none' && (
            <div
              data-testid="vn-ambient-layer"
              className="pointer-events-none absolute inset-0 overflow-hidden z-[4]"
              aria-hidden="true"
            >
              {activeVnScene.ambientType === 'leaves' ? (
                Array.from({ length: 10 }).map((_, i) => (
                  <span
                    key={`leaf-${i}`}
                    className="ta-leaf"
                    style={
                      {
                        left: `${(i * 10 + 4) % 96}%`,
                        '--dur': `${(5.5 + (i % 4) * 1.2).toFixed(1)}s`,
                        '--delay': `${((i * 0.7) % 4).toFixed(1)}s`,
                        '--drift': `${i % 2 === 0 ? 42 : -36}px`,
                      } as React.CSSProperties
                    }
                  />
                ))
              ) : activeVnScene.ambientType === 'snow' ? (
                Array.from({ length: 16 }).map((_, i) => (
                  <span
                    key={`snow-${i}`}
                    className="ta-flake"
                    style={
                      {
                        left: `${(i * 6.3 + 2) % 98}%`,
                        '--dur': `${(4.8 + (i % 5) * 1.1).toFixed(1)}s`,
                        '--delay': `${((i * 0.45) % 4.5).toFixed(1)}s`,
                        '--drift': `${i % 2 === 0 ? -24 : 20}px`,
                      } as React.CSSProperties
                    }
                  />
                ))
              ) : (
                [
                  { left: '14%', top: '16%', size: '92px', dur: '4.2s', delay: '0s' },
                  { left: '78%', top: '20%', size: '112px', dur: '5.4s', delay: '1.1s' },
                  { left: '48%', top: '10%', size: '78px', dur: '4.8s', delay: '2.0s' },
                ].map((orb, i) => (
                  <span
                    key={`orb-${i}`}
                    className="ta-orb"
                    style={
                      {
                        left: orb.left,
                        top: orb.top,
                        width: orb.size,
                        height: orb.size,
                        '--dur': orb.dur,
                        '--delay': orb.delay,
                      } as React.CSSProperties
                    }
                  />
                ))
              )}
            </div>
          )}

          {/* Active Heroine Spotlight Portrait Framed cleanly over the Tang Backdrop with Character-Specific Aura */}
          <div className="absolute inset-y-4 right-[4%] left-[4%] lg:left-[31%] lg:right-[4%] lg:bottom-[218px] lg:top-[22px] flex items-center justify-center z-10 pointer-events-none">
            <div
              data-testid="vn-heroine-spotlight-card"
              className="relative h-full max-h-[390px] aspect-[16/10] rounded-2xl overflow-hidden border-2 bg-[#1F120A] transition-all duration-300"
              style={{
                borderColor: speakerTheme.accent,
                boxShadow: `0 18px 40px rgba(10,5,2,0.58), 0 0 22px ${speakerTheme.glow}`,
              }}
            >
              {!imgError ? (
                <img
                  key={stageImageUrl}
                  data-testid="vn-heroine-stage-img"
                  src={stageImageUrl}
                  alt={`Sân khấu ${activeVnScene.name} cùng ${activeHeroine.name} (${activeHeroine.hanzi})`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top select-none transition-opacity duration-300"
                />
              ) : (
                <img
                  src={ASSETS.vnStage}
                  alt="Sân khấu Vườn Trà Trường An"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top select-none"
                />
              )}
              <div
                className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#140E0C]/82 text-[11px] font-bold border"
                style={{
                  color: speakerTheme.accent,
                  borderColor: speakerTheme.accent,
                }}
              >
                Đang thoại · {speakerTheme.badge}
              </div>
              <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded-md bg-[#1C110B]/82 border border-[#FFD166]/55 text-[11px] font-bold text-[#FFE8B3]">
                {activeVnScene.name}
              </div>
            </div>
          </div>

          {/* DESKTOP OVERLAY: Interactive Hanging Silk Scroll positioned cleanly on Left Stage (leaves center-right heroine 100% clear) */}
          <div className="hidden lg:flex flex-col absolute left-[3%] top-[4%] w-[25.5%] max-w-[320px] h-[56%] z-10">
            <div className="h-3.5 rounded-full bg-gradient-to-b from-[#E5CD9F] via-[#C89D5A] to-[#9E7034] border border-[#3B2416]/45 shadow-sm mx-[-8px] shrink-0" />
            <div className="flex-1 bg-[#FFFDF8] border-x-2 border-[#B87D28]/85 px-5 py-4 shadow-[0_14px_30px_rgba(38,20,9,0.32)] flex flex-col items-center justify-between text-center">
              <div className="w-full flex items-center justify-between">
                <button
                  type="button"
                  onClick={toggleStarMastery}
                  aria-label="Đánh dấu đã nhớ cụm từ này"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#734610] hover:text-[#1F120A] cursor-pointer"
                >
                  <Star
                    className={`w-4 h-4 ${
                      isMastered ? 'fill-[#C88A2E] text-[#C88A2E]' : 'text-[#A46716]/70'
                    }`}
                  />
                  <span>{isMastered ? 'Đã nhớ' : 'Đánh dấu'}</span>
                </button>
                <span className="text-xs font-semibold text-[#4A301F] font-mono-tabular">
                  {stepIndex + 1}/{steps.length}
                </span>
              </div>

              <div className="my-auto py-2">
                <p
                  data-testid="option2-active-hanzi"
                  className="font-hanzi text-4xl xl:text-[3.4rem] font-bold text-[#1F120A] leading-tight"
                >
                  {currentStep.hanzi}
                </p>
                {showPinyin ? (
                  <p className="mt-2 text-xl xl:text-2xl font-semibold text-[#1F120A]">
                    {currentStep.pinyin}
                  </p>
                ) : (
                  <p className="mt-2 text-xs italic text-[#734610]">Đang ẩn Pinyin để tự nhớ</p>
                )}
                {showVietnamese ? (
                  <p className="mt-1 text-sm font-semibold text-[#3B2416]">{currentStep.vietnamese}</p>
                ) : (
                  <p className="mt-1 text-xs italic text-[#734610]">Đang ẩn nghĩa tiếng Việt</p>
                )}
              </div>

              <div className="pt-3 border-t border-[#C88A2E]/25 w-full flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onOpenWritingByHanzi(currentStep.hanzi)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#B84233] hover:text-[#8E2F23] cursor-pointer whitespace-nowrap"
                >
                  <PenTool className="w-3.5 h-3.5" />
                  <span>Hình tượng & Viết</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSpeak(currentStep.hanzi)}
                  aria-label={`Phát âm ${currentStep.hanzi}`}
                  className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                    isSpeaking
                      ? 'bg-[#B84233] text-[#FAF3E3] border-[#B84233]'
                      : 'bg-[#F3E5CA] text-[#8A5A20] border-[#C88A2E]/50 hover:bg-[#EBD5AE]'
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="h-3.5 rounded-full bg-gradient-to-b from-[#E5CD9F] via-[#C89D5A] to-[#9E7034] border border-[#3B2416]/45 shadow-md mx-[-8px] shrink-0" />
          </div>

          {/* DESKTOP OVERLAY: Docked Visual Novel Dialogue Stage */}
          <div className="hidden lg:block absolute inset-x-0 bottom-0 z-20 pt-6 px-8 pb-5 bg-gradient-to-t from-[#24140B] via-[#24140B]/85 to-transparent">
            <div className="relative max-w-[1220px] mx-auto">
              {/* Speaker Nameplate with Dynamic Socratic Mood (Praise / Thinking / Neutral) */}
              <div
                data-testid="vn-mood-badge"
                className={`inline-flex items-center gap-2 ml-6 mb-[-12px] relative z-10 px-5 py-1.5 rounded-lg text-[#FAF3E3] border border-[#F3E5CA]/80 shadow-sm transition-colors ${nameplateBg}`}
              >
                {moodState === 'praise' && <Sparkles className="w-4 h-4" />}
                {moodState === 'thinking' && <Lightbulb className="w-4 h-4" />}
                <span className="font-display text-lg font-bold tracking-wide">
                  {currentStep.speaker}
                </span>
                <span aria-hidden="true" className="text-[#F3E5CA]/70">·</span>
                <span className="text-xs text-[#FAF3E3]/95">{moodBadgeLabel}</span>
              </div>

              {/* Active Speaker Spotlight Parchment Dialogue Box */}
              <div
                data-testid="vn-spotlight-box"
                className="bg-[#FFFDF8] border-2 border-[#FFD166] rounded-xl px-7 pt-6 pb-5 shadow-[0_12px_30px_rgba(14,8,4,0.52),0_0_0_2px_rgba(255,209,102,0.38)] transition-all duration-300"
              >
                <div className="flex items-end justify-between gap-6">
                  <div className="flex-1 min-w-0">
                    <p
                      data-testid="option2-dialogue-line"
                      className="text-base xl:text-lg font-semibold text-[#1F120A] leading-relaxed"
                    >
                      {feedbackLine ?? currentStep.line}
                    </p>

                    {/* Choices remain clickable on Socratic 'thinking' hint so learner tries again without spoiler! */}
                    {currentStep.choices && moodState !== 'praise' ? (
                      <div className="mt-3.5 flex flex-wrap gap-2.5">
                        {currentStep.choices.map((choice) => (
                          <button
                            key={choice.id}
                            type="button"
                            onClick={() => handleChooseReply(choice)}
                            className="text-left px-3.5 py-2 rounded-lg bg-[#F5E7CC] hover:bg-[#EAD4AE] border border-[#B87D28]/75 text-xs sm:text-sm text-[#1F120A] font-medium transition-colors cursor-pointer"
                          >
                            <span className="font-hanzi font-bold text-[#A33325] mr-2">
                              {choice.hanzi}
                            </span>
                            {showVietnamese && (
                              <span className="text-[#3B2416] font-medium">{choice.vietnamese}</span>
                            )}
                          </button>
                        ))}
                      </div>
                    ) : moodState === 'praise' && stepIndex < steps.length - 1 ? (
                      <div className="mt-3 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleNavigate('next')}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#4A6B4D] hover:bg-[#3B573E] text-[#FFFDF8] text-xs sm:text-sm font-semibold cursor-pointer"
                        >
                          <span>Sang lượt thoại tiếp theo</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                        <span className="text-xs font-medium text-[#3B2416]">{currentStep.note}</span>
                      </div>
                    ) : (
                      <p className="mt-2 text-xs font-medium text-[#3B2416]">{currentStep.note}</p>
                    )}
                  </div>

                  {/* Playback Controls */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleNavigate('prev')}
                      disabled={stepIndex === 0}
                      aria-label="Lượt thoại trước"
                      className="w-10 h-10 rounded-full bg-[#799974] hover:bg-[#5F7A61] disabled:opacity-45 text-[#FAF3E3] border border-[#3B2416]/25 flex items-center justify-center shadow-sm transition-colors cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setAutoPlay((prev) => !prev)}
                      aria-label={autoPlay ? 'Tạm dừng tự động chuyển thoại' : 'Tự động phát hội thoại'}
                      className="w-12 h-12 rounded-full bg-[#5F7A61] hover:bg-[#4C654E] text-[#FAF3E3] border-2 border-[#C88A2E]/80 flex items-center justify-center shadow-md transition-colors cursor-pointer"
                    >
                      {autoPlay ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleNavigate('next')}
                      disabled={stepIndex === steps.length - 1}
                      aria-label="Lượt thoại tiếp theo"
                      className="w-10 h-10 rounded-full bg-[#C88A2E] hover:bg-[#AE7522] disabled:opacity-45 text-[#FAF3E3] border border-[#3B2416]/25 flex items-center justify-center shadow-sm transition-colors cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* IN-STAGE OVERLAYS: History Log or Stage Settings */}
          {activeOverlay !== 'none' && (
            <div
              role="dialog"
              aria-label={activeOverlay === 'history' ? 'Lịch sử hội thoại' : 'Cài đặt sân khấu'}
              className="absolute inset-0 z-30 bg-[#25160E]/72 flex items-center justify-center p-4"
            >
              <div className="w-full max-w-lg max-h-[88%] overflow-y-auto rounded-2xl bg-[#FAF3E3] border border-[#C88A2E]/70 p-5 sm:p-6 shadow-2xl text-[#3B2416]">
                <div className="flex items-center justify-between pb-3 border-b border-[#3B2416]/12">
                  <h3 className="font-display text-2xl font-bold">
                    {activeOverlay === 'history' ? 'Lịch Sử Đối Thoại' : 'Cài Đặt Sân Khấu'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveOverlay('none')}
                    aria-label="Đóng bảng"
                    className="w-8 h-8 rounded-lg bg-[#F3E5CA] hover:bg-[#E6D0A8] flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {activeOverlay === 'history' ? (
                  <div className="mt-4 space-y-3">
                    {history.map((item, idx) => (
                      <div key={idx} className="pb-3 border-b border-[#3B2416]/10 last:border-b-0">
                        <p className="text-xs font-semibold text-[#B84233]">{item.speaker}</p>
                        <p className="text-sm text-[#3B2416] mt-0.5 leading-relaxed">{item.text}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-4 space-y-5">
                    <div>
                      <p className="text-sm font-semibold mb-2">Tốc độ giọng đọc tiếng Trung</p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => onChangeSpeed(0.75)}
                          className={`flex-1 py-2.5 px-3 rounded-lg text-sm font-medium border cursor-pointer ${
                            speed === 0.75
                              ? 'bg-[#3B2416] text-[#FAF3E3] border-[#3B2416]'
                              : 'bg-[#F3E5CA] text-[#3B2416] border-[#C88A2E]/40'
                          }`}
                        >
                          Chậm 0.75x (Dễ nghe thanh điệu)
                        </button>
                        <button
                          type="button"
                          onClick={() => onChangeSpeed(1.0)}
                          className={`flex-1 py-2.5 px-3 rounded-lg text-sm font-medium border cursor-pointer ${
                            speed === 1.0
                              ? 'bg-[#3B2416] text-[#FAF3E3] border-[#3B2416]'
                              : 'bg-[#F3E5CA] text-[#3B2416] border-[#C88A2E]/40'
                          }`}
                        >
                          Chuẩn 1.0x (Tự nhiên)
                        </button>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#3B2416]/12">
                      <p className="text-sm font-semibold mb-1">Hiển thị Pinyin trên cuộn thư</p>
                      <div className="flex gap-2 mt-2">
                        <button
                          type="button"
                          onClick={() => setShowPinyin(true)}
                          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium border cursor-pointer ${
                            showPinyin
                              ? 'bg-[#5F7A61] text-[#FAF3E3] border-[#5F7A61]'
                              : 'bg-[#F3E5CA] text-[#3B2416] border-[#C88A2E]/40'
                          }`}
                        >
                          Hiện Pinyin
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowPinyin(false)}
                          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium border cursor-pointer ${
                            !showPinyin
                              ? 'bg-[#B84233] text-[#FAF3E3] border-[#B84233]'
                              : 'bg-[#F3E5CA] text-[#3B2416] border-[#C88A2E]/40'
                          }`}
                        >
                          Ẩn Pinyin
                        </button>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#3B2416]/12">
                      <p className="text-sm font-semibold mb-1">Hiển thị nghĩa tiếng Việt</p>
                      <div className="flex gap-2 mt-2">
                        <button
                          type="button"
                          onClick={() => setShowVietnamese(true)}
                          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium border cursor-pointer ${
                            showVietnamese
                              ? 'bg-[#5F7A61] text-[#FAF3E3] border-[#5F7A61]'
                              : 'bg-[#F3E5CA] text-[#3B2416] border-[#C88A2E]/40'
                          }`}
                        >
                          Hiện nghĩa Việt
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowVietnamese(false)}
                          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium border cursor-pointer ${
                            !showVietnamese
                              ? 'bg-[#B84233] text-[#FAF3E3] border-[#B84233]'
                              : 'bg-[#F3E5CA] text-[#3B2416] border-[#C88A2E]/40'
                          }`}
                        >
                          Ẩn nghĩa Việt (Tự dịch)
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* MOBILE / TABLET STACKED PANEL (< lg) */}
        <div className="lg:hidden bg-[#FAF3E3] p-4 sm:p-5 space-y-4 border-t border-[#C88A2E]/45">
          <div className="flex items-center justify-between gap-4 bg-[#FDF9F0] border border-[#C88A2E]/55 rounded-xl p-4">
            <div>
              <p className="text-xs text-[#6B4C35]">Cụm từ trên cuộn thư</p>
              <div className="flex items-baseline gap-2.5 mt-0.5">
                <span className="font-hanzi text-4xl font-bold text-[#3B2416]">{currentStep.hanzi}</span>
                {showPinyin && <span className="text-base font-medium text-[#3B2416]">{currentStep.pinyin}</span>}
              </div>
              {showVietnamese && <p className="text-sm text-[#6B4C35]">{currentStep.vietnamese}</p>}
            </div>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => handleSpeak(currentStep.hanzi)}
                aria-label={`Phát âm ${currentStep.hanzi}`}
                className="w-11 h-11 rounded-full bg-[#5F7A61] text-[#FAF3E3] flex items-center justify-center cursor-pointer"
              >
                <Volume2 className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenWritingByHanzi(currentStep.hanzi)}
                aria-label={`Tập viết ${currentStep.hanzi}`}
                className="w-11 h-11 rounded-full bg-[#B84233] text-[#FAF3E3] flex items-center justify-center cursor-pointer"
              >
                <PenTool className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-display text-xl font-bold text-[#B84233]">{currentStep.speaker}</span>
              <span className="text-xs font-medium text-[#6B4C35]">{moodBadgeLabel}</span>
            </div>
            <p className="text-base text-[#3B2416] leading-relaxed">
              {feedbackLine ?? currentStep.line}
            </p>

            {currentStep.choices && moodState !== 'praise' && (
              <div className="space-y-2">
                {currentStep.choices.map((choice) => (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => handleChooseReply(choice)}
                    className="w-full text-left px-3.5 py-2.5 rounded-lg bg-[#F3E5CA] border border-[#C88A2E]/50 text-sm text-[#3B2416] cursor-pointer"
                  >
                    <span className="font-hanzi font-semibold text-[#B84233] mr-2">{choice.hanzi}</span>
                    {showVietnamese && <span>{choice.vietnamese}</span>}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-[#3B2416]/12">
              <button
                type="button"
                onClick={() => handleNavigate('prev')}
                disabled={stepIndex === 0}
                className="px-4 py-2 rounded-lg bg-[#F3E5CA] text-[#3B2416] text-sm font-medium disabled:opacity-45 cursor-pointer"
              >
                Trước
              </button>
              <span className="text-xs font-mono-tabular text-[#6B4C35]">
                {stepIndex + 1} / {steps.length}
              </span>
              <button
                type="button"
                onClick={() => handleNavigate('next')}
                disabled={stepIndex === steps.length - 1}
                className="px-4 py-2 rounded-lg bg-[#C88A2E] text-[#FAF3E3] text-sm font-medium disabled:opacity-45 cursor-pointer"
              >
                Tiếp theo
              </button>
            </div>
          </div>
        </div>
        </>
        )}
      </div>
    </section>
  );
}
