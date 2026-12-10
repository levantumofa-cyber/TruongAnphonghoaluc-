import type { ComposedComicLayout } from '../data/hoi1ExtendedData';

interface ParchmentComicComposerProps {
  layout: ComposedComicLayout;
  sceneTitle: string;
}

function CornerFlourish({ className }: { className: string }) {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 34 34"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute z-10 text-[#B8842D] ${className}`}
    >
      <path
        d="M3 31V9C3 5.7 5.7 3 9 3H31"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M7 22V10C7 8.3 8.3 7 10 7H22"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.85"
      />
      <circle cx="9.5" cy="9.5" r="2" fill="currentColor" />
    </svg>
  );
}

export default function ParchmentComicComposer({
  layout,
  sceneTitle,
}: ParchmentComicComposerProps) {
  const { variant, cells } = layout;

  const renderPanel = (idx: number, gridClass: string) => {
    const cell = cells[idx];
    if (!cell) return null;
    return (
      <div
        key={`${variant}-${idx}`}
        className={`relative overflow-hidden border-[2px] border-[#3A2416] bg-[#24160E] shadow-[inset_0_0_0_1px_rgba(245,207,118,0.22)] ${gridClass}`}
      >
        <img
          src={cell.imageUrl}
          alt={cell.alt}
          decoding="async"
          referrerPolicy="no-referrer"
          style={{
            objectPosition: cell.objectPosition ?? '50% 25%',
            transform: cell.scale ? `scale(${cell.scale})` : undefined,
            filter: cell.toneFilter ?? 'sepia(0.08) contrast(1.03) saturate(1.04)',
          }}
          className="w-full h-full object-cover transition-transform duration-500"
        />
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_24px_rgba(32,18,10,0.24)]" />
      </div>
    );
  };

  return (
    <div
      data-testid="parchment-comic-composer"
      aria-label={sceneTitle}
      className="relative w-full h-full p-3 sm:p-4 bg-[#F3E4C6] select-none"
      style={{
        backgroundImage:
          'radial-gradient(circle at 18% 15%, rgba(255,250,235,0.65), transparent 45%), radial-gradient(circle at 82% 88%, rgba(196,154,90,0.24), transparent 50%), linear-gradient(135deg, #F6E9CE 0%, #ECD8B2 100%)',
      }}
    >
      {/* Ornamental Gold Tang Corner Borders */}
      <CornerFlourish className="top-1.5 left-1.5" />
      <CornerFlourish className="top-1.5 right-1.5 rotate-90" />
      <CornerFlourish className="bottom-1.5 right-1.5 rotate-180" />
      <CornerFlourish className="bottom-1.5 left-1.5 -rotate-90" />

      {/* Outer subtle gold hairline */}
      <div className="w-full h-full p-1.5 border border-[#C6933E]/65">
        {variant === 'slanted-4' && (
          <div className="w-full h-full grid grid-cols-12 grid-rows-12 gap-2">
            {renderPanel(0, 'col-span-7 row-span-6')}
            {renderPanel(1, 'col-span-5 row-span-6')}
            {renderPanel(2, 'col-span-5 row-span-6')}
            {renderPanel(3, 'col-span-7 row-span-6')}
          </div>
        )}

        {variant === 'panoramic-5' && (
          <div className="w-full h-full grid grid-cols-12 grid-rows-12 gap-2">
            {renderPanel(0, 'col-span-12 row-span-4')}
            {renderPanel(1, 'col-span-4 row-span-4')}
            {renderPanel(2, 'col-span-8 row-span-4')}
            {renderPanel(3, 'col-span-6 row-span-4')}
            {renderPanel(4, 'col-span-6 row-span-4')}
          </div>
        )}

        {variant === 'directions-4' && (
          <div className="w-full h-full grid grid-cols-12 grid-rows-12 gap-2">
            {renderPanel(0, 'col-span-4 row-span-7')}
            {renderPanel(1, 'col-span-8 row-span-7')}
            {renderPanel(2, 'col-span-8 row-span-5')}
            {renderPanel(3, 'col-span-4 row-span-5')}
          </div>
        )}

        {variant === 'identity-3' && (
          <div className="w-full h-full grid grid-cols-12 grid-rows-12 gap-2">
            {renderPanel(0, 'col-span-5 row-span-6')}
            {renderPanel(1, 'col-span-7 row-span-6')}
            {renderPanel(2, 'col-span-12 row-span-6')}
          </div>
        )}

        {variant === 'alley-4' && (
          <div className="w-full h-full grid grid-cols-12 grid-rows-12 gap-2">
            {renderPanel(0, 'col-span-6 row-span-6')}
            {renderPanel(1, 'col-span-6 row-span-6')}
            {renderPanel(2, 'col-span-8 row-span-6')}
            {renderPanel(3, 'col-span-4 row-span-6')}
          </div>
        )}

        {variant === 'group-4' && (
          <div className="w-full h-full grid grid-cols-12 grid-rows-12 gap-2">
            {renderPanel(0, 'col-span-6 row-span-6')}
            {renderPanel(1, 'col-span-6 row-span-6')}
            {renderPanel(2, 'col-span-4 row-span-6')}
            {renderPanel(3, 'col-span-8 row-span-6')}
          </div>
        )}
      </div>
    </div>
  );
}
