import { DEFAULT_HEROINE_BONDS, type HeroineId } from '../data/heroinesData';
import { clampBond, type ProgressSnapshot } from './learningEngine';

const STORAGE_KEY = 'truong_an_phong_hoa_luc_v1';

const VALID_HEROINES: HeroineId[] = [
  'pei_zhaoli',
  'shen_qingluan',
  'su_mingyue',
  'ye_qingyao',
  'murong_shuang',
];

export interface PersistedProgress extends ProgressSnapshot {
  activeArc: 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6';
  completedEpisodeIds: number[];
  completedHsk2EpisodeIds: number[];
  completedHsk3EpisodeIds: number[];
  completedHsk4EpisodeIds: number[];
  completedHsk5EpisodeIds: number[];
  completedHsk6EpisodeIds: number[];
  activeHeroineId: HeroineId;
  heroineBonds: Record<HeroineId, number>;
  midtermPassed: boolean;
  finalPassed: boolean;
  hsk2Passed: boolean;
  hsk3Passed: boolean;
  hsk4Passed: boolean;
  hsk5Passed: boolean;
  hsk6Passed: boolean;
}

export function getDefaultProgress(): PersistedProgress {
  return {
    reputation: 20,
    activeArc: 'hsk1',
    activeEpisodeId: 1,
    unlockedEpisode: 12,
    completedEpisodeIds: [],
    completedHsk2EpisodeIds: [],
    completedHsk3EpisodeIds: [],
    completedHsk4EpisodeIds: [],
    completedHsk5EpisodeIds: [],
    completedHsk6EpisodeIds: [],
    masteredPhrases: ['你好 (nǐ hǎo) — Xin chào'],
    teaMinutesElapsed: 0,
    activeHeroineId: 'shen_qingluan',
    heroineBonds: { ...DEFAULT_HEROINE_BONDS },
    midtermPassed: false,
    finalPassed: false,
    hsk2Passed: false,
    hsk3Passed: false,
    hsk4Passed: false,
    hsk5Passed: false,
    hsk6Passed: false,
  };
}

export function loadProgress(): PersistedProgress {
  const defaults = getDefaultProgress();
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<PersistedProgress>;

    const activeHeroineId: HeroineId =
      parsed.activeHeroineId && VALID_HEROINES.includes(parsed.activeHeroineId)
        ? parsed.activeHeroineId
        : defaults.activeHeroineId;

    const mergedBonds: Record<HeroineId, number> = { ...DEFAULT_HEROINE_BONDS };
    if (parsed.heroineBonds && typeof parsed.heroineBonds === 'object') {
      for (const id of VALID_HEROINES) {
        const val = parsed.heroineBonds[id];
        if (typeof val === 'number' && Number.isFinite(val)) {
          mergedBonds[id] = clampBond(val);
        }
      }
    }

    const completedEpisodeIds = Array.isArray(parsed.completedEpisodeIds)
      ? Array.from(
          new Set(
            parsed.completedEpisodeIds.filter(
              (id): id is number => typeof id === 'number' && id >= 1 && id <= 12
            )
          )
        )
      : [];

    const completedHsk2EpisodeIds = Array.isArray(parsed.completedHsk2EpisodeIds)
      ? Array.from(
          new Set(
            parsed.completedHsk2EpisodeIds.filter(
              (id): id is number => typeof id === 'number' && id >= 13 && id <= 24
            )
          )
        )
      : [];

    const completedHsk3EpisodeIds = Array.isArray(parsed.completedHsk3EpisodeIds)
      ? Array.from(
          new Set(
            parsed.completedHsk3EpisodeIds.filter(
              (id): id is number => typeof id === 'number' && id >= 25 && id <= 36
            )
          )
        )
      : [];

    const completedHsk4EpisodeIds = Array.isArray(parsed.completedHsk4EpisodeIds)
      ? Array.from(
          new Set(
            parsed.completedHsk4EpisodeIds.filter(
              (id): id is number => typeof id === 'number' && id >= 37 && id <= 48
            )
          )
        )
      : [];

    const completedHsk5EpisodeIds = Array.isArray(parsed.completedHsk5EpisodeIds)
      ? Array.from(
          new Set(
            parsed.completedHsk5EpisodeIds.filter(
              (id): id is number => typeof id === 'number' && id >= 49 && id <= 60
            )
          )
        )
      : [];

    const completedHsk6EpisodeIds = Array.isArray(parsed.completedHsk6EpisodeIds)
      ? Array.from(
          new Set(
            parsed.completedHsk6EpisodeIds.filter(
              (id): id is number => typeof id === 'number' && id >= 61 && id <= 72
            )
          )
        )
      : [];

    const activeArc: 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6' =
      parsed.activeArc === 'hsk6'
        ? 'hsk6'
        : parsed.activeArc === 'hsk5'
          ? 'hsk5'
          : parsed.activeArc === 'hsk4'
            ? 'hsk4'
            : parsed.activeArc === 'hsk3'
              ? 'hsk3'
              : parsed.activeArc === 'hsk2'
                ? 'hsk2'
                : 'hsk1';

    return {
      reputation: typeof parsed.reputation === 'number' ? parsed.reputation : defaults.reputation,
      activeArc,
      activeEpisodeId:
        typeof parsed.activeEpisodeId === 'number' && parsed.activeEpisodeId >= 1 && parsed.activeEpisodeId <= 72
          ? parsed.activeEpisodeId
          : defaults.activeEpisodeId,
      unlockedEpisode: 12,
      completedEpisodeIds,
      completedHsk2EpisodeIds,
      completedHsk3EpisodeIds,
      completedHsk4EpisodeIds,
      completedHsk5EpisodeIds,
      completedHsk6EpisodeIds,
      masteredPhrases: Array.isArray(parsed.masteredPhrases)
        ? parsed.masteredPhrases.filter((x): x is string => typeof x === 'string')
        : defaults.masteredPhrases,
      teaMinutesElapsed:
        typeof parsed.teaMinutesElapsed === 'number' ? parsed.teaMinutesElapsed : 0,
      activeHeroineId,
      heroineBonds: mergedBonds,
      midtermPassed: Boolean(parsed.midtermPassed),
      finalPassed: Boolean(parsed.finalPassed),
      hsk2Passed: Boolean(parsed.hsk2Passed),
      hsk3Passed: Boolean(parsed.hsk3Passed),
      hsk4Passed: Boolean(parsed.hsk4Passed),
      hsk5Passed: Boolean(parsed.hsk5Passed),
      hsk6Passed: Boolean(parsed.hsk6Passed),
    };
  } catch {
    return defaults;
  }
}

export function saveProgress(snapshot: PersistedProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore quota/storage errors in restricted environments
  }
}

export function resetProgressStorage(): PersistedProgress {
  const defaults = getDefaultProgress();
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  return defaults;
}

export function downloadMarkdownFile(filename: string, content: string): void {
  if (typeof window === 'undefined') return;
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
