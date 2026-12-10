import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import {
  getTangBgmTrackById,
  TANG_BGM_TRACKS,
  tangBgm,
  type TangBgmTrackId,
} from '../utils/tangBgm';

export default function TangBgmPlayer() {
  const initial = tangBgm.getState();
  const [isPlaying, setIsPlaying] = useState<boolean>(initial.isPlaying);
  const [trackId, setTrackId] = useState<TangBgmTrackId>(initial.trackId);
  const [volume, setVolume] = useState<number>(initial.volume);
  const [open, setOpen] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeTrack = getTangBgmTrackById(trackId);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const handleTogglePlay = () => {
    const next = tangBgm.toggle();
    setIsPlaying(next);
  };

  const handleSelectTrack = (id: TangBgmTrackId) => {
    setTrackId(id);
    tangBgm.selectTrack(id, true);
    setIsPlaying(true);
  };

  const handleVolumeChange = (nextVol: number) => {
    setVolume(nextVol);
    tangBgm.setVolume(nextVol);
    if (nextVol > 0 && !isPlaying) {
      tangBgm.start(trackId);
      setIsPlaying(true);
    }
  };

  return (
    <div ref={containerRef} className="relative" data-testid="tang-bgm-player">
      {/* Compact Dual Pill: Quick Play/Pause + Track Selector Popover Trigger */}
      <div
        className={`inline-flex items-center rounded-full border text-[11px] font-bold transition-all ${
          isPlaying
            ? 'bg-[#2B1A12] text-[#FFE3A3] border-[#C89F56] shadow-[0_2px_10px_rgba(43,26,18,0.24)]'
            : 'bg-[#FFF8EB] text-[#4A2E1B] border-[#C18B2C]'
        }`}
      >
        <button
          type="button"
          data-testid="bgm-play-toggle"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? 'Tạm dừng nhạc nền Đại Đường' : 'Phát nhạc nền Đại Đường'}
          title={isPlaying ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền Đại Đường'}
          className={`inline-flex items-center justify-center w-6 h-6 ml-0.5 rounded-full transition-colors cursor-pointer ${
            isPlaying
              ? 'bg-[#992425] hover:bg-[#B32D2E] text-[#FFF8EB]'
              : 'bg-[#3B2416] hover:bg-[#992425] text-[#FFF8EB]'
          }`}
        >
          {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 ml-0.5" />}
        </button>

        <button
          type="button"
          data-testid="bgm-popover-trigger"
          aria-expanded={open}
          aria-haspopup="dialog"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center gap-1.5 pl-1.5 pr-2.5 py-1 rounded-r-full cursor-pointer whitespace-nowrap"
        >
          {isPlaying ? (
            <span className="inline-flex items-end gap-[2px] h-3" aria-hidden="true">
              <span className="w-[2px] h-2 bg-[#FFD166] rounded-full animate-pulse" />
              <span className="w-[2px] h-3 bg-[#FFD166] rounded-full animate-pulse [animation-delay:150ms]" />
              <span className="w-[2px] h-1.5 bg-[#FFD166] rounded-full animate-pulse [animation-delay:300ms]" />
            </span>
          ) : (
            <Music className="w-3.5 h-3.5 text-[#A46716]" />
          )}
          <span className="max-w-[118px] truncate">
            {isPlaying ? activeTrack.name : 'Nhạc Đại Đường'}
          </span>
          <ChevronDown
            className={`w-3 h-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {/* Popover Track Selector & Volume Control */}
      {open && (
        <div
          role="dialog"
          aria-label="Chọn nhạc nền Đại Đường Thịnh Thế"
          data-testid="bgm-popover-panel"
          className="absolute left-0 lg:left-auto lg:right-0 mt-2 w-[310px] sm:w-[348px] max-w-[calc(100vw-2rem)] z-50 rounded-2xl bg-[#FFFDF7] border-2 border-[#C89F56] shadow-[0_18px_42px_rgba(31,18,10,0.26)] p-3.5 text-[#1F120A]"
        >
          <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2D1B5]">
            <div>
              <h3 className="font-display text-sm font-bold text-[#992425]">
                Nhạc Nền Cổ Trang Dịu Êm
              </h3>
              <p className="text-[11px] text-[#6B4A32]">
                4 bản hòa tấu Cổ Tranh · Tiêu Trúc · Cổ Cầm thu âm thật
              </p>
            </div>
            <button
              type="button"
              onClick={handleTogglePlay}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer shrink-0 ${
                isPlaying
                  ? 'bg-[#28664B] hover:bg-[#1E503B] text-[#FFFDF8]'
                  : 'bg-[#992425] hover:bg-[#7A1B1C] text-[#FFF8EB]'
              }`}
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{isPlaying ? 'Đang phát' : 'Phát nhạc'}</span>
            </button>
          </div>

          {/* 4 Selectable Curated Cổ Trang Track Options */}
          <div className="space-y-1.5" role="radiogroup" aria-label="Danh sách 4 bản nhạc nền">
            {TANG_BGM_TRACKS.map((track) => {
              const selected = track.id === trackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  data-testid={`bgm-track-${track.id}`}
                  onClick={() => handleSelectTrack(track.id)}
                  className={`w-full text-left rounded-xl px-3 py-2 border transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#2B1A12] text-[#FFF8EB] border-[#D4A84F] shadow-sm'
                      : 'bg-[#FAF3E3]/70 hover:bg-[#F3E5CA] text-[#1F120A] border-[#E2D1B5]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold flex items-center gap-1.5 truncate">
                      <span>{track.name}</span>
                      <span
                        className={`font-hanzi text-[11px] font-normal ${
                          selected ? 'text-[#FFD166]' : 'text-[#8C5B23]'
                        }`}
                      >
                        {track.hanzi}
                      </span>
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full shrink-0 ${
                        selected
                          ? 'bg-[#992425] text-[#FFF8EB]'
                          : 'bg-[#EFE0C2] text-[#5B3C11]'
                      }`}
                    >
                      {track.mood.split('·')[0].trim()}
                    </span>
                  </div>
                  <div
                    className={`mt-0.5 text-[11px] flex items-center justify-between gap-2 ${
                      selected ? 'text-[#E8D5B5]' : 'text-[#5C4524]'
                    }`}
                  >
                    <span className="truncate">{track.instruments}</span>
                    <span className="text-[10px] opacity-80 shrink-0">{track.scaleLabel}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Volume Control */}
          <div className="mt-3 pt-2.5 border-t border-[#E2D1B5] flex items-center gap-2.5">
            <button
              type="button"
              data-testid="bgm-mute-btn"
              onClick={() => handleVolumeChange(volume > 0 ? 0 : 0.38)}
              aria-label={volume > 0 ? 'Tắt tiếng nhạc nền' : 'Bật lại âm lượng nhạc nền'}
              className="text-[#5C3A21] hover:text-[#992425] cursor-pointer shrink-0"
            >
              {volume > 0 ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-[#992425]" />}
            </button>
            <label htmlFor="bgm-volume-range" className="sr-only">
              Âm lượng nhạc nền Đại Đường
            </label>
            <input
              id="bgm-volume-range"
              data-testid="bgm-volume-slider"
              type="range"
              min={0}
              max={100}
              value={Math.round(volume * 100)}
              onChange={(e) => handleVolumeChange(Number(e.target.value) / 100)}
              className="tang-scrubber flex-1 h-2"
            />
            <span className="font-mono-tabular text-[11px] font-bold text-[#4A301F] w-8 text-right">
              {Math.round(volume * 100)}%
            </span>
          </div>

          <p className="mt-2 text-[10px] text-[#6E5438] leading-snug">
            Nhạc nền tự động hạ nhỏ êm ái mỗi khi phát giọng đọc tiếng Trung (zh-CN) để bạn nghe rõ thanh điệu.
          </p>
        </div>
      )}
    </div>
  );
}
