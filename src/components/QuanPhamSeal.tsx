import { useEffect, useRef, useState } from 'react';
import { getRankByReputation } from '../utils/learningEngine';
import { glazeFor } from '../utils/sancai';

interface QuanPhamSealProps {
  reputation: number;
  completed: number;
  total: number;
  hskLevel: number;
}

const RANK_FLOORS = [0, 50, 100, 160, 260, 420, 650, 950];

function sealGlyph(title: string) {
  if (title.startsWith('Thiên tử')) return '天子';
  if (title.startsWith('Cửu Ngũ')) return '至尊';
  const map: Record<string, string> = {
    'Cửu phẩm': '九品',
    'Bát phẩm': '八品',
    'Thất phẩm': '七品',
    'Lục phẩm': '六品',
    'Ngũ phẩm': '五品',
    'Tứ phẩm': '四品',
    'Tam phẩm': '三品',
    'Nhị phẩm': '二品',
    'Nhất phẩm': '一品',
  };
  const key = Object.keys(map).find((k) => title.startsWith(k));
  return key ? map[key] : '官印';
}

/** Official-rank seal + bamboo-tally progress: replaces the plain "Tiến độ … Kế tiếp …" text. */
export default function QuanPhamSeal({ reputation, completed, total, hskLevel }: QuanPhamSealProps) {
  const rank = getRankByReputation(reputation);
  const floor = [...RANK_FLOORS].reverse().find((t) => reputation >= t) ?? 0;
  const pct = rank.nextThreshold
    ? Math.max(0, Math.min(100, ((reputation - floor) / (rank.nextThreshold - floor)) * 100))
    : 100;
  const glyph = sealGlyph(rank.title);

  const prevTitle = useRef(rank.title);
  const [stamping, setStamping] = useState(false);
  useEffect(() => {
    if (prevTitle.current !== rank.title) {
      prevTitle.current = rank.title;
      setStamping(true);
      const t = window.setTimeout(() => setStamping(false), 900);
      return () => window.clearTimeout(t);
    }
  }, [rank.title]);

  return (
    <div data-testid="quan-pham-seal" className="flex min-w-0 flex-1 items-center gap-2.5">
      <span
        aria-hidden="true"
        className={`ta-rank-seal font-hanzi grid h-11 w-11 shrink-0 place-items-center rounded-[6px] border-2 border-[#FFE9C2]/60 bg-[#9B2C1B] text-[15px] font-black leading-[1.05] text-[#FFE9C2] shadow-[inset_0_0_0_2px_#9B2C1B,inset_0_0_0_3px_rgba(255,233,194,0.45),0_2px_6px_rgba(59,36,22,0.35)] ${
          stamping ? 'ta-seal-stamp' : ''
        }`}
        style={{ writingMode: 'vertical-rl' }}
      >
        {glyph}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-1.5 text-[12px] leading-tight">
          <span className="truncate font-black text-[#1F120A]" data-testid="rank-display">
            {rank.title}
          </span>
          <span className="shrink-0 font-mono-tabular font-semibold text-[#A33325]" data-testid="reputation-display">
            {reputation} đ
          </span>
        </div>
        {/* Bamboo tally: one slat per episode of this HSK level */}
        <div
          className="mt-1 flex h-2.5 gap-[2px]"
          role="img"
          aria-label={`HSK ${hskLevel}: đã học ${completed}/${total} hồi`}
          title={`HSK ${hskLevel}: ${completed}/${total} hồi`}
        >
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className={`flex-1 rounded-[2px] ${
                i < completed ? '' : 'bg-[#E4D3B0] shadow-[inset_0_0_0_1px_rgba(122,90,30,0.25)]'
              }`}
              style={
                i < completed
                  ? { background: `linear-gradient(180deg, ${glazeFor(hskLevel).light}, ${glazeFor(hskLevel).base})` }
                  : undefined
              }
            />
          ))}
        </div>
        <div className="mt-1 flex items-center gap-1.5 text-[10.5px] leading-tight text-[#4A301F]">
          <span className="shrink-0 font-semibold">
            HSK {hskLevel}: {completed}/{total} hồi
          </span>
          <span aria-hidden="true">·</span>
          <span className="min-w-0 truncate">
            {rank.nextRankTitle ? (
              <>
                Lên <strong className="text-[#1F120A]">{rank.nextRankTitle}</strong> còn {Math.max(0, (rank.nextThreshold ?? 0) - reputation)} đ
              </>
            ) : (
              'Đã đạt phẩm tột đỉnh'
            )}
          </span>
          <span className="ml-auto hidden h-1 w-12 shrink-0 overflow-hidden rounded-full bg-[#E4D3B0] sm:block">
            <span className="block h-full bg-[#9B2C1B]" style={{ width: `${pct}%` }} />
          </span>
        </div>
      </div>
    </div>
  );
}
