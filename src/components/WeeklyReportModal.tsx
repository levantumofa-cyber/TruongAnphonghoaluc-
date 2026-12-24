import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Loader2, RotateCcw, Sparkles } from 'lucide-react';
import { addDays, type WeekSummary } from '../utils/activityLog';
import { readApiJson } from '../utils/apiJson';
import { loadSrsState } from '../utils/srsEngine';
import type { MistakeRecord } from '../utils/studioEngine';
import { getReportWeeks, loadReports, saveReport, type ReportAction, type ReportText } from '../utils/weeklyReport';
import StudyDialog from './StudyDialog';
import ThuDongAvatar from './ThuDongAvatar';

interface WeeklyReportModalProps {
  initialWeek: 'current' | 'last';
  hskLevel: number;
  episodeTitle: string;
  mistakes: MistakeRecord[];
  onClose: () => void;
  onAction: (action: ReportAction) => void;
}

const DAY_NAMES = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const CHART_HEIGHT = 96;

function parseDay(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function shortDate(date: Date): string {
  return `${date.getDate()}/${date.getMonth() + 1}`;
}

function toStats(week: WeekSummary) {
  const { minutes, reviews, episodes, mistakes, journal, stories, shadowing } = week.total;
  return { activeDays: week.activeDays, minutes, reviews, episodes, mistakes, journal, stories, shadowing, pronAverage: week.pronAverage };
}

function compare(now: number, before: number | null): string {
  if (before === null) return '';
  if (now === before) return 'bằng tuần trước đó';
  return now > before ? `hơn tuần trước đó ${now - before}` : `kém tuần trước đó ${before - now}`;
}

/** 周报 weekly report: numbers counted on this device, with a comment and a plan by the AI. */
export default function WeeklyReportModal({ initialWeek, hskLevel, episodeTitle, mistakes, onClose, onAction }: WeeklyReportModalProps) {
  const [weeks] = useState(() => getReportWeeks());
  const [which, setWhich] = useState(initialWeek);
  const [reports, setReports] = useState(() => loadReports());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const week = weeks[which];
  const before = which === 'current' ? weeks.last : weeks.beforeLast;
  const previous = before.activeDays > 0 ? before : null;
  const report = reports.find((r) => r.week === week.start);
  const start = parseDay(week.start);
  // A comment written before the week ended doesn't cover its last days.
  const partial = report && which === 'last' && new Date(report.createdAt) < addDays(start, 7);

  const write = async () => {
    setLoading(true);
    setError('');
    try {
      const now = Date.now();
      const res = await fetch('/api/ai/weekly-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          hskLevel,
          episodeTitle,
          weekFinished: which === 'last',
          week: toStats(week),
          previous: previous && toStats(previous),
          dueCards: Object.values(loadSrsState()).filter((c) => c.dueAt <= now).length,
          topMistakes: [...mistakes]
            .sort((a, b) => b.wrongCount - a.wrongCount)
            .slice(0, 5)
            .map((m) => m.prompt),
        }),
      });
      const data = await readApiJson<ReportText>(res);
      if (!res.ok) throw new Error(data.error || 'AI chưa viết được báo cáo. Vui lòng thử lại.');
      const next = saveReport({ ...data, week: week.start, createdAt: new Date().toISOString() });
      if (alive.current) setReports(next);
    } catch (err: unknown) {
      if (alive.current) setError(err instanceof Error ? err.message : 'AI chưa viết được báo cáo. Vui lòng thử lại.');
    } finally {
      if (alive.current) setLoading(false);
    }
  };

  const facts = [
    { label: 'Thẻ đã ôn', value: week.total.reviews },
    { label: 'Hồi học xong', value: week.total.episodes },
    { label: 'Truyện đã đọc', value: week.total.stories },
    { label: 'Cảnh đã nhại', value: week.total.shadowing },
    { label: 'Bài nhật ký', value: week.total.journal },
    { label: 'Điểm phát âm', value: week.pronAverage ?? 'Chưa có' },
  ];

  return (
    <StudyDialog title="Báo cáo tuần" testId="weekly-report-dialog" onClose={onClose}>
      <div className="grid grid-cols-2 gap-2">
        {(['last', 'current'] as const).map((key) => {
          const from = parseDay(weeks[key].start);
          return (
            <button
              key={key}
              type="button"
              data-testid={`weekly-report-${key}`}
              aria-pressed={which === key}
              disabled={loading}
              onClick={() => {
                setWhich(key);
                setError('');
              }}
              className={`min-h-12 cursor-pointer rounded-lg border-2 px-3 text-sm font-bold ${which === key ? 'border-[#8E2323] bg-[#FFF3D6]' : 'border-[#B87D28]/40 bg-[#FFFDF8] hover:bg-[#F8ECD2]'}`}
            >
              {key === 'last' ? 'Tuần trước' : 'Tuần này'}
              <span className="block text-[13px] font-normal text-[#5C3D24]">
                {shortDate(from)} – {shortDate(addDays(from, 6))}
              </span>
            </button>
          );
        })}
      </div>

      {week.activeDays === 0 ? (
        <div data-testid="weekly-report-empty" className="mt-5 flex items-center gap-4 pb-2">
          <ThuDongAvatar pose="nhac" crop="nguoi" className="h-28 w-24" />
          <p className="text-[15px] leading-relaxed">
            {which === 'last'
              ? 'Chưa có số liệu của tuần trước. App bắt đầu ghi từ lần đầu bạn mở bản có báo cáo tuần.'
              : 'Tuần này chưa có buổi học nào được ghi. Học vài phút rồi quay lại xem nhé.'}
          </p>
        </div>
      ) : (
        <>
          <div className="mt-5 flex flex-wrap items-end gap-x-6 gap-y-1">
            <p data-testid="weekly-report-minutes">
              <strong className="font-display text-4xl leading-none text-[#8E2323]">{week.total.minutes}</strong>{' '}
              <span className="text-[15px]">phút học</span>
            </p>
            <p className="text-[15px]">
              <strong>{week.activeDays}/7 ngày</strong> có học
            </p>
            {previous && which === 'last' && (
              <p className="text-sm text-[#5C3D24]">Số phút {compare(week.total.minutes, previous.total.minutes)}</p>
            )}
          </div>

          <MinutesChart week={week} />

          <dl className="mt-4 grid grid-cols-3 gap-x-3 gap-y-3 border-y border-[#C88A2E]/35 py-3">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-[13px] text-[#5C3D24]">{f.label}</dt>
                <dd className="text-lg font-bold leading-tight">{f.value}</dd>
              </div>
            ))}
          </dl>

          {report ? (
            <div data-testid="weekly-report-text" className="mt-4 space-y-3 text-[15px] leading-relaxed">
              {report.headlineVi && <h2 className="font-display text-xl font-bold leading-snug text-balance">{report.headlineVi}</h2>}
              <p>{report.summaryVi}</p>
              {report.strengthsVi.length > 0 && <Notes title="Làm tốt" items={report.strengthsVi} />}
              {report.improveVi.length > 0 && <Notes title="Nên chỉnh" items={report.improveVi} />}
              {report.plan.length > 0 && (
                <section>
                  <h3 className="font-bold text-[#8E2323]">{which === 'last' ? 'Ba việc cho tuần này' : 'Việc nên làm tiếp'}</h3>
                  <ol className="mt-1.5 space-y-2">
                    {report.plan.map((item, i) => (
                      <li key={i}>
                        <button
                          type="button"
                          data-testid={`weekly-plan-${item.action}`}
                          onClick={() => onAction(item.action)}
                          className="flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-xl border-2 border-[#B87D28]/40 bg-[#FFFDF8] px-4 py-2 text-left hover:border-[#8E2323] hover:bg-[#FFF3D6]"
                        >
                          <span className="min-w-0 flex-1">
                            <span className="block font-bold">{item.titleVi}</span>
                            <span className="block text-sm text-[#4A301F]">{item.detailVi}</span>
                          </span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[#8E2323]" />
                        </button>
                      </li>
                    ))}
                  </ol>
                </section>
              )}
              {(which === 'current' || partial) && (
                <button
                  type="button"
                  data-testid="weekly-report-rewrite"
                  disabled={loading}
                  onClick={() => void write()}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-sm font-bold text-[#5C3D24] hover:bg-[#EFE0C2] disabled:opacity-60"
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RotateCcw className="h-4 w-4" />}
                  {partial ? 'Viết lại cho cả tuần' : 'Viết lại theo số liệu mới'}
                </button>
              )}
            </div>
          ) : (
            <button
              type="button"
              data-testid="weekly-report-write"
              disabled={loading}
              onClick={() => void write()}
              className="mt-4 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#A33325] px-4 text-base font-bold text-[#FFFDF8] hover:bg-[#8E2323] disabled:cursor-wait disabled:opacity-60"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {loading ? 'Thầy AI đang viết…' : 'Nhờ thầy AI nhận xét'}
            </button>
          )}
          {error && (
            <p role="alert" className="mt-3 text-sm font-semibold text-[#A33325]">
              {error}
            </p>
          )}
        </>
      )}
      <p className="mt-4 text-[13px] leading-relaxed text-[#6B4C35]">Số liệu được đếm trên máy này, chưa gộp với máy khác.</p>
    </StudyDialog>
  );
}

