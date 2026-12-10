import {
  collection,
  deleteDoc,
  doc,
  documentId,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  startAfter,
  updateDoc,
  where,
  type DocumentData,
  type Query,
  type QueryDocumentSnapshot,
  type QuerySnapshot,
} from 'firebase/firestore';
import { DEFAULT_HEROINE_BONDS, type HeroineId } from '../data/heroinesData';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type { SrsCardState, SrsDeckState } from './srsEngine';
import type { PersistedProgress } from './storage';
import type { MistakeRecord } from './studioEngine';

const VALID_HEROINES: HeroineId[] = [
  'pei_zhaoli',
  'shen_qingluan',
  'su_mingyue',
  'ye_qingyao',
  'murong_shuang',
];

const VALID_ARCS = ['hsk1', 'hsk2', 'hsk3', 'hsk4', 'hsk5', 'hsk6'] as const;
const VALID_COURSES = ['HSK 1', 'HSK 2', 'HSK 3', 'HSK 4', 'HSK 5', 'HSK 6'] as const;

/**
 * Deterministically converts any cardId or mistakeId (including CJK or punctuation)
 * into a safe ASCII Firestore document ID matching ^[a-zA-Z0-9_\-]+$ (<= 128 chars).
 */
export function toSafeFirestoreDocId(rawId: string): string {
  const bytes = new TextEncoder().encode(rawId);
  let hex = 'd_';
  for (let i = 0; i < bytes.length; i += 1) {
    hex += bytes[i].toString(16).padStart(2, '0');
  }
  if (hex.length <= 120) {
    return hex;
  }
  // Stable FNV-1a double hash + truncated hex prefix for very long IDs
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < bytes.length; i += 1) {
    h1 ^= bytes[i];
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= bytes[i];
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  const suffix = `${(h1 >>> 0).toString(16)}_${(h2 >>> 0).toString(16)}`;
  return `${hex.slice(0, 96)}_${suffix}`;
}

function sanitizeEpisodeList(list: unknown): number[] {
  if (!Array.isArray(list)) return [];
  const unique = new Set<number>();
  for (const item of list) {
    const n = Math.trunc(Number(item));
    if (Number.isInteger(n) && n >= 1 && n <= 72) {
      unique.add(n);
    }
    if (unique.size >= 12) break;
  }
  return Array.from(unique).sort((a, b) => a - b);
}

function sanitizeBonds(bonds: Record<HeroineId, number>): Record<HeroineId, number> {
  return {
    pei_zhaoli: Math.min(10000, Math.max(0, Math.round(bonds.pei_zhaoli ?? DEFAULT_HEROINE_BONDS.pei_zhaoli))),
    shen_qingluan: Math.min(10000, Math.max(0, Math.round(bonds.shen_qingluan ?? DEFAULT_HEROINE_BONDS.shen_qingluan))),
    su_mingyue: Math.min(10000, Math.max(0, Math.round(bonds.su_mingyue ?? DEFAULT_HEROINE_BONDS.su_mingyue))),
    ye_qingyao: Math.min(10000, Math.max(0, Math.round(bonds.ye_qingyao ?? DEFAULT_HEROINE_BONDS.ye_qingyao))),
    murong_shuang: Math.min(10000, Math.max(0, Math.round(bonds.murong_shuang ?? DEFAULT_HEROINE_BONDS.murong_shuang))),
  };
}

function unionSorted(a: number[], b: number[]): number[] {
  return Array.from(new Set([...a, ...b]))
    .map((n) => Math.trunc(n))
    .filter((n) => Number.isInteger(n) && n >= 1 && n <= 72)
    .sort((x, y) => x - y)
    .slice(0, 12);
}

