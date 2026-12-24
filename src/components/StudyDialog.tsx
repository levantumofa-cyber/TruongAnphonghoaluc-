import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface StudyDialogProps {
  title: string;
  testId: string;
  onClose: () => void;
  children: ReactNode;
  /** Stays visible under the scrolling content. */
  footer?: ReactNode;
}

/** Parchment window shared by the study tools. Mount it to open it. */
export default function StudyDialog({ title, testId, onClose, children, footer }: StudyDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      data-testid={testId}
      aria-labelledby={titleId}
      onClose={onClose}
      className="ta-native-dialog m-auto w-[calc(100%-1.5rem)] max-w-2xl overflow-hidden rounded-2xl border-2 border-[#C88A2E]/75 bg-[#FAF3E3] p-0 text-[#1F120A] shadow-2xl"
    >
      <div className="flex max-h-[88dvh] flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-[#3B2416]/15 bg-[#F3E5CA]/85 py-2 pl-5 pr-3">
          <h1 id={titleId} className="font-display text-lg font-bold leading-tight text-[#8E2323]">
            {title}
          </h1>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={`Đóng ${title}`}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg hover:bg-[#EFE0C2]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && <div className="border-t border-[#3B2416]/15 bg-[#FFF8EB] px-3 py-2.5 sm:px-5">{footer}</div>}
      </div>
    </dialog>
  );
}