function Notes({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h3 className="font-bold text-[#8E2323]">{title}</h3>
      {items.map((item) => (
        <p key={item}>{item}</p>
      ))}
    </section>
  );
}

function MinutesChart({ week }: { week: WeekSummary }) {
  const max = Math.max(...week.days.map((d) => d.minutes), 1);
  return (
    <figure className="mt-4">
      <figcaption className="text-[13px] text-[#5C3D24]">Số phút học mỗi ngày</figcaption>
      <ul className="mt-1 grid grid-cols-7">
        {week.days.map((day, i) => (
          <li key={i} className="group text-center" title={`${DAY_NAMES[i]}: ${day.minutes} phút, ôn ${day.reviews} thẻ, xong ${day.episodes} hồi`}>
            <div className="flex flex-col items-center justify-end border-b border-[#3B2416]/30" style={{ height: CHART_HEIGHT + 22 }}>
              <span className={`text-[13px] ${day.minutes > 0 ? 'font-bold' : 'text-[#6B4C35]'}`}>{day.minutes}</span>
              {day.minutes > 0 && (
                <span
                  className="w-6 rounded-t bg-[#A33325] group-hover:bg-[#7D1F1A]"
                  style={{ height: Math.max(3, Math.round((day.minutes / max) * CHART_HEIGHT)) }}
                />
              )}
            </div>
            <span className="text-[13px] text-[#5C3D24]">{DAY_NAMES[i]}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