export function mergeProgressSnapshots(
  local: PersistedProgress,
  cloud: PersistedProgress | null
): PersistedProgress {
  if (!cloud) return local;

  const localTotalDone =
    local.completedEpisodeIds.length +
    local.completedHsk2EpisodeIds.length +
    local.completedHsk3EpisodeIds.length +
    local.completedHsk4EpisodeIds.length +
    local.completedHsk5EpisodeIds.length +
    local.completedHsk6EpisodeIds.length;

  const cloudTotalDone =
    cloud.completedEpisodeIds.length +
    cloud.completedHsk2EpisodeIds.length +
    cloud.completedHsk3EpisodeIds.length +
    cloud.completedHsk4EpisodeIds.length +
    cloud.completedHsk5EpisodeIds.length +
    cloud.completedHsk6EpisodeIds.length;

  const preferCloudFocus = cloudTotalDone > localTotalDone || cloud.reputation > local.reputation;

  const mergedPhrases = Array.from(
    new Set([...cloud.masteredPhrases, ...local.masteredPhrases].map((s) => s.slice(0, 150)))
  ).slice(-120);

  const mergedBonds: Record<HeroineId, number> = { ...DEFAULT_HEROINE_BONDS };
  for (const id of VALID_HEROINES) {
    mergedBonds[id] = Math.max(local.heroineBonds[id] ?? 0, cloud.heroineBonds[id] ?? 0);
  }

  return {
    reputation: Math.max(local.reputation, cloud.reputation),
    activeArc: preferCloudFocus ? cloud.activeArc : local.activeArc,
    activeEpisodeId: preferCloudFocus ? cloud.activeEpisodeId : local.activeEpisodeId,
    unlockedEpisode: Math.max(local.unlockedEpisode, cloud.unlockedEpisode),
    completedEpisodeIds: unionSorted(local.completedEpisodeIds, cloud.completedEpisodeIds),
    completedHsk2EpisodeIds: unionSorted(local.completedHsk2EpisodeIds, cloud.completedHsk2EpisodeIds),
    completedHsk3EpisodeIds: unionSorted(local.completedHsk3EpisodeIds, cloud.completedHsk3EpisodeIds),
    completedHsk4EpisodeIds: unionSorted(local.completedHsk4EpisodeIds, cloud.completedHsk4EpisodeIds),
    completedHsk5EpisodeIds: unionSorted(local.completedHsk5EpisodeIds, cloud.completedHsk5EpisodeIds),
    completedHsk6EpisodeIds: unionSorted(local.completedHsk6EpisodeIds, cloud.completedHsk6EpisodeIds),
    masteredPhrases: mergedPhrases,
    teaMinutesElapsed: Math.max(local.teaMinutesElapsed, cloud.teaMinutesElapsed),
    activeHeroineId: preferCloudFocus ? cloud.activeHeroineId : local.activeHeroineId,
    heroineBonds: sanitizeBonds(mergedBonds),
    midtermPassed: Boolean(local.midtermPassed || cloud.midtermPassed),
    finalPassed: Boolean(local.finalPassed || cloud.finalPassed),
    hsk2Passed: Boolean(local.hsk2Passed || cloud.hsk2Passed),
    hsk3Passed: Boolean(local.hsk3Passed || cloud.hsk3Passed),
    hsk4Passed: Boolean(local.hsk4Passed || cloud.hsk4Passed),
    hsk5Passed: Boolean(local.hsk5Passed || cloud.hsk5Passed),
    hsk6Passed: Boolean(local.hsk6Passed || cloud.hsk6Passed),
  };
}

export function mergeSrsDecks(local: SrsDeckState, cloud: SrsDeckState): SrsDeckState {
  const merged: SrsDeckState = { ...cloud };
  for (const [id, localCard] of Object.entries(local)) {
    const cloudCard = merged[id];
    if (
      !cloudCard ||
      localCard.lastReviewedAt > cloudCard.lastReviewedAt ||
      (localCard.lastReviewedAt === cloudCard.lastReviewedAt &&
        localCard.repetitions > cloudCard.repetitions)
    ) {
      merged[id] = localCard;
    }
  }
  return merged;
}

