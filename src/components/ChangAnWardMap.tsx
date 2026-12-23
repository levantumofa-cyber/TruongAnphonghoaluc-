import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { HSK_ROADMAP_6_PARTS } from '../data/changanData';
import { ancientSfx } from '../utils/ancientSound';
import { glazeFor } from '../utils/sancai';

export type ArcId = 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6';

interface WardEpisode {
  id: number;
  title: string;
}

interface ChangAnWardMapProps {
  activeArc: ArcId;
  episodes: WardEpisode[];
  completedIds: number[];
  currentId: number;
  prevId: number | null;
  nextId: number | null;
  onSelectEpisode: (id: number) => void;
  onSelectArc: (arc: ArcId) => void;
  onOpenPlacement?: () => void;
}

const ARCS: ArcId[] = ['hsk1', 'hsk2', 'hsk3', 'hsk4', 'hsk5', 'hsk6'];

/** Real wards (坊) of Tang Chang'an: west side under 长安县, east side under 万年县. */
const WEST_WARDS = ['光德坊', '延康坊', '崇贤坊', '怀远坊', '丰乐坊', '安业坊', '延寿坊', '布政坊', '颁政坊'];
const EAST_WARDS = ['平康坊', '宣阳坊', '亲仁坊', '永兴坊', '崇仁坊', '胜业坊', '务本坊', '兴道坊', '开化坊'];

const NUMERALS = ['壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖', '拾', '拾壹', '拾贰', '拾叁', '拾肆', '拾伍', '拾陆', '拾柒', '拾捌'];

function shortTitle(title: string) {
  return title
    .replace(/^Hồi\s*\d+\s*:\s*/i, '')
    .replace(/\s*\(\d+\s*Cảnh\)\s*$/i, '')
    .trim();
}

function hoiNumber(title: string, fallback: number) {
  const m = title.match(/^Hồi\s*(\d+)/i);
  return m ? Number(m[1]) : fallback;
}

