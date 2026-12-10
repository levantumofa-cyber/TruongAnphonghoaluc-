import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ScrollText, Tablet, Volume2, VolumeX } from 'lucide-react';
import type { Hsk1Episode, SpeechSpeed } from '../data/changanData';
import { getEpisodeChallenge } from '../data/episodeChallenges';
import { HEROINES, PROTAGONIST } from '../data/heroinesData';
import { getSceneForEpisode } from '../data/worldAssets';
import { ancientSfx, BAMBOO_SCROLL_TIMINGS } from '../utils/ancientSound';
import { speakChinese } from '../utils/speech';
import {
  AiMicButton,
  AiPronunciationFeedbackPanel,
  useAiPronunciation,
} from './AiPronunciationCoach';

interface RelicLoreEntry {
  id: 'jade' | 'edict' | 'token';
  name: string;
  hanzi: string;
  image: string;
  meaning: string;
  studyNote: string;
}

const RELIC_LORE: RelicLoreEntry[] = [
  {
    id: 'jade',
    name: 'Ngọc Bội Mây Rồng',
    hanzi: '龙纹玉佩 · lóngwén yùpèi',
    image: '/assets/changan/relic_jade_pendant.jpg',
    meaning: 'Tín vật cổ gắn với thân thế Lý Triêu Tu và biến cố cung đình năm xưa.',
    studyNote: '玉 (yù: ngọc) · 佩 (pèi: đeo bên hông). Thành ngữ: 失而复得 (mất đi rồi tìm lại được).',
  },
  {
    id: 'edict',
    name: 'Mật Chiếu & Ấn Son',
    hanzi: '密诏朱印 · mìzhào zhūyìn',
    image: '/assets/changan/relic_imperial_scroll.jpg',
    meaning: 'Mật lệnh và dấu son niêm phong lưu giữ bí mật công văn, hồ sơ và thế cục.',
    studyNote: '密 (mì: bí mật) · 印 (yìn: ấn triện). Thành ngữ: 真相大白 (chân tướng sáng tỏ).',
  },
  {
    id: 'token',
    name: 'Lệnh Bài & Trà Cụ',
    hanzi: '铜牌茶盏 · tóngpái cházhǎn',
    image: '/assets/changan/relic_merchant_token.jpg',
    meaning: 'Lệnh bài thông hành thương lộ và chén trà đàm đạo thế cục.',
    studyNote: '令 (lìng: hiệu lệnh) · 茶 (chá: trà). Thành ngữ: 运筹帷幄 (vận trù trong màn trướng).',
  },
];

interface BambooComicReaderProps {
  activeArc: 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6';
  episode: Hsk1Episode;
  speed: SpeechSpeed;
  hasPrevEpisode: boolean;
  hasNextEpisode: boolean;
  comicOnlyView: boolean;
  onFlipEpisode: (delta: -1 | 1) => void;
  onToggleComicOnlyView: () => void;
}

function getPortraitBySpeaker(speaker: string): string {
  if (speaker.includes(PROTAGONIST.name)) return PROTAGONIST.portraitUrl;
  const found = HEROINES.find((h) => speaker.includes(h.name));
  return found ? found.portraitUrl : PROTAGONIST.portraitUrl;
}

