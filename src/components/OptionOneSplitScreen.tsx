import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  EyeOff,
  Image as ImageIcon,
  Layers,
  Lightbulb,
  MessageSquare,
  Pause,
  PenTool,
  Play,
  RotateCcw,
  ScrollText,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  HSK1_EPISODES,
  type Hsk1Episode,
  type SpeechSpeed,
} from '../data/changanData';
import { getEpisodeChallenge } from '../data/episodeChallenges';
import { getHeroineById, PROTAGONIST, type HeroineId } from '../data/heroinesData';
import { HSK2_EPISODES } from '../data/hsk2Data';
import { getHsk3ExtendedForEpisodeId, HSK3_EPISODES } from '../data/hsk3EpisodesData';
import { getHsk4ExtendedForEpisodeId, HSK4_EPISODES } from '../data/hsk4EpisodesData';
import { getHsk5ExtendedForEpisodeId, HSK5_EPISODES } from '../data/hsk5EpisodesData';
import { getHsk6ExtendedForEpisodeId, HSK6_EPISODES } from '../data/hsk6EpisodesData';
import {
  getComicPageForEpisode,
  getRelicForEpisode,
  getSceneForEpisode,
  TANG_RELICS,
} from '../data/worldAssets';
import {
  clampProgress,
  evaluateSocraticAnswer,
  getProgressForSceneIndex,
  getRankByReputation,
  getSceneIndexFromProgress,
} from '../utils/learningEngine';
import { ancientSfx, BAMBOO_SCROLL_TIMINGS } from '../utils/ancientSound';
import { speakChinese } from '../utils/speech';
import type { MistakeRecord } from '../utils/studioEngine';
import { HSK1_HOI1_EXTENDED } from '../data/hoi1ExtendedData';
import { HSK1_HOI2_EXTENDED } from '../data/hoi2ExtendedData';
import { HSK1_HOI3_EXTENDED } from '../data/hoi3ExtendedData';
import { HSK1_HOI4_EXTENDED } from '../data/hoi4ExtendedData';
import { HSK1_HOI5_EXTENDED } from '../data/hoi5ExtendedData';
import { HSK1_HOI6_EXTENDED } from '../data/hoi6ExtendedData';
import { HSK1_HOI7_EXTENDED } from '../data/hoi7ExtendedData';
import { HSK1_HOI8_EXTENDED } from '../data/hoi8ExtendedData';
import { HSK1_HOI9_EXTENDED } from '../data/hoi9ExtendedData';
import { HSK1_HOI10_EXTENDED } from '../data/hoi10ExtendedData';
import { HSK1_HOI11_EXTENDED } from '../data/hoi11ExtendedData';
import { HSK1_HOI12_EXTENDED } from '../data/hoi12ExtendedData';
import { HSK2_HOI1_EXTENDED } from '../data/hsk2Hoi1ExtendedData';
import { HSK2_HOI2_EXTENDED } from '../data/hsk2Hoi2ExtendedData';
import { HSK2_HOI3_EXTENDED } from '../data/hsk2Hoi3ExtendedData';
import { HSK2_HOI4_EXTENDED } from '../data/hsk2Hoi4ExtendedData';
import { HSK2_HOI5_EXTENDED } from '../data/hsk2Hoi5ExtendedData';
import { HSK2_HOI6_EXTENDED } from '../data/hsk2Hoi6ExtendedData';
import { HSK2_HOI7_EXTENDED } from '../data/hsk2Hoi7ExtendedData';
import { HSK2_HOI8_EXTENDED } from '../data/hsk2Hoi8ExtendedData';
import { HSK2_HOI9_EXTENDED } from '../data/hsk2Hoi9ExtendedData';
import { HSK2_HOI10_EXTENDED } from '../data/hsk2Hoi10ExtendedData';
import { HSK2_HOI11_EXTENDED } from '../data/hsk2Hoi11ExtendedData';
import { HSK2_HOI12_EXTENDED } from '../data/hsk2Hoi12ExtendedData';
import BambooComicReader from './BambooComicReader';
import Hoi1ExtendedLessonView from './Hoi1ExtendedLessonView';
import { InteractiveComicStoryBoard } from './InteractiveComicStoryBoard';
import TruongAnStudioPanel from './TruongAnStudioPanel';

