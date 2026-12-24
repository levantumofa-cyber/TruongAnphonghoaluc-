import { addDays, dayKey, getWeekSummary, weekStart, type WeekSummary } from './activityLog';

export type ReportAction = 'lesson' | 'flashcards' | 'story' | 'shadowing' | 'journal' | 'mistakes';

export interface ReportText {
  headlineVi: string;
  summaryVi: string;
  strengthsVi: string[];
  improveVi: string[];
  plan: { titleVi: string; detailVi: string; action: ReportAction }[];
}

export interface SavedReport extends ReportText {
  /** Monday of the week, YYYY-MM-DD. */
  week: string;
  createdAt: string;
}

const REPORTS_KEY = 'truong_an_weekly_reports_v1';
const INVITE_KEY = 'truong_an_weekly_invite_closed_v1';
const MAX_REPORTS = 12;

export function loadReports(): SavedReport[] {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(REPORTS_KEY) ?? '[]') as SavedReport[];
    return Array.isArray(parsed) ? parsed.filter((r) => r?.week && r.summaryVi && Array.isArray(r.plan)) : [];
  } catch {
    return [];
  }
}

export function saveReport(report: SavedReport): SavedReport[] {
  const next = [report, ...loadReports().filter((r) => r.week !== report.week)]
    .sort((a, b) => b.week.localeCompare(a.week))
    .slice(0, MAX_REPORTS);
  try {
    window.localStorage.setItem(REPORTS_KEY, JSON.stringify(next));
  } catch {
    // Private mode: the report is shown now but not kept.
  }
  return next;
}

export interface ReportWeeks {
  current: WeekSummary;
  last: WeekSummary;
  beforeLast: WeekSummary;
}

export function getReportWeeks(now = new Date()): ReportWeeks {
  const monday = weekStart(now);
  return {
    current: getWeekSummary(monday),
    last: getWeekSummary(addDays(monday, -7)),
    beforeLast: getWeekSummary(addDays(monday, -14)),
  };
}

/** Once a week: last week had some study in it and its report has not been written or waved away. */
export function shouldInviteToReport(now = new Date()): boolean {
  const { last } = getReportWeeks(now);
  if (last.activeDays === 0 || loadReports().some((r) => r.week === last.start && new Date(r.createdAt) >= weekStart(now))) return false;
  try {
    return window.localStorage.getItem(INVITE_KEY) !== last.start;
  } catch {
    return false;
  }
}

export function closeReportInvite(now = new Date()): void {
  try {
    window.localStorage.setItem(INVITE_KEY, dayKey(addDays(weekStart(now), -7)));
  } catch {
    // Private mode: the invitation stays closed for this visit only.
  }
}
