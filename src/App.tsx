import { useEffect, useMemo, useRef, useState, useSyncExternalStore, lazy, Suspense } from 'react';
import { Cloud, CloudCheck, Coffee, Download, Eye, EyeOff, Loader2, LogOut, MessageCircle, Pause, Play, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import type { ExploreTab } from './components/ExploreDrawer';
import type { TeaPlanActionType } from './components/TeaStovePlannerModal';
import ErrorBoundary from './components/ErrorBoundary';
import OptionOneSplitScreen from './components/OptionOneSplitScreen';
import TangBgmPlayer from './components/TangBgmPlayer';
import { useFirebase } from './contexts/FirebaseContext';
import { HSK1_EPISODES, type SpeechSpeed } from './data/changanData';
import BrocadePouchMenu from './components/BrocadePouchMenu';
import AiHubButton from './components/AiHubButton';
import InstallAppBanner from './components/InstallAppBanner';
import PlacementInvite from './components/PlacementInvite';
import WeeklyReportInvite from './components/WeeklyReportInvite';
import { getInstallState, promptInstall, subscribeInstall } from './utils/pwa';
import { getCanh, type CanhInfo, type CanhPhase } from './utils/canhGio';
import { PROTAGONIST, getHeroineById, type HeroineId } from './data/heroinesData';

const ExploreDrawer = lazy(() => import('./components/ExploreDrawer'));
const OptionTwoVisualNovel = lazy(() => import('./components/OptionTwoVisualNovel'));
const TeaStovePlannerModal = lazy(() => import('./components/TeaStovePlannerModal'));
const WritingModal = lazy(() => import('./components/WritingModal'));
const AiSelectionExplainer = lazy(() => import('./components/AiSelectionExplainer'));
const JournalModal = lazy(() => import('./components/JournalModal'));
const InstallAppGuide = lazy(() => import('./components/InstallAppGuide'));
const PlacementTestModal = lazy(() => import('./components/PlacementTestModal'));
const WeeklyReportModal = lazy(() => import('./components/WeeklyReportModal'));
const StoryModal = lazy(() => import('./components/StoryModal'));
import type { ScriptHskLevel } from './data/scriptBibleTypes';
import {
  EPISODES_PER_HSK_LEVEL,
  findLoadedEpisode,
  firstEpisodeIdForLevel,
  getLoadedHskLevel,
  hskLevelForEpisodeId,
  hskLevelFromArc,
  isHskLevelReady,
  loadHskLevel,
  useHskLevelsVersion,
  type AnyHskLevel,
} from './data/hskLevelBundles';
import {
  addHeroineBond,
  buildMarkdownSummary,
  formatTeaTimer,
  getMilestoneExamReward,
  getRankByReputation,
  type MilestoneExamKey,
} from './utils/learningEngine';
import {
  ensureCloudUserProfile,
  loadCloudMistakes,
  loadCloudProgress,
  loadCloudSrsCards,
  mergeMistakeLists,
  mergeProgressSnapshots,
  mergeSrsDecks,
  saveCloudMistake,
  saveCloudProgress,
  saveCloudSrsCard,
  deleteCloudMistake,
} from './utils/cloudSync';
import { loadSrsState, saveSrsState } from './utils/srsEngine';
import {
  downloadMarkdownFile,
  loadProgress,
  resetProgressStorage,
  saveProgress,
  type PersistedProgress,
} from './utils/storage';
import { logActivity } from './utils/activityLog';
import { closePlacementInvite, isPlacementInviteClosed, loadPlacementRecord } from './utils/placementTest';
import { closeReportInvite, shouldInviteToReport, type ReportAction } from './utils/weeklyReport';
import { loadTtsMode, saveTtsMode, type TtsEngineMode } from './utils/speech';
import {
  addMistakeRecord,
  loadMistakesFromStorage,
  removeMistakeRecord,
  saveMistakesToStorage,
  type MistakeRecord,
} from './utils/studioEngine';

type AppMode = 'main' | 'dialogue1v1';
type StudyArc = 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6';

const DEFAULT_TEA_SECONDS = 20 * 60;

export default function App() {
  const [initialProgress] = useState(() => loadProgress());

  const [mode, setMode] = useState<AppMode>('main');
  const [activeArc, setActiveArc] = useState<StudyArc>(initialProgress.activeArc);
  const [speed, setSpeed] = useState<SpeechSpeed>(1.0);
  const [reputation, setReputation] = useState<number>(initialProgress.reputation);
  const [activeEpisodeId, setActiveEpisodeId] = useState<number>(initialProgress.activeEpisodeId);
  const [unlockedEpisode] = useState<number>(initialProgress.unlockedEpisode);
  const [completedEpisodeIds, setCompletedEpisodeIds] = useState<number[]>(
    initialProgress.completedEpisodeIds
  );
  const [completedHsk2EpisodeIds, setCompletedHsk2EpisodeIds] = useState<number[]>(
    initialProgress.completedHsk2EpisodeIds
  );
  const [completedHsk3EpisodeIds, setCompletedHsk3EpisodeIds] = useState<number[]>(
    initialProgress.completedHsk3EpisodeIds
  );
  const [completedHsk4EpisodeIds, setCompletedHsk4EpisodeIds] = useState<number[]>(
    initialProgress.completedHsk4EpisodeIds
  );
  const [completedHsk5EpisodeIds, setCompletedHsk5EpisodeIds] = useState<number[]>(
    initialProgress.completedHsk5EpisodeIds
  );
  const [completedHsk6EpisodeIds, setCompletedHsk6EpisodeIds] = useState<number[]>(
    initialProgress.completedHsk6EpisodeIds
  );
  const [masteredPhrases, setMasteredPhrases] = useState<string[]>(initialProgress.masteredPhrases);
  const [activeHeroineId, setActiveHeroineId] = useState<HeroineId>(initialProgress.activeHeroineId);
  const [heroineBonds, setHeroineBonds] = useState<Record<HeroineId, number>>(
    initialProgress.heroineBonds
  );
  const [midtermPassed, setMidtermPassed] = useState<boolean>(initialProgress.midtermPassed);
  const [finalPassed, setFinalPassed] = useState<boolean>(initialProgress.finalPassed);
  const [hsk2Passed, setHsk2Passed] = useState<boolean>(initialProgress.hsk2Passed);
  const [hsk3Passed, setHsk3Passed] = useState<boolean>(initialProgress.hsk3Passed);
  const [hsk4Passed, setHsk4Passed] = useState<boolean>(initialProgress.hsk4Passed);
  const [hsk5Passed, setHsk5Passed] = useState<boolean>(initialProgress.hsk5Passed);
  const [hsk6Passed, setHsk6Passed] = useState<boolean>(initialProgress.hsk6Passed);

  // Tea Stove 20-minute daily learning rhythm timer
  const [canh, setCanh] = useState<CanhInfo>(() => {
    const info = getCanh();
    const forced = new URLSearchParams(window.location.search).get('canh') as CanhPhase | null;
    return forced && ['dawn', 'day', 'dusk', 'night'].includes(forced) ? { ...info, phase: forced } : info;
  });
  useEffect(() => {
    const forced = new URLSearchParams(window.location.search).get('canh');
    if (forced) return;
    const t = window.setInterval(() => setCanh(getCanh()), 60_000);
    return () => window.clearInterval(t);
  }, []);
  const [teaSeconds, setTeaSeconds] = useState<number>(() =>
    Math.max(0, DEFAULT_TEA_SECONDS - initialProgress.teaMinutesElapsed * 60)
  );
  const [teaRunning, setTeaRunning] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);
  const [focusMode, setFocusMode] = useState<boolean>(false);
  const [ttsMode, setTtsMode] = useState<TtsEngineMode>(() => loadTtsMode());
  const [mistakes, setMistakes] = useState<MistakeRecord[]>(() => loadMistakesFromStorage());
  const { user, authReady, syncState, setSyncState, authError, signInWithGoogle, signOutUser } = useFirebase();
  const hydratedUidRef = useRef<string | null>(null);
  const hasCloudDocRef = useRef<boolean>(false);
  const lastCloudDigestRef = useRef<string>('');

  // Modals
  const [writingInitialText, setWritingInitialText] = useState<string | null>(null);
  const [teaPlannerOpen, setTeaPlannerOpen] = useState<boolean>(false);
  const [journalOpen, setJournalOpen] = useState<boolean>(false);
  const [reportWeek, setReportWeek] = useState<'current' | 'last' | null>(null);
  const [reportInvite, setReportInvite] = useState<boolean>(() => shouldInviteToReport());
  const dismissReportInvite = () => {
    closeReportInvite();
    setReportInvite(false);
  };
  const [shadowingOpen, setShadowingOpen] = useState<boolean>(false);
  const [storyOpen, setStoryOpen] = useState<boolean>(false);
  const [placementOpen, setPlacementOpen] = useState<boolean>(false);
  // Stays mounted after the first opening, so closing by accident keeps the answers.
  const [placementMounted, setPlacementMounted] = useState<boolean>(false);
  const [placementInviteClosed, setPlacementInviteClosed] = useState<boolean>(
    () => isPlacementInviteClosed() || loadPlacementRecord() !== null
  );
  const openPlacement = () => {
    setPlacementMounted(true);
    setPlacementOpen(true);
  };
  const dismissPlacementInvite = () => {
    closePlacementInvite();
    setPlacementInviteClosed(true);
  };
  const install = useSyncExternalStore(subscribeInstall, getInstallState);
  const [installGuideOpen, setInstallGuideOpen] = useState<boolean>(false);
  const handleInstallApp = () => {
    if (install.canPrompt) void promptInstall();
    else setInstallGuideOpen(true);
  };
  const [practiceRequest, setPracticeRequest] = useState<number>(0);
  const [exploreOpen, setExploreOpen] = useState<boolean>(false);
  const [exploreTab, setExploreTab] = useState<ExploreTab>('heroines');
  const [exploreCoreHoi, setExploreCoreHoi] = useState<number>(1);
  const [exploreScriptLevel, setExploreScriptLevel] = useState<ScriptHskLevel>(2);

  // HSK 2–6 lesson data is fetched per level the first time it is needed.
  useHskLevelsVersion();
  const arcLevel = hskLevelFromArc(activeArc);
  const episodeLevel = hskLevelForEpisodeId(activeEpisodeId);
  const activeLevelReady = isHskLevelReady(arcLevel) && isHskLevelReady(episodeLevel);
  const [levelLoadError, setLevelLoadError] = useState<boolean>(false);
  const [levelLoadAttempt, setLevelLoadAttempt] = useState<number>(0);
  useEffect(() => {
    let cancelled = false;
    const needed = [...new Set([arcLevel, episodeLevel])].filter(
      (level): level is Exclude<typeof level, 1> => level !== 1
    );
    if (needed.length === 0) return;
    setLevelLoadError(false);
    Promise.all(needed.map((level) => loadHskLevel(level))).catch(() => {
      if (!cancelled) setLevelLoadError(true);
    });
    return () => {
      cancelled = true;
    };
  }, [arcLevel, episodeLevel, levelLoadAttempt]);

  const activeEpisode =
    HSK1_EPISODES.find((ep) => ep.id === activeEpisodeId) ??
    findLoadedEpisode(activeEpisodeId) ??
    getLoadedHskLevel(arcLevel)?.episodes[0] ??
    HSK1_EPISODES[0];
  const teaMinutesElapsed = Math.min(
    20,
    Math.max(0, Math.floor((DEFAULT_TEA_SECONDS - teaSeconds) / 60))
  );
  const teaPercent = Math.min(
    100,
    Math.round(((DEFAULT_TEA_SECONDS - teaSeconds) / DEFAULT_TEA_SECONDS) * 100)
  );
  const rank = getRankByReputation(reputation);

  // Study minutes for the weekly report: only while the page is visible and being used.
  useEffect(() => {
    const events = ['pointerdown', 'keydown', 'scroll', 'touchmove'] as const;
    let lastUsed = Date.now();
    const onUse = () => {
      lastUsed = Date.now();
    };
    for (const name of events) window.addEventListener(name, onUse, { passive: true, capture: true });
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible' && Date.now() - lastUsed < 120_000) logActivity('minutes');
    }, 60_000);
    return () => {
      window.clearInterval(timer);
      for (const name of events) window.removeEventListener(name, onUse, { capture: true });
    };
  }, []);

  useEffect(() => {
    if (!teaRunning) return;
    const timer = window.setInterval(() => {
      setTeaSeconds((prev) => {
        if (prev <= 1) {
          setTeaRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [teaRunning]);

  // Auto-persist progress, HSK 1–6 episodes, exams & Tâm Ý heroines to localStorage
  useEffect(() => {
    saveProgress({
      reputation,
      activeArc,
      activeEpisodeId,
      unlockedEpisode,
      completedEpisodeIds,
      completedHsk2EpisodeIds,
      completedHsk3EpisodeIds,
      completedHsk4EpisodeIds,
      completedHsk5EpisodeIds,
      completedHsk6EpisodeIds,
      masteredPhrases,
      teaMinutesElapsed,
      activeHeroineId,
      heroineBonds,
      midtermPassed,
      finalPassed,
      hsk2Passed,
      hsk3Passed,
      hsk4Passed,
      hsk5Passed,
      hsk6Passed,
    });
  }, [
    reputation,
    activeArc,
    activeEpisodeId,
    unlockedEpisode,
    completedEpisodeIds,
    completedHsk2EpisodeIds,
    completedHsk3EpisodeIds,
    completedHsk4EpisodeIds,
    completedHsk5EpisodeIds,
    completedHsk6EpisodeIds,
    masteredPhrases,
    teaMinutesElapsed,
    activeHeroineId,
    heroineBonds,
    midtermPassed,
    finalPassed,
    hsk2Passed,
    hsk3Passed,
    hsk4Passed,
    hsk5Passed,
    hsk6Passed,
  ]);

  // Auto-persist mistake notebook to localStorage
  useEffect(() => {
    saveMistakesToStorage(mistakes);
  }, [mistakes]);

  // Hydrate & bi-directionally merge progress, SRS deck, and mistakes when signed into Google
  useEffect(() => {
    if (!authReady) return;
    if (!user || !user.emailVerified) {
      hydratedUidRef.current = null;
      hasCloudDocRef.current = false;
      lastCloudDigestRef.current = '';
      return;
    }
    if (hydratedUidRef.current === user.uid) return;

    let cancelled = false;
    const runCloudSync = async () => {
      setSyncState('syncing');
      try {
        await ensureCloudUserProfile(user.uid, user.displayName);
        const [cloudProgress, cloudSrs, cloudMistakes] = await Promise.all([
          loadCloudProgress(user.uid),
          loadCloudSrsCards(user.uid),
          loadCloudMistakes(user.uid),
        ]);
        if (cancelled) return;

        hasCloudDocRef.current = Boolean(cloudProgress);
        const localNow = loadProgress();
        const mergedProgress: PersistedProgress = mergeProgressSnapshots(localNow, cloudProgress);

        setReputation(mergedProgress.reputation);
        setActiveArc(mergedProgress.activeArc);
        setActiveEpisodeId(mergedProgress.activeEpisodeId);
        setCompletedEpisodeIds(mergedProgress.completedEpisodeIds);
        setCompletedHsk2EpisodeIds(mergedProgress.completedHsk2EpisodeIds);
        setCompletedHsk3EpisodeIds(mergedProgress.completedHsk3EpisodeIds);
        setCompletedHsk4EpisodeIds(mergedProgress.completedHsk4EpisodeIds);
        setCompletedHsk5EpisodeIds(mergedProgress.completedHsk5EpisodeIds);
        setCompletedHsk6EpisodeIds(mergedProgress.completedHsk6EpisodeIds);
        setMasteredPhrases(mergedProgress.masteredPhrases);
        setActiveHeroineId(mergedProgress.activeHeroineId);
        setHeroineBonds(mergedProgress.heroineBonds);
        setMidtermPassed(mergedProgress.midtermPassed);
        setFinalPassed(mergedProgress.finalPassed);
        setHsk2Passed(mergedProgress.hsk2Passed);
        setHsk3Passed(mergedProgress.hsk3Passed);
        setHsk4Passed(mergedProgress.hsk4Passed);
        setHsk5Passed(mergedProgress.hsk5Passed);
        setHsk6Passed(mergedProgress.hsk6Passed);
        saveProgress(mergedProgress);

        // Merge SRS cards & push any newer local cards
        const localSrs = loadSrsState();
        const mergedSrs = mergeSrsDecks(localSrs, cloudSrs);
        saveSrsState(mergedSrs);
        window.dispatchEvent(new Event('truong-an-srs-synced'));

        const cardsToPush = Object.values(mergedSrs)
          .filter((card) => {
            const c = cloudSrs[card.cardId];
            return !c || c.lastReviewedAt < card.lastReviewedAt || c.repetitions < card.repetitions;
          })
          .slice(0, 60);
        for (const card of cardsToPush) {
          if (cancelled) return;
          await saveCloudSrsCard(user.uid, card, Boolean(cloudSrs[card.cardId]));
        }

        // Merge mistakes & push local-only/higher-count mistakes
        const localMistakes = loadMistakesFromStorage();
        const mergedMistakes = mergeMistakeLists(localMistakes, cloudMistakes);
        setMistakes(mergedMistakes);
        saveMistakesToStorage(mergedMistakes);
        const cloudMistakeMap = new Map(cloudMistakes.map((m) => [m.id, m]));
        for (const m of mergedMistakes.slice(0, 30)) {
          const cm = cloudMistakeMap.get(m.id);
          if (!cm || cm.wrongCount < m.wrongCount) {
            await saveCloudMistake(user.uid, m);
          }
        }

        const digest = JSON.stringify({ ...mergedProgress, teaMinutesElapsed: 0 });
        lastCloudDigestRef.current = digest;
        await saveCloudProgress(user.uid, mergedProgress, hasCloudDocRef.current);
        hasCloudDocRef.current = true;
        hydratedUidRef.current = user.uid;
        if (!cancelled) setSyncState('synced');
      } catch {
        if (!cancelled) setSyncState('error');
      }
    };

    void runCloudSync();
    return () => {
      cancelled = true;
    };
  }, [authReady, user, setSyncState]);

  // Debounced cloud progress sync on meaningful learning updates (never on tea timer ticks)
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) return;
    if (hydratedUidRef.current !== user.uid) return;

    const currentSnapshot: PersistedProgress = {
      reputation,
      activeArc,
      activeEpisodeId,
      unlockedEpisode,
      completedEpisodeIds,
      completedHsk2EpisodeIds,
      completedHsk3EpisodeIds,
      completedHsk4EpisodeIds,
      completedHsk5EpisodeIds,
      completedHsk6EpisodeIds,
      masteredPhrases,
      teaMinutesElapsed,
      activeHeroineId,
      heroineBonds,
      midtermPassed,
      finalPassed,
      hsk2Passed,
      hsk3Passed,
      hsk4Passed,
      hsk5Passed,
      hsk6Passed,
    };

    const digest = JSON.stringify({ ...currentSnapshot, teaMinutesElapsed: 0 });
    if (digest === lastCloudDigestRef.current) return;

    const timer = window.setTimeout(async () => {
      setSyncState('syncing');
      try {
        await saveCloudProgress(user.uid, currentSnapshot, hasCloudDocRef.current);
        hasCloudDocRef.current = true;
        lastCloudDigestRef.current = digest;
        setSyncState('synced');
      } catch {
        setSyncState('error');
      }
    }, 1800);

    return () => window.clearTimeout(timer);
  }, [
    authReady,
    user,
    reputation,
    activeArc,
    activeEpisodeId,
    unlockedEpisode,
    completedEpisodeIds,
    completedHsk2EpisodeIds,
    completedHsk3EpisodeIds,
    completedHsk4EpisodeIds,
    completedHsk5EpisodeIds,
    completedHsk6EpisodeIds,
    masteredPhrases,
    activeHeroineId,
    heroineBonds,
    midtermPassed,
    finalPassed,
    hsk2Passed,
    hsk3Passed,
    hsk4Passed,
    hsk5Passed,
    hsk6Passed,
    teaMinutesElapsed,
    setSyncState,
  ]);

  const handleRecordMistake = (entry: Omit<MistakeRecord, 'id' | 'wrongCount'>) => {
    logActivity('mistakes');
    setMistakes((prev) => {
      const next = addMistakeRecord(prev, entry);
      if (user?.uid && user.emailVerified && hydratedUidRef.current === user.uid) {
        const updated = next.find(
          (item) => item.course === entry.course && item.chapterId === entry.chapterId && item.prompt === entry.prompt
        );
        if (updated) {
          void saveCloudMistake(user.uid, updated).catch(() => {});
        }
      }
      return next;
    });
  };

  const handleMarkMistakeReviewed = (id: string) => {
    setMistakes((prev) => removeMistakeRecord(prev, id));
    if (user?.uid && user.emailVerified && hydratedUidRef.current === user.uid) {
      void deleteCloudMistake(user.uid, id).catch(() => {});
    }
  };

  const handleOpenExplore = (
    tab: ExploreTab = 'episodes',
    coreHoi?: number,
    scriptLevel?: ScriptHskLevel
  ) => {
    if (coreHoi !== undefined) {
      setExploreCoreHoi(coreHoi);
    }
    if (scriptLevel !== undefined) {
      setExploreScriptLevel(scriptLevel);
    }
    setExploreTab(tab);
    setExploreOpen(true);
  };

  const handleSelectArc = (arc: StudyArc) => {
    setActiveArc(arc);
    if (arc === 'hsk6' && (activeEpisodeId < 61 || activeEpisodeId > 72)) {
      setActiveEpisodeId(61);
    } else if (arc === 'hsk5' && (activeEpisodeId < 49 || activeEpisodeId > 60)) {
      setActiveEpisodeId(49);
    } else if (arc === 'hsk4' && (activeEpisodeId < 37 || activeEpisodeId > 48)) {
      setActiveEpisodeId(37);
    } else if (arc === 'hsk3' && (activeEpisodeId < 25 || activeEpisodeId > 36)) {
      setActiveEpisodeId(25);
    } else if (arc === 'hsk2' && (activeEpisodeId < 13 || activeEpisodeId > 24)) {
      setActiveEpisodeId(13);
    } else if (arc === 'hsk1' && activeEpisodeId > 12) {
      setActiveEpisodeId(1);
    }
  };

  const handleSelectEpisode = (episodeId: number) => {
    setActiveEpisodeId(episodeId);
    setActiveArc(
      episodeId >= 61
        ? 'hsk6'
        : episodeId >= 49
          ? 'hsk5'
          : episodeId >= 37
            ? 'hsk4'
            : episodeId >= 25
              ? 'hsk3'
              : episodeId >= 13
                ? 'hsk2'
                : 'hsk1'
    );
  };

  const allCompletedEpisodeIds = useMemo(
    () => [
      ...completedEpisodeIds,
      ...completedHsk2EpisodeIds,
      ...completedHsk3EpisodeIds,
      ...completedHsk4EpisodeIds,
      ...completedHsk5EpisodeIds,
      ...completedHsk6EpisodeIds,
    ],
    [
      completedEpisodeIds,
      completedHsk2EpisodeIds,
      completedHsk3EpisodeIds,
      completedHsk4EpisodeIds,
      completedHsk5EpisodeIds,
      completedHsk6EpisodeIds,
    ]
  );
  const completedCount = allCompletedEpisodeIds.length;

  const handleReportAction = (action: ReportAction) => {
    setReportWeek(null);
    if (action === 'flashcards') handleOpenExplore('srs');
    else if (action === 'story') setStoryOpen(true);
    else if (action === 'journal') setJournalOpen(true);
    else {
      setMode('main');
      if (action === 'shadowing') setShadowingOpen(true);
      else if (action === 'mistakes') setPracticeRequest((n) => n + 1);
      else window.scrollTo({ top: 0 });
    }
  };

  /** Opens the first unfinished episode of the level the placement test recommends. */
  const handleStartPlacedLevel = (level: AnyHskLevel) => {
    const done = new Set(allCompletedEpisodeIds);
    const first = firstEpisodeIdForLevel(level);
    const ids = Array.from({ length: EPISODES_PER_HSK_LEVEL }, (_, i) => first + i);
    handleSelectEpisode(ids.find((id) => !done.has(id)) ?? first);
    setMode('main');
    dismissPlacementInvite();
    setPlacementOpen(false);
    setPlacementMounted(false);
    window.scrollTo({ top: 0 });
  };

  const handleEarnReputation = (delta: number) => {
    setReputation((prev) => prev + delta);
  };

  const handleEarnBond = (heroineId: HeroineId, delta: number) => {
    setHeroineBonds((prev) => addHeroineBond(prev, heroineId, delta));
  };

  const handleCompleteEpisode = (episodeId: number) => {
    if (!allCompletedEpisodeIds.includes(episodeId)) logActivity('episodes');
    if (episodeId >= 61) {
      if (!completedHsk6EpisodeIds.includes(episodeId)) {
        setCompletedHsk6EpisodeIds((prev) => [...prev, episodeId]);
        setReputation((prev) => prev + 40);
        setHeroineBonds((prev) => addHeroineBond(prev, activeHeroineId, 10));
      }
      return;
    }

    if (episodeId >= 49) {
      if (!completedHsk5EpisodeIds.includes(episodeId)) {
        setCompletedHsk5EpisodeIds((prev) => [...prev, episodeId]);
        setReputation((prev) => prev + 35);
        setHeroineBonds((prev) => addHeroineBond(prev, activeHeroineId, 8));
      }
      return;
    }

    if (episodeId >= 37) {
      if (!completedHsk4EpisodeIds.includes(episodeId)) {
        setCompletedHsk4EpisodeIds((prev) => [...prev, episodeId]);
        setReputation((prev) => prev + 30);
        setHeroineBonds((prev) => addHeroineBond(prev, activeHeroineId, 7));
      }
      return;
    }

    if (episodeId >= 25) {
      if (!completedHsk3EpisodeIds.includes(episodeId)) {
        setCompletedHsk3EpisodeIds((prev) => [...prev, episodeId]);
        setReputation((prev) => prev + 25);
        setHeroineBonds((prev) => addHeroineBond(prev, activeHeroineId, 6));
      }
      return;
    }

    if (episodeId >= 13) {
      if (!completedHsk2EpisodeIds.includes(episodeId)) {
        setCompletedHsk2EpisodeIds((prev) => [...prev, episodeId]);
        setReputation((prev) => prev + 20);
        setHeroineBonds((prev) => addHeroineBond(prev, activeHeroineId, 5));
      }
      return;
    }

    if (!completedEpisodeIds.includes(episodeId)) {
      setCompletedEpisodeIds((prev) => [...prev, episodeId]);
      setReputation((prev) => prev + 15);
      setHeroineBonds((prev) => addHeroineBond(prev, activeHeroineId, 5));
    }
  };

  const handleCompleteExam = (exam: MilestoneExamKey) => {
    const reward = getMilestoneExamReward(exam);
    if (exam === 'midterm' && !midtermPassed) {
      setMidtermPassed(true);
      setReputation((prev) => prev + reward.bonusReputation);
    } else if (exam === 'final' && !finalPassed) {
      setFinalPassed(true);
      setReputation((prev) => prev + reward.bonusReputation);
    } else if (exam === 'hsk2' && !hsk2Passed) {
      setHsk2Passed(true);
      setReputation((prev) => prev + reward.bonusReputation);
    } else if (exam === 'hsk3' && !hsk3Passed) {
      setHsk3Passed(true);
      setReputation((prev) => prev + reward.bonusReputation);
    } else if (exam === 'hsk4' && !hsk4Passed) {
      setHsk4Passed(true);
      setReputation((prev) => prev + reward.bonusReputation);
    } else if (exam === 'hsk5' && !hsk5Passed) {
      setHsk5Passed(true);
      setReputation((prev) => prev + reward.bonusReputation);
    } else if (exam === 'hsk6' && !hsk6Passed) {
      setHsk6Passed(true);
      setReputation((prev) => prev + reward.bonusReputation);
    }
  };

  const handleResetProgress = () => {
    const fresh = resetProgressStorage();
    setReputation(fresh.reputation);
    setActiveArc(fresh.activeArc);
    setActiveEpisodeId(fresh.activeEpisodeId);
    setCompletedEpisodeIds(fresh.completedEpisodeIds);
    setCompletedHsk2EpisodeIds(fresh.completedHsk2EpisodeIds);
    setCompletedHsk3EpisodeIds(fresh.completedHsk3EpisodeIds);
    setCompletedHsk4EpisodeIds(fresh.completedHsk4EpisodeIds);
    setCompletedHsk5EpisodeIds(fresh.completedHsk5EpisodeIds);
    setCompletedHsk6EpisodeIds(fresh.completedHsk6EpisodeIds);
    setMasteredPhrases(fresh.masteredPhrases);
    setActiveHeroineId(fresh.activeHeroineId);
    setHeroineBonds(fresh.heroineBonds);
    setMidtermPassed(false);
    setFinalPassed(false);
    setHsk2Passed(false);
    setHsk3Passed(false);
    setHsk4Passed(false);
    setHsk5Passed(false);
    setHsk6Passed(false);
    setTeaRunning(false);
    setTeaSeconds(DEFAULT_TEA_SECONDS);
  };

  const handleMasterPhrase = (phraseLabel: string) => {
    setMasteredPhrases((prev) => (prev.includes(phraseLabel) ? prev : [...prev, phraseLabel]));
  };

  const handleStartDialogueWithHeroine = (heroineId: HeroineId) => {
    setActiveHeroineId(heroineId);
    setMode('dialogue1v1');
  };

  const handleExportMarkdown = () => {
    const md = buildMarkdownSummary({
      reputation,
      activeArc,
      activeEpisodeId,
      unlockedEpisode,
      completedEpisodeIds,
      completedHsk2EpisodeIds,
      completedHsk3EpisodeIds,
      completedHsk4EpisodeIds,
      completedHsk5EpisodeIds,
      completedHsk6EpisodeIds,
      masteredPhrases,
      teaMinutesElapsed,
      activeHeroineId,
      heroineBonds,
      midtermPassed,
      finalPassed,
      hsk2Passed,
      hsk3Passed,
      hsk4Passed,
      hsk5Passed,
      hsk6Passed,
    });
    downloadMarkdownFile('truong-an-phong-hoa-luc-tien-do.md', md);
    setExportSuccess(true);
    window.setTimeout(() => setExportSuccess(false), 2600);
  };

  return (
    <div className="ta-canh min-h-screen flex flex-col paper-grain text-[#1F120A]" data-canh={canh.phase}>
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#FAF3E3]/98 border-b border-[#3B2416]/18">
        <div className="max-w-[1360px] min-[1700px]:max-w-[1760px] min-[2200px]:max-w-[2240px] mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setMode('main')}
            className="font-display text-base sm:text-2xl font-bold text-[#1F120A] tracking-tight truncate min-w-0 cursor-pointer"
          >
            Trường An Phong Hoa Lục
          </button>
          <span
            data-testid="canh-gio-chip"
            title={`Bây giờ là ${canh.name} ở Trường An`}
            className="hidden lg:inline-flex items-center gap-1.5 -ml-2 xl:-ml-4 shrink-0 rounded-full border border-[#C88A2E]/50 bg-[#FFF8EB]/80 px-2 py-0.5 text-[11px] font-bold text-[#5C3A21]"
          >
            <span className="font-hanzi text-[#8E2323]">{canh.hanzi}</span>
            <span className="hidden xl:inline">{canh.name}</span>
          </span>

          {/* Zone 2: 4 Clean Single-Line Nav Controls */}
          <nav
            aria-label="Điều hướng học tập chính"
            className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#4A301F]"
          >
            <button
              type="button"
              onClick={() => setMode('main')}
              aria-current={mode === 'main' ? 'page' : undefined}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                mode === 'main'
                  ? 'text-[#1F120A] font-bold border-[#B84233]'
                  : 'border-transparent hover:text-[#1F120A]'
              }`}
            >
              Học Chính
            </button>

            <button
              type="button"
              onClick={() => setWritingInitialText('茶')}
              className="py-1 border-b-2 border-transparent hover:text-[#1F120A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Học Chữ Hán
            </button>

            <button
              type="button"
              onClick={() => handleOpenExplore('world')}
              className="py-1 border-b-2 border-transparent hover:text-[#1F120A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Bối Cảnh & Vật Tín
            </button>

            <button
              type="button"
              onClick={() => handleOpenExplore('episodes')}
              className="py-1 border-b-2 border-transparent hover:text-[#1F120A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              HSK 1–6 & Lộ Trình
            </button>
          </nav>

          {/* Zone 3: 1 Primary CTA Button — Launches Option 2 Visual Novel 1:1 Dialogue */}
          <div className="shrink-0 flex items-center gap-2">
            <BrocadePouchMenu
              testId="an-thu-btn"
              glyph="案"
              label={
                <>
                  <span className="hidden sm:inline">Án thư</span>
                  {(teaRunning || teaSeconds === 0) && (
                    <span className="font-mono-tabular sm:ml-1.5 text-[#A33325]">{formatTeaTimer(teaSeconds)}</span>
                  )}
                </>
              }
              items={[
                {
                  key: 'placement',
                  glyph: '考',
                  label: 'Kiểm tra đầu vào',
                  hint: 'Xem nên học từ cấp HSK nào',
                  testId: 'open-placement-btn',
                  onClick: openPlacement,
                },
                {
                  key: 'journal',
                  glyph: '记',
                  label: 'Nhật ký Trường An',
                  hint: 'Viết tiếng Trung, thầy AI chữa từng câu',
                  testId: 'open-journal-btn',
                  onClick: () => setJournalOpen(true),
                },
                {
                  key: 'report',
                  glyph: '周',
                  label: 'Báo cáo tuần',
                  hint: 'Số phút học và ba việc nên làm tiếp',
                  testId: 'open-weekly-report-btn',
                  onClick: () => setReportWeek('current'),
                },
                ...(install.installed
                  ? []
                  : [
                      {
                        key: 'install',
                        glyph: '装',
                        label: 'Cài app vào máy',
                        hint: 'Mở nhanh, xem lại bài khi mất mạng',
                        testId: 'install-app-btn',
                        onClick: handleInstallApp,
                      },
                    ]),
              ]}
              footer={
                  <div data-testid="ta-course-topbar" className="flex flex-col items-start gap-2">
                    {/* Tang Dynasty Ambient Background Music (4 Selectable Pentatonic Tracks) */}
                    <TangBgmPlayer />

                    {/* Gemini AI Voice vs Browser Fast Voice Toggle */}
                    <button
                      type="button"
                      data-testid="tts-mode-toggle"
                      aria-pressed={ttsMode === 'gemini'}
                      title={
                        ttsMode === 'gemini'
                          ? 'Đang dùng giọng đọc Gemini AI chuẩn tự nhiên (bấm để chuyển giọng máy)'
                          : 'Đang dùng giọng trình duyệt nhanh (bấm để bật giọng Gemini AI)'
                      }
                      onClick={() => {
                        const next: TtsEngineMode = ttsMode === 'gemini' ? 'browser' : 'gemini';
                        setTtsMode(next);
                        saveTtsMode(next);
                      }}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors whitespace-nowrap cursor-pointer ${
                        ttsMode === 'gemini'
                          ? 'bg-[#B84233] text-[#FFFDF8] border-[#B84233] shadow-xs'
                          : 'bg-[#FFFDF8] hover:bg-[#EFE0C2] text-[#1F120A] border-[#3B2416]/25'
                      }`}
                    >
                      {ttsMode === 'gemini' ? (
                        <Sparkles className="w-3 h-3" />
                      ) : (
                        <Volume2 className="w-3 h-3" />
                      )}
                      <span>{ttsMode === 'gemini' ? 'Giọng Gemini AI' : 'Giọng máy'}</span>
                    </button>

                    {/* 20-Minute Daily Study Timer Chip */}
                    <div className="inline-flex items-center gap-1.5 bg-[#FFF8EB] border border-[#C18B2C] text-[#5B3C11] pl-2.5 pr-1 py-0.5 rounded-full text-[11px] font-bold">
                      <span
                        aria-hidden="true"
                        title="Khắc lậu: nước rút dần theo 20 phút học"
                        className="relative inline-block h-4 w-3 overflow-hidden rounded-b-[4px] rounded-t-[2px] border border-[#7A5A1E] bg-[#FFF8EB]"
                      >
                        <span
                          className="absolute inset-x-0 bottom-0 bg-gradient-to-b from-[#7FB2C9] to-[#3F7894] transition-[height] duration-1000"
                          style={{ height: `${Math.round((teaSeconds / DEFAULT_TEA_SECONDS) * 100)}%` }}
                        />
                      </span>
                      <span className="whitespace-nowrap text-[10px] font-black text-[#5B3C11]">Khắc lậu</span>
                      <span id="taTimerDisplay" className="font-mono-tabular text-[#1F120A]">
                        {formatTeaTimer(teaSeconds)}
                      </span>
                      <button
                        type="button"
                        data-testid="topbar-timer-toggle"
                        onClick={() => setTeaRunning((prev) => !prev)}
                        className="px-2 py-0.5 rounded-full bg-[#3B2416] hover:bg-[#992425] text-[#FFF8EB] text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {teaSeconds === 0
                          ? 'Xong 20p ✓'
                          : teaRunning
                            ? 'Tạm dừng'
                            : 'Bắt đầu 20p'}
                      </button>
                      <button
                        type="button"
                        data-testid="tea-planner-open-btn"
                        onClick={() => setTeaPlannerOpen(true)}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#992425] hover:bg-[#B22B2C] text-[#FFF8EB] text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap"
                        title="Mở Cố vấn Bếp Trà 20 Phút cá nhân hóa bằng AI"
                      >
                        <Sparkles className="w-3 h-3 text-[#FFD166]" />
                        <span>Cố vấn AI</span>
                      </button>
                    </div>

                    {/* Focus Mode (Hide/Show Right Sidebar) */}
                    <button
                      type="button"
                      data-testid="focus-mode-toggle"
                      aria-pressed={focusMode}
                      onClick={() => setFocusMode((prev) => !prev)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors whitespace-nowrap cursor-pointer ${
                        focusMode
                          ? 'bg-[#28664B] text-[#FFFDF8] border-[#28664B]'
                          : 'bg-[#FFFDF8] hover:bg-[#EFE0C2] text-[#1F120A] border-[#3B2416]/25'
                      }`}
                    >
                      {focusMode ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      <span>{focusMode ? 'Thoát Tập trung' : 'Tập trung'}</span>
                    </button>

                    {/* Cloud Account & Progress Sync (Google Sign-In + Firestore) */}
                    {user ? (
                      <div className="inline-flex items-center gap-1 bg-[#FFFDF8] border border-[#28664B]/55 rounded-full pl-2.5 pr-1 py-0.5 text-[11px] font-bold text-[#1F120A]">
                        {syncState === 'syncing' ? (
                          <Loader2 className="w-3.5 h-3.5 text-[#A46716] animate-spin shrink-0" />
                        ) : (
                          <CloudCheck className="w-3.5 h-3.5 text-[#28664B] shrink-0" />
                        )}
                        <span className="max-w-[96px] truncate" title={user.email ?? user.displayName ?? 'Đã đồng bộ'}>
                          {syncState === 'syncing' ? 'Đang đồng bộ...' : user.displayName?.split(' ')[0] || 'Đã đồng bộ'}
                        </span>
                        <button
                          type="button"
                          data-testid="cloud-signout-btn"
                          onClick={() => void signOutUser()}
                          aria-label="Đăng xuất đồng bộ đám mây"
                          title="Đăng xuất tài khoản đồng bộ"
                          className="p-1 rounded-full hover:bg-[#F3E5CA] text-[#6B4C35] hover:text-[#B84233] cursor-pointer"
                        >
                          <LogOut className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        data-testid="cloud-auth-btn"
                        disabled={!authReady}
                        onClick={() => void signInWithGoogle()}
                        title={authError || 'Đăng nhập Google để lưu và đồng bộ tiến độ học HSK 1–6 lên đám mây'}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFFDF8] hover:bg-[#EFE0C2] border border-[#22577A]/45 text-[#163B54] text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Cloud className="w-3.5 h-3.5 text-[#22577A]" />
                        <span>Đồng bộ Cloud</span>
                      </button>
                    )}
                  </div>
              }
            />
            <button
              type="button"
              onClick={() => setMode((prev) => (prev === 'dialogue1v1' ? 'main' : 'dialogue1v1'))}
              aria-label={mode === 'dialogue1v1' ? 'Quay Về Học Chính' : 'Hội Thoại 1:1'}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'dialogue1v1'
                  ? 'bg-[#5F7A61] hover:bg-[#4D664F] text-[#FAF3E3]'
                  : 'bg-[#B84233] hover:bg-[#9E3527] text-[#FAF3E3]'
              }`}
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span className="hidden xl:inline">{mode === 'dialogue1v1' ? 'Quay Về Học Chính' : 'Hội Thoại 1:1'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Clean Navigation Strip (< md) */}
      <div className="md:hidden border-b border-[#3B2416]/10 bg-[#F3E5CA]/70 px-3 py-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        <button
          type="button"
          onClick={() => setMode('main')}
          className={`py-1.5 px-2.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
            mode === 'main'
              ? 'bg-[#3B2416] text-[#FAF3E3]'
              : 'bg-[#FAF3E3] text-[#6B4C35]'
          }`}
        >
          Học Chính
        </button>
        <button
          type="button"
          onClick={() => setWritingInitialText('茶')}
          className="py-1.5 px-2.5 rounded-lg bg-[#FAF3E3] text-[#3B2416] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          Chữ Hán
        </button>
        <button
          type="button"
          onClick={() => handleOpenExplore('episodes')}
          className="py-1.5 px-2.5 rounded-lg bg-[#FAF3E3] text-[#3B2416] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          Lộ Trình 1–6
        </button>
        <button
          type="button"
          onClick={() => handleOpenExplore('world')}
          className="py-1.5 px-2.5 rounded-lg bg-[#FAF3E3] text-[#3B2416] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          Bối Cảnh
        </button>
        <button
          type="button"
          onClick={() => setMode('dialogue1v1')}
          className={`py-1.5 px-2.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
            mode === 'dialogue1v1'
              ? 'bg-[#5F7A61] text-[#FAF3E3]'
              : 'bg-[#FAF3E3] text-[#6B4C35]'
          }`}
        >
          Hội Thoại 1:1
        </button>
      </div>

      {mode === 'main' && (
      <AiHubButton
        groups={[
          {
            title: 'Nói',
            items: [
              { key: 'shadowing', glyph: '跟', label: 'Nhại cả cảnh', hint: 'Đọc theo hoặc đóng vai trong cảnh đang học, AI chấm từng câu', onClick: () => setShadowingOpen(true) },
              { key: 'roleplay', glyph: '话', label: 'Hội thoại 1:1 nhập vai', hint: 'Trò chuyện với nhân vật, AI chấm và gợi ý câu đáp', onClick: () => setMode('dialogue1v1') },
              { key: 'drama', glyph: '剧', label: 'Kịch truyền thanh AI', hint: 'AI dựng kịch ngắn từ từ vựng của bạn, nghe rồi trả lời', onClick: () => handleOpenExplore('audioDrama') },
            ],
          },
          {
            title: 'Đọc',
            items: [
              { key: 'story', glyph: '阅', label: 'Truyện từ vốn từ của bạn', hint: 'AI viết truyện ngắn bằng những từ bạn đã thuộc', onClick: () => setStoryOpen(true) },
            ],
          },
          {
            title: 'Viết',
            items: [
              { key: 'journal', glyph: '记', label: 'Nhật ký Trường An', hint: 'Viết vài câu tiếng Trung, thầy AI chữa từng câu', onClick: () => setJournalOpen(true) },
              { key: 'writing', glyph: '字', label: 'Luyện viết chữ Hán', hint: 'Tập viết từng nét, hỏi gia sư AI về chữ', onClick: () => setWritingInitialText('茶') },
            ],
          },
          {
            title: 'Ôn tập',
            items: [
              {
                key: 'practice',
                glyph: '练',
                label: 'Đề luyện AI & Sổ lỗi',
                hint: 'AI ra đề theo hồi đang học và các lỗi bạn hay mắc',
                onClick: () => {
                  setMode('main');
                  setPracticeRequest((n) => n + 1);
                },
              },
              { key: 'report', glyph: '周', label: 'Báo cáo tuần', hint: 'Số phút học, điểm mạnh, chỗ yếu và ba việc nên làm tiếp', onClick: () => setReportWeek('current') },
              { key: 'planner', glyph: '茶', label: 'Cố vấn 20 phút hôm nay', hint: 'AI xếp lịch học 20 phút theo tiến độ của bạn', onClick: () => setTeaPlannerOpen(true) },
            ],
          },
          {
            title: 'Khám phá',
            items: [
              { key: 'vision', glyph: '镜', label: 'Ống kính Trường An', hint: 'Đưa ảnh đồ vật, AI gọi tên bằng tiếng Trung và tạo thẻ nhớ', onClick: () => handleOpenExplore('visionLens') },
            ],
          },
        ]}
      />
      )}
      {/* Main Workspace: Finalized Option 1 (Main) & Option 2 (Hội Thoại 1:1 Visual Novel) */}
      <main className="flex-1 px-3 sm:px-6 pt-2 pb-20 sm:py-4">
        {mode === 'main' && completedCount === 0 && !placementInviteClosed && (
          <PlacementInvite onStart={openPlacement} onClose={dismissPlacementInvite} />
        )}
        {mode === 'main' && reportInvite && (completedCount > 0 || placementInviteClosed) && (
          <WeeklyReportInvite
            onOpen={() => {
              dismissReportInvite();
              setReportWeek('last');
            }}
            onClose={dismissReportInvite}
          />
        )}
        <ErrorBoundary
          scopeLabel={mode === 'main' ? 'OptionOneSplitScreen' : 'OptionTwoVisualNovel'}
          onReset={() => setMode('main')}
        >
          {!activeLevelReady ? (
            <div
              role="status"
              className="max-w-[1200px] mx-auto rounded-2xl bg-[#FFFDF8] border border-[#C88A2E]/50 p-10 text-center text-sm font-semibold text-[#5C3D24]"
            >
              {levelLoadError ? (
                <>
                  <p>Chưa tải được bài học HSK {arcLevel}. Hãy kiểm tra kết nối mạng rồi thử lại.</p>
                  <button
                    type="button"
                    onClick={() => setLevelLoadAttempt((n) => n + 1)}
                    className="mt-3 px-4 py-2 rounded-lg bg-[#A33325] text-[#FFFDF8] font-bold cursor-pointer"
                  >
                    Thử lại
                  </button>
                </>
              ) : (
                <p>Đang mở cuộn thẻ tre HSK {arcLevel}...</p>
              )}
            </div>
          ) : mode === 'main' ? (
            <OptionOneSplitScreen
              practiceRequest={practiceRequest}
              shadowingOpen={shadowingOpen}
              onShadowingChange={setShadowingOpen}
              activeArc={activeArc}
              episode={activeEpisode}
              completedEpisodeIds={completedEpisodeIds}
              completedHsk2EpisodeIds={completedHsk2EpisodeIds}
              completedHsk3EpisodeIds={completedHsk3EpisodeIds}
              completedHsk4EpisodeIds={completedHsk4EpisodeIds}
              completedHsk5EpisodeIds={completedHsk5EpisodeIds}
              completedHsk6EpisodeIds={completedHsk6EpisodeIds}
              reputation={reputation}
              activeHeroineId={activeHeroineId}
              speed={speed}
              focusMode={focusMode}
              mistakes={mistakes}
              onChangeSpeed={setSpeed}
              onSelectArc={handleSelectArc}
              onSelectEpisode={handleSelectEpisode}
              onOpenPlacement={openPlacement}
              onCompleteEpisode={handleCompleteEpisode}
              onRecordMistake={handleRecordMistake}
              onMarkMistakeReviewed={handleMarkMistakeReviewed}
              onOpenWriting={(hanzi) => setWritingInitialText(hanzi)}
              onOpenExplore={() => handleOpenExplore('episodes')}
              onOpenCoreExam={(hoi) => handleOpenExplore('coreExams', hoi)}
              onOpenWorld={() => handleOpenExplore('world')}
              onOpenHeroines={() => handleOpenExplore('heroines')}
              onOpenCast={() => handleOpenExplore('cast')}
              onOpenTones={() => handleOpenExplore('tones')}
              onOpenSrs={() => handleOpenExplore('srs')}
              onSwitchToVN={() => setMode('dialogue1v1')}
              onMasterPhrase={handleMasterPhrase}
              onEarnReputation={handleEarnReputation}
            />
          ) : (
            <Suspense
              fallback={
                <div className="max-w-[1200px] mx-auto rounded-2xl bg-[#FFFDF8] border border-[#C88A2E]/50 p-10 text-center text-sm font-semibold text-[#5C3D24]">
                  Đang mở sân khấu Hội Thoại 1:1 Trường An...
                </div>
              }
            >
              <OptionTwoVisualNovel
                activeArc={activeArc}
                episode={activeEpisode}
                speed={speed}
                reputation={reputation}
                activeHeroineId={activeHeroineId}
                heroineBonds={heroineBonds}
                onSelectArc={handleSelectArc}
                onChangeSpeed={setSpeed}
                onSelectHeroine={setActiveHeroineId}
                onEarnReputation={handleEarnReputation}
                onEarnBond={handleEarnBond}
                onRecordMistake={handleRecordMistake}
                onMasterPhrase={handleMasterPhrase}
                onOpenWritingByHanzi={(hanzi) => setWritingInitialText(hanzi)}
                onOpenHeroines={() => handleOpenExplore('heroines')}
                onOpenWorld={() => handleOpenExplore('world')}
                onOpenExplore={() => handleOpenExplore('episodes')}
                onBackToMain={() => setMode('main')}
              />
            </Suspense>
          )}
        </ErrorBoundary>
      </main>

      {/* Quiet Editorial Footer with Bếp Trà 20 Phút Timer & Markdown Export */}
      <footer className="border-t border-[#3B2416]/18 bg-[#F3E5CA]/75 px-4 sm:px-6 py-4">
        <div className="max-w-[1360px] min-[1700px]:max-w-[1760px] min-[2200px]:max-w-[2240px] mx-auto flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#4A301F]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-bold text-[#1F120A]">
              <Coffee className="w-4 h-4 text-[#A46716]" />
              <span>Bếp Trà 20 Phút:</span>
            </span>
            <span
              data-testid="tea-timer-value"
              className="font-mono-tabular font-semibold text-[#1F120A]"
            >
              {formatTeaTimer(teaSeconds)}
            </span>
            <div
              className="hidden sm:block w-24 h-2 rounded-full bg-[#DFC59A] overflow-hidden"
              aria-label={`Tiến độ Bếp Trà ${teaPercent}%`}
            >
              <div
                className="h-full bg-[#B87A1F] transition-all duration-300"
                style={{ width: `${teaPercent}%` }}
              />
            </div>
            <button
              type="button"
              onClick={() => setTeaRunning((prev) => !prev)}
              aria-label={teaRunning ? 'Tạm dừng đồng hồ Bếp Trà' : 'Bắt đầu đồng hồ Bếp Trà'}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#FFFDF8] hover:bg-[#EBD5AE] border border-[#3B2416]/25 text-[#1F120A] text-xs font-semibold cursor-pointer"
            >
              {teaRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{teaRunning ? 'Tạm dừng' : 'Đun trà'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTeaRunning(false);
                setTeaSeconds(DEFAULT_TEA_SECONDS);
              }}
              aria-label="Đặt lại Bếp Trà về 20 phút"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[#4A301F] hover:text-[#1F120A] text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Đặt lại</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-[13px]">
            <span className="font-semibold text-[#1F120A]">
              {PROTAGONIST.name} · {rank.title} ·{' '}
              <span className="font-mono-tabular font-semibold text-[#A33325]">{reputation} Danh vọng</span>
            </span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => handleOpenExplore('roadmap')}
              className="font-semibold text-[#1F120A] hover:text-[#A33325] underline underline-offset-4 cursor-pointer"
            >
              6 Thiên HSK 1–6
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={handleExportMarkdown}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#FFFDF8] hover:bg-[#EBD5AE] border border-[#3B2416]/25 text-[#1F120A] font-semibold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#3F5D42]" />
              <span>{exportSuccess ? 'Đã tải .md' : 'Xuất Tóm Tắt (.md)'}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Cute Time-Travel Hanzi Origin & Writing Studio */}
      {writingInitialText !== null && (
        <ErrorBoundary scopeLabel="WritingModal" onReset={() => setWritingInitialText(null)}>
          <Suspense fallback={null}>
            <WritingModal
              initialText={writingInitialText}
              speed={speed}
              onClose={() => setWritingInitialText(null)}
            />
          </Suspense>
        </ErrorBoundary>
      )}

      {/* Hồng Nhan Các, 4 Bối Cảnh + 3 Vật Tín, HSK 1–4 Episodes, 3 Exams, 6 Thiên Roadmap & 4 Tones */}
      {exploreOpen && (
        <ErrorBoundary scopeLabel="ExploreDrawer" onReset={() => setExploreOpen(false)}>
          <Suspense
            fallback={
              <div className="fixed inset-0 z-50 bg-[#24150C]/72 flex items-center justify-center p-4">
                <div className="rounded-2xl bg-[#FAF3E3] border border-[#C88A2E]/70 px-6 py-4 text-sm font-semibold text-[#3B2416] shadow-xl">
                  Đang mở Thư Các Trường An...
                </div>
              </div>
            }
          >
            <ExploreDrawer
              isOpen={exploreOpen}
              initialTab={exploreTab}
              initialCoreHoi={exploreCoreHoi}
              initialScriptLevel={exploreScriptLevel}
              activeArc={activeArc}
              activeEpisodeId={activeEpisodeId}
              completedEpisodeIds={completedEpisodeIds}
              completedHsk2EpisodeIds={completedHsk2EpisodeIds}
              completedHsk3EpisodeIds={completedHsk3EpisodeIds}
              completedHsk4EpisodeIds={completedHsk4EpisodeIds}
              completedHsk5EpisodeIds={completedHsk5EpisodeIds}
              completedHsk6EpisodeIds={completedHsk6EpisodeIds}
              activeHeroineId={activeHeroineId}
              heroineBonds={heroineBonds}
              reputation={reputation}
              midtermPassed={midtermPassed}
              finalPassed={finalPassed}
              hsk2Passed={hsk2Passed}
              hsk3Passed={hsk3Passed}
              hsk4Passed={hsk4Passed}
              hsk5Passed={hsk5Passed}
              hsk6Passed={hsk6Passed}
              speed={speed}
              onClose={() => setExploreOpen(false)}
              onSelectArc={handleSelectArc}
              onSelectEpisode={handleSelectEpisode}
              onStartDialogueWithHeroine={handleStartDialogueWithHeroine}
              onEarnReputation={handleEarnReputation}
              onEarnBond={handleEarnBond}
              onMasterPhrase={handleMasterPhrase}
              onOpenWriting={(hanzi) => {
                setExploreOpen(false);
                setWritingInitialText(hanzi);
              }}
              onCompleteExam={handleCompleteExam}
              onResetProgress={handleResetProgress}
              onExportMarkdown={handleExportMarkdown}
            />
          </Suspense>
        </ErrorBoundary>
      )}

      {journalOpen && (
        <ErrorBoundary>
          <Suspense fallback={null}>
            <JournalModal
              isOpen={journalOpen}
              hskLevel={hskLevelFromArc(activeArc)}
              episodeId={activeEpisode.id}
              episodeTitle={activeEpisode.title}
              focusWords={activeEpisode.vocabFocus
                .split(/[、,，;；\s]+/)
                .filter((w) => /[㐀-鿿]/.test(w))
                .slice(0, 8)}
              speed={speed}
              onClose={() => setJournalOpen(false)}
              onRecordMistake={handleRecordMistake}
              onEarnReputation={handleEarnReputation}
            />
          </Suspense>
        </ErrorBoundary>
      )}

      {reportWeek && (
        <ErrorBoundary scopeLabel="WeeklyReportModal" onReset={() => setReportWeek(null)}>
          <Suspense fallback={null}>
            <WeeklyReportModal
              initialWeek={reportWeek}
              hskLevel={arcLevel}
              episodeTitle={activeEpisode.title}
              mistakes={mistakes}
              onClose={() => setReportWeek(null)}
              onAction={handleReportAction}
            />
          </Suspense>
        </ErrorBoundary>
      )}

      {storyOpen && (
        <ErrorBoundary scopeLabel="StoryModal" onReset={() => setStoryOpen(false)}>
          <Suspense fallback={null}>
            <StoryModal
              completedEpisodeIds={allCompletedEpisodeIds}
              speed={speed}
              onClose={() => setStoryOpen(false)}
              onOpenFlashcards={() => {
                setStoryOpen(false);
                handleOpenExplore('srs');
              }}
              onEarnReputation={handleEarnReputation}
            />
          </Suspense>
        </ErrorBoundary>
      )}

      {placementMounted && (
        <ErrorBoundary scopeLabel="PlacementTestModal" onReset={() => setPlacementMounted(false)}>
          <Suspense fallback={null}>
            <PlacementTestModal
              isOpen={placementOpen}
              onClose={() => setPlacementOpen(false)}
              onFinished={dismissPlacementInvite}
              onStartLevel={handleStartPlacedLevel}
            />
          </Suspense>
        </ErrorBoundary>
      )}

      {mode === 'main' && <InstallAppBanner install={install} onInstall={handleInstallApp} />}
      {installGuideOpen && (
        <ErrorBoundary scopeLabel="InstallAppGuide" onReset={() => setInstallGuideOpen(false)}>
          <Suspense fallback={null}>
            <InstallAppGuide onClose={() => setInstallGuideOpen(false)} />
          </Suspense>
        </ErrorBoundary>
      )}

      {teaPlannerOpen && (
        <ErrorBoundary>
          <Suspense fallback={null}>
            <TeaStovePlannerModal
              isOpen={teaPlannerOpen}
              activeArc={activeArc}
              activeEpisodeTitle={activeEpisode.title}
              completedCount={
                activeArc === 'hsk6'
                  ? completedHsk6EpisodeIds.length
                  : activeArc === 'hsk5'
                    ? completedHsk5EpisodeIds.length
                    : activeArc === 'hsk4'
                      ? completedHsk4EpisodeIds.length
                      : activeArc === 'hsk3'
                        ? completedHsk3EpisodeIds.length
                        : activeArc === 'hsk2'
                          ? completedHsk2EpisodeIds.length
                          : completedEpisodeIds.length
              }
              totalEpisodes={12}
              mistakes={mistakes}
              activeHeroineName={getHeroineById(activeHeroineId).name}
              activeBond={heroineBonds[activeHeroineId] ?? getHeroineById(activeHeroineId).defaultBond}
              teaSecondsRemaining={teaSeconds}
              speed={speed}
              onClose={() => setTeaPlannerOpen(false)}
              onStartTeaTimer={() => {
                if (teaSeconds === 0) {
                  setTeaSeconds(DEFAULT_TEA_SECONDS);
                }
                setTeaRunning(true);
              }}
              onNavigateAction={(action: TeaPlanActionType) => {
                setTeaPlannerOpen(false);
                if (action === 'srs') {
                  handleOpenExplore('srs');
                } else if (action === 'audio_drama') {
                  handleOpenExplore('audioDrama');
                } else if (action === 'vision_lens') {
                  handleOpenExplore('visionLens');
                } else if (action === 'roleplay') {
                  setMode('dialogue1v1');
                } else if (action === 'mistakes') {
                  setMode('main');
                  window.setTimeout(() => {
                    document.getElementById('taStudioExtension')?.scrollIntoView({ behavior: 'smooth' });
                  }, 80);
                } else {
                  setMode('main');
                }
              }}
            />
          </Suspense>
        </ErrorBoundary>
      )}

      <Suspense fallback={null}>
        <AiSelectionExplainer hskLevel={Number(activeArc.slice(3)) || 1} speed={speed} />
      </Suspense>
    </div>
  );
}
