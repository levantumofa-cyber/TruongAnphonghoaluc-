import { X } from 'lucide-react';
import ThuDongAvatar from './ThuDongAvatar';

/** Shown above the lesson once a week, when last week has something to look back on. */
export default function WeeklyReportInvite({ onOpen, onClose }: { onOpen: () => void; onClose: () => void }) {
  return (
    <aside
      data-testid="weekly-report-invite"
      aria-label="Báo cáo tuần"
      className="mx-auto mb-3 flex max-w-[1360px] items-center gap-2.5 rounded-xl border-2 border-[#C88A2E]/70 bg-[#FFF8EB] p-2 sm:gap-3 sm:px-3 min-[1700px]:max-w-[1760px] min-[2200px]:max-w-[2240px]"
    >
      <ThuDongAvatar pose="khen" className="hidden h-11 w-11 rounded-full border-2 border-[#C88A2E] bg-[#F6E3B8] min-[400px]:block" />
      <p className="min-w-0 flex-1 text-sm leading-snug">
        <strong>Tuần trước bạn học thế nào?</strong>{' '}
        <span className="hidden text-[#4A301F] sm:inline">Xem số liệu và để thầy AI gợi ý ba việc cho tuần này.</span>
      </p>
      <button
        type="button"
        data-testid="weekly-report-invite-open"
        onClick={onOpen}
        className="min-h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-[#A33325] px-3 text-sm font-bold text-[#FFFDF8] hover:bg-[#8E2323] sm:px-4"
      >
        Xem báo cáo
      </button>
      <button
        type="button"
        onClick={onClose}
        aria-label="Đóng lời nhắc báo cáo tuần"
        className="-ml-1.5 inline-flex h-11 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#5C3A21] hover:bg-[#F3E5CA]"
      >
        <X className="h-4 w-4" />
      </button>
    </aside>
  );
}
