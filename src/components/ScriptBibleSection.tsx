import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Download,
  Film,
  MapPin,
  ScrollText,
  Search,
  Sparkles,
  Users,
  Volume2,
} from 'lucide-react';
import type { SpeechSpeed } from '../data/changanData';
import { getHoi1SpeakerPortrait } from '../data/hoi1ExtendedData';
import { HSK2_SCRIPT_BIBLE } from '../data/hsk2ScriptBible';
import { HSK3_SCRIPT_BIBLE } from '../data/hsk3ScriptBible';
import { HSK4_SCRIPT_BIBLE } from '../data/hsk4ScriptBible';
import { HSK5_SCRIPT_BIBLE } from '../data/hsk5ScriptBible';
import { HSK6_SCRIPT_BIBLE } from '../data/hsk6ScriptBible';
import {
  Check,
  Copy,
} from 'lucide-react';
import {
  getHsk5ArtPrompt,
  formatHsk5ArtPromptsMarkdown,
} from '../data/hsk5ArtPrompts';
import { HSK5_CAST_POSTER_URL } from '../data/hsk5EpisodesData';
import {
  getHsk6ArtPrompt,
  formatHsk6ArtPromptsMarkdown,
} from '../data/hsk6ArtPrompts';
import {
  SCRIPT_ARC_META,
  formatScriptLevelToMarkdown,
  type ScriptEpisodeBible,
  type ScriptHskLevel,
} from '../data/scriptBibleTypes';
import { speakChinese } from '../utils/speech';
import { downloadMarkdownFile } from '../utils/storage';

