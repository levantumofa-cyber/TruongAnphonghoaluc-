import { Fragment, lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { shuffleChoicesDeep } from '../utils/shuffleChoices';
import BambooScrollStage, { BambooScrollSheet } from './BambooScrollStage';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  EyeOff,
  Lightbulb,
  Mic,
  MessageSquare,
  PenTool,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type { SpeechSpeed } from '../data/changanData';
import {
  getHoi1SpeakerPortrait,
  getPortraitThumb,
  getHoi1VocabByHanzi,
  getPrimaryStrokeChar,
  HSK1_HOI1_EXTENDED,
  type BubbleTailDirection,
  type Hoi1ExtendedData,
} from '../data/hoi1ExtendedData';
import { PROTAGONIST } from '../data/heroinesData';
import { TANG_RELICS } from '../data/worldAssets';
import { ancientSfx, BAMBOO_SCROLL_TIMINGS } from '../utils/ancientSound';
import QuanPhamSeal from './QuanPhamSeal';
import { glazeFor } from '../utils/sancai';
import { evaluateSocraticAnswer, getRankByReputation } from '../utils/learningEngine';
import { speakChinese } from '../utils/speech';
import type { MistakeRecord } from '../utils/studioEngine';
import {
  AiMicButton,
  AiPronunciationFeedbackPanel,
  useAiPronunciation,
} from './AiPronunciationCoach';
import AiTutorModal, { type AiTutorContext } from './AiTutorModal';
import AiWrongChoiceCoach from './AiWrongChoiceCoach';
import Hsk1FourSkillsPanel from './Hsk1FourSkillsPanel';
import {
  NuanceBridgeButton,
  NuanceBridgeModal,
  type NuanceBridgeTarget,
} from './NuanceBridgePopover';
import ParchmentComicComposer from './ParchmentComicComposer';

const SceneShadowing = lazy(() => import('./SceneShadowing'));

interface Hoi1ExtendedLessonViewProps {
  data?: Hoi1ExtendedData;
  initialPageIndex?: number;
  speed: SpeechSpeed;
  focusMode: boolean;
  reputation: number;
  completedEpisodeIds: number[];
  completedHsk2EpisodeIds: number[];
  completedHsk3EpisodeIds?: number[];
  completedHsk4EpisodeIds?: number[];
  completedHsk5EpisodeIds?: number[];
  completedHsk6EpisodeIds?: number[];
  totalArcEpisodes: number;
  onCompleteEpisode: (episodeId: number) => void;
  onRecordMistake: (entry: Omit<MistakeRecord, 'id' | 'wrongCount'>) => void;
  onOpenWriting: (hanzi: string) => void;
  onOpenExplore: () => void;
  onOpenCoreExam?: (hoi: number) => void;
  onOpenWorld: () => void;
  onSwitchToVN: () => void;
  onMasterPhrase: (phraseLabel: string) => void;
  onEarnReputation?: (delta: number) => void;
  /** Whole-scene shadowing of the scene on screen; also opened from the Thư đồng AI hub. */
  shadowingOpen: boolean;
  onShadowingChange: (open: boolean) => void;
}

function SpeechBubbleTail({
  tail,
  isActive,
}: {
  tail: BubbleTailDirection;
  isActive: boolean;
}) {
  const stroke = isActive ? '#992425' : '#3E2414';
  const fill = isActive ? '#FFFDF2' : '#FFFDF8';

  if (tail === 'left') {
    return (
      <svg
        width="11"
        height="14"
        viewBox="0 0 11 14"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -left-[10px] top-1/2 -translate-y-1/2"
      >
        <path
          d="M11 2 L1 7 L11 12"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M11 1.5 V12.5" stroke={fill} strokeWidth="2.4" />
      </svg>
    );
  }

  if (tail === 'right') {
    return (
      <svg
        width="11"
        height="14"
        viewBox="0 0 11 14"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-[10px] top-1/2 -translate-y-1/2"
      >
        <path
          d="M0 2 L10 7 L0 12"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M0 1.5 V12.5" stroke={fill} strokeWidth="2.4" />
      </svg>
    );
  }

  if (tail === 'bottom') {
    return (
      <svg
        width="14"
        height="11"
        viewBox="0 0 14 11"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[10px] left-1/2 -translate-x-1/2"
      >
        <path
          d="M2 0 L7 10 L12 0"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M1.5 0 H12.5" stroke={fill} strokeWidth="2.4" />
      </svg>
    );
  }

  if (tail === 'bottom-left') {
    return (
      <svg
        width="16"
        height="11"
        viewBox="0 0 16 11"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[10px] left-4"
      >
        <path
          d="M4 0 L1 10 L14 0"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M3 0 H15" stroke={fill} strokeWidth="2.4" />
      </svg>
    );
  }

  if (tail === 'bottom-right') {
    return (
      <svg
        width="16"
        height="11"
        viewBox="0 0 16 11"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[10px] right-4"
      >
        <path
          d="M2 0 L15 10 L12 0"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M1 0 H13" stroke={fill} strokeWidth="2.4" />
      </svg>
    );
  }

  return (
    <svg
      width="14"
      height="11"
      viewBox="0 0 14 11"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute -top-[10px] left-5"
    >
      <path
        d="M2 11 L7 1 L12 11"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M1.5 11 H12.5" stroke={fill} strokeWidth="2.4" />
    </svg>
  );
}

export default function Hoi1ExtendedLessonView({
  data: rawData = HSK1_HOI1_EXTENDED,
  initialPageIndex = 0,
  speed,
  focusMode,
  reputation,
  completedEpisodeIds,
  completedHsk2EpisodeIds,
  completedHsk3EpisodeIds = [],
  completedHsk4EpisodeIds = [],
  completedHsk5EpisodeIds = [],
  completedHsk6EpisodeIds = [],
  totalArcEpisodes,
  onCompleteEpisode,
  onRecordMistake,
  onOpenWriting,
  onOpenExplore,
  onOpenCoreExam,
  onOpenWorld,
  onSwitchToVN,
  onMasterPhrase,
  onEarnReputation,
  shadowingOpen,
  onShadowingChange,
}: Hoi1ExtendedLessonViewProps) {
  // Reorder answer options so the right one is not always first.
  const data = useMemo(() => shuffleChoicesDeep(rawData), [rawData]);
  const [pageIndex, setPageIndex] = useState<number>(initialPageIndex);
  const [activePanelId, setActivePanelId] = useState<string>(
    data.storyPages[initialPageIndex]?.panels[0]?.panelId ?? '1-1'
  );
  const [selectedVocabHanzi, setSelectedVocabHanzi] = useState<string>(
    data.storyPages[initialPageIndex]?.vocabFocus[0] ?? data.vocab12[0].hanzi
  );
  type StudyTabId = 'scene' | 'vocab' | 'grammar' | 'skills' | 'challenge' | 'relics';
  const [rightMode, setRightMode] = useState<StudyTabId>('scene');
  const [relicIdx, setRelicIdx] = useState(0);
  const [vocabTierFilter, setVocabTierFilter] = useState<'core' | 'story' | 'coverage' | 'all'>(
    'core'
  );
  const [showBubbles, setShowBubbles] = useState<boolean>(true);
  const [isSpeakingId, setIsSpeakingId] = useState<string | null>(null);
  const [challengeWrongCount, setChallengeWrongCount] = useState<number>(0);
  const [challengeHintLevel, setChallengeHintLevel] = useState<0 | 1 | 2>(0);
  const [lastWrongIndex, setLastWrongIndex] = useState<number | null>(null);
  const [challengePassedLocal, setChallengePassedLocal] = useState<boolean>(false);
  const [tutorContext, setTutorContext] = useState<AiTutorContext | null>(null);
  const [nuanceTarget, setNuanceTarget] = useState<NuanceBridgeTarget | null>(null);
  const [loadedImageSrc, setLoadedImageSrc] = useState<string>('');

  const pronunciation = useAiPronunciation((target) => {
    onMasterPhrase(`${target.hanzi} (${target.pinyin}) — ${target.vi}`);
  });

  const [rollPhase, setRollPhase] = useState<'idle' | 'rolling-in' | 'coiled' | 'unrolling-out'>(
    'idle'
  );
  const timersRef = useRef<number[]>([]);
  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  };
  useEffect(() => () => clearTimers(), []);

  // Reset scene, vocab selection, and challenge state cleanly when switching extended episodes (e.g. Hồi 1 -> Hồi 2)
  useEffect(() => {
    clearTimers();
    setRollPhase('idle');
    setPageIndex(initialPageIndex);
    const firstPage = data.storyPages[initialPageIndex] ?? data.storyPages[0];
    setActivePanelId(firstPage?.panels[0]?.panelId ?? '');
    setSelectedVocabHanzi(firstPage?.vocabFocus[0] ?? data.vocab12[0].hanzi);
    setRightMode('scene');
    setVocabTierFilter('core');
    setIsSpeakingId(null);
    setChallengeWrongCount(0);
    setChallengeHintLevel(0);
    setLastWrongIndex(null);
    setChallengePassedLocal(false);
  }, [data.id, initialPageIndex, data.storyPages, data.vocab12]);

  const totalPages = data.storyPages.length;
  const currentPage = data.storyPages[pageIndex] ?? data.storyPages[0];
  const hasMultiTierWords = Boolean(data.masterWords && data.masterWords.length > 20);
  const hasFourSkills = Boolean(data.fourSkillPack);

  // Preload adjacent scene artwork so turning pages feels instantaneous
  useEffect(() => {
    const candidates = [
      data.storyPages[pageIndex + 1]?.image,
      data.storyPages[pageIndex - 1]?.image,
    ].filter((src): src is string => Boolean(src));
    for (const src of candidates) {
      const preload = new Image();
      preload.decoding = 'async';
      preload.src = src;
    }
  }, [data.storyPages, pageIndex]);

  const resolveVocabItem = (hanzi: string) => {
    const masterMatch = data.masterWords?.find((w) => w.hanzi === hanzi);
    if (masterMatch) {
      return {
        hanzi: masterMatch.hanzi,
        pinyin: masterMatch.pinyin,
        meaning: masterMatch.meaning,
        tip: masterMatch.tip,
        tier: masterMatch.tier,
        topic: masterMatch.topic,
      };
    }
    const core = getHoi1VocabByHanzi(hanzi, data.vocab12);
    return {
      ...core,
      tier: 'story' as const,
      topic: 'Từ trọng tâm cảnh truyện',
    };
  };

  const selectedVocab = resolveVocabItem(selectedVocabHanzi);
  const visibleVocabItems = (() => {
    if (!hasMultiTierWords || vocabTierFilter === 'core') {
      return data.vocab12.map((v) => ({ ...v, tier: 'story' as const, topic: '' }));
    }
    const allMaster = data.masterWords ?? [];
    if (vocabTierFilter === 'story') return allMaster.filter((w) => w.tier === 'story');
    if (vocabTierFilter === 'coverage') return allMaster.filter((w) => w.tier === 'coverage');
    return allMaster;
  })();

  const hskLevel: 1 | 2 | 3 | 4 | 5 | 6 =
    data.hskLevel === 6
      ? 6
      : data.hskLevel === 5
        ? 5
        : data.hskLevel === 4
          ? 4
          : data.hskLevel === 3
            ? 3
            : data.hskLevel === 2
              ? 2
              : 1;
  const totalVocabTarget =
    hskLevel === 6 || hskLevel === 5 || hskLevel === 4 ? 600 : hskLevel === 3 ? 300 : 150;
  const arcEpisodeId =
    hskLevel === 6
      ? data.number + 60
      : hskLevel === 5
        ? data.number + 48
        : hskLevel === 4
          ? data.number + 36
          : hskLevel === 3
            ? data.number + 24
            : hskLevel === 2
              ? data.number + 12
              : data.number;
  const activeArcCompletedIds =
    hskLevel === 6
      ? completedHsk6EpisodeIds
      : hskLevel === 5
        ? completedHsk5EpisodeIds
        : hskLevel === 4
          ? completedHsk4EpisodeIds
          : hskLevel === 3
            ? completedHsk3EpisodeIds
            : hskLevel === 2
              ? completedHsk2EpisodeIds
              : completedEpisodeIds;
  const isEpisodeCompleted = activeArcCompletedIds.includes(arcEpisodeId) || challengePassedLocal;
  const rank = getRankByReputation(reputation);
  const grammarPageNumber = data.grammarScenePage ?? 5;
  const grammarSamples = data.grammarSamples ?? [
    {
      hanzi: '我不是坏人，我是新来的录事。',
      vi: 'Ta không phải người xấu, ta là Lục sự mới tới.',
    },
    {
      hanzi: '你是新来的录事吗？',
      vi: 'Huynh là Lục sự mới tới phải không?',
    },
  ];
  const challengeFormulaLabel =
    data.challengeFormulaLabel ??
    'Thử Thách Thăng Phẩm (Cảnh 6) · A + 不是 + B | A + 是 + B';

  const applyPageState = (targetIdx: number) => {
    const nextPage = data.storyPages[targetIdx] ?? data.storyPages[0];
    setPageIndex(targetIdx);
    setActivePanelId(nextPage.panels[0]?.panelId ?? '');
    if (nextPage.vocabFocus.length > 0) {
      setSelectedVocabHanzi(nextPage.vocabFocus[0]);
    }
    // Turning the scroll always brings the learner back to the scene's dialogue.
    setRightMode('scene');
  };

  const transitionToPage = (targetIdx: number, useBambooRoll: boolean) => {
    const normalized = ((targetIdx % totalPages) + totalPages) % totalPages;
    if (normalized === pageIndex) return;

    if (!useBambooRoll) {
      clearTimers();
      setRollPhase('idle');
      ancientSfx.playPanelRustle();
      applyPageState(normalized);
      return;
    }

    if (rollPhase !== 'idle') return;
    clearTimers();
    ancientSfx.playBambooRollIn();
    setRollPhase('rolling-in');

    const tSwap = window.setTimeout(() => {
      setRollPhase('coiled');
      applyPageState(normalized);
    }, BAMBOO_SCROLL_TIMINGS.rollInMs);

    const tUnroll = window.setTimeout(() => {
      ancientSfx.playBambooUnrollOut();
      setRollPhase('unrolling-out');
    }, BAMBOO_SCROLL_TIMINGS.unrollStartMs);

    const tDone = window.setTimeout(() => {
      setRollPhase('idle');
    }, BAMBOO_SCROLL_TIMINGS.totalMs);

    timersRef.current = [tSwap, tUnroll, tDone];
  };

  const handleSpeakPanel = (panelId: string, hanzi: string, pinyin: string, vi: string) => {
    ancientSfx.playPanelRustle();
    setActivePanelId(panelId);
    setIsSpeakingId(panelId);
    onMasterPhrase(`${hanzi} (${pinyin}) — ${vi}`);
    speakChinese(hanzi, speed, () => setIsSpeakingId(null));
    window.setTimeout(() => setIsSpeakingId(null), 2600);
  };

  const handleSpeakWholeScene = () => {
    const combined = currentPage.panels.map((p) => p.hanzi).join(' ');
    setIsSpeakingId(`scene-${currentPage.page}`);
    speakChinese(combined, speed, () => setIsSpeakingId(null));
    window.setTimeout(() => setIsSpeakingId(null), 4200);
  };

  const handleSelectVocab = (hanzi: string) => {
    const item = resolveVocabItem(hanzi);
    ancientSfx.playPanelRustle();
    setSelectedVocabHanzi(item.hanzi);
    setRightMode('vocab');
    const cleanSpeech = item.hanzi.includes('/') ? item.hanzi.split('/')[0].trim() : item.hanzi;
    setIsSpeakingId(`vocab-${item.hanzi}`);
    onMasterPhrase(`${item.hanzi} (${item.pinyin}) — ${item.meaning}`);
    speakChinese(cleanSpeech, speed, () => setIsSpeakingId(null));
    window.setTimeout(() => setIsSpeakingId(null), 1800);
  };

  const handleAnswerChallenge = (optionIndex: number) => {
    const res = evaluateSocraticAnswer(
      optionIndex,
      data.challenge.correctIndex,
      challengeWrongCount
    );
    if (res.isCorrect) {
      ancientSfx.playChime(true);
      setChallengePassedLocal(true);
      setChallengeHintLevel(0);
      onCompleteEpisode(arcEpisodeId);
      speakChinese(data.challenge.options[data.challenge.correctIndex], speed);
    } else {
      ancientSfx.playChime(false);
      setChallengeWrongCount((prev) => prev + 1);
      setChallengeHintLevel(res.hintLevel);
      setLastWrongIndex(optionIndex);
      onRecordMistake({
        course:
          hskLevel === 6
            ? 'HSK 6'
            : hskLevel === 5
              ? 'HSK 5'
              : hskLevel === 4
                ? 'HSK 4'
                : hskLevel === 3
                  ? 'HSK 3'
                  : hskLevel === 2
                    ? 'HSK 2'
                    : 'HSK 1',
        chapterId: arcEpisodeId,
        chapterTitle: data.title,
        prompt: data.challenge.prompt,
        wrongOption: data.challenge.options[optionIndex] ?? '',
        correctOption: data.challenge.options[data.challenge.correctIndex] ?? '',
        hints: [data.challenge.hints[0], data.challenge.hints[1]],
      });
    }
  };

  const totalCompletedChapters =
    completedEpisodeIds.length +
    completedHsk2EpisodeIds.length +
    completedHsk3EpisodeIds.length +
    completedHsk4EpisodeIds.length +
    completedHsk5EpisodeIds.length +
    completedHsk6EpisodeIds.length;
  const relicShelfItems = [
    {
      relic: TANG_RELICS.find((r) => r.id === 'jade_pendant') ?? TANG_RELICS[0],
      shortLabel: 'Ngọc Bội',
      unlocked: true,
      unlockHint: 'Đã mở',
    },
    {
      relic: TANG_RELICS.find((r) => r.id === 'imperial_scroll') ?? TANG_RELICS[2],
      shortLabel: 'Mật Chiếu',
      unlocked: totalCompletedChapters >= 3,
      unlockHint: totalCompletedChapters >= 3 ? 'Đã mở' : 'Hồi 3',
    },
    {
      relic: TANG_RELICS.find((r) => r.id === 'merchant_token') ?? TANG_RELICS[1],
      shortLabel: 'Lệnh Bài',
      unlocked: totalCompletedChapters >= 6,
      unlockHint: totalCompletedChapters >= 6 ? 'Đã mở' : 'Hồi 6',
    },
  ];

  const activePanel =
    currentPage.panels.find((p) => p.panelId === activePanelId) ?? currentPage.panels[0];

  const renderBubbleDock = (placement: 'overlay' | 'below') =>
    activePanel ? (
              <div
                className={
                  placement === 'below'
                    ? 'sm:hidden relative z-20 mx-2.5 mt-3 mb-1 flex items-end gap-1.5'
                    : `hidden ${
                        currentPage.panels.some((p) => Boolean(p.bubbleAnchor)) ? '' : 'sm:flex'
                      } absolute left-3 bottom-3 z-20 max-w-[78%] items-end gap-1.5`
                }
              >
                    <button
                      type="button"
                      data-testid={placement === 'below' ? 'comic-speech-bubble-mobile' : 'comic-speech-bubble'}
                      onClick={() =>
                        handleSpeakPanel(
                          activePanel.panelId,
                          activePanel.hanzi,
                          activePanel.pinyin,
                          activePanel.vi
                        )
                      }
                      aria-label={`Nghe bong bóng thoại ${activePanel.hanzi}`}
                      className="min-w-0 flex-1 text-left cursor-pointer transition-transform duration-200 hover:scale-[1.015]"
                    >
                      <div className="relative bg-[#FFFDF8]/96 backdrop-blur-[2px] border-2 border-[#4A2E1B] rounded-[20px] px-3.5 py-2 shadow-[0_8px_20px_rgba(20,11,6,0.34)]">
                        <div className="flex items-center gap-1.5 text-xs sm:text-[10.5px] font-bold text-[#992425]">
                          <span className="whitespace-nowrap shrink-0">{activePanel.speaker}</span>
                          <span className="text-[#8C6434] shrink-0">·</span>
                          <span className="text-[#2F5233] font-semibold truncate">
                            {activePanel.pinyin}
                          </span>
                          {currentPage.panels.length > 1 && (
                            <span className="ml-auto px-1.5 py-0.5 rounded bg-[#F3E5CA] text-[#5A3A20] text-[11px] sm:text-[9.5px] font-mono-tabular shrink-0">
                              {Math.max(
                                1,
                                currentPage.panels.findIndex(
                                  (p) => p.panelId === activePanel.panelId
                                ) + 1
                              )}
                              /{currentPage.panels.length}
                            </span>
                          )}
                          <Volume2
                            className={`w-3 h-3 text-[#A33325] shrink-0 ${
                              currentPage.panels.length > 1 ? '' : 'ml-auto'
                            }`}
                          />
                        </div>
                        <p className="font-hanzi text-sm sm:text-[15px] font-bold text-[#1F120A] leading-snug mt-0.5">
                          {activePanel.hanzi}
                        </p>
                        <p className="text-[13px] sm:text-xs font-medium text-[#3B2416] leading-snug mt-0.5">
                          {activePanel.vi}
                        </p>
                        <svg
                          width="16"
                          height="12"
                          viewBox="0 0 16 12"
                          fill="none"
                          aria-hidden="true"
                          className="absolute -top-[11px] left-6"
                        >
                          <path
                            d="M2 12 L8 1 L14 12"
                            fill="#FFFDF8"
                            stroke="#4A2E1B"
                            strokeWidth="2"
                            strokeLinejoin="round"
                          />
                          <path d="M1 12 H15" stroke="#FFFDF8" strokeWidth="2.5" />
                        </svg>
                      </div>
                    </button>
                    {currentPage.panels.length > 1 && (
                      <button
                        type="button"
                        data-testid="comic-bubble-next"
                        onClick={() => {
                          const curIdx = currentPage.panels.findIndex(
                            (p) => p.panelId === activePanel.panelId
                          );
                          const nextPanel =
                            currentPage.panels[(curIdx + 1) % currentPage.panels.length];
                          if (nextPanel) {
                            handleSpeakPanel(
                              nextPanel.panelId,
                              nextPanel.hanzi,
                              nextPanel.pinyin,
                              nextPanel.vi
                            );
                          }
                        }}
                        title="Chuyển sang lời thoại tiếp theo trong cảnh"
                        aria-label="Lời thoại tiếp theo trong cảnh"
                        className="w-8 h-8 rounded-full bg-[#1F120A]/92 hover:bg-[#992425] text-[#FFE3A3] border border-[#E6BE6A] shadow-[0_6px_14px_rgba(20,11,6,0.36)] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
    ) : null;

  return (
    <div
      id="storyComicContainer"
      data-testid="option1-split-grid"
      data-hoi1-page={currentPage.page}
      className={`grid grid-cols-1 ${
        focusMode ? 'lg:grid-cols-1 max-w-[960px] mx-auto' : 'lg:max-xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] xl:max-[1699px]:grid-cols-[minmax(0,16fr)_minmax(0,9fr)] min-[1700px]:grid-cols-[minmax(0,min(64%,max(55%,calc((100vh_-_280px)*4/3))))_minmax(0,1fr)]'
      } items-stretch rounded-2xl overflow-hidden border border-[#3B2416]/25 bg-[#FAF3E3] shadow-[0_18px_42px_rgba(59,36,22,0.12)]`}
    >
      {/* LEFT STAGE (~58.3%): 6-Scene Hồi 1 Interactive Story Comic with Slow Bamboo Scroll */}
      <div
        className={`${
          focusMode ? 'lg:col-span-1' : 'border-b lg:border-b-0 lg:border-r'
        } flex flex-col bg-[#1D120C] overflow-hidden border-[#3B2416]/25`}
      >
        {/* Top Utility Strip (Never Covers the Artwork's Speech Bubbles) */}
        <div className="flex flex-nowrap sm:flex-wrap lg:flex-nowrap items-center justify-between gap-1.5 sm:gap-2 px-2 sm:px-3 py-2 lg:min-h-[58px] bg-[#1A100A] border-b border-[#B87D28]/45">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenExplore}
              aria-label={`Mở danh sách 12 hồi HSK ${hskLevel} và lộ trình`}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFFDF8] hover:bg-[#F3E5CA] text-[#1F120A] border border-[#3B2416]/30 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5 text-[#A33325]" />
              <span className="sm:hidden">12 Hồi</span>
              <span className="hidden sm:inline">12 Hồi HSK {hskLevel}</span>
            </button>
            <span
              data-testid="hoi1-page-indicator"
              className="px-2.5 py-1 rounded-lg bg-[#2B1B12] text-[#FFE3A3] text-xs font-bold border border-[#D7A348]/45 whitespace-nowrap"
            >
              <span className="sm:hidden">Cảnh {currentPage.page}/{totalPages}</span>
              <span className="hidden sm:inline">
                HSK {hskLevel} · Hồi {data.number} · Cảnh {currentPage.page}/{totalPages}
              </span>
            </span>
          </div>

          <div className="flex flex-nowrap sm:flex-wrap items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              data-testid="stage-bubbles-toggle"
              aria-pressed={showBubbles}
              aria-label={showBubbles ? 'Ẩn bong bóng chữ' : 'Hiện bong bóng chữ'}
              title={showBubbles ? 'Ẩn bong bóng chữ' : 'Hiện bong bóng chữ'}
              onClick={() => setShowBubbles((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 min-h-8 sm:min-h-0 rounded-lg text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                showBubbles
                  ? 'bg-[#FFFDF8] hover:bg-[#F3E5CA] text-[#1F120A] border-[#D7A348]/70'
                  : 'bg-[#2C1B12] hover:bg-[#3E271A] text-[#FFE3A3] border-[#D7A348]/50'
              }`}
            >
              {showBubbles ? (
                <EyeOff className="w-3.5 h-3.5 text-[#A33325]" />
              ) : (
                <MessageSquare className="w-3.5 h-3.5 text-[#F5CF76]" />
              )}
              <span className="hidden sm:inline lg:hidden min-[1400px]:inline">{showBubbles ? 'Ẩn bong bóng chữ' : 'Hiện bong bóng chữ'}</span>
            </button>

            <button
              type="button"
              data-testid="hoi1-play-scene-btn"
              onClick={handleSpeakWholeScene}
              aria-label="Nghe cả cảnh"
              title="Nghe cả cảnh"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 min-h-8 sm:min-h-0 rounded-lg text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                isSpeakingId === `scene-${currentPage.page}`
                  ? 'bg-[#A33325] text-[#FFFDF8] border-[#F5CF76]'
                  : 'bg-[#2C1B12] hover:bg-[#3E271A] text-[#FFE3A3] border-[#D7A348]/50'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline lg:hidden min-[1400px]:inline">Nghe cả cảnh</span>
            </button>

            <button
              type="button"
              data-testid="hoi1-prev-scene-btn"
              disabled={pageIndex === 0 || rollPhase !== 'idle'}
              onClick={() => transitionToPage(pageIndex - 1, true)}
              aria-label="Cảnh trước"
              className="w-8 h-8 sm:w-7 sm:h-7 rounded-lg bg-[#2C1B12] hover:bg-[#3E271A] disabled:opacity-40 text-[#FFE3A3] border border-[#D7A348]/45 flex items-center justify-center cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              data-testid="hoi1-next-scene-btn"
              disabled={pageIndex === totalPages - 1 || rollPhase !== 'idle'}
              onClick={() => transitionToPage(pageIndex + 1, true)}
              aria-label="Cảnh sau"
              className="w-8 h-8 sm:w-7 sm:h-7 rounded-lg bg-[#2C1B12] hover:bg-[#3E271A] disabled:opacity-40 text-[#FFE3A3] border border-[#D7A348]/45 flex items-center justify-center cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Unobstructed 4:3 Comic Artwork Stage Inside 3-Stage Bamboo Scroll */}
        <BambooScrollStage phase={rollPhase} className="relative aspect-[4/3] w-full bg-[#F3E5CA]">
          <BambooScrollSheet data-testid="option1-stage-bamboo-sheet" className="w-full h-full">
            {currentPage.composedLayout ? (
              <ParchmentComicComposer
                key={currentPage.sceneKey}
                layout={currentPage.composedLayout}
                sceneTitle={currentPage.title}
              />
            ) : (
              <div className="relative w-full h-full bg-[#F3E5CA]">
                {loadedImageSrc !== currentPage.image && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 parchment-shimmer pointer-events-none"
                  />
                )}
                <img
                  key={currentPage.image}
                  data-testid="option1-stage-img"
                  src={currentPage.image}
                  alt={currentPage.title}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onLoad={() => setLoadedImageSrc(currentPage.image)}
                  onError={() => setLoadedImageSrc(currentPage.image)}
                  className={`w-full h-full object-contain bg-[#F3E5CA] transition-opacity duration-200 ${
                    loadedImageSrc === currentPage.image ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </div>
            )}

            {/* Toggleable Interactive Comic Speech Bubbles (Mouth-Anchored on sm+, compact single dock on mobile <sm to prevent overlap) */}
            {showBubbles && currentPage.panels.some((p) => Boolean(p.bubbleAnchor)) && (
              <div data-testid="mouth-anchored-bubbles-layer" className="hidden sm:block pointer-events-none absolute inset-0 z-20">
                  {currentPage.panels.map((panel) => {
                    if (!panel.bubbleAnchor) return null;
                    const isActive = activePanel?.panelId === panel.panelId;
                    const isSpeaking = isSpeakingId === panel.panelId;
                    return (
                      <button
                        key={panel.panelId}
                        type="button"
                        data-testid={
                          isActive
                            ? 'comic-speech-bubble'
                            : `comic-speech-bubble-${panel.panelId}`
                        }
                        data-bubble-panel={panel.panelId}
                        onClick={() =>
                          handleSpeakPanel(panel.panelId, panel.hanzi, panel.pinyin, panel.vi)
                        }
                        title={`${panel.speaker}: ${panel.vi}`}
                        aria-label={`Nghe lời thoại ${panel.speaker}: ${panel.hanzi}`}
                        style={{
                          left: `${panel.bubbleAnchor.left}%`,
                          top: `${panel.bubbleAnchor.top}%`,
                          maxWidth: `${panel.bubbleAnchor.maxWidth ?? 26}%`,
                        }}
                        className={`pointer-events-auto absolute text-left cursor-pointer transition-all duration-200 hover:scale-[1.03] hover:z-30 ${
                          isActive ? 'z-30' : 'z-20'
                        }`}
                      >
                        <div
                          className={`relative rounded-[14px] border-[1.8px] px-2.5 py-1.5 shadow-[0_5px_14px_rgba(20,11,6,0.28)] backdrop-blur-[1.5px] ${
                            isActive
                              ? 'bg-[#FFFDF2]/97 border-[#992425] ring-2 ring-[#E6BE6A]/85'
                              : 'bg-[#FFFDF8]/95 border-[#3E2414] hover:border-[#992425]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-1">
                            <p className="font-hanzi text-[11px] sm:text-[12.5px] font-bold text-[#1F120A] leading-snug">
                              {panel.hanzi}
                            </p>
                            {(isActive || isSpeaking) && (
                              <Volume2
                                className={`w-3 h-3 shrink-0 mt-0.5 ${
                                  isSpeaking ? 'text-[#992425] animate-pulse' : 'text-[#A33325]'
                                }`}
                              />
                            )}
                          </div>
                          <p className="text-[9px] sm:text-[10px] font-semibold text-[#2F5233] leading-tight mt-0.5">
                            {panel.pinyin}
                          </p>
                          <SpeechBubbleTail tail={panel.bubbleAnchor.tail} isActive={isActive} />
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            {showBubbles && activePanel && renderBubbleDock('overlay')}
          </BambooScrollSheet>

          {/* Right-Edge Bamboo Scroll Roller Spindle to Roll & Unroll Next Scene */}
          <button
            type="button"
            data-testid="stage-right-bamboo-flip"
            onClick={() => transitionToPage((pageIndex + 1) % totalPages, true)}
            aria-label={`Cuốn thẻ tre sang Cảnh ${((pageIndex + 1) % totalPages) + 1}`}
            title={`Cuốn thẻ tre sang Cảnh ${((pageIndex + 1) % totalPages) + 1}`}
            className="group absolute inset-y-0 right-0 z-30 w-7 sm:w-8 flex flex-col items-end justify-end cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD166]"
          >
            <span
              aria-hidden="true"
              className="ta-bamboo-right-spine absolute inset-y-0 right-0 w-3 border-l border-[#5A3615]/75 transition-all duration-200 group-hover:w-4"
            >
              <span className="absolute inset-x-0 top-0 h-2.5 bg-[#7B1E1B]" />
              <span className="absolute inset-x-0 bottom-0 h-2.5 bg-[#7B1E1B]" />
              <span className="absolute left-0 right-0 top-[22%] h-[3px] bg-[#6E191A]/90" />
              <span className="absolute left-0 right-0 bottom-[26%] h-[3px] bg-[#6E191A]/90" />
            </span>

            <span className="relative z-10 mb-10 mr-1 flex flex-col items-center gap-0.5 px-1 py-2 rounded-l-lg bg-[#231511]/92 group-hover:bg-[#992425] text-[#FFE3A3] group-hover:text-[#FFF8EB] border border-r-0 border-[#E6BE6A] shadow-[-4px_4px_12px_rgba(20,12,8,0.45)] transition-transform duration-200 group-hover:-translate-x-0.5">
              <span className="font-hanzi text-[11px] leading-none font-bold">卷</span>
              <ChevronRight className="w-3 h-3" />
            </span>

            <span
              aria-hidden="true"
              className="ta-bamboo-curl-corner absolute bottom-0 right-0 w-7 h-7 rounded-tl-xl border-t border-l border-[#F5D68B]/80 transition-transform duration-200 origin-bottom-right group-hover:scale-110"
            />
          </button>
        </BambooScrollStage>
        {showBubbles && activePanel && renderBubbleDock('below')}

        {/* Scene jump bar sits right under the artwork */}
        <div className="bg-[#F5E8CD] border-t-2 border-[#B87D28]/60 px-3 py-2 lg:min-h-[72px] lg:flex lg:flex-col lg:justify-center">
          {/* Scene Quick Jump Bar (2-Act Switcher for 12-Scene Unified HSK Structure) */}
          <div className="pt-1 space-y-2">
            {totalPages === 12 && (
              <div
                role="group"
                aria-label="Chọn chặng học trong hồi"
                className="flex items-center justify-between gap-2"
              >
                <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-[#EFE0C2] border border-[#3B2416]/20">
                  <button
                    type="button"
                    data-testid="hoi-act-1-btn"
                    onClick={() => {
                      if (pageIndex >= 6) transitionToPage(0, false);
                    }}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      pageIndex < 6
                        ? 'bg-[#1F120A] text-[#FFFDF8]'
                        : 'text-[#3B2416] hover:text-[#1F120A]'
                    }`}
                  >
                    Chặng 1 (Cảnh 1–6)
                  </button>
                  <button
                    type="button"
                    data-testid="hoi-act-2-btn"
                    onClick={() => {
                      if (pageIndex < 6) transitionToPage(6, false);
                    }}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      pageIndex >= 6
                        ? 'bg-[#8E2323] text-[#FFFDF8]'
                        : 'text-[#3B2416] hover:text-[#1F120A]'
                    }`}
                  >
                    Chặng 2 (Cảnh 7–12)
                  </button>
                </div>
                <span className="text-[11px] font-semibold text-[#6B4A32] whitespace-nowrap">
                  {pageIndex < 6 ? 'Chặng 1/2' : 'Chặng 2/2'} · {currentPage.page}/12 cảnh
                </span>
              </div>
            )}

            <div
              role="tablist"
              aria-label={`Chọn ${totalPages} cảnh Hồi ${data.number}`}
              className="grid grid-cols-3 sm:grid-cols-6 gap-1.5"
            >
              {(totalPages === 12
                ? data.storyPages.slice(pageIndex < 6 ? 0 : 6, pageIndex < 6 ? 6 : 12)
                : data.storyPages
              ).map((pg) => {
                const idx = pg.page - 1;
                const isActive = idx === pageIndex;
                return (
                  <button
                    key={pg.sceneKey}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    data-testid={`hoi1-scene-tab-${pg.page}`}
                    onClick={() => transitionToPage(idx, false)}
                    className={`px-2 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer border text-center whitespace-nowrap ${
                      isActive
                        ? 'bg-[#1F120A] text-[#FFFDF8] border-[#1F120A] shadow-sm'
                        : 'bg-[#F3E5CA] text-[#1F120A] border-[#3B2416]/20 hover:bg-[#E7D1A9]'
                    }`}
                  >
                    <span aria-hidden="true" className="font-hanzi mr-1 opacity-70">
                      {['壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖', '拾', '拾壹', '拾贰'][pg.page - 1]}
                    </span>
                    Cảnh {pg.page}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Right column: one tabbed panel beside the comic (Cảnh & Thoại | Từ vựng | Ngữ pháp | 4 Kỹ năng | Thử thách) so a whole lesson fits on one screen */}
      <div
        data-testid="hoi1-scene-explain-column"
        className={`${
          focusMode ? 'lg:col-span-1' : 'lg:relative lg:min-h-[480px]'
        } bg-[#FFFDF8] border-t-2 lg:border-t-0 border-[#B87D28]/75`}
      >
        <div
          className={`${
            focusMode ? '' : 'lg:absolute lg:inset-0'
          } flex flex-col`}
        >
          {/* Lacquer tab strip, mirroring the comic's toolbar: each tab carries a seal glyph */}
          <div
            role="tablist"
            aria-label="Nội dung bài học"
            data-testid="hoi1-study-tabs"
            className="ta-study-tabs shrink-0 flex items-stretch gap-0.5 px-1 sm:px-1.5 py-1.5 lg:h-[58px] bg-[#1A100A] border-b border-[#B87D28]/45"
          >
            {(
              [
                { id: 'scene', glyph: '景', label: 'Lời Thoại', testId: 'hoi1-right-scene-tab', group: 'learn' },
                { id: 'vocab', glyph: '词', label: 'Từ Vựng', testId: 'hoi1-right-vocab-tab', group: 'learn' },
                { id: 'grammar', glyph: '法', label: 'Ngữ Pháp', testId: 'hoi1-right-grammar-tab', group: 'learn' },
                ...(hasFourSkills
                  ? [{ id: 'skills', glyph: '技', label: 'Kỹ Năng', testId: 'hoi1-right-skills-tab', group: 'practice' }]
                  : []),
                { id: 'challenge', glyph: '试', label: 'Thử Thách', testId: 'episode-challenge-tab', group: 'practice' },
                { id: 'relics', glyph: '宝', label: 'Vật Tín', testId: 'hoi1-right-relics-tab', group: 'collect' },
              ] as Array<{ id: StudyTabId; glyph: string; label: string; testId: string; group: string }>
            ).map((tab, idx, all) => {
              const active = rightMode === tab.id;
              const startsGroup = idx > 0 && all[idx - 1].group !== tab.group;
              return (
                <Fragment key={tab.id}>
                {startsGroup && (
                  <span aria-hidden="true" className="self-center mx-0.5 h-7 w-px shrink-0 bg-gradient-to-b from-transparent via-[#D7A348]/70 to-transparent" />
                )}
                <button
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={tab.testId}
                  onClick={() => {
                    ancientSfx.playPanelRustle();
                    setRightMode(tab.id);
                  }}
                  title={tab.label}
                  aria-label={tab.label}
                  className={`group relative flex-1 min-w-0 inline-flex flex-col min-[1680px]:flex-row items-center justify-center gap-0.5 min-[1680px]:gap-1.5 px-0.5 sm:px-1 py-1 min-[1680px]:py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
                    active
                      ? 'bg-gradient-to-b from-[#B3402F] to-[#8E2323] text-[#FFF3D6] border-[#F5CF76]/80 shadow-[inset_0_1px_0_rgba(255,230,170,0.35),0_2px_8px_rgba(0,0,0,0.35)]'
                      : 'bg-transparent text-[#E9D3A6] border-transparent hover:bg-[#2C1B12] hover:border-[#D7A348]/40'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`font-hanzi inline-flex items-center justify-center w-5 h-5 rounded-[5px] text-[12px] leading-none border transition-colors ${
                      active
                        ? 'bg-[#FFF3D6] text-[#8E2323] border-[#F5CF76]'
                        : 'bg-[#2C1B12] text-[#F5CF76] border-[#D7A348]/50 group-hover:border-[#F5CF76]'
                    }`}
                  >
                    {tab.glyph}
                  </span>
                  <span className="max-w-full text-[10.5px] sm:text-[10px] xl:text-[10.5px] tracking-tight min-[1680px]:text-xs leading-tight">{tab.label}</span>
                  {tab.id === 'challenge' && isEpisodeCompleted && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#95D5B2]" />
                  )}
                </button>
                </Fragment>
              );
            })}
          </div>

          <div
            data-testid="hoi1-study-tab-body"
            className="ta-study-body paper-grain flex-1 min-h-0 lg:overflow-y-auto overscroll-contain px-4 py-3.5 space-y-3"
          >
            {rightMode === 'scene' && (
              <>
              {/* Scene Title, Narration & Focus Vocab Chips */}
              <div className="space-y-1.5 pb-2.5 border-b border-[#3B2416]/15">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3
                    data-testid="hoi1-scene-title"
                    className="text-sm sm:text-[15px] font-bold text-[#1F120A] leading-snug"
                  >
                    {currentPage.title}
                  </h3>
                  <span className="text-[11px] font-semibold text-[#734610] bg-[#F5E8CD] px-2 py-0.5 rounded-md border border-[#C88A2E]/35">
                    {currentPage.panels.length} khung thoại
                  </span>
                </div>
                <p className="text-[12.5px] text-[#3B2416] leading-relaxed">
                  {currentPage.narration}
                </p>
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] font-bold text-[#734610]">Từ trọng tâm:</span>
                  {currentPage.vocabFocus.map((word) => {
                    const isSelected = selectedVocab.hanzi === word;
                    return (
                      <button
                        key={word}
                        type="button"
                        onClick={() => handleSelectVocab(word)}
                        title={`HSK ${hskLevel} · men tam thái ${glazeFor(hskLevel).name}`}
                        className={`px-2 py-0.5 rounded-md font-hanzi text-xs font-bold transition-colors cursor-pointer border ${
                          isSelected
                            ? 'bg-[#8E2323] text-[#FFFDF8] border-[#8E2323]'
                            : 'hover:brightness-95 text-[#1F120A]'
                        }`}
                        style={
                          isSelected
                            ? undefined
                            : {
                                background: glazeFor(hskLevel).light,
                                borderColor: glazeFor(hskLevel).base,
                                boxShadow: `inset 0 -2px 0 ${glazeFor(hskLevel).base}`,
                              }
                        }
                      >
                        {word}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                data-testid="scene-shadowing-btn"
                onClick={() => onShadowingChange(true)}
                className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#A33325] px-4 text-sm font-bold text-[#FFFDF8] hover:bg-[#8E2323]"
              >
                <Mic className="h-4 w-4" /> Nhại cả cảnh này
              </button>

              {/* 2–3 Dialogue Panels for Active Scene */}
              <div data-testid="hoi1-scene-panels" className="space-y-2">
                {currentPage.panels.map((panel, panelIdx) => {
                  const isActive = activePanel?.panelId === panel.panelId;
                  const isSpeaking = isSpeakingId === panel.panelId;
                  const displayPanelLabel = /^hsk\d+-/i.test(panel.panelId)
                    ? `${currentPage.page}-${panelIdx + 1}`
                    : panel.panelId;
                  return (
                    <div
                      key={panel.panelId}
                      data-testid={`hoi1-panel-${panel.panelId}`}
                      className={`rounded-xl p-2.5 sm:p-3 border transition-all ${
                        isActive
                          ? 'bg-[#FFF8EA] border-[#B87D28] shadow-[0_4px_12px_rgba(184,125,40,0.14)]'
                          : 'bg-[#FAF3E3]/75 border-[#3B2416]/15 hover:border-[#B87D28]/60'
                      }`}
                    >
                      <div className="flex flex-col items-stretch gap-2">
                        <div className="flex items-start gap-2.5 min-w-0 flex-1">
                          <img
                            src={getPortraitThumb(getHoi1SpeakerPortrait(panel.speaker))}
                            alt={panel.speaker}
                            loading="lazy"
                            decoding="async"
                            className="w-9 h-9 rounded-full object-cover object-top border border-[#B87D28]/75 shrink-0 mt-0.5"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="px-1.5 py-0.5 rounded bg-[#1F120A] text-[#FFE3A3] text-[11px] sm:text-[10px] font-mono-tabular font-bold">
                                Khung {displayPanelLabel}
                              </span>
                              <span className="text-xs font-bold text-[#A33325]">{panel.speaker}</span>
                              <span className="text-[11px] text-[#6B4A32]">· {panel.pose}</span>
                            </div>
                            <p className="font-hanzi text-base sm:text-[17px] font-bold text-[#1F120A] mt-1 leading-snug">
                              {panel.hanzi}
                            </p>
                            <p className="text-xs sm:text-[13px] font-semibold text-[#2F5233] mt-0.5">
                              {panel.pinyin}
                            </p>
                            <p className="text-xs sm:text-[13px] text-[#3B2416] mt-0.5 leading-snug">
                              {panel.vi}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center pl-0 sm:pl-[46px] gap-1.5">
                          <button
                            type="button"
                            data-testid={`hoi1-speak-${panel.panelId}`}
                            onClick={() =>
                              handleSpeakPanel(panel.panelId, panel.hanzi, panel.pinyin, panel.vi)
                            }
                            aria-label={`Nghe khung ${panel.panelId}: ${panel.hanzi}`}
                            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-colors shrink-0 cursor-pointer ${
                              isSpeaking
                                ? 'bg-[#A33325] text-[#FFFDF8] border-[#A33325]'
                                : 'bg-[#EFE0C2] hover:bg-[#E4CCA1] text-[#1F120A] border-[#B87D28]/55'
                            }`}
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Nghe</span>
                          </button>

                          <AiMicButton
                            target={{
                              id: `comic-${data.id}-${panel.panelId}`,
                              hanzi: panel.hanzi,
                              pinyin: panel.pinyin,
                              vi: panel.vi,
                              toneFocus: `Lời thoại ${panel.speaker} · Hồi ${data.number}`,
                              hskLevel,
                            }}
                            isRecording={pronunciation.recordingId === `comic-${data.id}-${panel.panelId}`}
                            isGrading={pronunciation.gradingId === `comic-${data.id}-${panel.panelId}`}
                            secondsLeft={pronunciation.secondsLeft}
                            hasScore={pronunciation.resultsById[`comic-${data.id}-${panel.panelId}`]?.overallScore}
                            onClick={() =>
                              void pronunciation.startOrStopMic({
                                id: `comic-${data.id}-${panel.panelId}`,
                                hanzi: panel.hanzi,
                                pinyin: panel.pinyin,
                                vi: panel.vi,
                                toneFocus: `Lời thoại ${panel.speaker} · Hồi ${data.number}`,
                                hskLevel,
                              })
                            }
                          />
                          <NuanceBridgeButton
                            compact
                            onClick={() =>
                              setNuanceTarget({
                                hanzi: panel.hanzi,
                                pinyin: panel.pinyin,
                                vi: panel.vi,
                                hskLevel,
                                speaker: panel.speaker,
                              })
                            }
                          />
                        </div>
                      </div>

                      <AiPronunciationFeedbackPanel
                        target={{
                          id: `comic-${data.id}-${panel.panelId}`,
                          hanzi: panel.hanzi,
                          pinyin: panel.pinyin,
                          vi: panel.vi,
                          toneFocus: `Lời thoại ${panel.speaker} · Hồi ${data.number}`,
                          hskLevel,
                        }}
                        speed={speed}
                        result={pronunciation.resultsById[`comic-${data.id}-${panel.panelId}`]}
                        error={pronunciation.errorsById[`comic-${data.id}-${panel.panelId}`]}
                        showFallbackInput={
                          pronunciation.fallbackOpenId === `comic-${data.id}-${panel.panelId}`
                        }
                        fallbackInput={pronunciation.fallbackInput}
                        isGrading={pronunciation.gradingId === `comic-${data.id}-${panel.panelId}`}
                        onFallbackInputChange={pronunciation.setFallbackInput}
                        onSubmitFallback={() =>
                          void pronunciation.submitFallbackText({
                            id: `comic-${data.id}-${panel.panelId}`,
                            hanzi: panel.hanzi,
                            pinyin: panel.pinyin,
                            vi: panel.vi,
                            toneFocus: `Lời thoại ${panel.speaker} · Hồi ${data.number}`,
                            hskLevel,
                          })
                        }
                        onRetryMic={() =>
                          void pronunciation.startOrStopMic({
                            id: `comic-${data.id}-${panel.panelId}`,
                            hanzi: panel.hanzi,
                            pinyin: panel.pinyin,
                            vi: panel.vi,
                            toneFocus: `Lời thoại ${panel.speaker} · Hồi ${data.number}`,
                            hskLevel,
                          })
                        }
                        onClose={() => pronunciation.clearResult(`comic-${data.id}-${panel.panelId}`)}
                      />
                    </div>
                  );
                })}
              </div>

              </>
            )}

          {rightMode === 'relics' && (() => {
            const current = relicShelfItems[relicIdx] ?? relicShelfItems[0];
            const { relic } = current;
            return (
              <div id="taRelicShelf" data-testid="ta-relic-shelf" className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#9B2C1B]">宝 · Tủ Vật Tín 3 Món</p>
                    <p className="text-xs text-[#5A3A1E]">Bấm từng món để xem truyền thuyết và manh mối HSK.</p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenWorld}
                    className="shrink-0 rounded-full border border-[#9B2C1B]/40 bg-[#FFF7E6] px-3 py-1.5 text-[11px] font-bold text-[#9B2C1B] hover:bg-[#9B2C1B] hover:text-[#FFF7E6] transition"
                  >
                    Mở Bối Cảnh &amp; Vật Tín
                  </button>
                </div>

                <figure className="relative overflow-hidden rounded-2xl border-4 border-[#3A1F10] bg-[#1F120A] shadow-[0_10px_30px_rgba(58,31,16,0.45)]">
                  <img
                    src={relic.imageUrl}
                    alt={relic.name}
                    className={`w-full aspect-[16/10] xl:aspect-[16/9] object-cover transition duration-500 ${current.unlocked ? '' : 'grayscale brightness-50 blur-[1px]'}`}
                  />
                  <span className="absolute top-3 right-3 rotate-3 flex flex-col items-center rounded-md border-2 border-[#FFE9C2]/70 bg-[#9B2C1B] px-1.5 py-1.5 font-serif text-lg font-black leading-[1.1] text-[#FFE9C2] shadow-lg">
                    {Array.from(relic.hanzi.slice(-2)).map((ch, i) => (
                      <span key={i}>{ch}</span>
                    ))}
                  </span>
                  {!current.unlocked && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="rounded-full border-2 border-[#FFE9C2]/60 bg-[#3A1F10]/80 px-4 py-2 text-sm font-black text-[#FFE9C2]">封 · Niêm phong đến {current.unlockHint}</span>
                    </div>
                  )}
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1F120A] via-[#1F120A]/85 to-transparent px-4 pb-3 pt-10">
                    <div className="flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-serif text-xl font-black text-[#FFE9C2] leading-tight">{relic.name}</p>
                        <p className="font-serif text-base text-[#F2C46D]">{relic.hanzi}</p>
                      </div>
                      <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${current.unlocked ? 'bg-[#2F6B3A] text-[#E8F5E0]' : 'bg-[#5A3A1E] text-[#E9D6B5]'}`}>
                        {current.unlocked ? 'Đã mở' : `Mở ở ${current.unlockHint}`}
                      </span>
                    </div>
                  </figcaption>
                </figure>

                <div className="rounded-xl border border-[#C9A46A] bg-[#FFF7E6]/80 p-3 space-y-2">
                  <p className="text-xs font-bold italic text-[#7A4A22]">{relic.subtitle}</p>
                  <p className="text-sm leading-relaxed text-[#3A1F10]">
                    {current.unlocked ? relic.lore : 'Vật tín còn niêm phong. Hoàn thành thêm hồi truyện để mở khóa truyền thuyết của món này.'}
                  </p>
                  <p className="text-xs font-semibold text-[#9B2C1B]">线索 · {relic.hskClue}</p>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {relicShelfItems.map((item, idx) => {
                    const selected = idx === relicIdx;
                    return (
                      <button
                        key={item.relic.id}
                        type="button"
                        data-testid={`ta-relic-thumb-${item.relic.id}`}
                        onClick={() => {
                          ancientSfx.playChime(item.unlocked);
                          setRelicIdx(idx);
                        }}
                        className={`group overflow-hidden rounded-xl border-2 bg-[#2A170C] text-left transition ${selected ? 'border-[#C0392B] ring-2 ring-[#F2C46D] -translate-y-0.5 shadow-lg' : 'border-[#7A4A22]/60 hover:border-[#C0392B]'}`}
                      >
                        <img
                          src={item.relic.imageUrl}
                          alt={item.shortLabel}
                          className={`w-full aspect-[4/3] object-cover ${item.unlocked ? '' : 'grayscale brightness-50'}`}
                        />
                        <div className="px-2 py-1.5">
                          <p className="text-xs font-black text-[#FFE9C2] truncate">{item.shortLabel}</p>
                          <p className="text-[10px] text-[#E9D6B5]">{item.unlocked ? 'Đã mở' : `🔒 ${item.unlockHint}`}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          {/* TAB 1: Two-Tier 75-Word HSK 1 Vocabulary Grid + Calligraphic Inspector */}
          {rightMode === 'vocab' && (
            <div className="space-y-3">
              {hasMultiTierWords ? (
                <div className="space-y-1.5">
                  <div
                    role="group"
                    aria-label="Lọc từ vựng 2 tầng HSK 1"
                    className="grid grid-cols-4 gap-1 p-0.5 rounded-lg bg-[#F3E5CA]/80 border border-[#C88A2E]/35"
                  >
                    {(
                      [
                        { id: 'core', label: `Cốt lõi (${data.vocab12.length})` },
                        {
                          id: 'story',
                          label: `Truyện (${data.masterWords?.filter((w) => w.tier === 'story').length ?? 0})`,
                        },
                        {
                          id: 'coverage',
                          label: `Phủ kín (${data.masterWords?.filter((w) => w.tier === 'coverage').length ?? 0})`,
                        },
                        { id: 'all', label: `Đủ ${data.masterWords?.length ?? 75}` },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        data-testid={`vocab-tier-${tab.id}`}
                        onClick={() => setVocabTierFilter(tab.id)}
                        className={`py-1 px-1 rounded-md text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                          vocabTierFilter === tab.id
                            ? 'bg-[#1F120A] text-[#FFFDF8]'
                            : 'text-[#4A301F] hover:bg-[#EFE0C2]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-[11px] text-[#5C3A21] text-center">
                    {hskLevel === 6 ? (
                      <>
                        2 Tầng HSK 6 · 12 Hồi × 50 từ ={' '}
                        <strong className="text-[#13263E]">600/600 từ mới HSK 6</strong> (tích lũy 2.400 từ)
                      </>
                    ) : hskLevel === 5 ? (
                      <>
                        2 Tầng HSK 5 · 12 Hồi × 50 từ ={' '}
                        <strong className="text-[#581C4C]">600/600 từ mới HSK 5</strong> (tích lũy 1.800 từ)
                      </>
                    ) : hskLevel === 4 ? (
                      <>
                        2 Tầng HSK 4 · 12 Hồi × 50 từ ={' '}
                        <strong className="text-[#7C2D12]">600/600 từ mới HSK 4</strong> (tích lũy 1.200 từ)
                      </>
                    ) : hskLevel === 3 ? (
                      <>
                        2 Tầng HSK 3 · 12 Hồi × 25 từ = <strong className="text-[#22577A]">300/300 từ chuẩn HSK 3</strong>
                      </>
                    ) : (
                      <>
                        2 Tầng HSK {hskLevel} · Hồi 1 (75 từ) + Hồi 2 (75 từ) = <strong className="text-[#8E2323]">150/150 từ chuẩn</strong>
                      </>
                    )}
                  </p>
                </div>
              ) : (
                <p className="text-[11px] text-[#5C3A21] text-center">
                  Lộ trình chuẩn <strong className="text-[#8E2323]">12 Hồi × 6 Cảnh</strong> (72 cảnh · {totalVocabTarget} từ HSK {hskLevel})
                </p>
              )}

              <div
                data-testid="hoi1-vocab12-grid"
                className={`grid ${
                  visibleVocabItems.length >= 15 ? 'grid-cols-3 sm:grid-cols-5' : 'grid-cols-4'
                } gap-1.5 bg-[#FFFDF8] border border-[#B87D28]/45 rounded-xl p-2 ${
                  visibleVocabItems.length > 20 ? 'max-h-[196px] overflow-y-auto' : ''
                }`}
              >
                {visibleVocabItems.map((item) => {
                  const isSelected = selectedVocab.hanzi === item.hanzi;
                  const inActiveScene = currentPage.vocabFocus.includes(item.hanzi);
                  return (
                    <button
                      key={item.hanzi}
                      type="button"
                      data-testid={`hoi1-vocab-chip-${item.hanzi}`}
                      onClick={() => handleSelectVocab(item.hanzi)}
                      className={`relative px-1.5 py-2 rounded-lg text-center transition-all cursor-pointer border ${
                        isSelected
                          ? 'bg-[#1F120A] text-[#FFFDF8] border-[#1F120A] shadow-sm'
                          : inActiveScene
                            ? 'bg-[#FFF5DF] hover:bg-[#F3E1BC] text-[#1F120A] border-[#C88A2E]/70'
                            : 'bg-[#FAF3E3]/70 hover:bg-[#F3E5CA] text-[#3B2416] border-[#3B2416]/15'
                      }`}
                    >
                      {inActiveScene && (
                        <span
                          aria-hidden="true"
                          className={`absolute top-1 right-1 w-1.5 h-1.5 rounded-full ${
                            isSelected ? 'bg-[#F5CF76]' : 'bg-[#A33325]'
                          }`}
                        />
                      )}
                      <div className="font-hanzi text-base font-bold leading-tight">
                        {item.hanzi}
                      </div>
                      <div
                        className={`text-[10px] font-semibold mt-0.5 truncate ${
                          isSelected ? 'text-[#F5CF76]' : 'text-[#5A3A20]'
                        }`}
                      >
                        {item.pinyin}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Focused Calligraphic Vocab Card */}
              <div className="relative bg-[#FFFDF8] border-2 border-[#B87D28]/75 rounded-xl px-5 py-5 shadow-[0_6px_18px_rgba(31,18,10,0.08)]">
                <span
                  className="pointer-events-none absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-[#B87D28]/70 rounded-tl-sm"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-[#B87D28]/70 rounded-tr-sm"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-[#B87D28]/70 rounded-bl-sm"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-[#B87D28]/70 rounded-br-sm"
                  aria-hidden="true"
                />

                <div className="text-center">
                  <p
                    data-testid="option1-active-hanzi"
                    className="font-hanzi text-5xl leading-tight font-bold text-[#1F120A] select-all"
                  >
                    {selectedVocab.hanzi}
                  </p>
                  <p className="mt-1.5 text-xl font-semibold text-[#2F5233]">
                    {selectedVocab.pinyin}
                  </p>
                  <div className="mt-2 flex items-center justify-center gap-2">
                    <span className="text-base font-bold text-[#1F120A]">
                      {selectedVocab.meaning}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectVocab(selectedVocab.hanzi)}
                      aria-label={`Nghe phát âm ${selectedVocab.hanzi}`}
                      className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                        isSpeakingId === `vocab-${selectedVocab.hanzi}`
                          ? 'bg-[#A33325] text-[#FFFDF8] border-[#A33325]'
                          : 'bg-[#EFE0C2] text-[#734610] border-[#B87D28]/65 hover:bg-[#E4CCA1]'
                      }`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#B87D28]/35 text-center">
                  <p className="text-[13px] font-medium text-[#3B2416] leading-relaxed">
                    <strong className="text-[#8E2323]">Mẹo nhớ:</strong> {selectedVocab.tip}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Grammar Formulas & Episode Samples */}
          {rightMode === 'grammar' && (
            <div
              data-testid="hoi1-grammar-panel"
              className="bg-[#FFFDF8] border-2 border-[#B87D28]/75 rounded-xl px-4 py-4 shadow-[0_6px_18px_rgba(31,18,10,0.08)] space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#B87D28]/30">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#734610]">
                  <BookOpen className="w-4 h-4 text-[#A33325]" />
                  <span>
                    Ngữ Pháp Trọng Tâm Hồi {data.number} (Cảnh {grammarPageNumber})
                  </span>
                </div>
                <button
                  type="button"
                  data-testid="grammar-ask-ai-btn"
                  onClick={() =>
                    setTutorContext({
                      mode: 'grammar',
                      hskLevel,
                      topicTitle: `Ngữ Pháp HSK ${hskLevel} · Hồi ${data.number}`,
                      contextSnippet: data.grammar
                        .map((item) => `${item.title}: ${item.formula} (${item.note})`)
                        .join(' | '),
                      starterQuestions: [
                        `Giải thích thật dễ hiểu các công thức ngữ pháp Hồi ${data.number} này.`,
                        'So sánh trật tự câu này với tiếng Việt để khỏi đặt sai.',
                        'Cho thêm 2 ví dụ giao tiếp đời sống HSK dễ áp dụng ngay.',
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#B84233] hover:bg-[#963124] text-[#FFFDF8] text-[11px] font-bold shadow-sm transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Hỏi Gia Sư AI</span>
                </button>
              </div>

              {data.grammar.map((g, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-[#FAF3E3] border border-[#C88A2E]/45 p-3 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-bold text-[#8E2323]">{g.title}</p>
                    <button
                      type="button"
                      data-testid={`grammar-formula-ask-ai-${idx}`}
                      onClick={() =>
                        setTutorContext({
                          mode: 'grammar',
                          hskLevel,
                          topicTitle: g.title,
                          contextSnippet: `Công thức: ${g.formula}. Ghi chú: ${g.note}`,
                          starterQuestions: [
                            `Giải thích chi tiết cách dùng công thức "${g.formula}" và cho ví dụ.`,
                            `Người Việt hay mắc lỗi gì khi dùng "${g.title}"?`,
                            `Cho mình 1 câu tiếng Việt ngắn để mình tập dịch theo mẫu "${g.formula}".`,
                          ],
                        })
                      }
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFFDF8] hover:bg-[#EFE0C2] border border-[#C88A2E]/55 text-[10.5px] font-bold text-[#8E2323] shrink-0 cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>Hỏi AI</span>
                    </button>
                  </div>
                  <p className="font-hanzi text-base font-bold text-[#1F120A] bg-[#FFFDF8] px-2.5 py-1.5 rounded-lg border border-[#B87D28]/35">
                    {g.formula}
                  </p>
                  <p className="text-xs text-[#3B2416] leading-relaxed">{g.note}</p>
                </div>
              ))}

              {/* Clickable Sample Sentences */}
              <div className="pt-1 space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#734610]">
                  Bấm nghe mẫu câu thực hành
                </p>
                {grammarSamples.map((ex) => (
                  <button
                    key={ex.hanzi}
                    type="button"
                    onClick={() => speakChinese(ex.hanzi, speed)}
                    className="w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#F5E8CD]/80 hover:bg-[#EFE0C2] border border-[#C88A2E]/35 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="font-hanzi text-sm font-bold text-[#1F120A]">{ex.hanzi}</p>
                      <p className="text-[11.5px] text-[#4A301F]">{ex.vi}</p>
                    </div>
                    <Volume2 className="w-4 h-4 text-[#A33325] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: 4 Kỹ Năng HSK (Nghe – Nói – Đọc – Viết) */}
          {rightMode === 'skills' && data.fourSkillPack && (
            <Hsk1FourSkillsPanel
              pack={data.fourSkillPack}
              hskLevel={hskLevel}
              speed={speed}
              onOpenWriting={onOpenWriting}
              onMasterPhrase={onMasterPhrase}
              onOpenCoreExam={onOpenCoreExam}
            />
          )}

          {/* TAB 4: Promotion Challenge */}
          {rightMode === 'challenge' && (
            <div
              data-testid="episode-challenge-panel"
              className="relative bg-[#FDF9F0] border-2 border-[#C88A2E]/65 rounded-xl px-4 py-4 shadow-[0_6px_18px_rgba(59,36,22,0.06)] space-y-3"
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#C88A2E]/25">
                <div className="flex items-center gap-1.5">
                  <img
                    src={getPortraitThumb(PROTAGONIST.portraitUrl)}
                    alt={PROTAGONIST.name}
                    className="w-8 h-8 rounded-full object-cover object-top border border-[#C88A2E]"
                  />
                  {data.npcs.slice(0, 3).map((npcName) => (
                    <img
                      key={npcName}
                      src={getPortraitThumb(getHoi1SpeakerPortrait(npcName))}
                      alt={npcName}
                      title={npcName}
                      className="w-8 h-8 rounded-full object-cover object-top border border-[#B84233]/70"
                    />
                  ))}
                </div>
                <span className="text-[11px] font-bold text-[#2F5233]">
                  {isEpisodeCompleted
                    ? 'Đã vượt ải ✓'
                    : hskLevel === 6
                      ? '+40 Danh vọng'
                      : hskLevel === 5
                        ? '+35 Danh vọng'
                        : hskLevel === 4
                          ? '+30 Danh vọng'
                          : hskLevel === 3
                            ? '+25 Danh vọng'
                            : hskLevel === 2
                              ? '+20 Danh vọng'
                              : '+15 Danh vọng'}
                </span>
              </div>

              <p className="text-[11px] font-semibold text-[#8A5A20] bg-[#F3E5CA]/65 px-2.5 py-1.5 rounded-lg">
                {challengeFormulaLabel}
              </p>

              <p className="text-sm font-semibold text-[#1F120A] leading-snug">
                {data.challenge.prompt}
              </p>

              <div className="space-y-1.5">
                {data.challenge.options.map((opt, idx) => {
                  const showCorrect = isEpisodeCompleted && idx === data.challenge.correctIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isEpisodeCompleted}
                      onClick={() => handleAnswerChallenge(idx)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-hanzi transition-colors cursor-pointer disabled:cursor-default ${
                        showCorrect
                          ? 'bg-[#5F7A61]/15 border-[#5F7A61] text-[#2C422E] font-bold'
                          : 'bg-[#FAF3E3] hover:bg-[#F3E5CA] border-[#3B2416]/20 text-[#1F120A] font-medium'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {challengeHintLevel > 0 && !isEpisodeCompleted && (
                <div
                  data-testid="episode-challenge-hint"
                  className="p-2.5 rounded-lg bg-[#FFF8EB] border border-[#C88A2E]/60 text-xs text-[#4A2E1A] flex items-start gap-2"
                >
                  <Lightbulb className="w-4 h-4 text-[#C88A2E] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#8A5A20]">
                      Gợi ý bước {challengeHintLevel} (Chưa lộ đáp án)
                    </p>
                    <p className="mt-0.5">
                      {challengeHintLevel === 1
                        ? data.challenge.hints[0]
                        : data.challenge.hints[1]}
                    </p>
                  </div>
                </div>
              )}

              {lastWrongIndex !== null && !isEpisodeCompleted && (
                <AiWrongChoiceCoach
                  hskLevel={hskLevel}
                  prompt={data.challenge.prompt}
                  options={data.challenge.options}
                  correctIndex={data.challenge.correctIndex}
                  chosenIndex={lastWrongIndex}
                  attempt={challengeWrongCount}
                  grammarFocus={
                    data.challengeFormulaLabel ??
                    data.grammar.map((g) => `${g.title}: ${g.formula}`).join(' | ')
                  }
                  speed={speed}
                />
              )}

              {isEpisodeCompleted && (
                <div
                  data-testid="episode-challenge-success"
                  className="p-2.5 rounded-lg bg-[#5F7A61]/14 border border-[#5F7A61]/50 text-xs text-[#2C422E] flex items-start gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#5F7A61] shrink-0 mt-0.5" />
                  <p className="leading-relaxed font-medium">{data.challenge.successLine}</p>
                </div>
              )}
            </div>
          )}

          </div>

          <div className="shrink-0 px-3 py-2 lg:min-h-[72px] lg:flex lg:flex-col lg:justify-center bg-[#F5E8CD] border-t-2 border-[#B87D28]/60">
          {/* Footer: progress + the one action not already in the comic toolbar */}
          <div className="flex items-center justify-between gap-3">
            <QuanPhamSeal
              reputation={reputation}
              hskLevel={hskLevel}
              total={totalArcEpisodes}
              completed={hskLevel === 6
                    ? activeArcCompletedIds.filter((id) => id >= 61 && id < 61 + totalArcEpisodes).length
                    : hskLevel === 5
                      ? activeArcCompletedIds.filter((id) => id >= 49 && id < 49 + totalArcEpisodes).length
                      : hskLevel === 4
                        ? activeArcCompletedIds.filter((id) => id >= 37 && id < 37 + totalArcEpisodes).length
                        : hskLevel === 3
                          ? activeArcCompletedIds.filter((id) => id >= 25 && id < 25 + totalArcEpisodes).length
                          : hskLevel === 2
                            ? activeArcCompletedIds.filter((id) => id >= 13 && id < 13 + totalArcEpisodes).length
                            : activeArcCompletedIds.filter((id) => id <= totalArcEpisodes).length}
            />
            <button
              type="button"
              onClick={() => onOpenWriting(getPrimaryStrokeChar(selectedVocab.hanzi))}
              className="inline-flex items-center justify-center gap-1.5 py-2 px-4 rounded-full bg-[#B84233] hover:bg-[#9E3527] text-[#FAF3E3] text-xs font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <PenTool className="w-4 h-4 shrink-0" />
              <span>Học chữ &amp; Viết</span>
            </button>
          </div>
          </div>
        </div>
      </div>

      <AiTutorModal
        context={tutorContext}
        speed={speed}
        onClose={() => setTutorContext(null)}
      />
      <NuanceBridgeModal
        target={nuanceTarget}
        speed={speed}
        onClose={() => setNuanceTarget(null)}
      />
      {shadowingOpen && (
        <Suspense fallback={null}>
          <SceneShadowing
            sceneTitle={currentPage.title}
            panels={currentPage.panels}
            hskLevel={hskLevel}
            speed={speed}
            onClose={() => onShadowingChange(false)}
            onPassLine={onMasterPhrase}
            onEarnReputation={onEarnReputation}
          />
        </Suspense>
      )}
    </div>
  );
}
