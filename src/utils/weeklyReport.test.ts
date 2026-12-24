import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { cleanWeeklyReport, validateWeeklyReportPayload } from '../../server/geminiWeeklyReport.ts';
import { dayKey, logActivity, logPronunciation, weekStart } from './activityLog';
import { closeReportInvite, getReportWeeks, saveReport, shouldInviteToReport } from './weeklyReport';

const store = new Map<string, string>();
(globalThis as { window?: unknown }).window = {
  localStorage: {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
  },
};
beforeEach(() => store.clear());

const text = { headlineVi: 'x', summaryVi: 'y', strengthsVi: [], improveVi: [], plan: [] };
const at = (day: number, hour = 12) => new Date(2026, 11, day, hour);

test('weeks run from Monday to Sunday in local time, across a new year', () => {
  assert.equal(dayKey(weekStart(at(21))), '2026-12-21');
  assert.equal(dayKey(weekStart(at(27, 23))), '2026-12-21');
  assert.equal(dayKey(weekStart(new Date(2027, 0, 2))), '2026-12-28');
});

test('activity is summed per day and per week', () => {
  logActivity('minutes', 5, at(21));
  logActivity('minutes', 7, at(21));
  logActivity('reviews', 3, at(23));
  logPronunciation(80, at(23));
  logPronunciation(91, at(23));
  logActivity('minutes', 60, at(20));
  const { current, last } = getReportWeeks(at(24));
  assert.equal(current.days[0].minutes, 12);
  assert.equal(current.total.reviews, 3);
  assert.equal(current.activeDays, 2);
  assert.equal(current.pronAverage, 86);
  assert.equal(last.total.minutes, 60, 'Sunday belongs to the week before');
  assert.equal(last.pronAverage, null);
});

test('old days are dropped from storage', () => {
  logActivity('minutes', 1, new Date(2026, 5, 1));
  logActivity('minutes', 1, at(24));
  assert.deepEqual(Object.keys(JSON.parse(store.get('truong_an_activity_v1')!)), ['2026-12-24']);
});

test('the invitation comes once a week and only after a week with study', () => {
  assert.equal(shouldInviteToReport(at(24)), false);
  logActivity('minutes', 10, at(16));
  assert.equal(shouldInviteToReport(at(18)), false, 'the week is not over');
  assert.equal(shouldInviteToReport(at(21)), true);
  saveReport({ ...text, week: '2026-12-14', createdAt: at(17).toISOString() });
  assert.equal(shouldInviteToReport(at(21)), true, 'a midweek report does not replace the full one');
  saveReport({ ...text, week: '2026-12-14', createdAt: at(21).toISOString() });
  assert.equal(shouldInviteToReport(at(22)), false);
  store.delete('truong_an_weekly_reports_v1');
  closeReportInvite(at(22));
  assert.equal(shouldInviteToReport(at(23)), false);
});

test('report requests need study data and are clamped', () => {
  assert.equal(validateWeeklyReportPayload({ week: { activeDays: 0 } }).ok, false);
  const ok = validateWeeklyReportPayload({ hskLevel: 3, week: { activeDays: 99, minutes: -4, reviews: '12', pronAverage: null }, previous: null });
  assert.ok(ok.ok);
  if (ok.ok) {
    assert.deepEqual([ok.data.week.activeDays, ok.data.week.minutes, ok.data.week.reviews, ok.data.week.pronAverage], [7, 0, 12, null]);
    assert.equal(ok.data.previous, null);
  }
});

test('plan items the app cannot open are dropped', () => {
  const report = cleanWeeklyReport({ ...text, plan: [{ titleVi: 'a', detailVi: 'b', action: 'story' }, { titleVi: 'c', detailVi: 'd', action: 'buy' }] });
  assert.deepEqual(report.plan.map((p) => p.action), ['story']);
  assert.throws(() => cleanWeeklyReport({}));
});
