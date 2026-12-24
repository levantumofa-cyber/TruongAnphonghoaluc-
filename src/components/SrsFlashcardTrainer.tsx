import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  Headphones,
  Layers,
  Loader2,
  PenLine,
  PenTool,
  RotateCcw,
  Search,
  Send,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import type { SpeechSpeed } from '../data/changanData';
import {
  getMaster2400DeckByFilter,
  HSK_MASTER_2400_DECK,
  HSK_MASTER_2400_LEVEL_COUNTS,
  type SrsHskLevel,
  type SrsVocabCard,
} from '../data/hskMasterDeck';
import { useFirebase } from '../contexts/FirebaseContext';
import { saveCloudSrsCard } from '../utils/cloudSync';
import { CUSTOM_SRS_UPDATED_EVENT, loadCustomSrsCards } from '../utils/customSrsStorage';
import { speakChinese } from '../utils/speech';
import {
  AiMicButton,
  AiPronunciationFeedbackPanel,
  useAiPronunciation,
  type PronunciationTarget,
} from './AiPronunciationCoach';
import {
  buildSrsStudyQueue,
  formatNextIntervalLabel,
  getSrsStats,
  isSrsCardMastered,
  loadSrsState,
  resetSrsState,
  reviewSrsCard,
  saveSrsState,
  type SrsDeckState,
  type SrsRating,
  type SrsStudyMode,
} from '../utils/srsEngine';
import { readApiJson } from '../utils/apiJson';
import { logActivity } from '../utils/activityLog';

interface SrsSentenceResult {
  isNatural: boolean;
  score: number;
  feedbackVi: string;
  correctedHanzi: string;
  correctedPinyin: string;
  bonusExampleHanzi: string;
  bonusExamplePinyin: string;
  bonusExampleVi: string;
}

interface SrsFlashcardTrainerProps {
  speed: SpeechSpeed;
  initialLevel?: 'all' | SrsHskLevel;
  onEarnReputation?: (delta: number) => void;
  onMasterPhrase?: (phraseLabel: string) => void;
  onOpenWriting?: (hanzi: string) => void;
}

const RATING_CONFIG: {
  rating: SrsRating;
  keyHint: string;
  label: string;
  subClass: string;
}[] = [
  {
    rating: 'again',
    keyHint: '1',
    label: 'Quên',
    subClass: 'bg-[#FFF0EC] hover:bg-[#FBD9D0] border-[#B84233]/60 text-[#8E2323]',
  },
  {
    rating: 'hard',
    keyHint: '2',
    label: 'Khó',
    subClass: 'bg-[#FFF7E6] hover:bg-[#FCE9C0] border-[#C88A2E]/65 text-[#7A4A10]',
  },
  {
    rating: 'good',
    keyHint: '3',
    label: 'Tốt',
    subClass: 'bg-[#ECF6F0] hover:bg-[#D5ECDF] border-[#28664B]/55 text-[#1E4F3A]',
  },
  {
    rating: 'easy',
    keyHint: '4',
    label: 'Dễ',
    subClass: 'bg-[#EAF3F8] hover:bg-[#D2E7F3] border-[#22577A]/55 text-[#163B54]',
  },
];