interface ScriptBibleSectionProps {
  initialLevel?: ScriptHskLevel;
  speed: SpeechSpeed;
  onJumpToExams: (coreHoi: number) => void;
  onPlayHsk2: (episodeId?: number) => void;
  onPlayArc?: (arc: 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6', episodeId: number) => void;
}

const SCRIPTS_BY_LEVEL: Record<ScriptHskLevel, ScriptEpisodeBible[]> = {
  2: HSK2_SCRIPT_BIBLE,
  3: HSK3_SCRIPT_BIBLE,
  4: HSK4_SCRIPT_BIBLE,
  5: HSK5_SCRIPT_BIBLE,
  6: HSK6_SCRIPT_BIBLE,
};

const LEVEL_TABS: Array<{
  level: ScriptHskLevel;
  badge: string;
  shortTitle: string;
  accentBg: string;
}> = [
  {
    level: 2,
    badge: 'HSK 2',
    shortTitle: 'Phủ Doãn Kỳ Án',
    accentBg: 'bg-[#28664B]',
  },
  {
    level: 3,
    badge: 'HSK 3',
    shortTitle: 'Khâm Sai Tây Hành',
    accentBg: 'bg-[#22577A]',
  },
  {
    level: 4,
    badge: 'HSK 4',
    shortTitle: 'Triều Đường Phong Vân',
    accentBg: 'bg-[#992425]',
  },
  {
    level: 5,
    badge: 'HSK 5',
    shortTitle: 'Cửu Ngũ Chí Tôn',
    accentBg: 'bg-[#7A3E0A]',
  },
  {
    level: 6,
    badge: 'HSK 6',
    shortTitle: 'Thịnh Thế Trường An',
    accentBg: 'bg-[#3B2416]',
  },
];

export default function ScriptBibleSection({
  initialLevel = 2,
  speed,
  onJumpToExams,
  onPlayHsk2,
  onPlayArc,
}: ScriptBibleSectionProps) {
  const [level, setLevel] = useState<ScriptHskLevel>(initialLevel);
  const [lastInitialLevel, setLastInitialLevel] = useState<ScriptHskLevel>(initialLevel);
  const [volumeFilter, setVolumeFilter] = useState<'all' | 'upper' | 'lower'>('all');
  const [query, setQuery] = useState<string>('');
  const [selectedHoi, setSelectedHoi] = useState<number>(1);
  const [speakingSceneKey, setSpeakingSceneKey] = useState<string | null>(null);
  const [exportedLevel, setExportedLevel] = useState<ScriptHskLevel | null>(null);
  const [exportedPrompts, setExportedPrompts] = useState<5 | 6 | null>(null);
  const [copiedPromptKey, setCopiedPromptKey] = useState<string | null>(null);

  if (initialLevel !== lastInitialLevel) {
    setLastInitialLevel(initialLevel);
    setLevel(initialLevel);
    setSelectedHoi(1);
    setVolumeFilter('all');
    setQuery('');
  }

  const episodes = SCRIPTS_BY_LEVEL[level];
  const meta = SCRIPT_ARC_META[level];

  const filteredEpisodes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return episodes.filter((ep) => {
      if (volumeFilter !== 'all' && ep.volume !== volumeFilter) return false;
      if (!q) return true;
      const haystack = [
        `hồi ${ep.hoiNumber}`,
        ep.title,
        ep.chineseTitle,
        ep.setting,
        ep.grammarFocus,
        ep.grammarFormula,
        ep.synopsis,
        ep.keyVocab.join(' '),
        ep.featuredCast.join(' '),
        ...ep.scenes.map(
          (s) => `${s.title} ${s.beat} ${s.dialogue.speaker} ${s.dialogue.hanzi} ${s.dialogue.vi}`
        ),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [episodes, volumeFilter, query]);

  const activeEpisode =
    filteredEpisodes.find((ep) => ep.hoiNumber === selectedHoi) ??
    filteredEpisodes[0] ??
    episodes[0];

  const handleSwitchLevel = (nextLevel: ScriptHskLevel) => {
    setLevel(nextLevel);
    setSelectedHoi(1);
    setVolumeFilter('all');
    setQuery('');
  };

  const handleExportLevel = () => {
    const md = formatScriptLevelToMarkdown(level, episodes);
    downloadMarkdownFile(`truong-an-kich-ban-hsk${level}-12-hoi.md`, md);
    setExportedLevel(level);
    window.setTimeout(() => setExportedLevel(null), 2600);
  };

  const handleExportHsk5Prompts = () => {
    const md = formatHsk5ArtPromptsMarkdown();
    downloadMarkdownFile('truong-an-hsk5-72-prompt-ve-tranh.md', md);
    setExportedPrompts(5);
    window.setTimeout(() => setExportedPrompts(null), 2600);
  };

  const handleExportHsk6Prompts = () => {
    const md = formatHsk6ArtPromptsMarkdown();
    downloadMarkdownFile('truong-an-hsk6-72-prompt-ve-tranh.md', md);
    setExportedPrompts(6);
    window.setTimeout(() => setExportedPrompts(null), 2600);
  };

  const handleCopyPrompt = (sceneKey: string, text: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(text);
    }
    setCopiedPromptKey(sceneKey);
    window.setTimeout(() => {
      setCopiedPromptKey((prev) => (prev === sceneKey ? null : prev));
    }, 2200);
  };

  const handleSpeakDialogue = (sceneKey: string, hanzi: string) => {
    setSpeakingSceneKey(sceneKey);
    speakChinese(hanzi, speed, () => setSpeakingSceneKey(null));
    window.setTimeout(() => {
      setSpeakingSceneKey((prev) => (prev === sceneKey ? null : prev));
    }, 3200);
  };

  const renderArtBadge = (ep: ScriptEpisodeBible) => {
    if (ep.artStatus === 'drawn_full') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#28664B]/15 text-[#1F533D] text-[10px] font-bold">
          <CheckCircle2 className="w-3 h-3" />
          Đã vẽ 6/6
        </span>
      );
    }
    if (ep.artStatus === 'drawn_partial') {
      const ratioMatch = ep.artStatusNote.match(/\b\d+\/6\b/);
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#C88A2E]/20 text-[#7A4E0F] text-[10px] font-bold">
          <Clapperboard className="w-3 h-3" />
          {ratioMatch ? `Đã vẽ ${ratioMatch[0]}` : 'Đang vẽ dở'}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#3B2416]/10 text-[#5C3D24] text-[10px] font-semibold">
        <ScrollText className="w-3 h-3" />
        Kịch bản sẵn sàng
      </span>
    );
  };

