import { useEffect, useState, type ReactNode } from 'react';
import ThuDongAvatar, { type ThuDongPose } from './ThuDongAvatar';
import { loadSrsState } from '../utils/srsEngine';
import type { MistakeRecord } from '../utils/studioEngine';

interface ThuDongGuideProps {
  course: MistakeRecord['course'];
  mistakes: MistakeRecord[];
  episodeCompleted: boolean;
  nextEpisodeTitle: string | null;
  defaultTip: ReactNode;
  onReviewMistakes: () => void;
  onOpenSrs?: () => void;
  onNextEpisode?: () => void;
}

function countDueSrs(): number {
  try {
    const now = Date.now();
    return Object.values(loadSrsState()).filter((c) => c.dueAt <= now).length;
  } catch {
    return 0;
  }
}

/**
 * 书童 "Thư đồng": picks the single most useful next action from the learner's own data
 * (recent mistakes → due SRS cards → next episode → default tip).
 */
export default function ThuDongGuide({
  course,
  mistakes,
  episodeCompleted,
  nextEpisodeTitle,
  defaultTip,
  onReviewMistakes,
  onOpenSrs,
  onNextEpisode,
}: ThuDongGuideProps) {
  const [srsDue, setSrsDue] = useState(0);
  useEffect(() => {
    setSrsDue(countDueSrs());
    const onFocus = () => setSrsDue(countDueSrs());
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, []);

  const courseMistakes = mistakes
    .filter((m) => m.course === course)
    .sort((a, b) => b.wrongCount - a.wrongCount);
  const weakWords = Array.from(new Set(courseMistakes.map((m) => m.correctOption))).slice(0, 3);

  let line: ReactNode = defaultTip;
  let pose: ThuDongPose = 'vui';
  let action: { label: string; onClick: () => void } | null = null;

  if (courseMistakes.length > 0) {
    pose = 'nhac';
    line = (
      <>
        Con hay nhầm <strong className="text-[#8E2323]">{courseMistakes.length} câu</strong>
        {weakWords.length > 0 && (
          <>
            {' '}
            như{' '}
            {weakWords.map((w, i) => (
              <span
                key={w}
                className="mx-0.5 inline-block rounded-md border border-[#C88A2E]/50 bg-[#FFF3D6] px-1.5 font-hanzi text-[#1F120A]"
              >
                {w}
              </span>
            ))}
          </>
        )}
        . Ôn lại vài phút trước khi học tiếp sẽ nhớ lâu hơn.
      </>
    );
    action = { label: 'Ôn lỗi ngay', onClick: onReviewMistakes };
  } else if (srsDue > 0 && onOpenSrs) {
    pose = 'nhac';
    line = (
      <>
        Có <strong className="text-[#8E2323]">{srsDue} thẻ nhớ</strong> đến hạn ôn hôm nay. Ôn đúng hạn giúp
        từ vựng không bị rơi rụng.
      </>
    );
    action = { label: 'Ôn thẻ đến hạn', onClick: onOpenSrs };
  } else if (episodeCompleted && nextEpisodeTitle && onNextEpisode) {
    pose = 'khen';
    line = (
      <>
        Hồi này đã xong. Sẵn sàng sang <strong className="text-[#8E2323]">{nextEpisodeTitle}</strong>?
      </>
    );
    action = { label: 'Sang hồi kế', onClick: onNextEpisode };
  }

  return (
    <div data-testid="thu-dong-guide" className="flex min-w-0 flex-1 items-center gap-3">
      <ThuDongAvatar
        pose={pose}
        className="h-14 w-14 rounded-full border-2 border-[#C88A2E] bg-[#F6E3B8] shadow-[0_2px_6px_rgba(59,36,22,0.3)]"
      />
      <p className="min-w-0 text-xs sm:text-sm text-[#4A301F]">
        <strong className="text-[#1F120A]">Thư đồng nhắc:</strong> {line}
      </p>
      {action && (
        <button
          type="button"
          data-testid="thu-dong-action"
          onClick={action.onClick}
          className="shrink-0 rounded-full border border-[#8E2323]/60 bg-[#FFF3D6] px-3 py-1.5 text-xs font-bold text-[#8E2323] hover:bg-[#8E2323] hover:text-[#FFF3D6] transition-colors cursor-pointer"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
