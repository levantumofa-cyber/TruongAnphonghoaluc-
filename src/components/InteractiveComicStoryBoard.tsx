import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  EyeOff,
  MessageSquare,
  ScrollText,
  Sparkles,
  Tablet,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { SpeechSpeed } from '../data/changanData';
import { HEROINES, PROTAGONIST } from '../data/heroinesData';
import {
  getComicStoryPageForEpisode,
  INTERACTIVE_COMIC_PAGES,
  wrapComicPanelIndex,
  type ComicAmbientType,
  type ComicDifficultyLevel,
} from '../data/interactiveComicPages';
import { ancientSfx, BAMBOO_SCROLL_TIMINGS } from '../utils/ancientSound';
import { speakChinese } from '../utils/speech';
import {
  NuanceBridgeButton,
  NuanceBridgeModal,
  type NuanceBridgeTarget,
} from './NuanceBridgePopover';

interface InteractiveComicStoryBoardProps {
  speed: SpeechSpeed;
  episodeId?: number;
  comicOnlyView?: boolean;
  onToggleComicOnlyView?: () => void;
}

interface SpotlightPortrait {
  name: string;
  url: string;
}

const AMBIENT_LABELS: Record<ComicAmbientType, string> = {
  lantern: 'Đèn lồng & nến ấm',
  leaf: 'Lá thu & hương trà',
  snow: 'Tuyết rơi biên ải',
};

const AMBIENT_SEEDS = [
  { left: '8%', delay: '0s', duration: '6.8s', size: 10 },
  { left: '19%', delay: '1.1s', duration: '8.1s', size: 8 },
  { left: '31%', delay: '0.5s', duration: '7.4s', size: 11 },
  { left: '44%', delay: '2.0s', duration: '6.4s', size: 9 },
  { left: '57%', delay: '0.9s', duration: '7.9s', size: 12 },
  { left: '68%', delay: '1.7s', duration: '6.9s', size: 8 },
  { left: '79%', delay: '0.3s', duration: '8.4s', size: 10 },
  { left: '89%', delay: '1.4s', duration: '7.2s', size: 9 },
];

function getSpotlightPortraits(speaker: string): SpotlightPortrait[] {
  const portraits: SpotlightPortrait[] = [];
  if (speaker.includes(PROTAGONIST.name)) {
    portraits.push({ name: PROTAGONIST.name, url: PROTAGONIST.portraitUrl });
  }
  for (const heroine of HEROINES) {
    if (speaker.includes(heroine.name)) {
      portraits.push({ name: heroine.name, url: heroine.portraitUrl });
    }
  }
  if (portraits.length === 0) {
    portraits.push({ name: PROTAGONIST.name, url: PROTAGONIST.portraitUrl });
  }
  return portraits.slice(0, 2);
}