  return (
    <div data-testid="script-bible-section" className="space-y-5">
      {/* Top Header & Level Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h4 className="font-display text-2xl font-bold text-[#1F120A]">
            Kịch Bản Chi Tiết 60 Hồi · Trọn Bộ HSK 2 → HSK 6 (360 Cảnh)
          </h4>
          <p className="text-xs sm:text-sm text-[#5C3D24] mt-0.5">
            Đầy đủ bố cục 6 cảnh/hồi, chỉ đạo khung tranh, ngữ pháp trọng tâm, từ vựng và thoại đinh zh-CN — sẵn sàng sản xuất tranh khi mở hạn mức mới
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {level === 5 && (
            <button
              type="button"
              data-testid="export-hsk5-prompts-btn"
              onClick={handleExportHsk5Prompts}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#581C4C] hover:bg-[#3F1236] text-[#FFFDF8] text-xs font-bold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F3C969]" />
              <span>
                {exportedPrompts === 5
                  ? 'Đã tải 72 Prompt Vẽ HSK 5 (.md) ✓'
                  : 'Xuất 72 Prompt Vẽ HSK 5 (.md)'}
              </span>
            </button>
          )}
          {level === 6 && (
            <button
              type="button"
              data-testid="export-hsk6-prompts-btn"
              onClick={handleExportHsk6Prompts}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#13263E] hover:bg-[#0D1A2B] text-[#FFFDF8] text-xs font-bold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer border border-[#D4A84F]/60"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F5CF76]" />
              <span>
                {exportedPrompts === 6
                  ? 'Đã tải 72 Prompt Vẽ HSK 6 (.md) ✓'
                  : 'Xuất 72 Prompt Vẽ HSK 6 (.md)'}
              </span>
            </button>
          )}
          <button
            type="button"
            data-testid="export-script-md-btn"
            onClick={handleExportLevel}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#28664B] hover:bg-[#1E503A] text-[#FFFDF8] text-xs font-bold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>
              {exportedLevel === level
                ? `Đã tải Kịch Bản HSK ${level} (.md) ✓`
                : `Xuất Kịch Bản HSK ${level} (.md)`}
            </span>
          </button>
        </div>
      </div>

      {/* 5 HSK Level Tabs */}
      <div
        role="tablist"
        aria-label="Chọn cấp độ kịch bản HSK 2 đến HSK 6"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2"
      >
        {LEVEL_TABS.map((item) => {
          const isActive = level === item.level;
          return (
            <button
              key={item.level}
              role="tab"
              type="button"
              data-testid={`script-level-tab-hsk${item.level}`}
              aria-selected={isActive}
              onClick={() => handleSwitchLevel(item.level)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                isActive
                  ? `${item.accentBg} text-[#FFF8EB] border-[#C88A2E] shadow-sm`
                  : 'bg-[#FFFDF8] hover:bg-[#F3E5CA]/70 text-[#3B2416] border-[#3B2416]/15'
              }`}
            >
              <div className="min-w-0">
                <p
                  className={`text-[11px] font-mono-tabular font-bold uppercase tracking-wider ${
                    isActive ? 'text-[#F5CF76]' : 'text-[#8A5A20]'
                  }`}
                >
                  {item.badge} · 12 Hồi · 72 Cảnh
                </p>
                <p className="font-display text-base font-bold truncate mt-0.5">
                  {item.shortTitle}
                </p>
              </div>
              <BookOpen
                className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#F5CF76]' : 'text-[#8A5A20]'}`}
              />
            </button>
          );
        })}
      </div>

