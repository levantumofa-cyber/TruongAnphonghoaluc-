import { useSyncExternalStore } from 'react';
import type { Hsk1Episode } from './changanData';
import type { Hoi1ExtendedData } from './hoi1ExtendedData';

/**
 * HSK 2–6 lesson data is large (episodes pull in script bibles, 600-word decks and
 * four-skill packs), so each level is split into its own chunk and loaded on demand.
 * HSK 1 stays in the main bundle because it is where every learner starts.
 *
 * Episode ids are 12 per level: HSK n owns ids (n-1)*12+1 … n*12.
 */
export type LazyHskLevel = 2 | 3 | 4 | 5 | 6;
export type AnyHskLevel = 1 | LazyHskLevel;

export const EPISODES_PER_HSK_LEVEL = 12;

export interface HskLevelBundle {
  level: LazyHskLevel;
  episodes: Hsk1Episode[];
  getExtended: (episodeId: number) => Hoi1ExtendedData | null;
}

export function hskLevelForEpisodeId(episodeId: number): AnyHskLevel {
  const level = Math.ceil(episodeId / EPISODES_PER_HSK_LEVEL);
  return (level >= 1 && level <= 6 ? level : 1) as AnyHskLevel;
}

export function firstEpisodeIdForLevel(level: AnyHskLevel): number {
  return (level - 1) * EPISODES_PER_HSK_LEVEL + 1;
}

export function hskLevelFromArc(arc: string): AnyHskLevel {
  const n = Number(arc.replace(/\D/g, ''));
  return (n >= 1 && n <= 6 ? n : 1) as AnyHskLevel;
}

const importers: Record<LazyHskLevel, () => Promise<{ default: HskLevelBundle }>> = {
  2: () => import('./hskLevel2Bundle'),
  3: () => import('./hskLevel3Bundle'),
  4: () => import('./hskLevel4Bundle'),
  5: () => import('./hskLevel5Bundle'),
  6: () => import('./hskLevel6Bundle'),
};

const loaded = new Map<LazyHskLevel, HskLevelBundle>();
const pending = new Map<LazyHskLevel, Promise<HskLevelBundle>>();
const listeners = new Set<() => void>();
let version = 0;

function notify() {
  version += 1;
  for (const listener of listeners) listener();
}

export function getLoadedHskLevel(level: AnyHskLevel): HskLevelBundle | undefined {
  return level === 1 ? undefined : loaded.get(level);
}

export function isHskLevelReady(level: AnyHskLevel): boolean {
  return level === 1 || loaded.has(level);
}

export function loadHskLevel(level: LazyHskLevel): Promise<HskLevelBundle> {
  const ready = loaded.get(level);
  if (ready) return Promise.resolve(ready);
  let promise = pending.get(level);
  if (!promise) {
    promise = importers[level]()
      .then((mod) => {
        loaded.set(level, mod.default);
        pending.delete(level);
        notify();
        return mod.default;
      })
      .catch((error: unknown) => {
        pending.delete(level);
        throw error;
      });
    pending.set(level, promise);
  }
  return promise;
}

/** Loaded HSK 2–6 episode, if its level has been fetched. */
export function findLoadedEpisode(episodeId: number): Hsk1Episode | undefined {
  const level = hskLevelForEpisodeId(episodeId);
  if (level === 1) return undefined;
  return loaded.get(level)?.episodes.find((ep) => ep.id === episodeId);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Re-renders when any HSK level finishes loading; returns a counter usable as a memo key. */
export function useHskLevelsVersion(): number {
  return useSyncExternalStore(subscribe, () => version, () => version);
}
