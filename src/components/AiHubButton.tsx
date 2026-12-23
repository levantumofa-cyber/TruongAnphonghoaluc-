import { useEffect, useRef, useState } from 'react';
import { Sparkles, X } from 'lucide-react';

export interface AiHubItem {
  key: string;
  glyph: string;
  label: string;
  hint: string;
  onClick: () => void;
}

export interface AiHubGroup {
  title: string;
  items: AiHubItem[];
}

/**
 * 书童 AI — one fixed entry point that gathers the app's AI tools by what the
 * learner wants to do (speak, write, review, explore). On phones it opens as a
 * bottom sheet; on wider screens as a panel above the button.
 */
export default function AiHubButton({ groups }: { groups: AiHubGroup[] }) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (panelRef.current?.contains(t) || buttonRef.current?.contains(t)) return;
      setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    panelRef.current?.querySelector<HTMLButtonElement>('button[data-ai-hub-item]')?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
    };
  }, [open]);

  const run = (item: AiHubItem) => {
    setOpen(false);
    item.onClick();
  };

  return (
    <>
      {open && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[55] bg-[#1F120A]/35 sm:bg-transparent"
          onClick={() => setOpen(false)}
        />
      )}
      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="false"
          aria-label="Thư đồng AI"
          data-testid="ai-hub-panel"
          className="fixed z-[60] inset-x-0 bottom-0 max-h-[78vh] overflow-y-auto rounded-t-2xl border-t-2 border-[#3B2416] bg-[#FFF8EB] pb-[max(12px,env(safe-area-inset-bottom))] shadow-[0_-18px_40px_rgba(31,18,10,0.35)] sm:inset-x-auto sm:right-5 sm:bottom-24 sm:w-[380px] sm:rounded-2xl sm:border-2 sm:pb-2"
        >
          <div className="h-1.5 bg-[repeating-linear-gradient(90deg,#8E2323_0_10px,#C9A24A_10px_14px)] sm:rounded-t-[14px]" aria-hidden="true" />
          <div className="flex items-center justify-between gap-3 px-4 pt-3 pb-1">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-hanzi inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#8E2323] text-base text-[#FFE9C2]">童</span>
              <div className="min-w-0">
                <p className="text-sm font-black text-[#1F120A]">Thư đồng AI</p>
                <p className="text-xs text-[#5C3A21]">Hôm nay muốn luyện gì?</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Đóng Thư đồng AI"
              className="h-10 w-10 shrink-0 inline-flex items-center justify-center rounded-full text-[#5C3A21] hover:bg-[#F3E5CA] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          {groups.map((group) => (
            <div key={group.title} className="px-2.5 pt-2">
              <p className="px-1.5 pb-1 text-xs font-black uppercase tracking-[0.14em] text-[#8E2323]">{group.title}</p>
              <div className="grid gap-1">
                {group.items.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    data-ai-hub-item
                    data-testid={`ai-hub-${item.key}`}
                    onClick={() => run(item)}
                    className="flex min-h-12 w-full items-center gap-2.5 rounded-xl px-2 py-1.5 text-left hover:bg-[#F3E5CA] focus-visible:bg-[#F3E5CA] cursor-pointer"
                  >
                    <span className="font-hanzi inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#B87D28]/60 bg-[#FFFDF8] text-[15px] text-[#8E2323]">
                      {item.glyph}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold text-[#1F120A]">{item.label}</span>
                      <span className="block text-xs leading-snug text-[#5C3A21]">{item.hint}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
          <p className="mx-4 mt-2 mb-1 rounded-lg bg-[#F3E5CA]/70 px-3 py-2 text-xs leading-snug text-[#4A301F]">
            Mẹo: bôi đen chữ Hán bất kỳ để AI giải thích. Chọn sai ở Thử Thách thì bấm “Vì sao chưa đúng?” để AI gợi ý mà không lộ đáp án.
          </p>
        </div>
      )}
      <button
        ref={buttonRef}
        type="button"
        data-testid="ai-hub-btn"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Thư đồng AI"
        onClick={() => setOpen((v) => !v)}
        className={`fixed z-[56] right-3 bottom-[max(12px,env(safe-area-inset-bottom))] sm:right-5 sm:bottom-5 inline-flex items-center gap-2 rounded-full border-2 border-[#F5CF76] p-1.5 sm:pr-3 shadow-[0_10px_24px_rgba(31,18,10,0.35)] cursor-pointer transition-colors ${
          open ? 'bg-[#1F120A] text-[#FFF3D6]' : 'bg-[#8E2323] text-[#FFF3D6] hover:bg-[#721B1B]'
        }`}
      >
        <span className="font-hanzi inline-flex h-9 w-9 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-[#FFF3D6] text-base text-[#8E2323]">童</span>
        <span className="hidden sm:inline text-sm font-bold whitespace-nowrap">Thư đồng AI</span>
        <Sparkles className="hidden sm:block h-4 w-4 text-[#FFD166]" aria-hidden="true" />
      </button>
    </>
  );
}