export function mergeMistakeLists(local: MistakeRecord[], cloud: MistakeRecord[]): MistakeRecord[] {
  const map = new Map<string, MistakeRecord>();
  for (const item of cloud) {
    map.set(item.id, item);
  }
  for (const item of local) {
    const existing = map.get(item.id);
    if (!existing) {
      map.set(item.id, item);
    } else {
      map.set(item.id, {
        ...item,
        wrongCount: Math.max(existing.wrongCount, item.wrongCount),
      });
    }
  }
  return Array.from(map.values()).slice(0, 200);
}

export async function ensureCloudUserProfile(uid: string, displayName: string | null): Promise<void> {
  const path = `users/${uid}`;
  const cleanName = (displayName || 'Lý Triêu Tu').trim().slice(0, 80) || 'Lý Triêu Tu';
  const ref = doc(db, 'users', uid);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        ownerId: uid,
        displayName: cleanName,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else if (snap.data()?.displayName !== cleanName) {
      await updateDoc(ref, {
        displayName: cleanName,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function loadCloudProgress(uid: string): Promise<PersistedProgress | null> {
  const path = `users/${uid}/progress/main`;
  const ref = doc(db, 'users', uid, 'progress', 'main');
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    const data = snap.data();
    const activeArc = VALID_ARCS.includes(data.activeArc) ? data.activeArc : 'hsk1';
    const activeHeroineId = VALID_HEROINES.includes(data.activeHeroineId)
      ? data.activeHeroineId
      : 'shen_qingluan';

    return {
      reputation: Number.isFinite(Number(data.reputation)) ? Math.max(0, Number(data.reputation)) : 20,
      activeArc,
      activeEpisodeId:
        Number.isInteger(data.activeEpisodeId) && data.activeEpisodeId >= 1 && data.activeEpisodeId <= 72
          ? data.activeEpisodeId
          : 1,
      unlockedEpisode:
        Number.isInteger(data.unlockedEpisode) && data.unlockedEpisode >= 1 && data.unlockedEpisode <= 12
          ? data.unlockedEpisode
          : 12,
      completedEpisodeIds: sanitizeEpisodeList(data.completedEpisodeIds),
      completedHsk2EpisodeIds: sanitizeEpisodeList(data.completedHsk2EpisodeIds),
      completedHsk3EpisodeIds: sanitizeEpisodeList(data.completedHsk3EpisodeIds),
      completedHsk4EpisodeIds: sanitizeEpisodeList(data.completedHsk4EpisodeIds),
      completedHsk5EpisodeIds: sanitizeEpisodeList(data.completedHsk5EpisodeIds),
      completedHsk6EpisodeIds: sanitizeEpisodeList(data.completedHsk6EpisodeIds),
      masteredPhrases: Array.isArray(data.masteredPhrases)
        ? data.masteredPhrases.filter((x): x is string => typeof x === 'string').slice(-120)
        : [],
      teaMinutesElapsed: Number.isFinite(Number(data.teaMinutesElapsed))
        ? Math.min(20, Math.max(0, Number(data.teaMinutesElapsed)))
        : 0,
      activeHeroineId,
      heroineBonds: sanitizeBonds(
        typeof data.heroineBonds === 'object' && data.heroineBonds ? data.heroineBonds : DEFAULT_HEROINE_BONDS
      ),
      midtermPassed: Boolean(data.midtermPassed),
      finalPassed: Boolean(data.finalPassed),
      hsk2Passed: Boolean(data.hsk2Passed),
      hsk3Passed: Boolean(data.hsk3Passed),
      hsk4Passed: Boolean(data.hsk4Passed),
      hsk5Passed: Boolean(data.hsk5Passed),
      hsk6Passed: Boolean(data.hsk6Passed),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveCloudProgress(
  uid: string,
  progress: PersistedProgress,
  hasExistingCloudDoc: boolean
): Promise<void> {
  const path = `users/${uid}/progress/main`;
  const ref = doc(db, 'users', uid, 'progress', 'main');

  const mutableFields = {
    reputation: Math.min(1000000, Math.max(0, Math.round(progress.reputation))),
    activeArc: VALID_ARCS.includes(progress.activeArc) ? progress.activeArc : 'hsk1',
    activeEpisodeId: Math.min(72, Math.max(1, Math.trunc(progress.activeEpisodeId))),
    unlockedEpisode: Math.min(12, Math.max(1, Math.trunc(progress.unlockedEpisode))),
    completedEpisodeIds: sanitizeEpisodeList(progress.completedEpisodeIds),
    completedHsk2EpisodeIds: sanitizeEpisodeList(progress.completedHsk2EpisodeIds),
    completedHsk3EpisodeIds: sanitizeEpisodeList(progress.completedHsk3EpisodeIds),
    completedHsk4EpisodeIds: sanitizeEpisodeList(progress.completedHsk4EpisodeIds),
    completedHsk5EpisodeIds: sanitizeEpisodeList(progress.completedHsk5EpisodeIds),
    completedHsk6EpisodeIds: sanitizeEpisodeList(progress.completedHsk6EpisodeIds),
    masteredPhrases: progress.masteredPhrases.map((s) => s.slice(0, 150)).slice(-120),
    teaMinutesElapsed: Math.min(20, Math.max(0, Math.round(progress.teaMinutesElapsed))),
    activeHeroineId: VALID_HEROINES.includes(progress.activeHeroineId)
      ? progress.activeHeroineId
      : 'shen_qingluan',
    heroineBonds: sanitizeBonds(progress.heroineBonds),
    midtermPassed: Boolean(progress.midtermPassed),
    finalPassed: Boolean(progress.finalPassed),
    hsk2Passed: Boolean(progress.hsk2Passed),
    hsk3Passed: Boolean(progress.hsk3Passed),
    hsk4Passed: Boolean(progress.hsk4Passed),
    hsk5Passed: Boolean(progress.hsk5Passed),
    hsk6Passed: Boolean(progress.hsk6Passed),
    updatedAt: serverTimestamp(),
  };

  try {
    if (hasExistingCloudDoc) {
      await updateDoc(ref, mutableFields);
    } else {
      const existing = await getDoc(ref);
      if (existing.exists()) {
        await updateDoc(ref, mutableFields);
      } else {
        await setDoc(ref, {
          ownerId: uid,
          ...mutableFields,
          createdAt: serverTimestamp(),
        });
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function loadCloudSrsCards(uid: string): Promise<SrsDeckState> {
  const path = `users/${uid}/srsCards`;
  const colRef = collection(db, 'users', uid, 'srsCards');
  const result: SrsDeckState = {};
  try {
    let lastDoc: QueryDocumentSnapshot<DocumentData> | null = null;
    for (let page = 0; page < 4; page += 1) {
      const q: Query<DocumentData> = lastDoc
        ? query(
            colRef,
            where('ownerId', '==', uid),
            orderBy(documentId()),
            startAfter(lastDoc),
            limit(800)
          )
        : query(colRef, where('ownerId', '==', uid), orderBy(documentId()), limit(800));
      const snap: QuerySnapshot<DocumentData> = await getDocs(q);
      for (const docSnap of snap.docs) {
        const d = docSnap.data();
        if (typeof d.cardId === 'string' && d.cardId.length >= 3) {
          result[d.cardId] = {
            cardId: d.cardId,
            easeFactor: Math.max(1.3, Number(d.easeFactor) || 2.5),
            intervalDays: Math.max(0, Number(d.intervalDays) || 0),
            repetitions: Math.max(0, Math.trunc(Number(d.repetitions) || 0)),
            lapses: Math.max(0, Math.trunc(Number(d.lapses) || 0)),
            dueAt: Math.max(0, Number(d.dueAt) || 0),
            lastReviewedAt: Math.max(0, Number(d.lastReviewedAt) || 0),
          };
        }
      }
      if (snap.docs.length < 800) break;
      lastDoc = snap.docs[snap.docs.length - 1];
    }
    return result;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCloudSrsCard(
  uid: string,
  card: SrsCardState,
  knownExists = false
): Promise<void> {
  const docId = toSafeFirestoreDocId(card.cardId);
  const path = `users/${uid}/srsCards/${docId}`;
  const ref = doc(db, 'users', uid, 'srsCards', docId);
  const mutableFields = {
    easeFactor: Math.min(10, Math.max(1.3, Number(card.easeFactor.toFixed(2)))),
    intervalDays: Math.min(36500, Math.max(0, card.intervalDays)),
    repetitions: Math.min(10000, Math.max(0, Math.trunc(card.repetitions))),
    lapses: Math.min(10000, Math.max(0, Math.trunc(card.lapses))),
    dueAt: Math.max(0, Math.round(card.dueAt)),
    lastReviewedAt: Math.max(0, Math.round(card.lastReviewedAt)),
    updatedAt: serverTimestamp(),
  };

  try {
    if (knownExists) {
      await updateDoc(ref, mutableFields);
    } else {
      await setDoc(ref, {
        ownerId: uid,
        cardId: card.cardId.slice(0, 64),
        ...mutableFields,
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function loadCloudMistakes(uid: string): Promise<MistakeRecord[]> {
  const path = `users/${uid}/mistakes`;
  const colRef = collection(db, 'users', uid, 'mistakes');
  try {
    const q = query(colRef, where('ownerId', '==', uid), limit(200));
    const snap = await getDocs(q);
    const items: MistakeRecord[] = [];
    for (const docSnap of snap.docs) {
      const d = docSnap.data();
      const course = VALID_COURSES.includes(d.course) ? d.course : 'HSK 1';
      if (typeof d.mistakeId === 'string' && typeof d.prompt === 'string') {
        items.push({
          id: d.mistakeId,
          course,
          chapterId: Math.min(72, Math.max(1, Math.trunc(Number(d.chapterId) || 1))),
          chapterTitle: String(d.chapterTitle || 'Hồi học Trường An').slice(0, 160),
          prompt: d.prompt.slice(0, 320),
          wrongOption: String(d.wrongOption || '—').slice(0, 240),
          correctOption: String(d.correctOption || '—').slice(0, 240),
          hints: Array.isArray(d.hints)
            ? d.hints.filter((h): h is string => typeof h === 'string').slice(0, 10)
            : [],
          wrongCount: Math.max(1, Math.trunc(Number(d.wrongCount) || 1)),
        });
      }
    }
    return items;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCloudMistake(uid: string, mistake: MistakeRecord): Promise<void> {
  const docId = toSafeFirestoreDocId(mistake.id);
  const path = `users/${uid}/mistakes/${docId}`;
  const ref = doc(db, 'users', uid, 'mistakes', docId);
  const cleanFields = {
    course: VALID_COURSES.includes(mistake.course) ? mistake.course : 'HSK 1',
    chapterId: Math.min(72, Math.max(1, Math.trunc(mistake.chapterId))),
    chapterTitle: (mistake.chapterTitle || 'Hồi học Trường An').slice(0, 160),
    prompt: (mistake.prompt || '—').slice(0, 320),
    wrongOption: (mistake.wrongOption || '—').slice(0, 240),
    correctOption: (mistake.correctOption || '—').slice(0, 240),
    hints: mistake.hints.map((h) => h.slice(0, 150)).slice(0, 10),
    wrongCount: Math.min(10000, Math.max(1, Math.trunc(mistake.wrongCount))),
    updatedAt: serverTimestamp(),
  };

  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, cleanFields);
    } else {
      await setDoc(ref, {
        ownerId: uid,
        mistakeId: mistake.id.slice(0, 128),
        ...cleanFields,
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteCloudMistake(uid: string, mistakeId: string): Promise<void> {
  const docId = toSafeFirestoreDocId(mistakeId);
  const path = `users/${uid}/mistakes/${docId}`;
  const ref = doc(db, 'users', uid, 'mistakes', docId);
  try {
    await deleteDoc(ref);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