      {/* Arc Overview Dossier */}
      <div
        data-testid={`script-arc-banner-hsk${level}`}
        className="p-4 sm:p-5 rounded-xl bg-[#FFFDF8] border border-[#C88A2E]/65 shadow-sm space-y-3"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-baseline gap-2">
              <h5 className="font-display text-xl sm:text-2xl font-bold text-[#1F120A]">
                {meta.arcTitle}
              </h5>
              <span className="font-hanzi text-base font-semibold text-[#8A5A20]">
                {meta.chineseArcTitle}
              </span>
            </div>
            <p className="text-xs font-semibold text-[#992425] mt-0.5">
              Phẩm hàm Lý Triêu Tu: {meta.protagonistRank} · {meta.targetVocabCount}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {level === 2 && (
              <button
                type="button"
                onClick={() => onPlayHsk2(13)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#992425] hover:bg-[#7A1B1C] text-[#FFFDF8] text-xs font-bold cursor-pointer"
              >
                <span>Vào học HSK 2</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {onPlayArc && level >= 3 && level <= 6 && (
              <button
                type="button"
                data-testid={`script-play-hsk${level}`}
                onClick={() => {
                  const targetArc =
                    level === 6 ? 'hsk6' : level === 5 ? 'hsk5' : level === 4 ? 'hsk4' : 'hsk3';
                  const startEpId = level === 6 ? 61 : level === 5 ? 49 : level === 4 ? 37 : 25;
                  onPlayArc(targetArc, startEpId + activeEpisode.hoiNumber - 1);
                }}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[#FFFDF8] text-xs font-bold cursor-pointer ${
                  level === 6
                    ? 'bg-[#13263E] hover:bg-[#0D1A2B]'
                    : level === 5
                      ? 'bg-[#581C4C] hover:bg-[#3F1236]'
                      : level === 4
                        ? 'bg-[#7C2D12] hover:bg-[#5A1E0A]'
                        : 'bg-[#22577A] hover:bg-[#163B54]'
                }`}
              >
                <span>Vào học HSK {level} · Hồi {activeEpisode.hoiNumber}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onJumpToExams((level - 1) * 2 + 1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#3B2416] hover:bg-[#1F120A] text-[#FAF3E3] text-xs font-semibold cursor-pointer"
            >
              <span>Đề Thi HSK {level}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[#3B2416] leading-relaxed">{meta.overview}</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-2 border-t border-[#3B2416]/12 text-xs">
          <div className="p-2.5 rounded-lg bg-[#FAF3E3]/80 border border-[#C88A2E]/30">
            <p className="font-bold text-[#8A5A20] text-[11px] uppercase tracking-wider">
              Khung tranh & màu sắc
            </p>
            <p className="text-[#3B2416] mt-0.5">{meta.borderPalette}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-[#FAF3E3]/80 border border-[#C88A2E]/30">
            <p className="font-bold text-[#992425] text-[11px] uppercase tracking-wider">
              Tuyến đối trọng chính
            </p>
            <p className="text-[#3B2416] mt-0.5">{meta.mainAntagonists}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-[#FAF3E3]/80 border border-[#C88A2E]/30">
            <p className="font-bold text-[#28664B] text-[11px] uppercase tracking-wider">
              Mạch vật tín & chứng cứ
            </p>
            <p className="text-[#3B2416] mt-0.5">{meta.keyRelicArc}</p>
          </div>
        </div>

        {level === 5 && (
          <div
            data-testid="hsk5-cast-poster-card"
            className="mt-2 rounded-xl overflow-hidden border border-[#C88A2E]/65 bg-[#FAF3E3] p-2.5 sm:p-3 space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#581C4C]">
                Tạo Hình Dàn Nhân Vật Chính · Thiên 5: Cửu Ngũ Chí Tôn (HSK 5)
              </span>
              <span className="text-[11px] font-semibold text-[#8A5A20]">
                Hồi 1–12 Visual Lock
              </span>
            </div>
            <div className="rounded-lg overflow-hidden bg-[#1D120C] border border-[#3B2416]/20">
              <img
                src={HSK5_CAST_POSTER_URL}
                alt="Tạo Hình Dàn Nhân Vật Chính · Thiên 5: Cửu Ngũ Chí Tôn (HSK 5)"
                loading="lazy"
                decoding="async"
                className="w-full max-h-[320px] object-contain mx-auto"
              />
            </div>
          </div>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F3E5CA] border border-[#C88A2E]/40 self-start">
          {(
            [
              { id: 'all', label: 'Tất cả 12 Hồi' },
              { id: 'upper', label: 'Quyển Thượng (1–6)' },
              { id: 'lower', label: 'Quyển Hạ (7–12)' },
            ] as const
          ).map((vol) => (
            <button
              key={vol.id}
              type="button"
              onClick={() => setVolumeFilter(vol.id)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                volumeFilter === vol.id
                  ? 'bg-[#3B2416] text-[#FAF3E3]'
                  : 'text-[#5C3D24] hover:text-[#1F120A]'
              }`}
            >
              {vol.label}
            </button>
          ))}
        </div>

        <div className="relative flex-1 max-w-sm">
          <Search className="w-3.5 h-3.5 text-[#8A5A20] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo hồi, nhân vật (vd: Tào Mạnh Linh), ngữ pháp..."
            aria-label="Tìm kiếm trong kịch bản"
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#FFFDF8] border border-[#3B2416]/20 text-xs text-[#1F120A] placeholder:text-[#8A6D53] focus:outline-none focus:border-[#992425]"
          />
        </div>
      </div>

      {/* Master-Detail Layout: 12-Hồi List + 6-Scene Screenplay Sheet */}
      {filteredEpisodes.length === 0 ? (
        <div className="p-8 rounded-xl bg-[#FFFDF8] border border-[#3B2416]/15 text-center space-y-2">
          <p className="font-display text-lg font-bold text-[#3B2416]">
            Không tìm thấy hồi nào khớp từ khóa “{query}”
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setVolumeFilter('all');
            }}
            className="px-3 py-1.5 rounded-lg bg-[#3B2416] text-[#FAF3E3] text-xs font-semibold cursor-pointer"
          >
            Xem lại toàn bộ 12 Hồi HSK {level}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column: 12-Hồi Navigator */}
          <div className="lg:col-span-4 space-y-2 lg:sticky lg:top-0 max-h-[66vh] overflow-y-auto pr-1">
            {filteredEpisodes.map((ep) => {
              const isSelected = ep.hoiNumber === activeEpisode.hoiNumber;
              return (
                <button
                  key={ep.id}
                  type="button"
                  data-testid={`script-episode-btn-${ep.id}`}
                  onClick={() => setSelectedHoi(ep.hoiNumber)}
                  className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer space-y-1.5 ${
                    isSelected
                      ? 'bg-[#FFFDF8] border-[#992425] shadow-sm ring-1 ring-[#992425]/30'
                      : 'bg-[#FDF9F0]/80 border-[#3B2416]/14 hover:border-[#C88A2E]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono-tabular font-bold text-[#992425]">
                      Hồi {ep.hoiNumber}/12 · {ep.volume === 'upper' ? 'Thượng' : 'Hạ'}
                    </span>
                    {renderArtBadge(ep)}
                  </div>
                  <p className="font-display text-sm font-bold text-[#1F120A] leading-snug">
                    {ep.title}
                  </p>
                  <p className="font-hanzi text-xs text-[#8A5A20]">{ep.chineseTitle}</p>
                  <p className="text-[11px] text-[#5C3D24] truncate">{ep.grammarFocus}</p>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Episode Full 6-Scene Screenplay */}
          <div
            data-testid={`script-episode-detail-${activeEpisode.id}`}
            className="lg:col-span-8 space-y-4"
          >
            {/* Episode Dossier Card */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#FFFDF8] border border-[#C88A2E]/60 shadow-sm space-y-3.5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#992425] text-[#FFFDF8] text-[11px] font-mono-tabular font-bold">
                      HSK {activeEpisode.hskLevel} · Hồi {activeEpisode.hoiNumber}/12
                    </span>
                    <span className="text-xs font-semibold text-[#8A5A20]">
                      {activeEpisode.volume === 'upper' ? 'Quyển Thượng' : 'Quyển Hạ'}
                    </span>
                    {renderArtBadge(activeEpisode)}
                  </div>
                  <h5 className="font-display text-xl sm:text-2xl font-bold text-[#1F120A] mt-1.5">
                    {activeEpisode.title}
                  </h5>
                  <p className="font-hanzi text-sm font-semibold text-[#8A5A20]">
                    {activeEpisode.chineseTitle}
                  </p>
                </div>

                {/* Prev / Next Hồi quick stepper */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={activeEpisode.hoiNumber <= 1}
                    onClick={() => setSelectedHoi(Math.max(1, activeEpisode.hoiNumber - 1))}
                    aria-label="Hồi trước"
                    className="p-1.5 rounded-lg bg-[#FAF3E3] hover:bg-[#EBD5AE] disabled:opacity-40 border border-[#3B2416]/15 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={activeEpisode.hoiNumber >= 12}
                    onClick={() => setSelectedHoi(Math.min(12, activeEpisode.hoiNumber + 1))}
                    aria-label="Hồi tiếp theo"
                    className="p-1.5 rounded-lg bg-[#FAF3E3] hover:bg-[#EBD5AE] disabled:opacity-40 border border-[#3B2416]/15 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5C3D24]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#992425] shrink-0" />
                  <strong>Bối cảnh:</strong> {activeEpisode.setting}
                </span>
                <span className="text-[11px] text-[#8A5A20]">· {activeEpisode.artStatusNote}</span>
              </div>

              <p className="text-xs sm:text-sm text-[#2B1A12] leading-relaxed">
                {activeEpisode.synopsis}
              </p>

              {/* Grammar & Vocab Strip */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-lg bg-[#FAF3E3] border border-[#C88A2E]/45">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#8A5A20]">
                    Ngữ pháp trọng tâm
                  </p>
                  <p className="text-xs font-bold text-[#1F120A] mt-1">
                    {activeEpisode.grammarFocus}
                  </p>
                  <p className="font-mono-tabular text-[11px] text-[#992425] mt-1 bg-[#FFFDF8] px-2 py-1 rounded border border-[#C88A2E]/30 inline-block">
                    {activeEpisode.grammarFormula}
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-[#FAF3E3] border border-[#C88A2E]/45">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#28664B]">
                    Từ vựng trọng tâm ({activeEpisode.keyVocab.length} từ)
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {activeEpisode.keyVocab.map((word) => (
                      <span
                        key={word}
                        className="font-hanzi px-2 py-0.5 rounded bg-[#FFFDF8] border border-[#3B2416]/15 text-xs font-semibold text-[#1F120A]"
                      >
                        {word}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Featured Cast Chips with Portraits */}
              <div className="pt-2 border-t border-[#3B2416]/10">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#5C3D24] inline-flex items-center gap-1 mb-2">
                  <Users className="w-3.5 h-3.5 text-[#8A5A20]" />
                  Nhân vật góp mặt trong Hồi {activeEpisode.hoiNumber}
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeEpisode.featuredCast.map((member) => (
                    <span
                      key={member}
                      className="inline-flex items-center gap-1.5 pr-2.5 pl-1 py-0.5 rounded-full bg-[#FAF3E3] border border-[#C88A2E]/45 text-xs font-medium text-[#2B1A12]"
                    >
                      <img
                        src={getHoi1SpeakerPortrait(member)}
                        alt={member}
                        loading="lazy"
                        decoding="async"
                        className="w-5 h-5 rounded-full object-cover object-top border border-[#C88A2E]/60 shrink-0"
                      />
                      <span>{member}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* All 6 Scenes Storyboard Cards */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h6 className="font-display text-lg font-bold text-[#1F120A] inline-flex items-center gap-1.5">
                  <Film className="w-4 h-4 text-[#992425]" />
                  <span>Phân Cảnh Chi Tiết (6 Cảnh · Hồi {activeEpisode.hoiNumber})</span>
                </h6>
                <span className="text-[11px] font-medium text-[#6B4C35]">
                  Nhấn Nghe để nghe thoại chuẩn zh-CN ({speed}x)
                </span>
              </div>

              {activeEpisode.scenes.map((scene) => {
                const sceneKey = `${activeEpisode.id}-s${scene.sceneNumber}`;
                const isSpeaking = speakingSceneKey === sceneKey;
                return (
                  <article
                    key={sceneKey}
                    data-testid={`script-scene-${activeEpisode.id}-${scene.sceneNumber}`}
                    className="rounded-xl bg-[#FFFDF8] border border-[#3B2416]/16 overflow-hidden shadow-sm"
                  >
                    <div className="px-4 py-2.5 bg-[#F3E5CA]/65 border-b border-[#3B2416]/10 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="px-2 py-0.5 rounded bg-[#3B2416] text-[#F5CF76] text-[11px] font-mono-tabular font-bold shrink-0">
                          Cảnh {scene.sceneNumber}/6
                        </span>
                        <h6 className="font-display text-base font-bold text-[#1F120A] truncate">
                          {scene.title}
                        </h6>
                      </div>

                      <div className="flex items-center gap-1.5 flex-wrap">
                        {scene.cast.map((person) => (
                          <span
                            key={person}
                            className="inline-flex items-center gap-1 text-[11px] text-[#5C3D24] bg-[#FFFDF8] px-2 py-0.5 rounded-full border border-[#3B2416]/12"
                          >
                            <img
                              src={getHoi1SpeakerPortrait(person)}
                              alt={person}
                              loading="lazy"
                              decoding="async"
                              className="w-4 h-4 rounded-full object-cover object-top shrink-0"
                            />
                            <span>{person}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 space-y-3">
                      {/* Art Direction */}
                      <div className="p-2.5 rounded-lg bg-[#FAF3E3]/80 border border-[#C88A2E]/35 text-xs text-[#4A301F] leading-relaxed">
                        <span className="font-bold text-[#8A5A20]">
                          Đạo diễn hình ảnh & bố cục khung:{' '}
                        </span>
                        {scene.artDirection}
                      </div>

                      {/* Plot Beat */}
                      <p className="text-xs sm:text-sm text-[#1F120A] leading-relaxed">
                        {scene.beat}
                      </p>

                      {/* Dialogue Anchor Bar */}
                      <div className="p-3 rounded-lg bg-[#2B1A12] text-[#FFF6E5] flex items-start gap-3">
                        <img
                          src={getHoi1SpeakerPortrait(scene.dialogue.speaker)}
                          alt={scene.dialogue.speaker}
                          loading="lazy"
                          decoding="async"
                          className="w-9 h-9 rounded-full object-cover object-top border-2 border-[#C88A2E] shrink-0 mt-0.5"
                        />
                        <div className="flex-1 min-w-0 space-y-0.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold text-[#F5CF76]">
                              {scene.dialogue.speaker}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleSpeakDialogue(sceneKey, scene.dialogue.hanzi)}
                              aria-label={`Nghe thoại Cảnh ${scene.sceneNumber}`}
                              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-semibold transition-colors cursor-pointer shrink-0 ${
                                isSpeaking
                                  ? 'bg-[#C88A2E] text-[#1F120A]'
                                  : 'bg-[#FFFDF8]/12 hover:bg-[#FFFDF8]/22 text-[#FFF6E5]'
                              }`}
                            >
                              <Volume2 className="w-3 h-3" />
                              <span>{isSpeaking ? 'Đang đọc...' : 'Nghe zh-CN'}</span>
                            </button>
                          </div>
                          <p className="font-hanzi text-base font-bold text-[#FFFDF8] leading-snug">
                            {scene.dialogue.hanzi}
                          </p>
                          <p className="text-xs text-[#F5CF76]/95">{scene.dialogue.pinyin}</p>
                          <p className="text-xs text-[#EBD5AE] italic">
                            “{scene.dialogue.vi}”
                          </p>
                        </div>
                      </div>

                      {(level === 5 || level === 6) && (() => {
                        const promptItem =
                          level === 6
                            ? getHsk6ArtPrompt(activeEpisode.hoiNumber, scene.sceneNumber)
                            : getHsk5ArtPrompt(activeEpisode.hoiNumber, scene.sceneNumber);
                        if (!promptItem) return null;
                        const isCopied = copiedPromptKey === sceneKey;
                        const isHsk6 = level === 6;
                        return (
                          <details
                            data-testid={isHsk6 ? `hsk6-prompt-box-${sceneKey}` : `hsk5-prompt-box-${sceneKey}`}
                            className={`rounded-lg border p-2.5 text-xs ${
                              isHsk6
                                ? 'bg-[#F1F5FB] border-[#13263E]/30'
                                : 'bg-[#F9F1FB] border-[#581C4C]/30'
                            }`}
                          >
                            <summary
                              className={`cursor-pointer font-bold flex items-center justify-between gap-2 select-none ${
                                isHsk6 ? 'text-[#13263E]' : 'text-[#581C4C]'
                              }`}
                            >
                              <span>
                                Prompt vẽ tranh AI (4:3) · {promptItem.panelLayout}
                              </span>
                            </summary>
                            <div
                              className={`mt-2.5 space-y-2 pt-2 border-t ${
                                isHsk6 ? 'border-[#13263E]/15' : 'border-[#581C4C]/15'
                              }`}
                            >
                              <pre
                                className={`whitespace-pre-wrap font-sans text-[11.5px] leading-relaxed bg-[#FFFDF8] p-2.5 rounded border ${
                                  isHsk6
                                    ? 'text-[#0E1E32] border-[#13263E]/20'
                                    : 'text-[#2A1525] border-[#581C4C]/20'
                                }`}
                              >
                                {promptItem.fullPrompt}
                              </pre>
                              <div className="flex justify-end">
                                <button
                                  type="button"
                                  data-testid={isHsk6 ? `copy-hsk6-prompt-${sceneKey}` : `copy-hsk5-prompt-${sceneKey}`}
                                  onClick={() => handleCopyPrompt(sceneKey, promptItem.fullPrompt)}
                                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[#FFFDF8] text-[11px] font-bold cursor-pointer ${
                                    isHsk6
                                      ? 'bg-[#13263E] hover:bg-[#0D1A2B]'
                                      : 'bg-[#581C4C] hover:bg-[#3F1236]'
                                  }`}
                                >
                                  {isCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                                  <span>{isCopied ? 'Đã sao chép ✓' : 'Sao chép Prompt'}</span>
                                </button>
                              </div>
                            </div>
                          </details>
                        );
                      })()}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Cliffhanger & Next Episode CTA */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-[#2D1C17] to-[#4A231D] text-[#FFF6E5] border border-[#C88A2E] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#F5CF76] inline-flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Móc nối sang hồi tiếp theo</span>
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-[#FFF6E5]">
                  {activeEpisode.cliffhanger}
                </p>
              </div>

              {activeEpisode.hoiNumber < 12 ? (
                <button
                  type="button"
                  onClick={() => setSelectedHoi(activeEpisode.hoiNumber + 1)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C88A2E] hover:bg-[#B27722] text-[#1F120A] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Sang Hồi {activeEpisode.hoiNumber + 1}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : level < 6 ? (
                <button
                  type="button"
                  onClick={() => handleSwitchLevel((level + 1) as ScriptHskLevel)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C88A2E] hover:bg-[#B27722] text-[#1F120A] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Mở Thiên {level + 1} (HSK {level + 1})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleExportLevel}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C88A2E] hover:bg-[#B27722] text-[#1F120A] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải Trọn Bộ HSK 6 (.md)</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