export default function BambooComicReader({
  activeArc,
  episode,
  speed,
  hasPrevEpisode,
  hasNextEpisode,
  comicOnlyView,
  onFlipEpisode,
  onToggleComicOnlyView,
}: BambooComicReaderProps) {
  const challenge = useMemo(() => getEpisodeChallenge(episode.id), [episode.id]);
  const sceneAsset = useMemo(() => getSceneForEpisode(episode.id), [episode.id]);

  const [activePanelIdx, setActivePanelIdx] = useState<number>(0);
  const [selectedRelicId, setSelectedRelicId] = useState<'jade' | 'edict' | 'token'>('jade');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => ancientSfx.enabled);
  const [rollPhase, setRollPhase] = useState<'idle' | 'rolling-in' | 'coiled' | 'unrolling-out'>(
    'idle'
  );
  const timersRef = useRef<number[]>([]);
  const pronunciation = useAiPronunciation();

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  useEffect(() => {
    setActivePanelIdx(0);
  }, [episode.id]);

  const activeRelic = RELIC_LORE.find((r) => r.id === selectedRelicId) ?? RELIC_LORE[0];

  const handleFlip = (delta: -1 | 1) => {
    if (rollPhase !== 'idle') return;
    clearTimers();
    ancientSfx.playBambooRollIn();
    setRollPhase('rolling-in');

    const tSwap = window.setTimeout(() => {
      setRollPhase('coiled');
      onFlipEpisode(delta);
    }, BAMBOO_SCROLL_TIMINGS.rollInMs);

    const tUnroll = window.setTimeout(() => {
      ancientSfx.playBambooUnrollOut();
      setRollPhase('unrolling-out');
    }, BAMBOO_SCROLL_TIMINGS.unrollStartMs);

    const tDone = window.setTimeout(() => {
      setRollPhase('idle');
    }, BAMBOO_SCROLL_TIMINGS.totalMs);

    timersRef.current = [tSwap, tUnroll, tDone];
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    ancientSfx.enabled = next;
    if (next) ancientSfx.playPanelRustle();
  };

  const handleFocusPanel = (idx: number, hanzi: string) => {
    setActivePanelIdx(idx);
    ancientSfx.playPanelRustle();
    speakChinese(hanzi, speed);
  };

  const handleSelectRelic = (id: 'jade' | 'edict' | 'token') => {
    setSelectedRelicId(id);
    ancientSfx.playChime(true);
  };

  return (
    <section
      id="taIpadScrollReader"
      data-testid="ta-ipad-scroll-reader"
      aria-label="Khung Đọc Truyện Tranh Thẻ Tre iPad"
      className="ta-bamboo-perspective rounded-[24px] p-3 sm:p-4 bg-gradient-to-br from-[#3A2316] via-[#1D120C] to-[#4A2D1B] border-[3px] border-[#C99B42] shadow-[0_18px_40px_rgba(24,14,8,0.28)]"
    >
      <div className="ta-scroll-viewport rounded-2xl border border-[#D4B275]">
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
        <div
          data-roll-state={rollPhase}
          className={`ta-scroll-body ta-bamboo-sheet rounded-2xl p-4 sm:p-5 ${
            rollPhase === 'rolling-in'
              ? 'is-rolling-in'
              : rollPhase === 'coiled'
                ? 'is-coiled'
                : rollPhase === 'unrolling-out'
                  ? 'is-unrolling-out'
                  : ''
          }`}
        >
        {/* Scroll Header */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 mb-3 border-b-2 border-double border-[#C89F56]">
          <div className="inline-flex items-center gap-2 bg-[#2B1A12] text-[#FFE3A3] px-3.5 py-1.5 rounded-full text-xs font-bold border border-[#D4A84F]">
            <ScrollText className="w-3.5 h-3.5 text-[#FFD166]" />
            <span>
              竹简卷 ·{' '}
              {activeArc === 'hsk6'
                ? 'HSK 6'
                : activeArc === 'hsk5'
                  ? 'HSK 5'
                  : activeArc === 'hsk4'
                    ? 'HSK 4'
                    : activeArc === 'hsk3'
                      ? 'HSK 3'
                      : activeArc === 'hsk2'
                        ? 'HSK 2'
                        : 'HSK 1'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate max-w-[260px] sm:max-w-none">{episode.title}</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              data-testid="bamboo-flip-prev"
              disabled={!hasPrevEpisode}
              onClick={() => handleFlip(-1)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FFFDF8] hover:bg-[#992425] hover:text-[#FFF8EB] disabled:opacity-40 text-[#261914] border border-[#B98B39] text-xs font-bold transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Lật thẻ trước</span>
            </button>
            <button
              type="button"
              data-testid="bamboo-flip-next"
              disabled={!hasNextEpisode}
              onClick={() => handleFlip(1)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FFFDF8] hover:bg-[#992425] hover:text-[#FFF8EB] disabled:opacity-40 text-[#261914] border border-[#B98B39] text-xs font-bold transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <span>Lật thẻ tiếp</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              data-testid="bamboo-ipad-mode-toggle"
              onClick={onToggleComicOnlyView}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                comicOnlyView
                  ? 'bg-[#28664B] text-[#FFFDF8] border-[#28664B]'
                  : 'bg-[#FFFDF8] hover:bg-[#EFE0C2] text-[#261914] border-[#B98B39]'
              }`}
            >
              <Tablet className="w-3.5 h-3.5" />
              <span>{comicOnlyView ? 'Hiện đủ bảng học' : 'Chế độ Truyện iPad'}</span>
            </button>
            <button
              type="button"
              data-testid="bamboo-sound-toggle"
              onClick={handleToggleSound}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FFFDF8] hover:bg-[#EFE0C2] text-[#261914] border border-[#B98B39] text-xs font-bold transition-colors cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-[#28664B]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-[#992425]" />
              )}
              <span>{soundEnabled ? 'Âm thẻ tre: Bật' : 'Âm thẻ tre: Tắt'}</span>
            </button>
          </div>
        </div>

        {/* Scene Context Line */}
        <p className="text-xs sm:text-sm text-[#4A3B30] mb-3">
          <strong className="text-[#1F120A]">Bối cảnh:</strong> {sceneAsset.name} ({sceneAsset.hanzi}) —{' '}
          <span className="italic">{episode.subtitle}</span>
        </p>

        {/* Bold Comic Dialogue Panels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {challenge.dialogue.map((line, idx) => {
            const isCurrent = idx === activePanelIdx;
            const moodLabel = line.pose || 'Thần thái cổ phong';
            const panelTarget = {
              id: `bamboo-${episode.id}-${idx}`,
              hanzi: line.hanzi,
              pinyin: line.pinyin,
              vi: line.vi,
              toneFocus: `Thoại ${line.speaker} · ${episode.title}`,
              hskLevel:
                activeArc === 'hsk6'
                  ? (6 as const)
                  : activeArc === 'hsk5'
                    ? (5 as const)
                    : activeArc === 'hsk4'
                      ? (4 as const)
                      : activeArc === 'hsk3'
                        ? (3 as const)
                        : activeArc === 'hsk2'
                          ? (2 as const)
                          : (1 as const),
            };
            return (
              <div
                key={`${episode.id}-panel-${idx}`}
                role="button"
                tabIndex={0}
                data-testid={`bamboo-comic-panel-${idx}`}
                onClick={() => handleFocusPanel(idx, line.hanzi)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleFocusPanel(idx, line.hanzi);
                  }
                }}
                className={`text-left rounded-xl p-3.5 border-2 flex flex-col justify-between gap-2 transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-[#FFFAF0] border-[#992425] shadow-[0_0_0_2px_#E6BE6A,5px_5px_0px_#28664B]'
                    : 'bg-[#FFFDF9] border-[#231612] shadow-[4px_4px_0px_#992425] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#C18B2C]'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2.5 pb-2 mb-2 border-b border-dashed border-[#D8BE90]">
                    <img
                      src={getPortraitBySpeaker(line.speaker)}
                      alt={line.speaker}
                      loading="lazy"
                      decoding="async"
                      className={`w-12 h-12 rounded-lg object-cover object-top border-2 shrink-0 ${
                        isCurrent ? 'border-[#992425]' : 'border-[#C18B2C]'
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#992425] truncate">
                        Khung {idx + 1} · {line.speaker}
                      </div>
                      <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#F5E6C8] text-[#6D2219] border border-[#D4A84F]">
                        {moodLabel}
                      </span>
                    </div>
                  </div>

                  <p className="font-hanzi text-lg font-bold text-[#1E1410] leading-snug">
                    {line.hanzi}
                  </p>
                  <p className="text-xs font-semibold text-[#28664B] mt-0.5">{line.pinyin}</p>
                  <p className="text-xs sm:text-[13px] text-[#3B2416] bg-[#FAF2E2] px-2.5 py-1.5 rounded-lg border-l-[3px] border-[#C18B2C] mt-2 leading-snug">
                    {line.vi}
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] pt-1 text-[#6E5D4F]">
                    <span className={isCurrent ? 'font-bold text-[#28664B]' : ''}>
                      {isCurrent ? '● Đang phát nhịp thoại' : 'Bấm khung để nghe'}
                    </span>
                    <AiMicButton
                      compact
                      target={panelTarget}
                      isRecording={pronunciation.recordingId === panelTarget.id}
                      isGrading={pronunciation.gradingId === panelTarget.id}
                      secondsLeft={pronunciation.secondsLeft}
                      hasScore={pronunciation.resultsById[panelTarget.id]?.overallScore}
                      onClick={() => void pronunciation.startOrStopMic(panelTarget)}
                    />
                  </div>

                  <AiPronunciationFeedbackPanel
                    target={panelTarget}
                    speed={speed}
                    result={pronunciation.resultsById[panelTarget.id]}
                    error={pronunciation.errorsById[panelTarget.id]}
                    showFallbackInput={pronunciation.fallbackOpenId === panelTarget.id}
                    fallbackInput={pronunciation.fallbackInput}
                    isGrading={pronunciation.gradingId === panelTarget.id}
                    onFallbackInputChange={pronunciation.setFallbackInput}
                    onSubmitFallback={() => void pronunciation.submitFallbackText(panelTarget)}
                    onRetryMic={() => void pronunciation.startOrStopMic(panelTarget)}
                    onClose={() => pronunciation.clearResult(panelTarget.id)}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* 3-Relic Lore Inspector Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-4">
          {RELIC_LORE.map((relic) => {
            const selected = relic.id === activeRelic.id;
            return (
              <button
                key={relic.id}
                type="button"
                data-testid={`bamboo-relic-${relic.id}`}
                onClick={() => handleSelectRelic(relic.id)}
                className={`flex items-center gap-2.5 rounded-xl p-2 text-left bg-[#261812] text-[#FFF8EB] border-2 transition-transform hover:-translate-y-0.5 cursor-pointer ${
                  selected ? 'border-[#FFD166] shadow-[0_0_12px_rgba(255,209,102,0.3)]' : 'border-[#C89F56]/70'
                }`}
              >
                <img
                  src={relic.image}
                  alt={relic.name}
                  loading="lazy"
                  decoding="async"
                  className="w-11 h-11 rounded-lg object-cover border border-[#E6BE6A] shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#FFE3A3] truncate">{relic.name}</div>
                  <div className="text-[11px] text-[#E8D5B5] font-hanzi truncate">{relic.hanzi}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Relic Lore & Idiom Study Note */}
        <div
          data-testid="bamboo-relic-detail"
          className="mt-2.5 rounded-xl bg-[#FFFCF5] border border-[#C18B2C] px-3.5 py-2.5 text-xs sm:text-[13px] text-[#261914]"
        >
          <div className="flex flex-wrap items-baseline gap-2">
            <strong className="text-[#992425]">Soi Vật Tín — {activeRelic.name}</strong>
            <span className="font-hanzi font-semibold text-[#28664B]">({activeRelic.hanzi})</span>
          </div>
          <p className="mt-1 leading-snug">{activeRelic.meaning}</p>
          <p className="mt-1 text-[#5C4524] text-xs">
            <strong>Ghi chú ngôn ngữ:</strong> {activeRelic.studyNote}
          </p>
        </div>
        </div>
      </div>
    </section>
  );
}