export const InteractiveComicStoryBoard: React.FC<InteractiveComicStoryBoardProps> = ({
  speed,
  episodeId = 1,
  comicOnlyView = false,
  onToggleComicOnlyView,
}) => {
  const [pageIdx, setPageIdx] = useState(0);
  const [panelIdx, setPanelIdx] = useState(0);
  const [difficulty, setDifficulty] = useState<ComicDifficultyLevel>('beginner');
  const [nuanceTarget, setNuanceTarget] = useState<NuanceBridgeTarget | null>(null);
  const [showBubbles, setShowBubbles] = useState<boolean>(true);
  const [ambientOn, setAmbientOn] = useState(true);
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(() => ancientSfx.enabled);
  const [rollPhase, setRollPhase] = useState<'idle' | 'rolling-in' | 'coiled' | 'unrolling-out'>(
    'idle'
  );
  const rollSwapRef = useRef<number | null>(null);
  const rollUnrollRef = useRef<number | null>(null);
  const rollDoneRef = useRef<number | null>(null);
  const prevEpRef = useRef<number>(episodeId);

  const clearRollTimers = () => {
    if (rollSwapRef.current) window.clearTimeout(rollSwapRef.current);
    if (rollUnrollRef.current) window.clearTimeout(rollUnrollRef.current);
    if (rollDoneRef.current) window.clearTimeout(rollDoneRef.current);
  };

  useEffect(() => {
    return () => clearRollTimers();
  }, []);

  const triggerBambooRollToPage = (targetIdx: number) => {
    clearRollTimers();

    // Stage 1: Slow graceful roll-in with bamboo-slat & parchment rustle ("sột soạt")
    ancientSfx.playBambooRollIn();
    setRollPhase('rolling-in');

    // Stage 2: Brief poetic coiled pause while artwork swaps invisibly inside the cylinder
    rollSwapRef.current = window.setTimeout(() => {
      setPageIdx(targetIdx);
      setPanelIdx(0);
      setRollPhase('coiled');
    }, BAMBOO_SCROLL_TIMINGS.rollInMs);

    // Stage 3: Majestic silk-smooth unroll-out with unfurling swoosh & soft jade overtone
    rollUnrollRef.current = window.setTimeout(() => {
      ancientSfx.playBambooUnrollOut();
      setRollPhase('unrolling-out');
    }, BAMBOO_SCROLL_TIMINGS.unrollStartMs);

    // Stage 4: Settle cleanly to idle
    rollDoneRef.current = window.setTimeout(() => {
      setRollPhase('idle');
    }, BAMBOO_SCROLL_TIMINGS.totalMs);
  };

  // Auto-roll to the comic page corresponding to the episode whenever the user switches Hồi
  useEffect(() => {
    if (prevEpRef.current !== episodeId) {
      prevEpRef.current = episodeId;
      const mappedIdx = getComicStoryPageForEpisode(episodeId);
      if (mappedIdx !== pageIdx) {
        triggerBambooRollToPage(mappedIdx);
      }
    }
  }, [episodeId, pageIdx]);

  const page = INTERACTIVE_COMIC_PAGES[pageIdx] ?? INTERACTIVE_COMIC_PAGES[0];
  const panel = page.panels[panelIdx] ?? page.panels[0];
  const activeDialogue =
    difficulty === 'beginner'
      ? panel.beginner
      : {
          hanzi: panel.hanzi,
          pinyin: panel.pinyin,
          vi: panel.vi,
          vocab: panel.vocab,
        };
  const portraits = useMemo(() => getSpotlightPortraits(panel.speaker), [panel.speaker]);

  const handleSelectPage = (idx: number) => {
    if (idx === pageIdx || rollPhase !== 'idle') return;
    triggerBambooRollToPage(idx);
  };

  const handleRightRollerNext = () => {
    if (rollPhase !== 'idle') return;
    const nextIdx = (pageIdx + 1) % INTERACTIVE_COMIC_PAGES.length;
    triggerBambooRollToPage(nextIdx);
  };

  const handleToggleSfx = () => {
    const next = !sfxEnabled;
    setSfxEnabled(next);
    ancientSfx.enabled = next;
    if (next) ancientSfx.playPanelRustle();
  };

  const handleSelectPanel = (nextIdx: number, autoSpeak = true) => {
    const safeIdx = wrapComicPanelIndex(nextIdx, 0, page.panels.length);
    setPanelIdx(safeIdx);
    ancientSfx.playPanelRustle();
    const targetPanel = page.panels[safeIdx];
    if (autoSpeak && targetPanel) {
      const spokenHanzi =
        difficulty === 'beginner' ? targetPanel.beginner.hanzi : targetPanel.hanzi;
      speakChinese(spokenHanzi, speed);
    }
  };

  const handleStepPanel = (delta: number) => {
    const nextIdx = wrapComicPanelIndex(panelIdx, delta, page.panels.length);
    handleSelectPanel(nextIdx, true);
  };

  const nextPageNumber = ((pageIdx + 1) % INTERACTIVE_COMIC_PAGES.length) + 1;

  return (
    <section
      id="taComicStoryBoard"
      data-testid="interactive-comic-storyboard"
      aria-label="Hệ Thống Truyện Tranh Xuyên Không Tương Tác 5 Trang"
      className={`rounded-[20px] border-2 border-[#C89F56] bg-gradient-to-b from-[#FFFDF7] to-[#F6EBD5] p-4 sm:p-5 shadow-[0_14px_34px_rgba(36,22,16,0.16)] ${
        comicOnlyView ? 'ring-4 ring-[#2A1911]/80' : ''
      }`}
    >
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <BookOpen className="w-4 h-4 text-[#992425] shrink-0" />
          <h2 className="font-display text-base sm:text-lg font-bold text-[#992425]">
            Truyện Tranh Xuyên Không 5 Trang · Cuốn & Giở Thẻ Tre
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Dual-Difficulty Dialogue Switcher: Sơ cấp HSK 1–2 vs Cổ phong HSK 3–6 */}
          <div
            role="group"
            aria-label="Chọn mức độ thoại truyện tranh"
            className="inline-flex rounded-full bg-[#EFE0C2] p-0.5 border border-[#C89F56]/80"
          >
            <button
              type="button"
              data-testid="comic-level-beginner"
              aria-pressed={difficulty === 'beginner'}
              onClick={() => {
                setDifficulty('beginner');
                ancientSfx.playPanelRustle();
              }}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                difficulty === 'beginner'
                  ? 'bg-[#28664B] text-[#FFFDF8] shadow-xs'
                  : 'text-[#4A2E1B] hover:text-[#1F120A]'
              }`}
            >
              Sơ cấp HSK 1–2
            </button>
            <button
              type="button"
              data-testid="comic-level-classical"
              aria-pressed={difficulty === 'classical'}
              onClick={() => {
                setDifficulty('classical');
                ancientSfx.playPanelRustle();
              }}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                difficulty === 'classical'
                  ? 'bg-[#992425] text-[#FFF8EB] shadow-xs'
                  : 'text-[#4A2E1B] hover:text-[#1F120A]'
              }`}
            >
              Cổ phong HSK 3–6
            </button>
          </div>

          <button
            type="button"
            data-testid="comic-bubbles-toggle"
            aria-pressed={showBubbles}
            onClick={() => setShowBubbles((prev) => !prev)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
              showBubbles
                ? 'bg-[#FFF8EB] text-[#4A2E1B] border-[#C89F56] hover:bg-[#EFE0C2]'
                : 'bg-[#2B1A12] text-[#FFE3A3] border-[#D4A84F]'
            }`}
          >
            {showBubbles ? (
              <EyeOff className="w-3 h-3 text-[#992425]" />
            ) : (
              <MessageSquare className="w-3 h-3 text-[#FFD166]" />
            )}
            <span>{showBubbles ? 'Ẩn bong bóng chữ' : 'Hiện bong bóng chữ'}</span>
          </button>

          <button
            type="button"
            data-testid="comic-sfx-toggle"
            onClick={handleToggleSfx}
            title="Bật/tắt âm thanh sột soạt cổ vật khi cuốn thẻ tre & chuyển khung"
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
              sfxEnabled
                ? 'bg-[#FFF8EB] text-[#4A2E1B] border-[#C89F56] hover:bg-[#EFE0C2]'
                : 'bg-white text-[#992425] border-[#C89F56]/70'
            }`}
          >
            {sfxEnabled ? (
              <Volume2 className="w-3 h-3 text-[#28664B]" />
            ) : (
              <VolumeX className="w-3 h-3 text-[#992425]" />
            )}
            <span>Sột soạt: {sfxEnabled ? 'Bật' : 'Tắt'}</span>
          </button>

          <button
            type="button"
            data-testid="comic-ambient-toggle"
            title={`Hiệu ứng khí quyển: ${AMBIENT_LABELS[panel.ambientType]}`}
            onClick={() => setAmbientOn((prev) => !prev)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
              ambientOn
                ? 'bg-[#28664B] text-[#FFFDF8] border-[#28664B]'
                : 'bg-white text-[#3B2416] border-[#C89F56]'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>Khí quyển: {ambientOn ? 'Bật' : 'Tắt'}</span>
          </button>

          {onToggleComicOnlyView && (
            <button
              type="button"
              data-testid="comic-ipad-toggle"
              onClick={onToggleComicOnlyView}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                comicOnlyView
                  ? 'bg-[#992425] text-[#FFF8EB] border-[#992425]'
                  : 'bg-white text-[#3B2416] border-[#C89F56] hover:bg-[#FAF0DC]'
              }`}
            >
              <Tablet className="w-3 h-3" />
              <span>{comicOnlyView ? 'Thoát khung iPad' : 'Khung iPad'}</span>
            </button>
          )}
        </div>
      </div>

      {/* 5 Page Tabs */}
      <div
        role="tablist"
        aria-label="Chọn 5 trang truyện tranh xuyên không"
        className="flex flex-wrap items-center justify-between gap-2 mb-3"
      >
        <div className="flex flex-wrap gap-1.5">
          {INTERACTIVE_COMIC_PAGES.map((item, idx) => {
            const isActive = idx === pageIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-testid={`comic-page-tab-${idx + 1}`}
                onClick={() => handleSelectPage(idx)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border-[1.5px] transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#992425] text-[#FFF8EB] border-[#992425] shadow-sm'
                    : 'bg-white text-[#2B1A12] border-[#C89F56] hover:bg-[#FAF0DC]'
                }`}
              >
                {item.tabTitle}
              </button>
            );
          })}
        </div>

        <span className="text-[11px] font-semibold text-[#7A5016] hidden xl:inline">
          Bấm từng khung để đọc thoại · Bấm trục tre mép phải để cuốn vào & giở trang mới
        </span>
      </div>

      <p className="text-xs text-[#5C4938] mb-2.5">{page.subtitle}</p>

      {/* Bamboo Scroll Viewport: True Roll-In (Cuốn Vào) & Unroll-Out (Giở Ra) */}
      <div className="ta-scroll-viewport rounded-[14px] border-[2.5px] border-[#2B1A12] shadow-[0_10px_26px_rgba(0,0,0,0.22)]">
        {/* Moving 3D Cylindrical Lacquered Bamboo & Jade Scroll Rod */}
        <div
          aria-hidden="true"
          className={`ta-scroll-moving-rod ${
            rollPhase === 'rolling-in'
              ? 'is-rolling-in'
              : rollPhase === 'coiled'
                ? 'is-coiled'
                : rollPhase === 'unrolling-out'
                  ? 'is-unrolling-out'
                  : ''
          }`}
        />

        {/* Rolling Comic Sheet */}
        <div
          data-testid="comic-bamboo-page-sheet"
          data-roll-state={rollPhase}
          className={`ta-scroll-body ${
            rollPhase === 'rolling-in'
              ? 'is-rolling-in'
              : rollPhase === 'coiled'
                ? 'is-coiled'
                : rollPhase === 'unrolling-out'
                  ? 'is-unrolling-out'
                  : ''
          }`}
        >
          <img
            src={page.image}
            alt={page.tabTitle}
            className="block w-full h-auto select-none"
          />

          {/* Dynamic Atmospheric Particles Layer (Lanterns / Autumn Leaves / Snow) */}
          {ambientOn && (
            <div
              aria-hidden="true"
              data-testid="comic-ambient-layer"
              data-ambient={panel.ambientType}
              className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
            >
              {AMBIENT_SEEDS.map((seed, idx) => {
                if (panel.ambientType === 'snow') {
                  return (
                    <span
                      key={idx}
                      className="ta-ambient-snow"
                      style={{
                        left: seed.left,
                        width: `${seed.size - 2}px`,
                        height: `${seed.size - 2}px`,
                        animationDelay: seed.delay,
                        animationDuration: seed.duration,
                      }}
                    />
                  );
                }
                if (panel.ambientType === 'leaf') {
                  return (
                    <span
                      key={idx}
                      className="ta-ambient-leaf"
                      style={{
                        left: seed.left,
                        animationDelay: seed.delay,
                        animationDuration: seed.duration,
                      }}
                    />
                  );
                }
                return (
                  <span
                    key={idx}
                    className="ta-ambient-lantern"
                    style={{
                      left: seed.left,
                      width: `${seed.size + 4}px`,
                      height: `${seed.size + 4}px`,
                      animationDelay: seed.delay,
                      animationDuration: seed.duration,
                    }}
                  />
                );
              })}
            </div>
          )}

          {/* Precision Multi-Layout Clickable Hotspots */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            {page.panels.map((pn, idx) => {
              const isSelected = idx === panelIdx;
              const pillAlignClass =
                pn.box.pillPosition === 'bottom-left'
                  ? 'items-end justify-start pl-3 sm:pl-5 pb-2.5 sm:pb-3'
                  : pn.box.pillPosition === 'bottom-right'
                    ? 'items-end justify-end pr-8 sm:pr-11 pb-2.5 sm:pb-3'
                    : pn.box.pillPosition === 'top-left'
                      ? 'items-start justify-start p-3'
                      : 'items-end justify-center pb-2 sm:pb-3 px-2';

              return (
                <button
                  key={pn.id}
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={`Chọn ${pn.label} — ${pn.speaker}`}
                  data-testid={`comic-hotspot-${idx + 1}`}
                  onClick={() => handleSelectPanel(idx, true)}
                  style={{
                    left: pn.box.left,
                    top: pn.box.top,
                    width: pn.box.width,
                    height: pn.box.height,
                    clipPath: pn.box.clipPath,
                  }}
                  className={`pointer-events-auto group absolute flex ${pillAlignClass} transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD166] ${
                    pn.box.isCircle ? 'rounded-full' : 'rounded-lg'
                  } ${
                    isSelected
                      ? 'border-[3px] border-[#FFD166] bg-[#FFD773]/14 shadow-[inset_0_0_0_3px_rgba(153,36,37,0.68),0_0_24px_rgba(255,209,102,0.38)]'
                      : 'border-2 border-transparent bg-[#FFF8EB]/[0.01] hover:bg-[#FFE096]/14 hover:border-[#FFD166]/80'
                  }`}
                >
                  {showBubbles && (
                    <span
                      data-testid={`comic-hotspot-bubble-${idx + 1}`}
                      className={`px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-bold border backdrop-blur-[3px] transition-transform duration-150 group-hover:scale-[1.04] max-w-[92%] truncate ${
                        isSelected
                          ? 'bg-[#992425]/95 text-[#FFF8EB] border-[#FFD166] shadow-md'
                          : 'bg-[#180F0C]/84 text-[#FFE3A3] border-[#E6BE6A]'
                      }`}
                    >
                      {pn.label}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fixed Right-Edge Bamboo Scroll Spindle & Roll/Unroll Handle */}
        <button
          type="button"
          data-testid="comic-right-bamboo-flip"
          onClick={handleRightRollerNext}
          aria-label={`Cuốn thẻ tre và giở Trang ${nextPageNumber}`}
          title={`Cuốn thẻ tre và giở Trang ${nextPageNumber}/5`}
          className="group absolute inset-y-0 right-0 z-30 w-8 sm:w-10 flex flex-col items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD166]"
        >
          {/* Cylindrical Right Bamboo Scroll Roller Spindle */}
          <span
            aria-hidden="true"
            className="ta-bamboo-right-spine absolute inset-y-0 right-0 w-3.5 sm:w-4 border-l border-[#5A3615]/80 transition-all duration-200 group-hover:w-5"
          >
            {/* Top & Bottom Crimson Lacquer Scroll Finials */}
            <span className="absolute inset-x-0 top-0 h-3 bg-gradient-to-r from-[#4A1412] via-[#992425] to-[#4A1412] border-b border-[#F5CF76]/60" />
            <span className="absolute inset-x-0 bottom-0 h-3 bg-gradient-to-r from-[#4A1412] via-[#992425] to-[#4A1412] border-t border-[#F5CF76]/60" />
            {/* Silk Cord Binding Ties */}
            <span className="absolute inset-x-0 top-[24%] h-[3px] bg-[#6E191A]/90 shadow-sm" />
            <span className="absolute inset-x-0 bottom-[24%] h-[3px] bg-[#6E191A]/90 shadow-sm" />
          </span>

          {/* Floating Bamboo Roll Pull-Tab */}
          <span className="relative z-10 mr-1.5 flex flex-col items-center justify-center gap-0.5 px-1.5 py-2.5 rounded-l-xl bg-[#231511]/94 group-hover:bg-[#992425] text-[#FFE3A3] group-hover:text-[#FFF8EB] border border-r-0 border-[#E6BE6A] shadow-[-4px_4px_14px_rgba(20,12,8,0.5)] transition-all duration-200 group-hover:-translate-x-1">
            <span className="font-hanzi text-xs leading-none font-bold">卷</span>
            <ChevronRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            <span className="text-[9px] font-bold tracking-tight leading-none">
              {nextPageNumber}/5
            </span>
          </span>

          {/* Curled Bottom-Right Corner Accent */}
          <span
            aria-hidden="true"
            className="ta-bamboo-curl-corner absolute bottom-0 right-0 w-7 h-7 sm:w-8 sm:h-8 rounded-tl-xl border-t border-l border-[#F5D68B]/80 transition-transform duration-200 origin-bottom-right group-hover:scale-110"
          />
        </button>
      </div>

      {/* Dark Lacquer Visual Novel Dialogue + Spotlight Character Portrait + Linked Vocabulary Card */}
      <div
        data-testid="comic-vn-detail-card"
        className="mt-3.5 rounded-[14px] bg-[#231511] text-[#FFF8EB] border-2 border-[#D4A84F] p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-4"
      >
        {/* Left: Spotlight Portrait + Visual Novel Dialogue & Controls */}
        <div className="flex flex-col justify-between gap-3">
          <div className="flex items-start gap-3.5">
            {/* Character Portrait Spotlight (Single or Duet) */}
            <div className="flex items-center shrink-0 -space-x-3 pt-0.5">
              {portraits.map((person, idx) => (
                <div
                  key={person.name}
                  className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-[#FFD166] shadow-[0_0_16px_rgba(255,209,102,0.4)] bg-[#3B2416]"
                  style={{ zIndex: portraits.length - idx }}
                >
                  <img
                    src={person.url}
                    alt={person.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              ))}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1.5">
                <span
                  data-testid="comic-active-speaker"
                  className="text-[#FFD166] font-bold text-sm sm:text-[15px]"
                >
                  {panel.label} · {panel.speaker}
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="bg-[#992425] text-white px-2.5 py-0.5 rounded-full text-[11px] font-semibold">
                    {panel.mood}
                  </span>
                  <span className="bg-[#FFF8EB]/10 text-[#FFE3A3] border border-[#E6BE6A]/40 px-2 py-0.5 rounded-full text-[11px] font-medium">
                    Nhịp: {panel.rhythm}
                  </span>
                </div>
              </div>

              <p
                data-testid="comic-active-hanzi"
                className="font-hanzi text-xl sm:text-[22px] leading-relaxed text-[#FFFDF8] my-1"
              >
                {activeDialogue.hanzi}
              </p>
              <p className="text-[#95D5B2] text-sm font-medium mb-2">{activeDialogue.pinyin}</p>
              <p className="text-[#F3E5CE] text-sm leading-relaxed bg-white/[0.06] px-3 py-2 rounded-lg border-l-[3px] border-[#FFD166]">
                {activeDialogue.vi}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              data-testid="comic-prev-panel"
              onClick={() => handleStepPanel(-1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FFF8EB]/10 hover:bg-[#FFF8EB]/20 text-[#FFF8EB] border border-[#E6BE6A]/55 text-xs font-bold transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Khung trước</span>
            </button>

            <button
              type="button"
              data-testid="comic-speak-panel"
              onClick={() => speakChinese(activeDialogue.hanzi, speed)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#992425] hover:bg-[#B22B2C] text-[#FFF8EB] border border-[#FFD166]/80 text-xs font-bold transition-colors cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Nghe lại thoại (zh-CN)</span>
            </button>
            <NuanceBridgeButton
              compact
              onClick={() =>
                setNuanceTarget({
                  hanzi: activeDialogue.hanzi,
                  pinyin: activeDialogue.pinyin,
                  vi: activeDialogue.vi,
                  hskLevel:
                    episodeId > 60
                      ? 6
                      : episodeId > 48
                        ? 5
                        : episodeId > 36
                          ? 4
                          : episodeId > 24
                            ? 3
                            : episodeId > 12
                              ? 2
                              : 1,
                  speaker: panel.speaker,
                })
              }
            />

            <button
              type="button"
              data-testid="comic-next-panel"
              onClick={() => handleStepPanel(1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FFF8EB]/10 hover:bg-[#FFF8EB]/20 text-[#FFF8EB] border border-[#E6BE6A]/55 text-xs font-bold transition-colors cursor-pointer"
            >
              <span>Khung tiếp</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              data-testid="comic-roll-next-page-btn"
              onClick={handleRightRollerNext}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C88A2E]/25 hover:bg-[#C88A2E]/45 text-[#FFE3A3] border border-[#E6BE6A]/70 text-xs font-bold transition-colors cursor-pointer ml-auto"
            >
              <ScrollText className="w-3.5 h-3.5" />
              <span>Cuốn & Giở Trang {nextPageNumber}</span>
            </button>
          </div>
        </div>

        {/* Right: Vocabulary Chips Linked to Active Panel */}
        <div>
          <p className="font-bold text-[#FFE3A3] text-[13px] mb-2">
            Thẻ Từ Vựng {difficulty === 'beginner' ? 'HSK 1–2' : 'Cổ Phong'} ({panelIdx + 1}/
            {page.panels.length})
          </p>
          <div className="space-y-2">
            {activeDialogue.vocab.map((v) => (
              <div
                key={v.hanzi}
                data-testid="comic-vocab-chip"
                className="rounded-[10px] bg-[#FFF8EB]/[0.08] border border-[#E6BE6A]/45 px-3 py-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <strong className="font-hanzi text-lg text-[#FFD166] leading-tight">
                    {v.hanzi}
                  </strong>
                  <button
                    type="button"
                    aria-label={`Nghe từ ${v.hanzi}`}
                    onClick={() => speakChinese(v.hanzi, speed)}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#FFF8EB]/12 hover:bg-[#992425] text-[#FFF8EB] border border-[#E6BE6A]/50 text-[11px] font-bold transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-3 h-3" />
                    <span>Nghe từ</span>
                  </button>
                </div>
                <div className="text-[#95D5B2] text-xs sm:text-[13px] mt-0.5">
                  {v.pinyin} — <strong className="text-[#FFF8EB]">{v.meaning}</strong>
                </div>
                <div className="text-[#E8D8BE] text-xs mt-1 leading-snug">{v.tip}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <NuanceBridgeModal
        target={nuanceTarget}
        speed={speed}
        onClose={() => setNuanceTarget(null)}
      />
    </section>
  );
};
