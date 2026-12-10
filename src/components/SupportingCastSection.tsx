import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Filter,
  Sparkles,
  Users,
  Volume2,
  ZoomIn,
} from 'lucide-react';
import type { SpeechSpeed } from '../data/changanData';
import {
  filterSupportingCharacters,
  getCharactersForEpisode,
  getSupportingGroupById,
  isCharacterFeaturedInEpisode,
  SUPPORTING_CAST_OVERVIEW,
  SUPPORTING_CHARACTERS,
  SUPPORTING_GROUPS,
  type SupportingCharacter,
  type SupportingGroupId,
} from '../data/supportingCastData';
import { speakChinese } from '../utils/speech';

interface SupportingCastSectionProps {
  activeEpisodeId: number;
  activeArc: 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6';
  speed: SpeechSpeed;
  onZoomPortrait: (payload: {
    name: string;
    hanzi: string;
    role: string;
    url: string;
  }) => void;
}

export default function SupportingCastSection({
  activeEpisodeId,
  activeArc,
  speed,
  onZoomPortrait,
}: SupportingCastSectionProps) {
  const [introExpanded, setIntroExpanded] = useState<boolean>(true);
  const [selectedGroup, setSelectedGroup] = useState<SupportingGroupId | 'all'>('all');
  const [onlyCurrentEpisode, setOnlyCurrentEpisode] = useState<boolean>(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const episodeCharacters = useMemo(
    () => getCharactersForEpisode(activeEpisodeId),
    [activeEpisodeId]
  );

  const [selectedId, setSelectedId] = useState<string>(
    () => episodeCharacters[0]?.id ?? SUPPORTING_CHARACTERS[0].id
  );

  // Sync default focus to a featured character whenever the active episode changes
  useEffect(() => {
    if (episodeCharacters.length > 0) {
      setSelectedId(episodeCharacters[0].id);
    }
  }, [activeEpisodeId, episodeCharacters]);

  const filteredCharacters = useMemo(
    () =>
      filterSupportingCharacters({
        groupId: selectedGroup,
        onlyCurrentEpisode,
        activeEpisodeId,
      }),
    [selectedGroup, onlyCurrentEpisode, activeEpisodeId]
  );

  const activeCharacter: SupportingCharacter =
    filteredCharacters.find((c) => c.id === selectedId) ??
    SUPPORTING_CHARACTERS.find((c) => c.id === selectedId) ??
    SUPPORTING_CHARACTERS[0];

  const groupedVisible = useMemo(() => {
    return SUPPORTING_GROUPS.map((group) => ({
      group,
      items: filteredCharacters.filter((ch) => ch.groupId === group.id),
    })).filter((section) => section.items.length > 0);
  }, [filteredCharacters]);

  const activeGroupMeta = getSupportingGroupById(activeCharacter.groupId);
  const activeEpisodeLabel =
    activeArc === 'hsk6'
      ? `Hồi ${activeEpisodeId - 60} (HSK 6)`
      : activeArc === 'hsk5'
        ? `Hồi ${activeEpisodeId - 48} (HSK 5)`
        : activeArc === 'hsk4'
          ? `Hồi ${activeEpisodeId - 36} (HSK 4)`
          : activeArc === 'hsk3'
            ? `Hồi ${activeEpisodeId - 24} (HSK 3)`
            : activeArc === 'hsk2'
              ? `Hồi ${activeEpisodeId - 12} (HSK 2)`
              : `Hồi ${activeEpisodeId}`;

  const handleSpeakSample = (character: SupportingCharacter) => {
    setSelectedId(character.id);
    setSpeakingId(character.id);
    speakChinese(character.sampleLine.hanzi, speed, () => setSpeakingId(null));
    window.setTimeout(() => setSpeakingId(null), 3200);
  };

  return (
    <div data-testid="supporting-cast-section" className="space-y-4">
      {/* Collapsible Tang-Style Editorial Overview Card */}
      <section
        aria-label="Giới thiệu tuyến nhân vật phụ Đại Đường"
        className="rounded-xl bg-[#FDF9F0] border border-[#C88A2E]/65 px-4 py-3.5 sm:px-5 sm:py-4"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h4 className="font-display text-xl sm:text-2xl font-bold text-[#1F120A] leading-snug">
              {SUPPORTING_CAST_OVERVIEW.title}
            </h4>
            <p className="text-xs sm:text-[13px] font-medium text-[#734610] mt-0.5">
              {SUPPORTING_CAST_OVERVIEW.subtitle}
            </p>
          </div>
          <button
            type="button"
            data-testid="cast-intro-toggle"
            aria-expanded={introExpanded}
            onClick={() => setIntroExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAF3E3] hover:bg-[#EFE0C2] border border-[#C88A2E]/55 text-xs font-bold text-[#3B2416] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{introExpanded ? 'Thu gọn' : 'Mở rộng'}</span>
            {introExpanded ? (
              <ChevronUp className="w-3.5 h-3.5 text-[#992425]" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-[#992425]" />
            )}
          </button>
        </div>

        {introExpanded && (
          <div
            data-testid="cast-intro-body"
            className="mt-3 pt-3 border-t border-[#C88A2E]/30 space-y-2"
          >
            <p className="text-xs sm:text-[13.5px] text-[#3B2416] leading-relaxed">
              {SUPPORTING_CAST_OVERVIEW.body}
            </p>
            {episodeCharacters.length > 0 && (
              <p className="text-xs text-[#28664B] font-semibold">
                Xuất hiện nổi bật ở {activeEpisodeLabel}:{' '}
                <span className="text-[#992425]">
                  {episodeCharacters.map((c) => `${c.name} (${c.title.split('/')[0].trim()})`).join(' · ')}
                </span>
              </p>
            )}
          </div>
        )}
      </section>

      {/* Interactive Filter Controls: Episode Filter + 4 Narrative Lines */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
        <div
          role="group"
          aria-label="Lọc theo 4 tuyến nhân vật phụ"
          className="flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            data-testid="cast-group-all"
            aria-pressed={selectedGroup === 'all'}
            onClick={() => setSelectedGroup('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
              selectedGroup === 'all'
                ? 'bg-[#3B2416] text-[#FFFDF8] border-[#3B2416]'
                : 'bg-[#FFFDF8] text-[#4A301F] border-[#C88A2E]/45 hover:bg-[#F3E5CA]'
            }`}
          >
            Tất cả ({SUPPORTING_CHARACTERS.length})
          </button>
          {SUPPORTING_GROUPS.map((group) => {
            const count = SUPPORTING_CHARACTERS.filter((c) => c.groupId === group.id).length;
            const active = selectedGroup === group.id;
            return (
              <button
                key={group.id}
                type="button"
                data-testid={`cast-group-${group.id}`}
                aria-pressed={active}
                onClick={() => setSelectedGroup(group.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  active
                    ? 'bg-[#3B2416] text-[#FFFDF8] border-[#3B2416]'
                    : 'bg-[#FFFDF8] text-[#4A301F] border-[#C88A2E]/45 hover:bg-[#F3E5CA]'
                }`}
              >
                {group.shortLabel} ({count})
              </button>
            );
          })}
        </div>

        <button
          type="button"
          data-testid="cast-filter-episode"
          aria-pressed={onlyCurrentEpisode}
          onClick={() => setOnlyCurrentEpisode((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
            onlyCurrentEpisode
              ? 'bg-[#992425] text-[#FFFDF8] border-[#992425]'
              : 'bg-[#FFF8EB] hover:bg-[#EFE0C2] text-[#992425] border-[#992425]/45'
          }`}
        >
          <Filter className="w-3.5 h-3.5" />
          <span>
            {onlyCurrentEpisode
              ? `Đang lọc: ${activeEpisodeLabel} (${episodeCharacters.length})`
              : `Nhân vật ${activeEpisodeLabel} (${episodeCharacters.length})`}
          </span>
        </button>
      </div>

      {/* Responsive Split: Left 4-Line Character Grid + Right Sticky Detail Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: 4-Group Interactive Character Cards */}
        <div className="lg:col-span-7 space-y-5">
          {groupedVisible.length === 0 ? (
            <div
              data-testid="cast-empty-state"
              className="rounded-xl bg-[#FFFDF8] border border-[#C88A2E]/55 p-6 text-center space-y-2.5"
            >
              <Users className="w-7 h-7 text-[#8A5A20] mx-auto" />
              <p className="text-sm font-bold text-[#1F120A]">
                Không có nhân vật phụ nào khớp bộ lọc ở {activeEpisodeLabel}
              </p>
              <p className="text-xs text-[#6B4C35]">
                Hồi này tập trung vào tuyến nhân vật chính hoặc thuộc nhóm tuyến khác. Bạn có thể xem lại toàn bộ {SUPPORTING_CHARACTERS.length} nhân vật.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedGroup('all');
                  setOnlyCurrentEpisode(false);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#992425] hover:bg-[#7A1B1C] text-[#FFFDF8] text-xs font-bold cursor-pointer"
              >
                Hiện đủ {SUPPORTING_CHARACTERS.length} nhân vật
              </button>
            </div>
          ) : (
            groupedVisible.map(({ group, items }) => (
              <div key={group.id} className="space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1.5 border-b border-[#C88A2E]/35">
                  <div className="flex items-baseline gap-2">
                    <h5 className="font-display text-base sm:text-lg font-bold text-[#1F120A]">
                      {group.label}
                    </h5>
                    <span className="font-hanzi text-xs font-semibold text-[#8A5A20]">
                      {group.hanziLabel}
                    </span>
                  </div>
                  <span className="text-[11.5px] text-[#6B4C35]">{group.subtitle}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {items.map((character) => {
                    const isSelected = character.id === activeCharacter.id;
                    const inEpisode = isCharacterFeaturedInEpisode(character, activeEpisodeId);
                    const isSpeaking = speakingId === character.id;
                    const imgFailed = !!failedImages[character.id];

                    return (
                      <div
                        key={character.id}
                        data-testid={`cast-card-${character.id}`}
                        className={`rounded-xl border transition-all overflow-hidden flex flex-col ${
                          isSelected
                            ? 'bg-[#FFFDF8] border-[#992425] ring-2 ring-[#C88A2E]/50 shadow-[0_8px_20px_rgba(59,36,22,0.12)]'
                            : 'bg-[#FFFDF8] border-[#C88A2E]/45 hover:border-[#992425]/65'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedId(character.id)}
                          aria-pressed={isSelected}
                          className="text-left p-3 flex items-start gap-3 flex-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#992425]"
                        >
                          {/* Portrait Thumbnail */}
                          <div className="w-16 h-20 rounded-lg overflow-hidden border border-[#C88A2E]/70 bg-[#2A1B12] shrink-0">
                            {!imgFailed ? (
                              <img
                                src={character.portraitUrl}
                                alt={`Chân dung ${character.name} — ${character.title}`}
                                loading="lazy"
                                decoding="async"
                                referrerPolicy="no-referrer"
                                onError={() =>
                                  setFailedImages((prev) => ({ ...prev, [character.id]: true }))
                                }
                                className="w-full h-full object-cover object-top"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#5C3A21] to-[#2A1B12] text-[#FFE3A3] font-hanzi text-lg font-bold">
                                {character.hanzi.slice(0, 1)}
                              </div>
                            )}
                          </div>

                          {/* Card Info (Clean Unboxed Metadata) */}
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex items-baseline justify-between gap-1.5">
                              <span className="font-display text-base font-bold text-[#1F120A] truncate">
                                {character.name}
                              </span>
                              <span className="font-mono-tabular text-[11px] font-semibold text-[#6B4C35] shrink-0">
                                {character.age}t · {character.gender}
                              </span>
                            </div>

                            <p className="text-[11.5px] font-semibold text-[#992425] leading-snug">
                              {character.title}
                            </p>

                            <p className="text-[11px] text-[#4A301F] leading-snug line-clamp-2">
                              {character.summary}
                            </p>

                            <div className="pt-0.5 text-[11px] flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                              <span className="font-hanzi font-semibold text-[#28664B]">
                                {character.hanzi}
                              </span>
                              <span aria-hidden="true" className="text-[#B87D28]">·</span>
                              <span
                                className={
                                  inEpisode
                                    ? 'font-bold text-[#992425]'
                                    : 'font-medium text-[#6B4C35]'
                                }
                              >
                                {inEpisode
                                  ? `Có mặt ở ${activeEpisodeLabel}`
                                  : character.chapterBadge.replace(/^★\s*/, '')}
                              </span>
                            </div>
                          </div>
                        </button>

                        {/* Compact Quick-Action Footer on Card */}
                        <div className="px-3 py-2 bg-[#FAF3E3]/75 border-t border-[#C88A2E]/25 flex items-center justify-between gap-2">
                          <span className="font-hanzi text-xs text-[#3B2416] truncate">
                            “{character.sampleLine.hanzi}”
                          </span>
                          <button
                            type="button"
                            data-testid={`cast-speak-${character.id}`}
                            onClick={() => handleSpeakSample(character)}
                            aria-label={`Nghe thoại mẫu của ${character.name}`}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                              isSpeaking
                                ? 'bg-[#992425] text-[#FFFDF8] border-[#992425]'
                                : 'bg-[#FFFDF8] hover:bg-[#EFE0C2] text-[#1F120A] border-[#C88A2E]/55'
                            }`}
                          >
                            <Volume2 className="w-3 h-3" />
                            <span>Nghe</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Right: Sticky Detailed Character Dossier Panel */}
        <aside
          data-testid="cast-detail-panel"
          aria-label={`Hồ sơ chi tiết nhân vật ${activeCharacter.name}`}
          className="lg:col-span-5 lg:sticky lg:top-0 rounded-2xl bg-[#FFFDF8] border-2 border-[#C88A2E]/75 shadow-[0_12px_28px_rgba(36,22,16,0.1)] overflow-hidden"
        >
          {/* Portrait Banner (Click to Zoom Full Artwork) */}
          <div className="relative bg-[#1E120C] aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden">
            {!failedImages[activeCharacter.id] ? (
              <img
                key={activeCharacter.portraitUrl}
                data-testid="cast-detail-portrait"
                src={activeCharacter.portraitUrl}
                alt={`Chân dung ${activeCharacter.name} (${activeCharacter.hanzi})`}
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [activeCharacter.id]: true }))
                }
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#4A2D1B] to-[#1E120C] text-[#FFE3A3]">
                <span className="font-hanzi text-5xl font-bold">{activeCharacter.hanzi}</span>
                <span className="text-sm mt-2">{activeCharacter.name}</span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1A0F09]/90 via-[#1A0F09]/45 to-transparent" />

            <button
              type="button"
              data-testid="cast-detail-zoom-btn"
              onClick={() =>
                onZoomPortrait({
                  name: `${activeCharacter.name} (${activeCharacter.age} tuổi · ${activeCharacter.gender})`,
                  hanzi: `${activeCharacter.hanzi} · ${activeCharacter.pinyin}`,
                  role: activeCharacter.title,
                  url: activeCharacter.portraitUrl,
                })
              }
              aria-label={`Phóng to chân dung ${activeCharacter.name}`}
              className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#1E120C]/85 hover:bg-[#992425] text-[#FFFDF8] border border-[#E5B85B]/70 text-[11px] font-bold transition-colors cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Phóng to</span>
            </button>

            <div className="absolute inset-x-0 bottom-0 p-4 text-[#FFFDF8]">
              <p className="text-[11px] font-semibold text-[#F5CF76]">
                {activeGroupMeta.label} · {activeCharacter.chapterBadge.replace(/^★\s*/, '')}
              </p>
              <div className="flex flex-wrap items-baseline gap-2 mt-0.5">
                <h4
                  data-testid="cast-detail-name"
                  className="font-display text-2xl font-bold leading-tight"
                >
                  {activeCharacter.name}
                </h4>
                <span className="font-hanzi text-base font-semibold text-[#FFE3A3]">
                  {activeCharacter.hanzi}
                </span>
                <span className="text-xs text-[#E8D5B5]">{activeCharacter.pinyin}</span>
              </div>
            </div>
          </div>

          {/* Structured Dossier Content */}
          <div className="p-4 sm:p-5 space-y-4">
            {/* Unboxed Metadata Line */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#4A301F] pb-3 border-b border-[#C88A2E]/30">
              <strong className="text-[#992425]">{activeCharacter.title}</strong>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular font-semibold">
                {activeCharacter.age} tuổi ({activeCharacter.gender})
              </span>
              {isCharacterFeaturedInEpisode(activeCharacter, activeEpisodeId) && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#28664B]">
                    <Sparkles className="w-3 h-3" />
                    <span>Xuất hiện ở {activeEpisodeLabel}</span>
                  </span>
                </>
              )}
            </div>

            {/* Personality & Visual Note */}
            <div className="space-y-1">
              <p className="text-xs sm:text-[13px] text-[#1F120A] leading-relaxed">
                {activeCharacter.summary}
              </p>
              {activeCharacter.appearanceNote && (
                <p className="text-[11.5px] font-medium text-[#734610]">
                  Tạo hình: {activeCharacter.appearanceNote}
                </p>
              )}
            </div>

            {/* HSK 1–2 vs HSK 3–6 Progression Roles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-[#FAF3E3] border border-[#28664B]/30 p-3 space-y-1">
                <p className="text-[11px] font-bold text-[#28664B]">
                  Vai trò HSK 1–2 (Nhập môn)
                </p>
                <p className="text-xs text-[#3B2416] leading-relaxed">
                  {activeCharacter.hsk12Role}
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF3E3] border border-[#992425]/30 p-3 space-y-1">
                <p className="text-[11px] font-bold text-[#992425]">
                  Vai trò HSK 3–6 (Chuyên sâu)
                </p>
                <p className="text-xs text-[#3B2416] leading-relaxed">
                  {activeCharacter.hsk36Role}
                </p>
              </div>
            </div>

            {/* Sample Mandarin Dialogue Card + Speech Button */}
            <div className="rounded-xl bg-[#241612] text-[#FFFDF8] border border-[#C89F56] p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-[#F5CF76]">
                  Câu thoại mẫu gắn với vai diễn ({speed}x)
                </span>
                <button
                  type="button"
                  data-testid="cast-detail-speak-btn"
                  onClick={() => handleSpeakSample(activeCharacter)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    speakingId === activeCharacter.id
                      ? 'bg-[#28664B] text-[#FFFDF8]'
                      : 'bg-[#992425] hover:bg-[#B22B2C] text-[#FFF8EB]'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{speakingId === activeCharacter.id ? 'Đang đọc...' : 'Nghe zh-CN'}</span>
                </button>
              </div>
              <p
                data-testid="cast-detail-hanzi"
                className="font-hanzi text-lg font-bold text-[#FFFDF8] leading-snug"
              >
                {activeCharacter.sampleLine.hanzi}
              </p>
              <p className="text-xs font-semibold text-[#95D5B2]">
                {activeCharacter.sampleLine.pinyin}
              </p>
              <p className="text-xs text-[#F3E5CE] leading-relaxed pt-1 border-t border-[#E6BE6A]/25">
                {activeCharacter.sampleLine.vi}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