interface OptionOneSplitScreenProps {
  activeArc: 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6';
  episode: Hsk1Episode;
  completedEpisodeIds: number[];
  completedHsk2EpisodeIds: number[];
  completedHsk3EpisodeIds: number[];
  completedHsk4EpisodeIds: number[];
  completedHsk5EpisodeIds?: number[];
  completedHsk6EpisodeIds?: number[];
  reputation: number;
  activeHeroineId: HeroineId;
  speed: SpeechSpeed;
  focusMode: boolean;
  mistakes: MistakeRecord[];
  onChangeSpeed: (speed: SpeechSpeed) => void;
  onSelectArc: (arc: 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6') => void;
  onSelectEpisode: (episodeId: number) => void;
  onCompleteEpisode: (episodeId: number) => void;
  onRecordMistake: (entry: Omit<MistakeRecord, 'id' | 'wrongCount'>) => void;
  onMarkMistakeReviewed: (id: string) => void;
  onOpenWriting: (hanzi: string) => void;
  onOpenExplore: () => void;
  onOpenCoreExam?: (hoi: number) => void;
  onOpenWorld: () => void;
  onOpenHeroines: () => void;
  onOpenCast: () => void;
  onOpenTones: () => void;
  onOpenSrs?: () => void;
  onSwitchToVN: () => void;
  onMasterPhrase: (phraseLabel: string) => void;
  onEarnReputation?: (delta: number) => void;
}

export default function OptionOneSplitScreen({
  activeArc,
  episode,
  completedEpisodeIds,
  completedHsk2EpisodeIds,
  completedHsk3EpisodeIds,
  completedHsk4EpisodeIds,
  completedHsk5EpisodeIds = [],
  completedHsk6EpisodeIds = [],
  reputation,
  activeHeroineId,
  speed,
  focusMode,
  mistakes,
  onChangeSpeed,
  onSelectArc: _onSelectArc,
  onSelectEpisode,
  onCompleteEpisode,
  onRecordMistake,
  onMarkMistakeReviewed,
  onOpenWriting,
  onOpenExplore,
  onOpenCoreExam,
  onOpenWorld,
  onOpenHeroines,
  onOpenCast,
  onOpenTones,
  onOpenSrs,
  onSwitchToVN,
  onMasterPhrase,
  onEarnReputation,
}: OptionOneSplitScreenProps) {
  const [learningStep, setLearningStep] = useState<'lesson' | 'comic' | 'practice'>('lesson');
  const [comicSubTab, setComicSubTab] = useState<'storyboard5' | 'bambooScroll'>('storyboard5');
  const [progress, setProgress] = useState<number>(8);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [imgError, setImgError] = useState<boolean>(false);
  const [stageBackdropMode, setStageBackdropMode] = useState<'comic' | 'scene'>('comic');
  const [showBubbles, setShowBubbles] = useState<boolean>(true);
  const [rightMode, setRightMode] = useState<'phrase' | 'dialogue' | 'challenge'>('phrase');
  const [challengeWrongCount, setChallengeWrongCount] = useState<number>(0);
  const [challengeHintLevel, setChallengeHintLevel] = useState<0 | 1 | 2>(0);
  const [challengePassedLocal, setChallengePassedLocal] = useState<boolean>(false);
  const [comicOnlyView, setComicOnlyView] = useState<boolean>(false);

  const challenge = getEpisodeChallenge(episode.id);
  const extendedEpisodeData =
    activeArc === 'hsk1'
      ? episode.id === 1
        ? HSK1_HOI1_EXTENDED
        : episode.id === 2
          ? HSK1_HOI2_EXTENDED
          : episode.id === 3
            ? HSK1_HOI3_EXTENDED
            : episode.id === 4
              ? HSK1_HOI4_EXTENDED
              : episode.id === 5
                ? HSK1_HOI5_EXTENDED
                : episode.id === 6
                  ? HSK1_HOI6_EXTENDED
                  : episode.id === 7
                    ? HSK1_HOI7_EXTENDED
                    : episode.id === 8
                      ? HSK1_HOI8_EXTENDED
                      : episode.id === 9
                        ? HSK1_HOI9_EXTENDED
                        : episode.id === 10
                          ? HSK1_HOI10_EXTENDED
                          : episode.id === 11
                            ? HSK1_HOI11_EXTENDED
                            : episode.id === 12
                              ? HSK1_HOI12_EXTENDED
                              : null
      : activeArc === 'hsk2'
        ? episode.id === 13
          ? HSK2_HOI1_EXTENDED
          : episode.id === 14
            ? HSK2_HOI2_EXTENDED
            : episode.id === 15
              ? HSK2_HOI3_EXTENDED
              : episode.id === 16
                ? HSK2_HOI4_EXTENDED
                : episode.id === 17
                  ? HSK2_HOI5_EXTENDED
                  : episode.id === 18
                    ? HSK2_HOI6_EXTENDED
                    : episode.id === 19
                      ? HSK2_HOI7_EXTENDED
                      : episode.id === 20
                        ? HSK2_HOI8_EXTENDED
                        : episode.id === 21
                          ? HSK2_HOI9_EXTENDED
                          : episode.id === 22
                            ? HSK2_HOI10_EXTENDED
                            : episode.id === 23
                              ? HSK2_HOI11_EXTENDED
                              : episode.id === 24
                                ? HSK2_HOI12_EXTENDED
                                : null
        : activeArc === 'hsk3'
          ? getHsk3ExtendedForEpisodeId(episode.id)
          : activeArc === 'hsk4'
            ? getHsk4ExtendedForEpisodeId(episode.id)
            : activeArc === 'hsk5'
              ? getHsk5ExtendedForEpisodeId(episode.id)
              : activeArc === 'hsk6'
                ? getHsk6ExtendedForEpisodeId(episode.id)
                : null;
  const episodeComic = getComicPageForEpisode(episode.id);
  const episodeSceneAsset = getSceneForEpisode(episode.id);
  const episodeRelic = getRelicForEpisode(episode.id);
  const hsk1TwelveEpisodes: Hsk1Episode[] = HSK1_EPISODES.map((ep) => {
    if (ep.id === 1) return { ...ep, title: 'Hồi 1: Bước Chân Trường An & Quán Trà (6 Cảnh)' };
    if (ep.id === 2) return { ...ep, title: 'Hồi 2: Thân Phận, Lâm Tú Anh & Trâm Gỗ (6 Cảnh)' };
    if (ep.id === 3) return { ...ep, title: 'Hồi 3: Thư Phòng Lâm Gia & Bùi Chiêu Ly (6 Cảnh)' };
    if (ep.id === 4) return { ...ep, title: 'Hồi 4: Gia Đình Lâm Gia, 5 Cổ Thư & Tây Thị (6 Cảnh)' };
    if (ep.id === 5) return { ...ep, title: 'Hồi 5: Phiên Chợ Tây Thị, Trình Vân Lăng & Tô Minh Nguyệt (6 Cảnh)' };
    if (ep.id === 6) return { ...ep, title: 'Hồi 6: Kho Công Văn Phủ Nha, Trình Nhật Linh & Giữa Kỳ (6 Cảnh)' };
    if (ep.id === 7) return { ...ep, title: 'Hồi 7: Trà Lâu Trương Phương Hà, Lâm Tú Anh & Mật Hương (6 Cảnh)' };
    if (ep.id === 8) return { ...ep, title: 'Hồi 8: Yến Tiệc Vườn Trà, Trưởng Bối & Y Nữ Diệp Thanh Dao (6 Cảnh)' };
    if (ep.id === 9) return { ...ep, title: 'Hồi 9: Dược Phòng Thái Y, Mưa Thu & Lang Y Ngụy Hồng Linh (6 Cảnh)' };
    if (ep.id === 10) return { ...ep, title: 'Hồi 10: Nhật Ký Tháng Năm, Dịch Trạm & Ấn Sen Đỏ (6 Cảnh)' };
    if (ep.id === 11) return { ...ep, title: 'Hồi 11: Mật Hội Đèn Lồng, Mộ Dung Sương & Phá Án Sen Đỏ (6 Cảnh)' };
    if (ep.id === 12) return { ...ep, title: 'Hồi 12: Đêm Giao Thừa Thăng Phẩm & Mật Chiếu HSK 2 (6 Cảnh)' };
    return ep;
  });
  const arcEpisodes =
    activeArc === 'hsk6'
      ? HSK6_EPISODES
      : activeArc === 'hsk5'
        ? HSK5_EPISODES
        : activeArc === 'hsk4'
          ? HSK4_EPISODES
          : activeArc === 'hsk3'
            ? HSK3_EPISODES
            : activeArc === 'hsk2'
              ? HSK2_EPISODES
              : hsk1TwelveEpisodes;
  const arcCompletedIds =
    activeArc === 'hsk6'
      ? completedHsk6EpisodeIds
      : activeArc === 'hsk5'
        ? completedHsk5EpisodeIds
        : activeArc === 'hsk4'
          ? completedHsk4EpisodeIds
          : activeArc === 'hsk3'
            ? completedHsk3EpisodeIds
            : activeArc === 'hsk2'
              ? completedHsk2EpisodeIds
              : completedEpisodeIds;
  const isEpisodeCompleted = arcCompletedIds.includes(episode.id) || challengePassedLocal;
  const currentArcIdx = arcEpisodes.findIndex((ep) => ep.id === episode.id);
  const prevArcEpisode = currentArcIdx > 0 ? arcEpisodes[currentArcIdx - 1] : null;
  const nextArcEpisode =
    currentArcIdx >= 0 && currentArcIdx < arcEpisodes.length - 1
      ? arcEpisodes[currentArcIdx + 1]
      : null;

  const [stageRollPhase, setStageRollPhase] = useState<
    'idle' | 'rolling-in' | 'coiled' | 'unrolling-out'
  >('idle');
  const prevEpisodeIdRef = useRef<number>(episode.id);
  const stageTimersRef = useRef<number[]>([]);

  const clearStageTimers = () => {
    for (const id of stageTimersRef.current) window.clearTimeout(id);
    stageTimersRef.current = [];
  };

  useEffect(() => () => clearStageTimers(), []);

  // Graceful 3-stage roll-in (old episode) -> coiled swap -> slow majestic unroll-out (new episode)
  const handleBambooEpisodeTransition = (targetEpisodeId: number) => {
    if (stageRollPhase !== 'idle' || targetEpisodeId === episode.id) return;
    clearStageTimers();
    prevEpisodeIdRef.current = targetEpisodeId;
    ancientSfx.playBambooRollIn();
    setStageRollPhase('rolling-in');

    const tSwap = window.setTimeout(() => {
      setStageRollPhase('coiled');
      onSelectEpisode(targetEpisodeId);
    }, BAMBOO_SCROLL_TIMINGS.rollInMs);

    const tUnroll = window.setTimeout(() => {
      ancientSfx.playBambooUnrollOut();
      setStageRollPhase('unrolling-out');
    }, BAMBOO_SCROLL_TIMINGS.unrollStartMs);

    const tDone = window.setTimeout(() => {
      setStageRollPhase('idle');
    }, BAMBOO_SCROLL_TIMINGS.totalMs);

    stageTimersRef.current = [tSwap, tUnroll, tDone];
  };

  // Reset timeline, backdrop preference & local challenge hint cleanly when changing episode/arc
  useEffect(() => {
    setProgress(8);
    setIsPlaying(false);
    setImgError(false);
    setRightMode('phrase');
    setChallengeWrongCount(0);
    setChallengeHintLevel(0);
    setChallengePassedLocal(false);
    setStageBackdropMode('comic');

    if (prevEpisodeIdRef.current !== episode.id) {
      prevEpisodeIdRef.current = episode.id;
      clearStageTimers();
      ancientSfx.playBambooRollIn();
      setStageRollPhase('rolling-in');

      const tCoiled = window.setTimeout(() => {
        setStageRollPhase('coiled');
      }, BAMBOO_SCROLL_TIMINGS.rollInMs);

      const tUnroll = window.setTimeout(() => {
        ancientSfx.playBambooUnrollOut();
        setStageRollPhase('unrolling-out');
      }, BAMBOO_SCROLL_TIMINGS.unrollStartMs);

      const tDone = window.setTimeout(() => {
        setStageRollPhase('idle');
      }, BAMBOO_SCROLL_TIMINGS.totalMs);

      stageTimersRef.current = [tCoiled, tUnroll, tDone];
    }
  }, [episode.id]);

  const scenes = episode.scenes;
  const activeSceneIndex = getSceneIndexFromProgress(progress, scenes.length);
  const activeScene = scenes[activeSceneIndex] ?? scenes[0];
  const rank = getRankByReputation(reputation);

  // Crisp dynamic comic speech bubble & thought bubble text (story dialogue on Cảnh 1, active Hanzi phrase on Cảnh 2-4)
  const isComicOpening = activeSceneIndex === 0 && stageBackdropMode === 'comic';
  const speechBubbleTitle = isComicOpening ? episodeComic.openingSpeech : activeScene.hanzi;
  const speechBubbleSub = isComicOpening
    ? `${activeScene.hanzi} · ${activeScene.vietnamese}`
    : `${activeScene.pinyin} · ${activeScene.vietnamese}`;
  const thoughtBubbleText = isComicOpening
    ? episodeComic.openingThought
    : activeScene.title;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 99) {
          setIsPlaying(false);
          return 100;
        }
        return clampProgress(prev + 2);
      });
    }, 180);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handlePlayAudio = () => {
    setIsSpeaking(true);
    onMasterPhrase(`${activeScene.hanzi} (${activeScene.pinyin}) — ${activeScene.vietnamese}`);
    speakChinese(activeScene.hanzi, speed, () => {
      setIsSpeaking(false);
    });
    window.setTimeout(() => setIsSpeaking(false), 1800);
  };

  const handleSelectScene = (index: number) => {
    setIsPlaying(false);
    ancientSfx.playPanelRustle();
    setProgress(getProgressForSceneIndex(index, scenes.length));
  };

  const handleReplay = () => {
    setProgress(0);
    setIsPlaying(true);
  };

  const handleAnswerEpisodeChallenge = (optionIndex: number) => {
    const res = evaluateSocraticAnswer(optionIndex, challenge.correctIndex, challengeWrongCount);
    if (res.isCorrect) {
      setChallengePassedLocal(true);
      setChallengeHintLevel(0);
      onCompleteEpisode(episode.id);
      speakChinese(challenge.options[challenge.correctIndex], speed);
    } else {
      setChallengeWrongCount((prev) => prev + 1);
      setChallengeHintLevel(res.hintLevel);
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
        chapterId: episode.id,
        chapterTitle: episode.title,
        prompt: challenge.prompt,
        wrongOption: challenge.options[optionIndex] ?? '',
        correctOption: challenge.options[challenge.correctIndex] ?? '',
        hints: [challenge.hintStep1, challenge.hintStep2],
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

  return (
    <section
      aria-label="Màn hình học chính — Truyện Tranh Động & Bối Cảnh Trường An"
      className="w-full max-w-[1360px] mx-auto"
    >
      {/* Guided 4-Step Learning Flow Bar (Eliminates Vertical Pileup) */}
      <nav
        aria-label="Lộ trình 4 bước học mỗi Hồi"
        data-testid="learning-step-tabs"
        className="mb-3.5 rounded-2xl bg-[#FFFDF8] border border-[#B87D28]/45 p-1.5 shadow-[0_6px_18px_rgba(59,36,22,0.06)]"
      >
        <div role="tablist" className="grid grid-cols-2 lg:grid-cols-4 gap-1.5">
          <button
            type="button"
            role="tab"
            aria-selected={learningStep === 'lesson'}
            data-testid="step-tab-lesson"
            onClick={() => {
              setComicOnlyView(false);
              setLearningStep('lesson');
            }}
            className={`flex items-center justify-center sm:justify-start gap-2 px-3 py-2 rounded-xl text-xs sm:text-[13px] font-bold transition-all cursor-pointer ${
              learningStep === 'lesson'
                ? 'bg-gradient-to-r from-[#8E2323] to-[#6E191A] text-[#FFFDF8] shadow-sm'
                : 'text-[#3B2416] hover:bg-[#F5E8CD]'
            }`}
          >
            <span
              className={`w-5 h-5 rounded-full inline-flex items-center justify-center text-[11px] font-mono-tabular font-bold shrink-0 ${
                learningStep === 'lesson'
                  ? 'bg-[#D7A348] text-[#1F120A]'
                  : 'bg-[#EFE0C2] text-[#5C3A21]'
              }`}
            >
              1
            </span>
            <BookOpen className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
            <span className="truncate">Bài Học & Từ Mới</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={learningStep === 'comic'}
            data-testid="step-tab-comic"
            onClick={() => {
              setComicOnlyView(false);
              setLearningStep('comic');
            }}
            className={`flex items-center justify-center sm:justify-start gap-2 px-3 py-2 rounded-xl text-xs sm:text-[13px] font-bold transition-all cursor-pointer ${
              learningStep === 'comic'
                ? 'bg-gradient-to-r from-[#8E2323] to-[#6E191A] text-[#FFFDF8] shadow-sm'
                : 'text-[#3B2416] hover:bg-[#F5E8CD]'
            }`}
          >
            <span
              className={`w-5 h-5 rounded-full inline-flex items-center justify-center text-[11px] font-mono-tabular font-bold shrink-0 ${
                learningStep === 'comic'
                  ? 'bg-[#D7A348] text-[#1F120A]'
                  : 'bg-[#EFE0C2] text-[#5C3A21]'
              }`}
            >
              2
            </span>
            <ScrollText className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
            <span className="truncate">Truyện 5 Trang & Thẻ Tre</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={learningStep === 'practice'}
            data-testid="step-tab-practice"
            onClick={() => {
              setComicOnlyView(false);
              setLearningStep('practice');
            }}
            className={`flex items-center justify-center sm:justify-start gap-2 px-3 py-2 rounded-xl text-xs sm:text-[13px] font-bold transition-all cursor-pointer ${
              learningStep === 'practice'
                ? 'bg-gradient-to-r from-[#8E2323] to-[#6E191A] text-[#FFFDF8] shadow-sm'
                : 'text-[#3B2416] hover:bg-[#F5E8CD]'
            }`}
          >
            <span
              className={`w-5 h-5 rounded-full inline-flex items-center justify-center text-[11px] font-mono-tabular font-bold shrink-0 ${
                learningStep === 'practice'
                  ? 'bg-[#D7A348] text-[#1F120A]'
                  : 'bg-[#EFE0C2] text-[#5C3A21]'
              }`}
            >
              3
            </span>
            <Layers className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
            <span className="truncate">Luyện Tập & Sổ Lỗi</span>
            {mistakes.length > 0 && (
              <span
                className={`ml-auto px-1.5 py-0.5 rounded-full text-[10px] font-mono-tabular font-bold shrink-0 ${
                  learningStep === 'practice'
                    ? 'bg-[#FFFDF8] text-[#8E2323]'
                    : 'bg-[#A33325] text-[#FFFDF8]'
                }`}
              >
                {mistakes.length}
              </span>
            )}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={false}
            data-testid="step-tab-vn"
            onClick={onSwitchToVN}
            className="flex items-center justify-center sm:justify-start gap-2 px-3 py-2 rounded-xl text-xs sm:text-[13px] font-bold text-[#3B2416] hover:bg-[#F5E8CD] transition-all cursor-pointer"
          >
            <span className="w-5 h-5 rounded-full inline-flex items-center justify-center text-[11px] font-mono-tabular font-bold bg-[#EFE0C2] text-[#5C3A21] shrink-0">
              4
            </span>
            <MessageSquare className="w-3.5 h-3.5 shrink-0 hidden sm:inline text-[#A33325]" />
            <span className="truncate">Hội Thoại 1:1</span>
          </button>
        </div>
      </nav>

      {/* Compact Single-Row Episode & Audio Utility Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3.5 px-1">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#4A301F] min-w-0 max-w-full">
          <span className="font-bold text-[#1F120A]" data-testid="rank-display">
            {PROTAGONIST.name} · {rank.title}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular font-semibold text-[#A33325]" data-testid="reputation-display">
            {reputation} đ
          </span>
          <span aria-hidden="true">·</span>
          <label htmlFor="episode-select" className="sr-only">
            Chọn hồi học
          </label>
          <div className="inline-flex items-center gap-1 w-full sm:w-auto max-w-full min-w-0">
            <button
              type="button"
              data-testid="prev-episode-btn"
              disabled={!prevArcEpisode}
              onClick={() => prevArcEpisode && onSelectEpisode(prevArcEpisode.id)}
              aria-label="Hồi trước"
              className="w-7 h-7 shrink-0 rounded-lg bg-[#FFFDF8] hover:bg-[#EFE0C2] disabled:opacity-40 border border-[#3B2416]/30 flex items-center justify-center text-[#1F120A] cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <select
              id="episode-select"
              value={episode.id}
              onChange={(e) => onSelectEpisode(Number(e.target.value))}
              className="min-w-0 flex-1 sm:flex-none bg-[#FFFDF8] border border-[#3B2416]/30 rounded-lg px-2.5 py-1 text-xs sm:text-sm font-semibold text-[#1F120A] cursor-pointer sm:max-w-[310px]"
            >
              {arcEpisodes.map((ep) => {
                const done = arcCompletedIds.includes(ep.id);
                return (
                  <option key={ep.id} value={ep.id}>
                    {ep.title}
                    {done ? ' ✓' : ''}
                  </option>
                );
              })}
            </select>
            <button
              type="button"
              data-testid="next-episode-btn"
              disabled={!nextArcEpisode}
              onClick={() => nextArcEpisode && onSelectEpisode(nextArcEpisode.id)}
              aria-label="Hồi tiếp theo"
              className="w-7 h-7 shrink-0 rounded-lg bg-[#FFFDF8] hover:bg-[#EFE0C2] disabled:opacity-40 border border-[#3B2416]/30 flex items-center justify-center text-[#1F120A] cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenHeroines}
            className="px-2.5 py-1.5 rounded-lg bg-[#FFFDF8] hover:bg-[#EFE0C2] border border-[#B87D28]/65 text-xs font-semibold text-[#1F120A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Hồng Nhan: {getHeroineById(activeHeroineId).name}
          </button>

          <button
            type="button"
            data-testid="open-supporting-cast-btn"
            onClick={onOpenCast}
            className="px-2.5 py-1.5 rounded-lg bg-[#FFF8EB] hover:bg-[#EFE0C2] border border-[#992425]/45 text-xs font-semibold text-[#992425] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Tuyến Nhân Vật (12)
          </button>

          {onOpenSrs && (
            <button
              type="button"
              data-testid="open-srs-flashcards-btn"
              onClick={onOpenSrs}
              className="px-2.5 py-1.5 rounded-lg bg-[#ECF6F0] hover:bg-[#D5ECDF] border border-[#28664B]/50 text-xs font-bold text-[#1E4F3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Thẻ Nhớ SRS (2.400)
            </button>
          )}

          <button
            type="button"
            onClick={onOpenTones}
            className="px-2.5 py-1.5 rounded-lg bg-[#EFE0C2] hover:bg-[#E4CCA1] border border-[#3B2416]/25 text-xs font-semibold text-[#1F120A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            4 Thanh Điệu
          </button>

          <div
            className="inline-flex items-center p-0.5 rounded-lg bg-[#EFE0C2] border border-[#3B2416]/25"
            role="group"
            aria-label="Tốc độ phát âm tiếng Trung"
          >
            <button
              type="button"
              onClick={() => onChangeSpeed(0.75)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                speed === 0.75
                  ? 'bg-[#1F120A] text-[#FFFDF8]'
                  : 'text-[#3B2416] hover:text-[#1F120A]'
              }`}
            >
              0.75x
            </button>
            <button
              type="button"
              onClick={() => onChangeSpeed(1.0)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                speed === 1.0
                  ? 'bg-[#1F120A] text-[#FFFDF8]'
                  : 'text-[#3B2416] hover:text-[#1F120A]'
              }`}
            >
              1.0x
            </button>
          </div>
        </div>
      </div>

      {/* BƯỚC 1: Main 60/40 Interactive Split-Screen Frame (Hồi 1 & Hồi 2 use 6-Scene Extended Story Comic) */}
      {learningStep === 'lesson' && !comicOnlyView && (
        extendedEpisodeData ? (
          <Hoi1ExtendedLessonView
            data={extendedEpisodeData}
            initialPageIndex={0}
            speed={speed}
            focusMode={focusMode}
            reputation={reputation}
            completedEpisodeIds={completedEpisodeIds}
            completedHsk2EpisodeIds={completedHsk2EpisodeIds}
            completedHsk3EpisodeIds={completedHsk3EpisodeIds}
            completedHsk4EpisodeIds={completedHsk4EpisodeIds}
            completedHsk5EpisodeIds={completedHsk5EpisodeIds}
            completedHsk6EpisodeIds={completedHsk6EpisodeIds}
            totalArcEpisodes={arcEpisodes.length}
            onCompleteEpisode={onCompleteEpisode}
            onRecordMistake={onRecordMistake}
            onOpenWriting={onOpenWriting}
            onOpenExplore={onOpenExplore}
            onOpenCoreExam={onOpenCoreExam}
            onOpenWorld={onOpenWorld}
            onSwitchToVN={onSwitchToVN}
            onMasterPhrase={onMasterPhrase}
          />
        ) : (
      <div
        data-testid="option1-split-grid"
        className={`grid grid-cols-1 ${
          focusMode ? 'lg:grid-cols-1 max-w-[960px] mx-auto' : 'lg:grid-cols-12'
        } items-stretch rounded-2xl overflow-hidden border border-[#3B2416]/25 bg-[#FAF3E3] shadow-[0_18px_42px_rgba(59,36,22,0.12)]`}
      >
        {/* LEFT STAGE (~58.3% or 100% in Focus Mode): Unobstructed Cute Watercolor HD 4-Panel Comic / Tang Scene + Crisp Vector Speech Bubbles */}
        <div
          className={`${
            focusMode ? 'lg:col-span-1' : 'lg:col-span-7 border-b lg:border-b-0 lg:border-r'
          } flex flex-col bg-[#1D120C] overflow-hidden border-[#3B2416]/25`}
        >
          {/* Top Visual Canvas: 100% Unobstructed HD Artwork with Bamboo Scroll Roll-In / Unroll-Out */}
          <div className="ta-scroll-viewport relative flex-1 aspect-[4/3] lg:aspect-auto lg:min-h-[455px] bg-[#1D120C]">
            <div
              aria-hidden="true"
              className={`ta-scroll-moving-rod ${
                stageRollPhase === 'rolling-in'
                  ? 'is-rolling-in'
                  : stageRollPhase === 'coiled'
                    ? 'is-coiled'
                    : stageRollPhase === 'unrolling-out'
                      ? 'is-unrolling-out'
                      : ''
              }`}
            />
            <div
              data-testid="option1-stage-bamboo-sheet"
              data-roll-state={stageRollPhase}
              className={`ta-scroll-body h-full ${
                stageRollPhase === 'rolling-in'
                  ? 'is-rolling-in'
                  : stageRollPhase === 'coiled'
                    ? 'is-coiled'
                    : stageRollPhase === 'unrolling-out'
                      ? 'is-unrolling-out'
                      : ''
              }`}
            >
            {!imgError ? (
              stageBackdropMode === 'comic' ? (
                <img
                  key={episodeComic.imageUrl}
                  data-testid="option1-stage-img"
                  src={episodeComic.imageUrl}
                  alt={`${episodeComic.title} — ${episodeComic.castLabel}`}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out will-change-transform ${activeScene.cameraClass}`}
                />
              ) : (
                <img
                  key={episodeSceneAsset.imageUrl}
                  data-testid="option1-stage-img"
                  src={episodeSceneAsset.imageUrl}
                  alt={`Bối cảnh ${episodeSceneAsset.name} (${episodeSceneAsset.hanzi})`}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out will-change-transform ${activeScene.cameraClass}`}
                />
              )
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#3B2416] to-[#1F120A] text-[#FAF3E3] p-8 text-center">
                <BookOpen className="w-10 h-10 text-[#C88A2E] mb-3" />
                <p className="font-display text-2xl">{episode.title}</p>
                <p className="text-sm text-[#F3E5CA]/90 mt-1">{activeScene.narration}</p>
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#1A0F08]/50 to-transparent" />

            {/* Crisp Vector Comic Speech Bubbles (positioned cleanly in open sky/margin areas — clickable to hear Chinese) */}
            {showBubbles && (
              <>
                <button
                  type="button"
                  data-testid="comic-speech-bubble"
                  onClick={handlePlayAudio}
                  aria-label={`Nghe câu thoại ${activeScene.hanzi}`}
                  className={`absolute z-10 cursor-pointer text-center transition-transform duration-200 hover:scale-[1.03] ${
                    stageBackdropMode === 'comic'
                      ? 'left-[34%] top-[46%] w-[30%] min-w-[148px] max-w-[220px]'
                      : 'left-[5%] bottom-[8%] max-w-[260px]'
                  }`}
                >
                  <div className="relative bg-white/97 border-2 border-[#4A2E1B] rounded-[24px] px-3 py-2 shadow-[0_6px_16px_rgba(31,18,10,0.24)]">
                    <p
                      className={`font-bold text-[#1F120A] leading-tight ${
                        isComicOpening ? 'text-xs sm:text-[13px]' : 'font-hanzi text-base sm:text-lg'
                      }`}
                    >
                      {speechBubbleTitle}
                    </p>
                    <p className="text-[11px] font-semibold text-[#734610] mt-0.5 leading-tight">
                      {speechBubbleSub}
                    </p>
                    {/* Crisp SVG Speech Tail */}
                    <svg
                      width="18"
                      height="14"
                      viewBox="0 0 18 14"
                      fill="none"
                      aria-hidden="true"
                      className="absolute -bottom-[12px] left-1/2 -translate-x-1/2"
                    >
                      <path
                        d="M2 0 L9 12 L15 0"
                        fill="#FFFFFF"
                        stroke="#4A2E1B"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path d="M1 0 H16" stroke="#FFFFFF" strokeWidth="2.5" />
                    </svg>
                  </div>
                </button>

                <div
                  data-testid="comic-thought-bubble"
                  className={`hidden sm:block absolute z-10 pointer-events-none ${
                    stageBackdropMode === 'comic'
                      ? 'right-[2%] top-[58%] w-[23%] min-w-[130px] max-w-[175px]'
                      : 'right-[4%] bottom-[10%] max-w-[210px]'
                  }`}
                >
                  <div className="relative bg-white/97 border-2 border-[#4A2E1B] rounded-[28px] px-3 py-2 text-center shadow-[0_6px_16px_rgba(31,18,10,0.22)]">
                    <p className="text-xs font-bold text-[#1F120A] leading-snug">
                      {thoughtBubbleText}
                    </p>
                  </div>
                  {/* Cute Thought Bubble Trail Dots */}
                  <span className="block w-2.5 h-2.5 rounded-full bg-white border-2 border-[#4A2E1B] mt-1 ml-3 shadow-sm" />
                  <span className="block w-1.5 h-1.5 rounded-full bg-white border-[1.5px] border-[#4A2E1B] mt-0.5 ml-1" />
                </div>
              </>
            )}

            {/* Top Floating Stage Controls */}
            <div className="absolute inset-x-0 top-0 z-20 flex flex-wrap items-center justify-between gap-2 p-3">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={onOpenExplore}
                  aria-label="Mở danh sách hồi học và khảo hạch"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FFFDF8] hover:bg-[#F3E5CA] text-[#1F120A] border border-[#3B2416]/30 shadow-md text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 text-[#A33325]" />
                  <span>
                    {activeArc === 'hsk6'
                      ? '12 Hồi HSK 6'
                      : activeArc === 'hsk5'
                        ? '12 Hồi HSK 5'
                        : activeArc === 'hsk4'
                          ? '12 Hồi HSK 4'
                          : activeArc === 'hsk3'
                            ? '12 Hồi HSK 3'
                            : activeArc === 'hsk2'
                              ? '12 Hồi HSK 2'
                              : '12 Hồi HSK 1'}
                  </span>
                </button>

                <button
                  type="button"
                  data-testid="stage-backdrop-toggle"
                  onClick={() => {
                    ancientSfx.playPanelRustle();
                    setStageBackdropMode((prev) => (prev === 'comic' ? 'scene' : 'comic'));
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#1E1109]/92 hover:bg-[#3B2416] text-[#FFFDF8] border border-[#E5B85B]/75 shadow-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ImageIcon className="w-3.5 h-3.5 text-[#F5CF76]" />
                  <span>
                    {stageBackdropMode === 'comic'
                      ? `Bối Cảnh: ${episodeSceneAsset.name.split('·')[0].trim()}`
                      : 'Truyện 4 Ô'}
                  </span>
                </button>

                <button
                  type="button"
                  data-testid="stage-bubbles-toggle"
                  aria-pressed={showBubbles}
                  onClick={() => setShowBubbles((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#FFFDF8]/95 hover:bg-[#F3E5CA] text-[#1F120A] border border-[#3B2416]/30 shadow-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {showBubbles ? (
                    <EyeOff className="w-3.5 h-3.5 text-[#A33325]" />
                  ) : (
                    <MessageSquare className="w-3.5 h-3.5 text-[#734610]" />
                  )}
                  <span>{showBubbles ? 'Ẩn bong bóng chữ' : 'Hiện bong bóng chữ'}</span>
                </button>
              </div>

              <div className="px-2.5 py-1.5 rounded-lg bg-[#1E1109]/92 text-[#FFFDF8] text-xs font-semibold border border-[#E5B85B]/55 shadow-md">
                <span>Hồi {episode.id} · {activeScene.label}/4</span>
              </div>
            </div>
            </div>

            {/* Fixed Right-Edge Bamboo Scroll Spindle to Roll & Unroll Next Episode */}
            {nextArcEpisode && (
              <button
                type="button"
                data-testid="stage-right-bamboo-flip"
                onClick={() => handleBambooEpisodeTransition(nextArcEpisode.id)}
                aria-label={`Cuốn thẻ tre sang Hồi ${nextArcEpisode.id}`}
                title={`Cuốn thẻ tre và giở Hồi ${nextArcEpisode.id}`}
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
            )}
          </div>

          {/* Docked Below Artwork: Crisp Story Caption, Linked Relic & Timeline Scrubber */}
          <div className="bg-[#FFFDF8] border-t-2 border-[#B87D28]/75 px-4 py-3.5 space-y-2.5">
            {/* Story Dialogue Quote + Linked Relic Chip */}
            <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-3 pb-2.5 border-b border-[#3B2416]/15">
              <div className="min-w-0 flex-1">
                <p
                  data-testid="stage-story-quote"
                  className="text-sm font-bold text-[#1F120A] leading-snug"
                >
                  {activeScene.speakerQuote}
                </p>
                <p className="text-[13px] text-[#3B2416] leading-snug mt-0.5 line-clamp-2">
                  {activeScene.narration}
                </p>
              </div>

              <button
                type="button"
                data-testid="stage-relic-button"
                onClick={onOpenWorld}
                className="inline-flex items-center gap-2 pr-2.5 pl-1.5 py-1 rounded-lg bg-[#FAF3E3] hover:bg-[#EFE0C2] text-[#1F120A] border border-[#B87D28]/65 transition-colors cursor-pointer shrink-0 max-w-[240px]"
              >
                <img
                  src={episodeRelic.imageUrl}
                  alt={episodeRelic.name}
                  loading="lazy"
                  decoding="async"
                  className="w-9 h-6 rounded object-cover border border-[#B87D28]/50 shrink-0"
                />
                <div className="text-left min-w-0">
                  <p className="text-[11px] font-bold text-[#734610] leading-tight">
                    Vật tín Hồi {episode.id}
                  </p>
                  <p className="text-xs font-semibold truncate text-[#1F120A]">
                    {episodeRelic.name}
                  </p>
                </div>
              </button>
            </div>

            {/* Playback Controls & Progress Scrubber */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Tạm dừng truyện tranh động' : 'Phát truyện tranh động'}
                className="w-9 h-9 rounded-full bg-[#EFE0C2] hover:bg-[#E4CCA1] border border-[#734610]/50 text-[#1F120A] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>

              <div className="flex-1 flex flex-col gap-1">
                <div className="flex items-center justify-between text-xs font-semibold text-[#1F120A]">
                  <span className="truncate pr-2">
                    {activeScene.title}
                    {stageBackdropMode === 'scene' ? ` · ${episodeSceneAsset.name}` : ''}
                  </span>
                  <span className="font-mono-tabular font-bold text-[#A33325] shrink-0">
                    {progress}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={progress}
                  aria-label="Thanh tua tiến trình cảnh truyện"
                  onChange={(e) => {
                    setIsPlaying(false);
                    setProgress(clampProgress(Number(e.target.value)));
                  }}
                  className="tang-scrubber w-full"
                />
              </div>

              <button
                type="button"
                onClick={handleReplay}
                aria-label="Phát lại từ Cảnh 1"
                className="w-9 h-9 rounded-full bg-[#EFE0C2] hover:bg-[#E4CCA1] border border-[#734610]/50 text-[#1F120A] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* 4 High-Contrast Quick Scene Jump Buttons */}
            <div className="grid grid-cols-4 gap-1.5">
              {scenes.map((scene, idx) => {
                const isActive = idx === activeSceneIndex;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => handleSelectScene(idx)}
                    aria-label={`${scene.label}: ${scene.hanzi}`}
                    className={`px-1.5 sm:px-2 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap truncate cursor-pointer border ${
                      isActive
                        ? 'bg-[#1F120A] text-[#FFFDF8] border-[#1F120A]'
                        : 'bg-[#F3E5CA] text-[#1F120A] border-[#3B2416]/20 hover:bg-[#E7D1A9]'
                    }`}
                  >
                    <span className="sm:hidden">{scene.id}·{scene.hanzi}</span>
                    <span className="hidden sm:inline">{scene.label}: {scene.hanzi}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL (~41.7%): Hidden cleanly in Focus Mode */}
        {!focusMode && (
        <div
          data-testid="option1-sidebar"
          className="lg:col-span-5 relative paper-grain p-6 sm:p-7 flex flex-col justify-between"
        >
          {/* Decorative Cloud & Lantern Motifs */}
          <div className="pointer-events-none absolute top-4 left-4 text-[#C88A2E]/45" aria-hidden="true">
            <svg width="64" height="28" viewBox="0 0 64 28" fill="none">
              <path
                d="M6 20C3 20 1 17.5 1 14.5C1 11.5 3.5 9.5 6.5 9.5C7.5 5 11.5 2 16.5 2C21.5 2 25.5 5.2 26.5 9.8C27.8 9.2 29.2 8.8 30.8 8.8C35.2 8.8 38.8 12.2 38.8 16.4C38.8 17.7 38.4 18.9 37.8 20H6Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path d="M40 16H58" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="pointer-events-none absolute top-0 right-5" aria-hidden="true">
            <svg width="34" height="58" viewBox="0 0 34 58" fill="none">
              <line x1="17" y1="0" x2="17" y2="12" stroke="#8A5A20" strokeWidth="1.5" />
              <rect x="11" y="11" width="12" height="4" rx="1" fill="#8A5A20" />
              <rect x="6" y="15" width="22" height="28" rx="9" fill="#F2B857" stroke="#B84233" strokeWidth="1.5" />
              <line x1="17" y1="15" x2="17" y2="43" stroke="#B84233" strokeWidth="1" strokeOpacity="0.45" />
              <rect x="11" y="43" width="12" height="3.5" rx="1" fill="#8A5A20" />
              <line x1="17" y1="46.5" x2="17" y2="56" stroke="#B84233" strokeWidth="1.8" />
            </svg>
          </div>

          {/* Section Title + Compact Switcher (Học Cụm Từ | Thoại Hồi | Thử Thách) */}
          <div className="text-center pt-1 pb-3">
            <h2 className="font-display text-2xl sm:text-[1.95rem] font-bold text-[#1F120A] tracking-tight">
              {activeArc === 'hsk6'
                ? 'Thịnh Thế Trường An (HSK 6)'
                : activeArc === 'hsk5'
                  ? 'Cửu Ngũ Chí Tôn (HSK 5)'
                  : activeArc === 'hsk4'
                    ? 'Triều Đường Phong Vân (HSK 4)'
                    : activeArc === 'hsk3'
                      ? 'Khâm Sai Tây Hành (HSK 3)'
                      : activeArc === 'hsk2'
                        ? 'Phủ Doãn Kỳ Án (HSK 2)'
                        : 'Khám Phá Từ Mới'}
            </h2>
            <p className="text-[13px] font-medium text-[#4A301F] mt-1">
              Hồi {episode.id} · {episode.grammarFocus}
            </p>
            <div className="mt-3 inline-flex items-center p-0.5 rounded-lg bg-[#EFE0C2] border border-[#3B2416]/25">
              <button
                type="button"
                onClick={() => setRightMode('phrase')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                  rightMode === 'phrase'
                    ? 'bg-[#1F120A] text-[#FFFDF8]'
                    : 'text-[#3B2416] hover:text-[#1F120A]'
                }`}
              >
                Học Cụm Từ
              </button>
              <button
                type="button"
                data-testid="episode-dialogue-tab"
                onClick={() => setRightMode('dialogue')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                  rightMode === 'dialogue'
                    ? 'bg-[#1F120A] text-[#FFFDF8]'
                    : 'text-[#3B2416] hover:text-[#1F120A]'
                }`}
              >
                Thoại Hồi
              </button>
              <button
                type="button"
                data-testid="episode-challenge-tab"
                onClick={() => setRightMode('challenge')}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                  rightMode === 'challenge'
                    ? 'bg-[#A33325] text-[#FFFDF8]'
                    : 'text-[#3B2416] hover:text-[#1F120A]'
                }`}
              >
                <span>Thử Thách</span>
                {isEpisodeCompleted && <CheckCircle2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Main Scroll-Framed Card: Phrase Study, Episode Dialogue, OR Episode Socratic Challenge */}
          {rightMode === 'phrase' ? (
            <div className="relative bg-[#FFFDF8] border-2 border-[#B87D28]/75 rounded-xl px-6 py-6 shadow-[0_6px_18px_rgba(31,18,10,0.08)]">
              <span className="pointer-events-none absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#B87D28]/70 rounded-tl-sm" aria-hidden="true" />
              <span className="pointer-events-none absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#B87D28]/70 rounded-tr-sm" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#B87D28]/70 rounded-bl-sm" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#B87D28]/70 rounded-br-sm" aria-hidden="true" />

              <p className="text-center text-[13px] font-bold text-[#734610] tracking-wide">
                {challenge.sceneLabel}
              </p>

              {/* Giant Calligraphic Hanzi */}
              <div className="mt-3 text-center">
                <p
                  data-testid="option1-active-hanzi"
                  className="font-hanzi text-5xl sm:text-[3.6rem] leading-tight font-bold text-[#1F120A] select-all"
                >
                  {activeScene.hanzi}
                </p>
                <p className="mt-2.5 text-xl sm:text-2xl font-semibold text-[#1F120A] tracking-wide">
                  {activeScene.pinyin}
                </p>

                <div className="mt-2.5 flex items-center justify-center gap-2.5">
                  <span className="text-base font-semibold text-[#3B2416]">
                    {activeScene.vietnamese} ({activeScene.englishHint})
                  </span>
                  <button
                    type="button"
                    onClick={handlePlayAudio}
                    aria-label={`Nghe phát âm ${activeScene.hanzi}`}
                    className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                      isSpeaking
                        ? 'bg-[#A33325] text-[#FFFDF8] border-[#A33325] scale-105'
                        : 'bg-[#EFE0C2] text-[#734610] border-[#B87D28]/65 hover:bg-[#E4CCA1]'
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Quote & Pronunciation/Grammar Note */}
              <div className="mt-5 pt-4 border-t border-[#B87D28]/35 space-y-2 text-center">
                <p className="text-sm font-semibold text-[#1F120A]">{activeScene.speakerQuote}</p>
                <p className="text-[13.5px] font-medium text-[#3B2416] leading-relaxed">{activeScene.toneRule}</p>
              </div>
            </div>
          ) : rightMode === 'dialogue' ? (
            <div
              data-testid="episode-dialogue-panel"
              className="relative bg-[#FFFDF8] border-2 border-[#B87D28]/75 rounded-xl px-5 py-4 shadow-[0_6px_18px_rgba(31,18,10,0.08)] space-y-2.5"
            >
              <p className="text-[13px] font-bold text-[#734610] text-center pb-2 border-b border-[#B87D28]/30">
                {challenge.sceneLabel}
              </p>
              <div className="space-y-2.5">
                {challenge.dialogue.map((line, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-[#FAF3E3] border border-[#3B2416]/18 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#A33325]">
                        {line.speaker}{' '}
                        <span className="font-medium text-[#5A3A20]">· {line.pose}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => speakChinese(line.hanzi, speed)}
                        aria-label={`Nghe câu thoại của ${line.speaker}`}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-[#EFE0C2] hover:bg-[#E4CCA1] border border-[#3B2416]/20 text-xs font-semibold text-[#1F120A] cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-[#3F5D42]" />
                        <span>Nghe</span>
                      </button>
                    </div>
                    <p className="font-hanzi text-base font-bold text-[#1F120A]">{line.hanzi}</p>
                    <p className="text-[13px] font-semibold text-[#2F5233]">{line.pinyin}</p>
                    <p className="text-[13px] font-medium text-[#3B2416]">{line.vi}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div
              data-testid="episode-challenge-panel"
              className="relative bg-[#FDF9F0] border border-[#C88A2E]/65 rounded-xl px-5 py-5 shadow-[0_6px_18px_rgba(59,36,22,0.06)] space-y-3"
            >
              {/* Episode Cast Mini-Strip using bespoke artworks */}
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#C88A2E]/25">
                <div className="flex items-center gap-1.5">
                  <img
                    src={PROTAGONIST.portraitUrl}
                    alt={PROTAGONIST.name}
                    className="w-8 h-8 rounded-full object-cover object-top border border-[#C88A2E]"
                  />
                  {challenge.npcs.map((npcId) => {
                    const npc = getHeroineById(npcId);
                    return (
                      <img
                        key={npcId}
                        src={npc.portraitUrl}
                        alt={npc.name}
                        title={npc.name}
                        className="w-8 h-8 rounded-full object-cover object-top border border-[#B84233]/70"
                      />
                    );
                  })}
                </div>
                <span className="text-[11px] font-semibold text-[#5F7A61]">
                  {isEpisodeCompleted
                    ? 'Đã vượt ải ✓'
                    : activeArc === 'hsk6'
                      ? '+40 Danh vọng'
                      : activeArc === 'hsk5'
                        ? '+35 Danh vọng'
                        : activeArc === 'hsk4'
                          ? '+30 Danh vọng'
                          : activeArc === 'hsk3'
                            ? '+25 Danh vọng'
                            : activeArc === 'hsk2'
                              ? '+20 Danh vọng'
                              : '+15 Danh vọng'}
                </span>
              </div>

              <p className="text-[11px] font-semibold text-[#8A5A20] bg-[#F3E5CA]/65 px-2.5 py-1.5 rounded-lg">
                Công thức: {challenge.grammarFormula}
              </p>

              <p className="text-sm font-semibold text-[#3B2416] leading-snug">
                {challenge.prompt}
              </p>

              <div className="space-y-1.5">
                {challenge.options.map((opt, idx) => {
                  const showCorrect = isEpisodeCompleted && idx === challenge.correctIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isEpisodeCompleted}
                      onClick={() => handleAnswerEpisodeChallenge(idx)}
                      className={`w-full text-left px-3 py-2 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer disabled:cursor-default ${
                        showCorrect
                          ? 'bg-[#5F7A61]/15 border-[#5F7A61] text-[#2C422E] font-semibold'
                          : 'bg-[#FAF3E3] hover:bg-[#F3E5CA] border-[#3B2416]/15 text-[#3B2416]'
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
                      {challengeHintLevel === 1 ? challenge.hintStep1 : challenge.hintStep2}
                    </p>
                  </div>
                </div>
              )}

              {isEpisodeCompleted && (
                <div
                  data-testid="episode-challenge-success"
                  className="p-2.5 rounded-lg bg-[#5F7A61]/14 border border-[#5F7A61]/50 text-xs text-[#2C422E] flex items-start gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#5F7A61] shrink-0 mt-0.5" />
                  <p className="leading-relaxed font-medium">{challenge.successLine}</p>
                </div>
              )}
            </div>
          )}

          {/* Tủ Vật Tín 3 Món (Ngọc Bội · Mật Chiếu · Lệnh Bài) */}
          <div id="taRelicShelf" data-testid="ta-relic-shelf" className="mt-4 pt-3 border-t border-[#C88A2E]/30">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#734610]">
                Tủ Vật Tín Đại Đường (3 Món)
              </span>
              <button
                type="button"
                onClick={onOpenWorld}
                className="text-[11px] font-bold text-[#A33325] hover:underline cursor-pointer"
              >
                Xem chi tiết
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {relicShelfItems.map(({ relic, shortLabel, unlocked, unlockHint }) => (
                <button
                  key={relic.id}
                  type="button"
                  onClick={onOpenWorld}
                  title={`${relic.name} — ${unlocked ? 'Đã mở khóa' : `Hoàn thành ${unlockHint} để mở khóa`}`}
                  className={`rounded-xl bg-[#241613] border border-[#C18B2C] p-1.5 text-center text-[#F3DFC1] transition-transform hover:-translate-y-0.5 cursor-pointer ${
                    unlocked ? '' : 'opacity-50 grayscale-[85%]'
                  }`}
                >
                  <img
                    src={relic.imageUrl}
                    alt={relic.name}
                    className="w-full aspect-square object-cover rounded-lg mb-1 border border-[#F5CF76]/45"
                  />
                  <div className="text-[11px] font-bold leading-tight text-[#FFF8EB]">
                    {shortLabel}
                  </div>
                  <div
                    className={`text-[10px] font-semibold mt-0.5 ${
                      unlocked ? 'text-[#95D5B2]' : 'text-[#E6D3B3]'
                    }`}
                  >
                    {unlockHint}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 3 Primary Rounded Action Buttons */}
          <div className="mt-4 space-y-3">
            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={handlePlayAudio}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#5F7A61] hover:bg-[#4F6851] text-[#FAF3E3] text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Volume2 className="w-4 h-4 shrink-0" />
                <span>Nghe lại</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenWriting(activeScene.strokeHint.char)}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#B84233] hover:bg-[#9E3527] text-[#FAF3E3] text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <PenTool className="w-4 h-4 shrink-0" />
                <span>Học chữ & Viết</span>
              </button>

              <button
                type="button"
                onClick={onOpenExplore}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#C88A2E] hover:bg-[#AE7522] text-[#FAF3E3] text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span>Khám phá</span>
              </button>
            </div>

            {/* Chapter Progress & 1:1 Dialogue Entry */}
            <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-[#3B2416]/18 text-[13px] text-[#4A301F]">
              <span className="truncate">
                Tiến độ{' '}
                {activeArc === 'hsk6'
                  ? 'HSK 6'
                  : activeArc === 'hsk5'
                    ? 'HSK 5'
                    : activeArc === 'hsk4'
                      ? 'HSK 4'
                      : activeArc === 'hsk3'
                        ? 'HSK 3'
                        : activeArc === 'hsk2'
                          ? 'HSK 2'
                          : 'HSK 1'}
                :{' '}
                <strong className="font-mono-tabular font-bold text-[#1F120A]">
                  {arcCompletedIds.length}/{arcEpisodes.length} hồi
                </strong>{' '}
                · Kế tiếp:{' '}
                <strong className="font-semibold text-[#1F120A]">
                  {rank.nextRankTitle ? `${rank.nextRankTitle} (${rank.nextThreshold} đ)` : 'Thiên tử Đại Đường'}
                </strong>
              </span>
              <button
                type="button"
                onClick={onSwitchToVN}
                className="font-bold text-[#A33325] hover:text-[#7D2217] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Vào Hội thoại 1:1
              </button>
            </div>
          </div>
        </div>
        )}
      </div>
        )
      )}

      {/* Next-Step Guide Footer for Bước 1 */}
      {learningStep === 'lesson' && !comicOnlyView && (
        <div className="mt-4 rounded-2xl bg-[#FFFDF8] border border-[#B87D28]/45 px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <p className="text-xs sm:text-sm text-[#4A301F]">
            <strong className="text-[#1F120A]">Mẹo học nhanh:</strong>{' '}
            {extendedEpisodeData ? (
              <>
                Xem đủ {extendedEpisodeData.storyPages.length} cảnh (Cảnh 1 → Cảnh{' '}
                {extendedEpisodeData.storyPages.length}), ôn {extendedEpisodeData.vocab12.length}{' '}
                từ trọng tâm
                {extendedEpisodeData.fourSkillPack
                  ? ' & luyện 4 kỹ năng Nghe–Nói–Đọc–Viết'
                  : ''}{' '}
                của <strong className="text-[#8E2323]">{extendedEpisodeData.title}</strong>, rồi
                vượt Thử thách hoặc sang Truyện Cuốn Thẻ Tre.
              </>
            ) : (
              <>
                Nghe xong 4 cảnh và làm Thử thách của{' '}
                <strong className="text-[#8E2323]">{episode.title}</strong>, rồi chuyển sang đọc
                Truyện 5 Trang bấm khung để ôn trong bối cảnh.
              </>
            )}
          </p>
          <button
            type="button"
            data-testid="goto-step-comic"
            onClick={() => setLearningStep('comic')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#8E2323] hover:bg-[#721B1B] text-[#FFFDF8] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Tiếp Bước 2: Đọc Truyện Cuốn Thẻ Tre</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* BƯỚC 2: Truyện 5 Trang Bấm Khung & Thẻ Tre Thoại Hồi (Unified Sub-Tabs, No Vertical Duplicate) */}
      {learningStep === 'comic' && (
        <div data-testid="step-panel-comic" className="space-y-3.5">
          {!comicOnlyView && (
            <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl bg-[#FAF3E3] border border-[#B87D28]/40 px-3 py-2">
              <div
                role="tablist"
                aria-label="Chọn chế độ đọc truyện tranh"
                className="inline-flex flex-wrap items-center gap-1.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={comicSubTab === 'storyboard5'}
                  data-testid="comic-subtab-storyboard5"
                  onClick={() => setComicSubTab('storyboard5')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    comicSubTab === 'storyboard5'
                      ? 'bg-[#1F120A] text-[#FFFDF8] shadow-sm'
                      : 'bg-[#FFFDF8] text-[#4A301F] border border-[#D4BC94] hover:border-[#B87D28]'
                  }`}
                >
                  Truyện 5 Trang Bấm Khung (Cuốn Thẻ Tre)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={comicSubTab === 'bambooScroll'}
                  data-testid="comic-subtab-bamboo"
                  onClick={() => setComicSubTab('bambooScroll')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    comicSubTab === 'bambooScroll'
                      ? 'bg-[#1F120A] text-[#FFFDF8] shadow-sm'
                      : 'bg-[#FFFDF8] text-[#4A301F] border border-[#D4BC94] hover:border-[#B87D28]'
                  }`}
                >
                  Thẻ Tre Thoại Hồi & Soi 3 Vật Tín
                </button>
              </div>
              <span className="text-xs text-[#6B4A32]">
                Bấm trực tiếp vào khung tranh để nghe tiếng Trung · Chuyển Sơ cấp / Cổ phong ở góc trên khung
              </span>
            </div>
          )}

          {comicSubTab === 'storyboard5' ? (
            <InteractiveComicStoryBoard
              speed={speed}
              episodeId={episode.id}
              comicOnlyView={comicOnlyView}
              onToggleComicOnlyView={() => setComicOnlyView((prev) => !prev)}
            />
          ) : (
            <BambooComicReader
              activeArc={activeArc}
              episode={episode}
              speed={speed}
              hasPrevEpisode={Boolean(prevArcEpisode)}
              hasNextEpisode={Boolean(nextArcEpisode)}
              comicOnlyView={comicOnlyView}
              onFlipEpisode={(delta) => {
                if (delta < 0 && prevArcEpisode) onSelectEpisode(prevArcEpisode.id);
                else if (delta > 0 && nextArcEpisode) onSelectEpisode(nextArcEpisode.id);
              }}
              onToggleComicOnlyView={() => setComicOnlyView((prev) => !prev)}
            />
          )}

          {!comicOnlyView && (
            <div className="rounded-2xl bg-[#FFFDF8] border border-[#B87D28]/45 px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-sm">
              <button
                type="button"
                onClick={() => setLearningStep('lesson')}
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#5C3A21] hover:text-[#1F120A] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Quay lại Bước 1: Bài Học</span>
              </button>
              <button
                type="button"
                data-testid="goto-step-practice"
                onClick={() => setLearningStep('practice')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#8E2323] hover:bg-[#721B1B] text-[#FFFDF8] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Tiếp Bước 3: Luyện Thẻ Lật & Ghép Câu</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* BƯỚC 3: Xưởng Luyện Tập & Sổ Lỗi Sai (#taStudioExtension) */}
      {learningStep === 'practice' && (
        <div data-testid="step-panel-practice" className="space-y-4">
          <TruongAnStudioPanel
            episode={episode}
            speed={speed}
            mistakes={mistakes}
            onMarkMistakeReviewed={onMarkMistakeReviewed}
            onMasterPhrase={onMasterPhrase}
            onEarnReputation={onEarnReputation}
          />

          <div className="rounded-2xl bg-[#FFFDF8] border border-[#B87D28]/45 px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-sm">
            <button
              type="button"
              onClick={() => setLearningStep('comic')}
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#5C3A21] hover:text-[#1F120A] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Quay lại Bước 2: Truyện 5 Trang</span>
            </button>
            <button
              type="button"
              data-testid="goto-step-vn"
              onClick={onSwitchToVN}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#8E2323] hover:bg-[#721B1B] text-[#FFFDF8] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Tiếp Bước 4: Vào Hội Thoại 1:1 Đại Đường</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