export default function ChangAnWardMap({
  activeArc,
  episodes,
  completedIds,
  currentId,
  prevId,
  nextId,
  onSelectEpisode,
  onSelectArc,
  onOpenPlacement,
}: ChangAnWardMapProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const arcIdx = ARCS.indexOf(activeArc);
  const arcPart = HSK_ROADMAP_6_PARTS[arcIdx] ?? HSK_ROADMAP_6_PARTS[0];
  const currentIdx = Math.max(0, episodes.findIndex((ep) => ep.id === currentId));
  const current = episodes[currentIdx];
  const half = Math.ceil(episodes.length / 2);
  const west = episodes.slice(0, half);
  const east = episodes.slice(half);
  const doneCount = episodes.filter((ep) => completedIds.includes(ep.id)).length;

  const renderWard = (ep: WardEpisode, idx: number, side: 'west' | 'east') => {
    const done = completedIds.includes(ep.id);
    const isCurrent = ep.id === currentId;
    const wardName = (side === 'west' ? WEST_WARDS : EAST_WARDS)[idx % 9];
    const globalIdx = side === 'west' ? idx : half + idx;
    return (
      <button
        key={ep.id}
        type="button"
        data-testid={`ward-${ep.id}`}
        aria-current={isCurrent ? 'true' : undefined}
        title={ep.title}
        onClick={() => {
          ancientSfx.playChime(true);
          onSelectEpisode(ep.id);
          setOpen(false);
        }}
        className={`ta-ward group relative flex flex-col items-start gap-0.5 rounded-[6px] px-2.5 pt-2 pb-2 text-left transition-all cursor-pointer border ${
          isCurrent
            ? 'bg-[#FFF3D6] border-[#B3402F] ring-2 ring-[#B3402F]/60 shadow-[0_4px_14px_rgba(142,35,35,0.25)]'
            : done
              ? 'bg-[#FFF8EA] border-[#C88A2E]/70 hover:border-[#B3402F]'
              : 'bg-[#F6EBD3] border-[#B89B6C]/50 hover:bg-[#FFF8EA] hover:border-[#B3402F]/70'
        }`}
      >
        <span className="flex w-full items-center justify-between gap-1">
          <span className="font-hanzi text-[11px] tracking-wider text-[#8E2323]">{wardName}</span>
          <span
            aria-label={done ? 'Đã học' : 'Chưa học'}
            className={`ta-ward-lantern inline-block h-3.5 w-2.5 rounded-[40%] border ${
              done
                ? 'bg-gradient-to-b from-[#FFB347] to-[#D9381E] border-[#8E2323] shadow-[0_0_8px_2px_rgba(255,150,60,0.75)]'
                : 'bg-[#E7D7B8] border-[#B89B6C]'
            }`}
          />
        </span>
        <span className="text-[11px] font-black text-[#1F120A]">
          {NUMERALS[globalIdx] ?? globalIdx + 1} · Hồi {hoiNumber(ep.title, globalIdx + 1)}
        </span>
        <span className="line-clamp-2 text-[11px] leading-snug text-[#4A301F]">{shortTitle(ep.title)}</span>
        {isCurrent && (
          <span className="absolute -top-2 right-2 rounded-full bg-[#8E2323] px-1.5 py-px text-[9px] font-black uppercase tracking-wider text-[#FFF3D6]">
            Đang học
          </span>
        )}
      </button>
    );
  };

  return (
    <div ref={rootRef} className="relative flex flex-1 xl:flex-none items-center gap-1 min-w-0">
      <button
        type="button"
        data-testid="prev-episode-btn"
        disabled={prevId == null}
        onClick={() => prevId != null && onSelectEpisode(prevId)}
        aria-label="Hồi trước"
        className="w-7 h-7 shrink-0 rounded-lg bg-[#FFFDF8] hover:bg-[#EFE0C2] disabled:opacity-40 border border-[#3B2416]/30 flex items-center justify-center text-[#1F120A] cursor-pointer disabled:cursor-not-allowed"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button
        type="button"
        data-testid="ward-map-trigger"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => {
          ancientSfx.playPanelRustle();
          setOpen((v) => !v);
        }}
        className="group inline-flex flex-1 sm:flex-none min-w-0 items-center gap-2 rounded-xl border border-[#3B2416]/30 bg-[#1F120A] pl-1.5 pr-2.5 py-1 text-left text-[#FFF3D6] hover:bg-[#2C1B12] cursor-pointer"
      >
        <span className="font-hanzi inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#F5CF76]/70 bg-[#8E2323] text-[13px] leading-none text-[#FFE9C2]">
          坊
        </span>
        <span className="min-w-0 leading-tight">
          <span className="block text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: glazeFor(arcIdx + 1).light }}>
            {arcPart.level} · Hồi {current ? hoiNumber(current.title, currentIdx + 1) : 1}/{episodes.length}
          </span>
          <span className="block max-w-[150px] min-[400px]:max-w-[180px] xl:max-w-[240px] truncate text-xs font-bold">
            {current ? shortTitle(current.title) : ''}
          </span>
        </span>
        <ChevronDown className={`ml-auto h-4 w-4 shrink-0 text-[#F5CF76] transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <button
        type="button"
        data-testid="next-episode-btn"
        disabled={nextId == null}
        onClick={() => nextId != null && onSelectEpisode(nextId)}
        aria-label="Hồi tiếp theo"
        className="w-7 h-7 shrink-0 rounded-lg bg-[#FFFDF8] hover:bg-[#EFE0C2] disabled:opacity-40 border border-[#3B2416]/30 flex items-center justify-center text-[#1F120A] cursor-pointer disabled:cursor-not-allowed"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Bản đồ Trường An: chọn hồi học"
          data-testid="ward-map-panel"
          className="ta-ward-map absolute left-0 top-full z-50 mt-2 w-[min(760px,calc(100vw-2rem))] overflow-hidden rounded-2xl border-2 border-[#3B2416] bg-[#F3E4C4] shadow-[0_24px_60px_rgba(31,18,10,0.45)]"
        >
          <div className="ta-baoxiang-rule bg-[#1A100A]" aria-hidden="true" />
          {/* 6 districts = HSK 1–6 */}
          <div className="flex items-stretch gap-1 overflow-x-auto bg-[#1A100A] px-2 py-1.5">
            {ARCS.map((arc, i) => {
              const part = HSK_ROADMAP_6_PARTS[i];
              const active = arc === activeArc;
              return (
                <button
                  key={arc}
                  type="button"
                  data-testid={`course-pill-hsk${i + 1}`}
                  onClick={() => {
                    if (!active) {
                      ancientSfx.playPanelRustle();
                      onSelectArc(arc);
                    }
                  }}
                  className={`flex min-w-[92px] flex-1 flex-col items-center rounded-lg border px-2 py-1 transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-b from-[#B3402F] to-[#8E2323] border-[#F5CF76]/80 text-[#FFF3D6]'
                      : 'border-transparent text-[#E9D3A6] hover:bg-[#2C1B12] hover:border-[#D7A348]/40'
                  }`}
                >
                  <span className="inline-flex items-center gap-1 text-[11px] font-black">
                    <span
                      aria-hidden="true"
                      className="inline-block h-2 w-2 rounded-full border border-[#FFE9C2]/60"
                      style={{ background: glazeFor(i + 1).base }}
                    />
                    {part?.level}
                  </span>
                  <span className="max-w-full truncate text-[10px] opacity-90">
                    {part?.title.replace(/^Thiên\s+\d+:\s*/i, '')}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="px-4 pt-3 pb-4">
            <div className="mb-2 flex items-center justify-between gap-3">
              <p className="font-hanzi text-sm text-[#3B2416]">
                长安城 <span className="font-sans text-xs font-bold text-[#6B4C35]">· Chọn phường để vào hồi học</span>
              </p>
              <p className="text-[11px] font-bold text-[#8E2323]">
                🏮 {doneCount}/{episodes.length} phường đã thắp đèn
              </p>
            </div>

            {/* Imperial City across the north */}
            <div className="mb-2 flex items-center justify-center rounded-md border border-[#3B2416]/40 bg-gradient-to-b from-[#5A2A1A] to-[#3B1A10] py-1.5 font-hanzi text-xs text-[#F5CF76]">
              <span className="tracking-[0.5em]">皇城</span>
              <span className="ml-1 font-sans font-bold">Hoàng Thành</span>
            </div>

            {/* Checkerboard wards split by Zhuque Avenue */}
            <div className="grid grid-cols-[minmax(0,1fr)_28px_minmax(0,1fr)] gap-2 rounded-lg bg-[#D9C29A] p-2">
              <div>
                <p className="mb-1 text-center font-hanzi text-[10px] text-[#5C3A21]"><span className="tracking-[0.3em]">长安县</span> <span className="font-sans font-bold">Phía Tây</span></p>
                <div className="grid grid-cols-2 gap-2">{west.map((ep, i) => renderWard(ep, i, 'west'))}</div>
              </div>
              <div
                aria-hidden="true"
                className="flex items-center justify-center rounded-sm bg-[#C8AC7C] font-hanzi text-[11px] tracking-[0.4em] text-[#5C3A21]"
                style={{ writingMode: 'vertical-rl' }}
              >
                朱雀大街
              </div>
              <div>
                <p className="mb-1 text-center font-hanzi text-[10px] text-[#5C3A21]"><span className="tracking-[0.3em]">万年县</span> <span className="font-sans font-bold">Phía Đông</span></p>
                <div className="grid grid-cols-2 gap-2">{east.map((ep, i) => renderWard(ep, i, 'east'))}</div>
              </div>
            </div>

            <div className="mt-2 flex justify-center">
              <span className="rounded-t-lg border border-b-0 border-[#3B2416]/50 bg-[#8E2323] px-4 py-1 font-hanzi text-xs text-[#FFE9C2]">
                <span className="tracking-[0.4em]">明德门</span>
                <span className="ml-1 font-sans font-bold">Cổng Minh Đức</span>
              </span>
            </div>
            {onOpenPlacement && (
              <p className="mt-3 text-center text-sm text-[#4A301F]">
                Chưa biết nên học cấp nào?{' '}
                <button
                  type="button"
                  data-testid="ward-map-placement-btn"
                  onClick={() => {
                    setOpen(false);
                    onOpenPlacement();
                  }}
                  className="min-h-9 cursor-pointer font-bold text-[#8E2323] underline underline-offset-4 hover:text-[#1F120A]"
                >
                  Làm bài kiểm tra đầu vào
                </button>
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
