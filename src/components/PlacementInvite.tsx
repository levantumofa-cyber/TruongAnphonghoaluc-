import { X } from 'lucide-react';
import ThuDongAvatar from './ThuDongAvatar';

/** Shown above the lesson to learners who have not finished any episode yet. */
export default function PlacementInvite({ onStart, onClose }: { onStart: () => void; onClose: () => void }) {
  return (
    <aside
      data-testid="placement-invite"
      aria-label="Bài kiểm tra đầu vào"
      className="mx-auto mb-3 flex max-w-[1360px] items-center gap-2.5 rounded-xl border-2 border-[#C88A2E]/70 bg-[#FFF8EB] p-2 sm:gap-3 sm:px-3 min-[1700px]:max-w-[1760px] min-[2200px]:max-w-[2240px]"
    >
      <ThuDongAvatar pose="vui" className="hidden h-11 w-11 rounded-full border-2 border-[#C88A2E] bg-[#F6E3B8] min-[400px]:block" />
      <p className="min-w-0 flex-1 text-sm leading-snug">
        <strong>Đã biết chút tiếng Trung?</strong>{' '}
        <span className="text-[#4A301F]">
          <span className="hidden sm:inline">Làm bài ngắn để biết nên học từ HSK mấy, khỏi phải bắt đầu lại từ đầu.</span>
          <span className="sm:hidden">Xem nên học từ HSK mấy.</span>
        </span>
      </p>
      <button
        type="button"
        data-testid="placement-invite-start"
        onClick={onStart}
        className="min-h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-[#A33325] px-3 text-sm font-bold text-[#FFFDF8] hover:bg-[#8E2323] sm:px-4"
      >
        Kiểm tra
      </button>
      <button
        type="button"
        onClick={onClose}
        aria-label="Đóng lời mời kiểm tra đầu vào"
        className="-ml-1.5 inline-flex h-11 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#5C3A21] hover:bg-[#F3E5CA]"
      >
        <X className="h-4 w-4" />
      </button>
    </aside>
  );
}
