/**
 * What the learner did each day, kept on this device. The weekly report reads it;
 * nothing else in the app depends on it.
 */
export const ACTIVITY_KINDS = [
  'minutes',
  'reviews',
  'episodes',
  'mistakes',
  'journal',
  'stories',
  'shadowing',
] as const;
export type ActivityKind = (typeof ACTIVITY_KINDS)[number];

export type DayActivity = Record<ActivityKind, number> & { pronCount: number; pronSum: number };
type ActivityStore = Record<string, Partial<DayActivity>>;

const STORAGE_KEY = 'truong_an_activity_v1';
const KEEP_DAYS = 90;

/** Local calendar day as YYYY-MM-DD. */
export function dayKey(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

/** Monday 00:00 of the week that contains the date. */
export function weekStart(date: Date): Date {
  return addDays(date, -((date.getDay() + 6) % 7));
}

function load(): ActivityStore {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}') as unknown;
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed as ActivityStore) : {};
  } catch {
    return {};
  }
}

function add(changes: Partial<DayActivity>, now: Date): void {
  try {
    const store = load();
    const key = dayKey(now);
    const day = { ...store[key] };
    for (const [kind, amount] of Object.entries(changes) as [keyof DayActivity, number][]) {
      day[kind] = (Number(day[kind]) || 0) + amount;
    }
    store[key] = day;
    const oldest = dayKey(addDays(now, -KEEP_DAYS));
    const kept = Object.fromEntries(Object.entries(store).filter(([k]) => k >= oldest));
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(kept));
  } catch {
    // Private mode or full storage: the lesson goes on, the report just has less to show.
  }
}

export function logActivity(kind: ActivityKind, amount = 1, now = new Date()): void {
  add({ [kind]: amount }, now);
}

export function logPronunciation(score: number, now = new Date()): void {
  if (Number.isFinite(score)) add({ pronCount: 1, pronSum: score }, now);
}

export interface WeekSummary {
  start: string;
  /** Monday to Sunday. */
  days: DayActivity[];
  total: DayActivity;
  activeDays: number;
  /** Average score of the lines read aloud, or null when none were graded. */
  pronAverage: number | null;
}

function emptyDay(): DayActivity {
  return { minutes: 0, reviews: 0, episodes: 0, mistakes: 0, journal: 0, stories: 0, shadowing: 0, pronCount: 0, pronSum: 0 };
}

export function getWeekSummary(start: Date): WeekSummary {
  const store = load();
  const days = Array.from({ length: 7 }, (_, i) => {
    const day = emptyDay();
    const saved = store[dayKey(addDays(start, i))] ?? {};
    for (const kind of Object.keys(day) as (keyof DayActivity)[]) {
      const value = Number(saved[kind]);
      if (Number.isFinite(value) && value > 0) day[kind] = value;
    }
    return day;
  });
  const total = emptyDay();
  for (const day of days) for (const kind of Object.keys(total) as (keyof DayActivity)[]) total[kind] += day[kind];
  return {
    start: dayKey(start),
    days,
    total,
    activeDays: days.filter((day) => Object.values(day).some((v) => v > 0)).length,
    pronAverage: total.pronCount > 0 ? Math.round(total.pronSum / total.pronCount) : null,
  };
}
