import { CHAPTER_ONE_QUIZ, COMIC_SCENES, HSK1_EPISODES, VN_DIALOGUE_STEPS } from '../data/changanData';
import { HANZI_ORIGINS, type HanziOriginEntry } from '../data/hanziOrigins';
import {
  DEFAULT_HEROINE_BONDS,
  HEROINES,
  PROTAGONIST,
  type HeroineId,
} from '../data/heroinesData';
import { HSK2_EPISODES } from '../data/hsk2Data';
import { HSK3_EPISODES } from '../data/hsk3EpisodesData';
import { HSK4_EPISODES } from '../data/hsk4EpisodesData';
import { HSK5_EPISODES } from '../data/hsk5EpisodesData';
import { HSK6_EPISODES } from '../data/hsk6EpisodesData';

export function clampProgress(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function getSceneIndexFromProgress(progress: number, totalScenes = COMIC_SCENES.length): number {
  const clamped = clampProgress(progress);
  if (totalScenes <= 1) return 0;
  if (clamped >= 100) return totalScenes - 1;
  const bucket = 100 / totalScenes;
  return Math.min(totalScenes - 1, Math.floor(clamped / bucket));
}

export function getProgressForSceneIndex(sceneIndex: number, totalScenes = COMIC_SCENES.length): number {
  if (totalScenes <= 1) return 0;
  const safeIndex = Math.max(0, Math.min(totalScenes - 1, sceneIndex));
  return Math.round((safeIndex / totalScenes) * 100 + (100 / totalScenes) * 0.2);
}

export interface OfficialRankInfo {
  title: string;
  tier: string;
  nextRankTitle: string | null;
  nextThreshold: number | null;
}

export function getRankByReputation(reputation: number): OfficialRankInfo {
  if (reputation >= 950) {
    return {
      title: 'Thiên tử Đại Đường',
      tier: 'HSK 6',
      nextRankTitle: null,
      nextThreshold: null,
    };
  }
  if (reputation >= 650) {
    return {
      title: 'Cửu Ngũ Chí Tôn',
      tier: 'HSK 5',
      nextRankTitle: 'Thiên tử Đại Đường (HSK 6)',
      nextThreshold: 950,
    };
  }
  if (reputation >= 420) {
    return {
      title: 'Nhất phẩm Nhiếp chính',
      tier: 'HSK 4+',
      nextRankTitle: 'Cửu Ngũ Chí Tôn (HSK 5)',
      nextThreshold: 650,
    };
  }
  if (reputation >= 260) {
    return {
      title: 'Tam phẩm Thượng thư',
      tier: 'HSK 4',
      nextRankTitle: 'Nhất phẩm Nhiếp chính',
      nextThreshold: 420,
    };
  }
  if (reputation >= 160) {
    return {
      title: 'Ngũ phẩm Khâm sai',
      tier: 'HSK 3',
      nextRankTitle: 'Tam phẩm Thượng thư',
      nextThreshold: 260,
    };
  }
  if (reputation >= 100) {
    return {
      title: 'Thất phẩm Phán quan',
      tier: 'HSK 2',
      nextRankTitle: 'Ngũ phẩm Khâm sai',
      nextThreshold: 160,
    };
  }
  if (reputation >= 50) {
    return {
      title: 'Bát phẩm Thư lại',
      tier: 'HSK 1+',
      nextRankTitle: 'Thất phẩm Phán quan',
      nextThreshold: 100,
    };
  }
  return {
    title: 'Cửu phẩm Lục sự',
    tier: 'HSK 1',
    nextRankTitle: 'Bát phẩm Thư lại',
    nextThreshold: 50,
  };
}

export interface BondStageInfo {
  label: string;
  nextThreshold: number | null;
  unlockedHeartToHeart: boolean;
}

export function clampBond(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function getBondStage(bond: number): BondStageInfo {
  const safe = clampBond(bond);
  if (safe >= 90) {
    return { label: 'Sinh tử tương tùy', nextThreshold: null, unlockedHeartToHeart: true };
  }
  if (safe >= 60) {
    return { label: 'Tâm đầu ý hợp', nextThreshold: 90, unlockedHeartToHeart: true };
  }
  if (safe >= 30) {
    return { label: 'Tri âm', nextThreshold: 60, unlockedHeartToHeart: true };
  }
  return { label: 'Sơ kiến', nextThreshold: 30, unlockedHeartToHeart: false };
}

export function addHeroineBond(
  bonds: Record<HeroineId, number>,
  heroineId: HeroineId,
  delta: number
): Record<HeroineId, number> {
  const current = bonds[heroineId] ?? 0;
  return {
    ...bonds,
    [heroineId]: clampBond(current + delta),
  };
}

export type MilestoneExamKey = 'midterm' | 'final' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6';

export interface MilestoneExamReward {
  bonusReputation: number;
  badgeTitle: string;
  unlocksHsk2: boolean;
}

export function getMilestoneExamReward(exam: MilestoneExamKey): MilestoneExamReward {
  if (exam === 'hsk6') {
    return {
      bonusReputation: 300,
      badgeTitle: 'Thiên tử Đại Đường (Thông quan HSK 6 · 2.400 từ)',
      unlocksHsk2: true,
    };
  }
  if (exam === 'hsk5') {
    return {
      bonusReputation: 250,
      badgeTitle: 'Cửu Ngũ Chí Tôn (Thông quan HSK 5 · 1.800 từ)',
      unlocksHsk2: true,
    };
  }
  if (exam === 'hsk4') {
    return {
      bonusReputation: 200,
      badgeTitle: 'Nhất phẩm Nhiếp chính (Thông quan HSK 4 · 1.200 từ)',
      unlocksHsk2: true,
    };
  }
  if (exam === 'hsk3') {
    return {
      bonusReputation: 150,
      badgeTitle: 'Tam phẩm Thượng thư (Mở khóa Thiên 4 · HSK 4)',
      unlocksHsk2: true,
    };
  }
  if (exam === 'hsk2') {
    return {
      bonusReputation: 120,
      badgeTitle: 'Ngũ phẩm Khâm sai (Mở khóa Thiên 3 · HSK 3)',
      unlocksHsk2: true,
    };
  }
  if (exam === 'final') {
    return {
      bonusReputation: 100,
      badgeTitle: 'Thất phẩm Phán quan (Mở khóa Thiên 2 · HSK 2)',
      unlocksHsk2: true,
    };
  }
  return {
    bonusReputation: 50,
    badgeTitle: 'Lục Sự Thạo Việc',
    unlocksHsk2: false,
  };
}

export interface SocraticCheckResult {
  isCorrect: boolean;
  mood: 'praise' | 'thinking';
  hintLevel: 0 | 1 | 2;
  reputationDelta: number;
  revealAnswer: boolean;
}

export function evaluateSocraticAnswer(
  selectedIndex: number,
  correctIndex: number,
  previousWrongCount: number
): SocraticCheckResult {
  if (selectedIndex === correctIndex) {
    return {
      isCorrect: true,
      mood: 'praise',
      hintLevel: 0,
      reputationDelta: 20,
      revealAnswer: true,
    };
  }

  // Never spoil the answer immediately — provide progressive Step 1 -> Step 2 hints
  const nextHintLevel = previousWrongCount >= 1 ? 2 : 1;
  return {
    isCorrect: false,
    mood: 'thinking',
    hintLevel: nextHintLevel,
    reputationDelta: 0,
    revealAnswer: false,
  };
}

export interface QuizGradeResult {
  score: number;
  total: number;
  passed: boolean;
  unlockedChapterId: number | null;
  missedQuestionIds: string[];
}

export function gradeChapterQuiz(
  answers: Record<string, number>,
  questions = CHAPTER_ONE_QUIZ
): QuizGradeResult {
  let score = 0;
  const missedQuestionIds: string[] = [];

  for (const q of questions) {
    if (answers[q.id] === q.correctIndex) {
      score += 1;
    } else {
      missedQuestionIds.push(q.id);
    }
  }

  const total = questions.length;
  const passed = score >= Math.ceil(total * 0.66);

  return {
    score,
    total,
    passed,
    unlockedChapterId: passed ? 2 : null,
    missedQuestionIds,
  };
}

export function formatTeaTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function getNextVNIndex(
  currentIndex: number,
  direction: 'prev' | 'next',
  totalSteps = VN_DIALOGUE_STEPS.length
): number {
  const maxIndex = Math.max(0, totalSteps - 1);
  if (direction === 'prev') {
    return Math.max(0, currentIndex - 1);
  }
  return Math.min(maxIndex, currentIndex + 1);
}

export function getHanziOriginByText(text: string): HanziOriginEntry {
  const exact = HANZI_ORIGINS.find((item) => item.char === text || item.word === text);
  if (exact) return exact;
  const byChar = HANZI_ORIGINS.find((item) => text.includes(item.char));
  return byChar ?? HANZI_ORIGINS[0];
}

export function getNextOriginStage(current: 0 | 1 | 2, direction: 'prev' | 'next'): 0 | 1 | 2 {
  if (direction === 'prev') {
    return (current > 0 ? current - 1 : 0) as 0 | 1 | 2;
  }
  return (current < 2 ? current + 1 : 2) as 0 | 1 | 2;
}

export interface ProgressSnapshot {
  reputation: number;
  activeArc?: 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6';
  activeEpisodeId: number;
  unlockedEpisode: number;
  completedEpisodeIds?: number[];
  completedHsk2EpisodeIds?: number[];
  completedHsk3EpisodeIds?: number[];
  completedHsk4EpisodeIds?: number[];
  completedHsk5EpisodeIds?: number[];
  completedHsk6EpisodeIds?: number[];
  masteredPhrases: string[];
  teaMinutesElapsed: number;
  activeHeroineId?: HeroineId;
  heroineBonds?: Record<HeroineId, number>;
  midtermPassed?: boolean;
  finalPassed?: boolean;
  hsk2Passed?: boolean;
  hsk3Passed?: boolean;
  hsk4Passed?: boolean;
  hsk5Passed?: boolean;
  hsk6Passed?: boolean;
}

export function buildMarkdownSummary(state: ProgressSnapshot): string {
  const rank = getRankByReputation(state.reputation);
  const allEpisodes = [
    ...HSK1_EPISODES,
    ...HSK2_EPISODES,
    ...HSK3_EPISODES,
    ...HSK4_EPISODES,
    ...HSK5_EPISODES,
    ...HSK6_EPISODES,
  ];
  const currentEpisode =
    allEpisodes.find((ep) => ep.id === state.activeEpisodeId) ?? HSK1_EPISODES[0];
  const bonds = state.heroineBonds ?? DEFAULT_HEROINE_BONDS;
  const completedCount = state.completedEpisodeIds?.length ?? 0;
  const completedHsk2Count = state.completedHsk2EpisodeIds?.length ?? 0;
  const completedHsk3Count = state.completedHsk3EpisodeIds?.length ?? 0;
  const completedHsk4Count = state.completedHsk4EpisodeIds?.length ?? 0;
  const completedHsk5Count = state.completedHsk5EpisodeIds?.length ?? 0;
  const completedHsk6Count = state.completedHsk6EpisodeIds?.length ?? 0;

  const lines = [
    '# Tóm Tắt Tiến Độ — Trường An Phong Hoa Lục (HSK 1–6)',
    '',
    `- **Nhân vật chính:** ${PROTAGONIST.name} (${PROTAGONIST.hanzi} · Tự: ${PROTAGONIST.courtesyName}) — ${PROTAGONIST.title}`,
    `- **Phẩm hàm hiện tại:** **${rank.title}** (${rank.tier})`,
    `- **Điểm Danh vọng:** ${state.reputation} điểm`,
    `- **Đang học:** ${currentEpisode.title}`,
    `- **Lộ trình Thiên 1 (HSK 1):** Đã vượt thử thách ${completedCount}/${HSK1_EPISODES.length} hồi (mở ${state.unlockedEpisode}/${HSK1_EPISODES.length} hồi)`,
    `- **Lộ trình Thiên 2 (HSK 2 · Phủ Doãn Kỳ Án):** Đã vượt thử thách ${completedHsk2Count}/${HSK2_EPISODES.length} hồi`,
    `- **Lộ trình Thiên 3 (HSK 3 · Khâm Sai Tây Hành):** Đã vượt thử thách ${completedHsk3Count}/${HSK3_EPISODES.length} hồi (300 từ + 4 kỹ năng)`,
    `- **Lộ trình Thiên 4 (HSK 4 · Triều Đường Phong Vân):** Đã vượt thử thách ${completedHsk4Count}/${HSK4_EPISODES.length} hồi (600 từ mới · tích lũy 1.200 từ + 4 kỹ năng)`,
    `- **Lộ trình Thiên 5 (HSK 5 · Cửu Ngũ Chí Tôn):** Đã vượt thử thách ${completedHsk5Count}/${HSK5_EPISODES.length} hồi (600 từ mới · tích lũy 1.800 từ + 4 kỹ năng)`,
    `- **Lộ trình Thiên 6 (HSK 6 · Thịnh Thế Trường An):** Đã vượt thử thách ${completedHsk6Count}/${HSK6_EPISODES.length} hồi (600 từ mới · tích lũy 2.400 từ + 4 kỹ năng)`,
    `- **Khảo hạch Giữa kỳ (Sau Hồi 6):** ${state.midtermPassed ? 'Đã đỗ · Danh hiệu Lục Sự Thạo Việc (+50 đ)' : 'Chưa hoàn thành'}`,
    `- **Đại khảo Cuối kỳ (Sau Hồi 12):** ${state.finalPassed ? 'Đã đỗ · Thất phẩm Phán quan & Mở Thiên 2 (+100 đ)' : 'Chưa hoàn thành'}`,
    `- **Khảo hạch Phủ Doãn Kỳ Án (HSK 2):** ${state.hsk2Passed ? 'Đã đỗ · Ngũ phẩm Khâm sai & Mở Thiên 3 (+120 đ)' : 'Đang tiến hành'}`,
    `- **Khảo hạch Khâm Sai Tây Hành (HSK 3):** ${state.hsk3Passed ? 'Đã đỗ · Tam phẩm Thượng thư & Mở Thiên 4 (+150 đ)' : 'Đang tiến hành'}`,
    `- **Đại khảo Triều Đường Phong Vân (HSK 4):** ${state.hsk4Passed ? 'Đã đỗ · Nhất phẩm Nhiếp chính · Thông quan 1.200 từ (+200 đ)' : 'Đang tiến hành'}`,
    `- **Đại khảo Cửu Ngũ Chí Tôn (HSK 5):** ${state.hsk5Passed ? 'Đã đỗ · Cửu Ngũ Chí Tôn · Thông quan 1.800 từ (+250 đ)' : 'Đang tiến hành'}`,
    `- **Đại khảo Thiên Tử Đại Đường (HSK 6):** ${state.hsk6Passed ? 'Đã đỗ · Thiên tử Đại Đường · Thông quan 2.400 từ (+300 đ)' : 'Đang tiến hành'}`,
    `- **Bếp Trà 20 Phút:** Đã học ${state.teaMinutesElapsed}/20 phút hôm nay`,
    '',
    '## Hồng Nhan Các — Thanh Tâm Ý (Ngũ Mỹ Nhân)',
    ...HEROINES.map((h) => {
      const value = bonds[h.id] ?? h.defaultBond;
      const stage = getBondStage(value);
      return `- **${h.name} (${h.hanzi})** · ${h.role}: ${value}/100 (${stage.label})`;
    }),
    '',
    '## Cụm Từ Đã Ôn Luyện',
    ...(state.masteredPhrases.length > 0
      ? state.masteredPhrases.map((p) => `- ${p}`)
      : ['- 你好 (nǐ hǎo) — Xin chào']),
    '',
    '## Trọng Tâm Hồi Hiện Tại',
    `- **Ngữ pháp:** ${currentEpisode.grammarFocus}`,
    `- **Từ vựng cốt lõi:** ${currentEpisode.vocabFocus}`,
    '',
    '_Xuất tự động từ ứng dụng học tiếng Trung Trường An Phong Hoa Lục._',
  ];

  return lines.join('\n');
}
