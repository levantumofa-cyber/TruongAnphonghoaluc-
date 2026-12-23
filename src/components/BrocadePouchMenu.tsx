import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

export interface PouchItem {
  key: string;
  glyph: string;
  label: ReactNode;
  hint?: string;
  testId?: string;
  onClick: () => void;
}

/** 锦囊 "Túi gấm": a brocade pouch menu that tucks secondary tools out of the main bar. */
export default function BrocadePouchMenu({
  label,
  glyph,
  items,
  align = 'right',
  testId,
  footer,
  ariaLabel,
}: {
  label: ReactNode;
  glyph: string;
  items: PouchItem[];
  align?: 'left' | 'right';
  testId?: string;
  footer?: ReactNode;
  /** Accessible name, needed when the visible label is hidden on small screens. */
  ariaLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        data-testid={testId}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={ariaLabel}
        title={ariaLabel}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl border px-2 sm:px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
          open
            ? 'bg-[#1F120A] text-[#FFF3D6] border-[#1F120A]'
            : 'bg-[#FFF8EB] text-[#1F120A] border-[#B87D28]/60 hover:bg-[#F5E8CD]'
        }`}
      >
        <span className="font-hanzi inline-flex h-5 w-5 items-center justify-center rounded-[5px] bg-[#8E2323] text-[11px] leading-none text-[#FFE9C2]">
          {glyph}
        </span>
        <span className="whitespace-nowrap">{label}</span>
        <ChevronDown className={`hidden sm:block h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div
          role="menu"
          className={`absolute top-full z-50 mt-2 w-72 overflow-hidden rounded-xl border-2 border-[#3B2416] bg-[#FFF8EB] shadow-[0_18px_40px_rgba(31,18,10,0.35)] ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          <div className="h-1.5 bg-[repeating-linear-gradient(90deg,#8E2323_0_10px,#C9A24A_10px_14px)]" aria-hidden="true" />
          <div className="p-1.5">
            {items.map((item) => (
              <button
                key={item.key}
                type="button"
                role="menuitem"
                data-testid={item.testId}
                onClick={() => {
                  setOpen(false);
                  item.onClick();
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left hover:bg-[#F5E8CD] cursor-pointer"
              >
                <span className="font-hanzi inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#C88A2E]/60 bg-[#FFFDF8] text-sm text-[#8E2323]">
                  {item.glyph}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-xs font-bold text-[#1F120A]">{item.label}</span>
                  {item.hint && <span className="block truncate text-[10.5px] text-[#6B4C35]">{item.hint}</span>}
                </span>
              </button>
            ))}
          </div>
          {footer && <div className="border-t border-[#C88A2E]/40 p-2">{footer}</div>}
        </div>
      )}
    </div>
  );
}