export default function SrsFlashcardTrainer({
  speed,
  initialLevel = 'all',
  onEarnReputation,
  onMasterPhrase,
  onOpenWriting,
}: SrsFlashcardTrainerProps) {
  const [srsState, setSrsState] = useState<SrsDeckState>(() => loadSrsState());
  const [levelFilter, setLevelFilter] = useState<'all' | SrsHskLevel>(initialLevel);
  const [hoiFilter, setHoiFilter] = useState<'all' | number>('all');
  const [studyMode, setStudyMode] = useState<SrsStudyMode>('due');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [showPinyinHint, setShowPinyinHint] = useState<boolean>(false);
  const [sessionReviewed, setSessionReviewed] = useState<number>(0);
  const [rewardToast, setRewardToast] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);
  const [nowTick, setNowTick] = useState<number>(() => Date.now());
  const [manualCardId, setManualCardId] = useState<string | null>(null);
  const [sentenceComposerOpen, setSentenceComposerOpen] = useState<boolean>(false);
  const [sentenceDraft, setSentenceDraft] = useState<string>('');
  const [isGradingSentence, setIsGradingSentence] = useState<boolean>(false);
  const [sentenceResult, setSentenceResult] = useState<SrsSentenceResult | null>(null);
  const [sentenceError, setSentenceError] = useState<string | null>(null);

  const aiPron = useAiPronunciation((_target, res) => {
    if (res.overallScore >= 75) {
      onEarnReputation?.(2);
      setRewardToast('Phát âm chuẩn AI · +2 Danh vọng');
      window.setTimeout(() => setRewardToast(null), 1800);
    }
  });

  const { user } = useFirebase();

  useEffect(() => {
    saveSrsState(srsState);
  }, [srsState]);

  useEffect(() => {
    const onCloudSynced = () => {
      setSrsState(loadSrsState());
      setNowTick(Date.now());
    };
    window.addEventListener('truong-an-srs-synced', onCloudSynced);
    return () => window.removeEventListener('truong-an-srs-synced', onCloudSynced);
  }, []);

  const [customCards, setCustomCards] = useState<SrsVocabCard[]>(() => loadCustomSrsCards());

  useEffect(() => {
    const syncCustomCards = () => setCustomCards(loadCustomSrsCards());
    window.addEventListener(CUSTOM_SRS_UPDATED_EVENT, syncCustomCards);
    window.addEventListener('storage', syncCustomCards);
    return () => {
      window.removeEventListener(CUSTOM_SRS_UPDATED_EVENT, syncCustomCards);
      window.removeEventListener('storage', syncCustomCards);
    };
  }, []);

  const filteredCards = useMemo(() => {
    const baseDeck = getMaster2400DeckByFilter({
      hskLevel: levelFilter,
      hoiNumber: hoiFilter,
      query: searchQuery,
    });
    if (customCards.length === 0) return baseDeck;

    const q = searchQuery.trim().toLowerCase();
    const matchingCustom = customCards.filter((card) => {
      if (levelFilter !== 'all' && card.hskLevel !== levelFilter) return false;
      if (hoiFilter !== 'all' && card.hoiNumber !== hoiFilter) return false;
      if (!q) return true;
      return (
        card.hanzi.toLowerCase().includes(q) ||
        card.pinyin.toLowerCase().includes(q) ||
        card.meaning.toLowerCase().includes(q) ||
        card.topic.toLowerCase().includes(q) ||
        card.tip.toLowerCase().includes(q)
      );
    });
    if (matchingCustom.length === 0) return baseDeck;

    const customIds = new Set(matchingCustom.map((c) => c.id));
    return [...matchingCustom, ...baseDeck.filter((c) => !customIds.has(c.id))];
  }, [customCards, levelFilter, hoiFilter, searchQuery]);

  const globalStats = useMemo(() => {
    const baseIds = HSK_MASTER_2400_DECK.map((c) => c.id);
    const baseIdSet = new Set(baseIds);
    const allIds = [
      ...customCards.map((c) => c.id).filter((id) => !baseIdSet.has(id)),
      ...baseIds,
    ];
    return getSrsStats(allIds, srsState, nowTick);
  }, [customCards, srsState, nowTick]);

  const filteredStats = useMemo(
    () =>
      getSrsStats(
        filteredCards.map((c) => c.id),
        srsState,
        nowTick
      ),
    [filteredCards, srsState, nowTick]
  );

  const queue = useMemo(
    () => buildSrsStudyQueue(filteredCards, srsState, studyMode, nowTick),
    [filteredCards, srsState, studyMode, nowTick]
  );

  const currentCard: SrsVocabCard | null = useMemo(() => {
    if (manualCardId) {
      const picked = filteredCards.find((c) => c.id === manualCardId);
      if (picked) return picked;
    }
    return queue[0] ?? null;
  }, [filteredCards, manualCardId, queue]);

  const currentCardState = currentCard ? srsState[currentCard.id] : undefined;

  const upcomingCards = useMemo(() => {
    if (!currentCard) return [];
    return queue.filter((c) => c.id !== currentCard.id).slice(0, 6);
  }, [queue, currentCard]);

  const srsPronTarget: PronunciationTarget | null = useMemo(
    () =>
      currentCard
        ? {
            id: `srs-${currentCard.id}`,
            hanzi: currentCard.hanzi,
            pinyin: currentCard.pinyin,
            vi: currentCard.meaning,
            hskLevel: currentCard.hskLevel,
          }
        : null,
    [currentCard]
  );

  // Reset AI sentence builder state when switching to a new card
  useEffect(() => {
    setSentenceComposerOpen(false);
    setSentenceDraft('');
    setSentenceResult(null);
    setSentenceError(null);
  }, [currentCard?.id]);

  // Auto-play audio when switching cards in listening recall mode
  useEffect(() => {
    if (studyMode === 'listening' && currentCard && !isFlipped) {
      speakChinese(currentCard.hanzi, speed);
    }
  }, [studyMode, currentCard?.id, isFlipped, speed]);

  const handlePlayAudio = useCallback(() => {
    if (!currentCard) return;
    speakChinese(currentCard.hanzi, speed);
  }, [currentCard, speed]);

  const handleGradeSrsSentence = async () => {
    if (!currentCard) return;
    const cleaned = sentenceDraft.trim();
    if (!cleaned) {
      setSentenceError(`Hãy đặt một câu ngắn chứa "${currentCard.hanzi}" rồi bấm Chấm AI nhé.`);
      return;
    }

    setIsGradingSentence(true);
    setSentenceError(null);
    try {
      const res = await fetch('/api/ai/srs-sentence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetHanzi: currentCard.hanzi,
          targetPinyin: currentCard.pinyin,
          targetMeaningVi: currentCard.meaning,
          hskLevel: currentCard.hskLevel,
          userSentence: cleaned,
        }),
      });
      const data = (await readApiJson(res)) as SrsSentenceResult & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Không thể chấm câu SRS lúc này. Vui lòng thử lại.');
      }
      setSentenceResult(data);
      if (data.score >= 70) {
        onEarnReputation?.(5);
        setRewardToast('Đặt câu chuẩn AI · +5 Danh vọng');
        window.setTimeout(() => setRewardToast(null), 2000);
      }
    } catch (err: unknown) {
      setSentenceError(
        err instanceof Error ? err.message : 'Không thể chấm câu AI lúc này. Vui lòng thử lại.'
      );
    } finally {
      setIsGradingSentence(false);
    }
  };

  const handleRateCard = useCallback(
    (rating: SrsRating) => {
      if (!currentCard) return;
      const now = Date.now();
      const prev = srsState[currentCard.id];
      const next = reviewSrsCard(prev, currentCard.id, rating, now);

      setSrsState((prevDeck) => ({
        ...prevDeck,
        [currentCard.id]: next,
      }));
      if (user?.uid && user.emailVerified) {
        void saveCloudSrsCard(user.uid, next, Boolean(prev)).catch(() => {
          // Structured permission/network error logged by handleFirestoreError
        });
      }
      logActivity('reviews');
      setNowTick(now);
      setIsFlipped(false);
      setShowPinyinHint(false);
      setManualCardId(null);
      setSessionReviewed((count) => count + 1);

      if (rating === 'good' || rating === 'easy') {
        onEarnReputation?.(2);
        const label = `${currentCard.hanzi} (${currentCard.pinyin}) — ${currentCard.meaning}`;
        if (isSrsCardMastered(next)) {
          onMasterPhrase?.(label);
          setRewardToast('Thành thạo thẻ · +2 Danh vọng');
        } else {
          setRewardToast('+2 Danh vọng');
        }
        window.setTimeout(() => setRewardToast(null), 1600);
      }
    },
    [currentCard, srsState, user, onEarnReputation, onMasterPhrase]
  );

  // Keyboard shortcuts: Space/Enter flip, 1-4 rate, A speak
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (!currentCard) return;

      if (event.code === 'Space' || event.key === 'Enter') {
        event.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (event.key === 'a' || event.key === 'A') {
        event.preventDefault();
        handlePlayAudio();
      } else if (isFlipped) {
        if (event.key === '1') {
          event.preventDefault();
          handleRateCard('again');
        } else if (event.key === '2') {
          event.preventDefault();
          handleRateCard('hard');
        } else if (event.key === '3') {
          event.preventDefault();
          handleRateCard('good');
        } else if (event.key === '4') {
          event.preventDefault();
          handleRateCard('easy');
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentCard, isFlipped, handlePlayAudio, handleRateCard]);

  const totalLearnedAll = globalStats.learning + globalStats.mastered;
  const overallProgressPct = Math.round((totalLearnedAll / Math.max(1, globalStats.total)) * 100);

  return (
    <div className="space-y-4" data-testid="srs-flashcard-trainer">
      {/* Header Banner & Overall 1,200-Word Progress */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#2B1A12] via-[#3E2418] to-[#572A1E] text-[#FFF8EB] border border-[#C88A2E] shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#F5CF76]">
              Thuật Toán SM-2 · Ôn Tập Ngắt Quãng HSK 1–6
            </p>
            <h4 className="font-display text-2xl sm:text-3xl font-bold mt-0.5">
              Thẻ Nhớ Trường An · Trọn Bộ 2.400 Từ
            </h4>
            <p className="text-xs sm:text-sm text-[#F4DEC0] mt-1">
              Tự động nhắc lại đúng thời điểm sắp quên theo nhịp 10 phút → 1 ngày → 6 ngày → nhiều tuần. Phím tắt:{' '}
              <span className="font-mono-tabular font-semibold text-[#F5CF76]">Space</span> lật thẻ ·{' '}
              <span className="font-mono-tabular font-semibold text-[#F5CF76]">1–4</span> chấm mức nhớ ·{' '}
              <span className="font-mono-tabular font-semibold text-[#F5CF76]">A</span> nghe phát âm.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {rewardToast && (
              <span className="px-3 py-1 rounded-full bg-[#28664B] text-[#FFFDF8] text-xs font-bold border border-[#74C69D]/60">
                {rewardToast}
              </span>
            )}
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#F4DEC0] text-xs font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Đặt lại SRS</span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-1.5 bg-[#1F120A]/80 px-2.5 py-1 rounded-lg border border-[#F5CF76]/50 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setSrsState(resetSrsState());
                    setSessionReviewed(0);
                    setIsFlipped(false);
                    setManualCardId(null);
                    setNowTick(Date.now());
                    setConfirmReset(false);
                  }}
                  className="px-2 py-0.5 rounded bg-[#B84233] text-[#FFFDF8] font-bold cursor-pointer"
                >
                  Xóa lịch SRS
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-0.5 rounded bg-white/15 text-[#FFF8EB] cursor-pointer"
                >
                  Hủy
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 4 Compact Stat Cards */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="p-3 rounded-xl bg-white/8 border border-white/12">
            <p className="text-[11px] text-[#E6C79A] font-medium">Đến hạn (bộ lọc)</p>
            <p className="font-mono-tabular text-xl font-bold text-[#F5CF76] mt-0.5" data-testid="srs-due-count">
              {filteredStats.due}{' '}
              <span className="text-xs font-normal text-[#E6C79A]">(+{filteredStats.unseen} mới)</span>
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white/8 border border-white/12">
            <p className="text-[11px] text-[#E6C79A] font-medium">Đang ghi nhớ</p>
            <p className="font-mono-tabular text-xl font-bold text-[#FFF8EB] mt-0.5">
              {filteredStats.learning}
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white/8 border border-white/12">
            <p className="text-[11px] text-[#E6C79A] font-medium">Thành thạo (≥ 6 ngày)</p>
            <p className="font-mono-tabular text-xl font-bold text-[#74C69D] mt-0.5" data-testid="srs-mastered-count">
              {filteredStats.mastered}
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white/8 border border-white/12">
            <p className="text-[11px] text-[#E6C79A] font-medium">
              Tổng phủ 2.400 từ · Phiên: {sessionReviewed}
            </p>
            <p className="font-mono-tabular text-xl font-bold text-[#FFF8EB] mt-0.5">
              {totalLearnedAll}/{globalStats.total}{' '}
              <span className="text-xs font-normal text-[#F5CF76]">({overallProgressPct}%)</span>
            </p>
          </div>
        </div>

        <div className="mt-3 w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#E9B949] to-[#52B788] transition-all duration-300"
            style={{ width: `${overallProgressPct}%` }}
          />
        </div>
      </div>

      {/* Filters & Study Mode Strip */}
      <div className="p-3.5 rounded-xl bg-[#FDF9F0] border border-[#C88A2E]/45 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* HSK Level Filter */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Lọc theo cấp độ HSK">
            {(
              [
                { value: 'all', label: `Tất cả (${HSK_MASTER_2400_DECK.length})` },
                { value: 1, label: `HSK 1 (${HSK_MASTER_2400_LEVEL_COUNTS[1]})` },
                { value: 2, label: `HSK 2 (${HSK_MASTER_2400_LEVEL_COUNTS[2]})` },
                { value: 3, label: `HSK 3 (${HSK_MASTER_2400_LEVEL_COUNTS[3]})` },
                { value: 4, label: `HSK 4 (${HSK_MASTER_2400_LEVEL_COUNTS[4]})` },
                { value: 5, label: `HSK 5 (${HSK_MASTER_2400_LEVEL_COUNTS[5]})` },
                { value: 6, label: `HSK 6 (${HSK_MASTER_2400_LEVEL_COUNTS[6]})` },
              ] as const
            ).map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                data-testid={`srs-level-${opt.value}`}
                onClick={() => {
                  setLevelFilter(opt.value);
                  setIsFlipped(false);
                  setShowPinyinHint(false);
                  setManualCardId(null);
                }}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  levelFilter === opt.value
                    ? 'bg-[#3B2416] text-[#FAF3E3]'
                    : 'bg-[#F3E5CA] text-[#5C3D24] hover:text-[#1F120A]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Hồi Filter + Search */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Lọc theo Hồi"
              value={hoiFilter}
              onChange={(e) => {
                const v = e.target.value;
                setHoiFilter(v === 'all' ? 'all' : Number(v));
                setIsFlipped(false);
                setManualCardId(null);
              }}
              className="px-2.5 py-1.5 rounded-lg bg-[#FFFDF8] border border-[#3B2416]/25 text-xs font-semibold text-[#1F120A] cursor-pointer"
            >
              <option value="all">Tất cả 12 Hồi</option>
              {Array.from({ length: 12 }, (_, idx) => idx + 1).map((h) => (
                <option key={h} value={h}>
                  Hồi {h}
                </option>
              ))}
            </select>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#8A5A20] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsFlipped(false);
                  setManualCardId(null);
                }}
                placeholder="Tìm Hán tự, Pinyin, nghĩa..."
                className="pl-8 pr-3 py-1.5 rounded-lg bg-[#FFFDF8] border border-[#3B2416]/25 text-xs text-[#1F120A] w-48 sm:w-56 focus:outline-none focus:border-[#B84233]"
              />
            </div>
          </div>
        </div>

        {/* Study Mode Selector */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#3B2416]/10">
          <span className="text-xs font-semibold text-[#6B4C35] mr-1">Chế độ:</span>
          {(
            [
              { id: 'due', label: 'Ôn ngắt quãng (Đến hạn + Mới)', icon: Sparkles },
              { id: 'new', label: 'Chỉ từ chưa học', icon: Layers },
              { id: 'listening', label: 'Luyện nghe (Ẩn Hán tự)', icon: Headphones },
              { id: 'all', label: 'Ôn tự do toàn bộ', icon: Eye },
            ] as const
          ).map((modeOption) => {
            const Icon = modeOption.icon;
            return (
              <button
                key={modeOption.id}
                type="button"
                data-testid={`srs-mode-${modeOption.id}`}
                onClick={() => {
                  setStudyMode(modeOption.id);
                  setIsFlipped(false);
                  setShowPinyinHint(false);
                  setManualCardId(null);
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  studyMode === modeOption.id
                    ? 'bg-[#B84233] text-[#FAF3E3]'
                    : 'bg-[#FAF3E3] text-[#5C3D24] border border-[#3B2416]/15 hover:border-[#C88A2E]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{modeOption.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Flashcard Stage */}
      {currentCard ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-8 rounded-2xl bg-[#FFFDF8] border-2 border-[#C88A2E]/65 shadow-[0_10px_28px_rgba(59,36,22,0.08)] overflow-hidden">
            {/* Card Top Metadata Strip */}
            <div className="px-5 py-3 bg-[#F3E5CA]/75 border-b border-[#3B2416]/12 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#3B2416] text-[#FAF3E3] font-bold">
                  HSK {currentCard.hskLevel}
                </span>
                {currentCard.id.startsWith('vision-') && (
                  <span className="px-2 py-0.5 rounded bg-[#C88A2E]/20 border border-[#C88A2E]/50 text-[#7E4D08] font-bold">
                    Vật tín ảnh thực tế
                  </span>
                )}
                <span className="font-semibold text-[#5C3D24]">
                  Hồi {currentCard.hoiNumber} · {currentCard.topic}
                </span>
                <span className="text-[#8A5A20]">
                  {currentCardState
                    ? `Đã ôn ${currentCardState.repetitions} lần · Hệ số ${currentCardState.easeFactor}`
                    : 'Thẻ mới'}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePlayAudio}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFFDF8] hover:bg-[#EFE0C2] border border-[#3B2416]/20 text-[#1F120A] font-semibold cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5 text-[#B84233]" />
                  <span>Nghe</span>
                </button>
                {srsPronTarget && (
                  <AiMicButton
                    target={srsPronTarget}
                    compact
                    isRecording={aiPron.recordingId === srsPronTarget.id}
                    isGrading={aiPron.gradingId === srsPronTarget.id}
                    secondsLeft={aiPron.secondsLeft}
                    hasScore={aiPron.resultsById[srsPronTarget.id]?.overallScore}
                    onClick={() => aiPron.startOrStopMic(srsPronTarget)}
                  />
                )}
                <button
                  type="button"
                  data-testid="srs-sentence-toggle-btn"
                  onClick={() => setSentenceComposerOpen((prev) => !prev)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-semibold cursor-pointer ${
                    sentenceComposerOpen
                      ? 'bg-[#3B2416] text-[#FAF3E3] border-[#3B2416]'
                      : 'bg-[#FFFDF8] hover:bg-[#EFE0C2] border-[#3B2416]/20 text-[#1F120A]'
                  }`}
                >
                  <PenLine className="w-3.5 h-3.5 text-[#C88A2E]" />
                  <span>Đặt câu AI</span>
                </button>
                {onOpenWriting && (
                  <button
                    type="button"
                    onClick={() => onOpenWriting(currentCard.hanzi)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFFDF8] hover:bg-[#EFE0C2] border border-[#3B2416]/20 text-[#1F120A] font-semibold cursor-pointer"
                  >
                    <PenTool className="w-3.5 h-3.5 text-[#28664B]" />
                    <span>Tập viết</span>
                  </button>
                )}
              </div>
            </div>

            {/* Card Center Face */}
            <div className="p-6 sm:p-8 flex flex-col items-center text-center min-h-[290px] justify-center">
              {studyMode === 'listening' && !isFlipped ? (
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={handlePlayAudio}
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-[#B84233] to-[#7D2118] text-[#FFFDF8] flex items-center justify-center mx-auto shadow-lg hover:scale-105 transition-transform cursor-pointer"
                    aria-label="Nghe lại từ vựng"
                  >
                    <Headphones className="w-9 h-9" />
                  </button>
                  <p className="text-sm font-semibold text-[#5C3D24]">
                    Chế độ Luyện Nghe · Nhấn loa để nghe lại và nhẩm Hán tự + nghĩa Việt
                  </p>
                </div>
              ) : (
                <>
                  <p
                    className="font-hanzi text-5xl sm:text-6xl font-bold text-[#1F120A] tracking-wide select-all"
                    data-testid="srs-card-hanzi"
                  >
                    {currentCard.hanzi}
                  </p>

                  {!isFlipped && (
                    <div className="mt-4">
                      {showPinyinHint ? (
                        <p className="text-lg font-semibold text-[#992425]">
                          {currentCard.pinyin}
                        </p>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setShowPinyinHint(true)}
                          className="text-xs font-semibold text-[#8A5A20] hover:text-[#3B2416] underline underline-offset-4 cursor-pointer"
                        >
                          Gợi ý Pinyin trước khi lật
                        </button>
                      )}
                    </div>
                  )}
                </>
              )}

              {/* Back Details (Revealed after flip) */}
              {isFlipped && (
                <div
                  className="mt-5 w-full max-w-xl pt-5 border-t border-[#C88A2E]/35 space-y-3"
                  data-testid="srs-card-answer"
                >
                  <p className="text-xl sm:text-2xl font-bold text-[#992425]">
                    {currentCard.pinyin}
                  </p>
                  <p className="text-lg sm:text-xl font-bold text-[#1F120A]">
                    {currentCard.meaning}
                  </p>
                  <div className="p-3.5 rounded-xl bg-[#FAF3E3] border border-[#C88A2E]/40 text-left text-xs sm:text-sm text-[#4A2E1A] leading-relaxed">
                    <span className="font-bold text-[#8A5A20]">Mẹo nhớ Trường An: </span>
                    {currentCard.tip}
                  </div>
                </div>
              )}

              {/* AI Pronunciation Feedback (when active on current SRS card) */}
              {srsPronTarget && (
                <div className="w-full max-w-xl text-left mt-3">
                  <AiPronunciationFeedbackPanel
                    target={srsPronTarget}
                    speed={speed}
                    result={aiPron.resultsById[srsPronTarget.id]}
                    error={aiPron.errorsById[srsPronTarget.id]}
                    showFallbackInput={aiPron.fallbackOpenId === srsPronTarget.id}
                    fallbackInput={aiPron.fallbackInput}
                    isGrading={aiPron.gradingId === srsPronTarget.id}
                    onFallbackInputChange={aiPron.setFallbackInput}
                    onSubmitFallback={() => aiPron.submitFallbackText(srsPronTarget)}
                    onRetryMic={() => aiPron.startOrStopMic(srsPronTarget)}
                    onClose={() => aiPron.clearResult(srsPronTarget.id)}
                  />
                </div>
              )}

              {/* AI Sentence Builder & Grader Panel */}
              {sentenceComposerOpen && (
                <div
                  data-testid="srs-sentence-coach-panel"
                  className="w-full max-w-xl mt-4 p-3.5 rounded-xl bg-[#FAF3E3] border border-[#C88A2E]/55 text-left space-y-2.5 text-xs text-[#3B2416]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[#8E2323] inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Đặt câu tiếng Trung với “{currentCard.hanzi}” · Nhận +5 Danh vọng</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setSentenceComposerOpen(false)}
                      aria-label="Đóng khung đặt câu AI"
                      className="p-0.5 rounded hover:bg-[#E7D0A8] text-[#6B4C35] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      void handleGradeSrsSentence();
                    }}
                    className="flex items-center gap-1.5"
                  >
                    <input
                      type="text"
                      data-testid="srs-sentence-input"
                      value={sentenceDraft}
                      onChange={(e) => setSentenceDraft(e.target.value)}
                      maxLength={200}
                      disabled={isGradingSentence}
                      placeholder={`Viết 1 câu có từ "${currentCard.hanzi}"...`}
                      className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-[#FFFDF8] border border-[#3B2416]/25 text-xs sm:text-sm text-[#1F120A] placeholder:text-[#8C6D4F] focus:outline-none focus:border-[#B84233]"
                    />
                    <button
                      type="submit"
                      data-testid="srs-sentence-submit-btn"
                      disabled={isGradingSentence || !sentenceDraft.trim()}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#B84233] hover:bg-[#963124] disabled:opacity-45 text-[#FFFDF8] font-bold cursor-pointer shrink-0"
                    >
                      {isGradingSentence ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Send className="w-3.5 h-3.5" />
                      )}
                      <span>Chấm AI</span>
                    </button>
                  </form>

                  {sentenceError && (
                    <div
                      role="alert"
                      className="rounded-lg bg-[#FFF2F0] border border-[#B84233]/40 px-2.5 py-1.5 text-[11.5px] text-[#8E2F23] flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{sentenceError}</span>
                    </div>
                  )}

                  {sentenceResult && (
                    <div
                      data-testid="srs-sentence-result"
                      className="rounded-lg bg-[#FFFDF8] border border-[#C88A2E]/45 p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono-tabular font-bold ${
                            sentenceResult.score >= 70
                              ? 'bg-[#28664B] text-[#FFFDF8]'
                              : 'bg-[#A46716] text-[#FFFDF8]'
                          }`}
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          <span>{sentenceResult.score}/100</span>
                        </span>
                        <span className="font-bold text-[#1F120A]">
                          {sentenceResult.isNatural
                            ? 'Diễn đạt tự nhiên, chuẩn HSK!'
                            : 'Cần chỉnh lại cho tự nhiên hơn'}
                        </span>
                      </div>

                      <p className="leading-relaxed text-[#3B2416]">{sentenceResult.feedbackVi}</p>

                      {sentenceResult.correctedHanzi && (
                        <div className="rounded-lg bg-[#FAF3E3] px-2.5 py-2 border border-[#C88A2E]/35 flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[11px] font-bold text-[#28664B]">Câu gợi ý chuẩn:</p>
                            <p className="font-hanzi text-sm font-bold text-[#1F120A]">
                              {sentenceResult.correctedHanzi}
                            </p>
                            {sentenceResult.correctedPinyin && (
                              <p className="text-[11px] text-[#5C3D24]">
                                {sentenceResult.correctedPinyin}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => speakChinese(sentenceResult.correctedHanzi, speed)}
                            aria-label="Nghe câu chuẩn"
                            className="p-1.5 rounded-lg bg-[#EFE0C2] hover:bg-[#E4CCA1] text-[#3B2416] shrink-0 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5 text-[#B84233]" />
                          </button>
                        </div>
                      )}

                      {sentenceResult.bonusExampleHanzi && (
                        <div className="rounded-lg bg-[#FDF9F0] px-2.5 py-2 border border-[#3B2416]/12 flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[11px] font-bold text-[#8A5A20]">Ví dụ tặng thêm:</p>
                            <p className="font-hanzi text-sm font-semibold text-[#1F120A]">
                              {sentenceResult.bonusExampleHanzi}
                            </p>
                            <p className="text-[11px] text-[#2F5233]">
                              {sentenceResult.bonusExamplePinyin}
                            </p>
                            <p className="text-[11px] text-[#4A301F]">{sentenceResult.bonusExampleVi}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => speakChinese(sentenceResult.bonusExampleHanzi, speed)}
                            aria-label="Nghe ví dụ tặng thêm"
                            className="p-1.5 rounded-lg bg-[#F3E5CA] hover:bg-[#E7D0A4] text-[#3B2416] shrink-0 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5 text-[#28664B]" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Bottom Action Bar: Flip or 4 SM-2 Ratings */}
            <div className="px-5 py-4 bg-[#FAF3E3]/80 border-t border-[#3B2416]/12">
              {!isFlipped ? (
                <button
                  type="button"
                  data-testid="srs-flip-btn"
                  onClick={() => setIsFlipped(true)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#8E2323] to-[#6E191A] hover:from-[#7A1C1C] hover:to-[#5A1314] text-[#FFFDF8] text-sm font-bold shadow-sm transition-all cursor-pointer"
                >
                  Lật thẻ xem Pinyin & Nghĩa Việt (Space)
                </button>
              ) : (
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold text-[#6B4C35] text-center">
                    Bạn nhớ từ này ở mức nào? (Chọn Tốt / Dễ nhận +2 Danh vọng)
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {RATING_CONFIG.map((btn) => {
                      const nextLabel = formatNextIntervalLabel(
                        currentCardState,
                        currentCard.id,
                        btn.rating,
                        nowTick
                      );
                      return (
                        <button
                          key={btn.rating}
                          type="button"
                          data-testid={`srs-rate-${btn.rating}`}
                          onClick={() => handleRateCard(btn.rating)}
                          className={`py-2.5 px-3 rounded-xl border text-center transition-colors cursor-pointer ${btn.subClass}`}
                        >
                          <div className="text-xs sm:text-sm font-bold">
                            {btn.keyHint} · {btn.label}
                          </div>
                          <div className="text-[11px] font-mono-tabular opacity-85 mt-0.5">
                            {nextLabel}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Queue Preview & Quick Jump */}
          <div className="lg:col-span-4 p-4 rounded-2xl bg-[#FDF9F0] border border-[#3B2416]/14 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h5 className="font-display text-base font-bold text-[#1F120A]">
                Hàng đợi sắp ôn ({queue.length})
              </h5>
              <span className="text-[11px] font-mono-tabular text-[#8A5A20]">
                {filteredCards.length} từ khớp bộ lọc
              </span>
            </div>

            <div className="space-y-1.5 max-h-[340px] overflow-y-auto pr-1">
              {upcomingCards.length > 0 ? (
                upcomingCards.map((card) => {
                  const st = srsState[card.id];
                  const isDue = st && st.dueAt <= nowTick;
                  const mastered = isSrsCardMastered(st);
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => {
                        setManualCardId(card.id);
                        setIsFlipped(false);
                        setShowPinyinHint(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl bg-[#FAF3E3]/80 hover:bg-[#F3E5CA] border border-[#3B2416]/10 flex items-center justify-between gap-2 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-hanzi text-base font-bold text-[#1F120A]">
                            {studyMode === 'listening' ? '•••' : card.hanzi}
                          </span>
                          <span className="text-[11px] font-semibold text-[#8A5A20]">
                            HSK {card.hskLevel} · H{card.hoiNumber}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#6B4C35] truncate">{card.topic}</p>
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                          isDue
                            ? 'bg-[#FFF0EC] text-[#B84233]'
                            : mastered
                              ? 'bg-[#ECF6F0] text-[#28664B]'
                              : 'bg-[#F3E5CA] text-[#6B4C35]'
                        }`}
                      >
                        {isDue ? 'Đến hạn' : mastered ? 'Thành thạo' : st ? 'Đang ôn' : 'Mới'}
                      </span>
                    </button>
                  );
                })
              ) : (
                <p className="text-xs text-[#6B4C35] py-4 text-center">
                  Đây là thẻ cuối cùng trong hàng đợi hiện tại.
                </p>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Empty Queue / Completed State */
        <div className="p-8 rounded-2xl bg-[#FDF9F0] border border-[#5F7A61]/45 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#28664B] text-[#FFFDF8] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h5 className="font-display text-2xl font-bold text-[#1F120A]">
            {filteredCards.length === 0
              ? 'Không tìm thấy từ vựng khớp bộ lọc'
              : 'Tuyệt vời! Bạn đã ôn xong toàn bộ thẻ đến hạn trong mục này'}
          </h5>
          <p className="text-xs sm:text-sm text-[#5C3D24] max-w-lg mx-auto">
            {filteredCards.length === 0
              ? 'Hãy xóa từ khóa tìm kiếm hoặc chọn cấp độ HSK khác.'
              : 'Bạn có thể chuyển sang chế độ Ôn tự do hoặc chọn cấp độ HSK khác để tiếp tục luyện phản xạ.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {filteredCards.length === 0 ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setLevelFilter('all');
                  setHoiFilter('all');
                }}
                className="px-4 py-2 rounded-xl bg-[#3B2416] text-[#FAF3E3] text-xs font-bold cursor-pointer"
              >
                Hiện toàn bộ 2.400 từ
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStudyMode('all')}
                className="px-4 py-2 rounded-xl bg-[#B84233] hover:bg-[#992425] text-[#FFFDF8] text-xs font-bold cursor-pointer"
              >
                Chuyển sang Ôn tự do toàn bộ
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
